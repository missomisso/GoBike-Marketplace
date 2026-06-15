import type { Express, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertListingSchema, insertMessageSchema, listings, users } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { setupAuth, isAuthenticated, isAdmin } from "./replitAuth";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { z } from "zod";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";
import multer from "multer";
import { randomUUID } from "crypto";
import { Readable } from "stream";
import { fileTypeFromBuffer } from "file-type";
import { db } from "./db";
import { eq, and, desc, gte, lte, or, ilike } from "drizzle-orm";

// OWASP Security: Rate limiting for API endpoints
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later.",
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 login attempts per windowMs
  message: "Too many authentication attempts, please try again later.",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // OWASP Security: Security headers
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:", "https:", "blob:"],
          connectSrc: ["'self'"],
        },
      },
    }),
  );

  // Setup authentication
  await setupAuth(app);

  // Apply rate limiting to all API routes
  app.use("/api", apiLimiter);

  // Auth routes
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const email = req.user.claims.email;
      const user = await storage.getUserByEmail(email);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Listings routes
  app.get("/api/listings", async (req, res) => {
    try {
      const { category, condition, status, userId, minPrice, maxPrice, search } = req.query;

      const conditions: any[] = [eq(listings.status, (status as string) || "active")];
      if (category) conditions.push(eq(listings.category, category as string));
      if (condition) conditions.push(ilike(listings.condition, condition as string));
      if (userId) conditions.push(eq(listings.userId, userId as string));
      if (minPrice) {
        const min = parseInt(minPrice as string, 10);
        if (!isNaN(min)) conditions.push(gte(listings.price, min));
      }
      if (maxPrice) {
        const max = parseInt(maxPrice as string, 10);
        if (!isNaN(max)) conditions.push(lte(listings.price, max));
      }
      if (search) {
        const term = `%${search}%`;
        conditions.push(
          or(
            ilike(listings.title, term),
            ilike(listings.brand, term),
            ilike(listings.model, term),
          )
        );
      }

      const results = await db
        .select({
          id: listings.id,
          userId: listings.userId,
          title: listings.title,
          description: listings.description,
          price: listings.price,
          category: listings.category,
          condition: listings.condition,
          brand: listings.brand,
          model: listings.model,
          year: listings.year,
          size: listings.size,
          location: listings.location,
          images: listings.images,
          status: listings.status,
          createdAt: listings.createdAt,
          updatedAt: listings.updatedAt,
          sellerFirstName: users.firstName,
          sellerLastName: users.lastName,
          sellerAvatar: users.profileImageUrl,
        })
        .from(listings)
        .leftJoin(users, eq(listings.userId, users.id))
        .where(and(...conditions))
        .orderBy(desc(listings.createdAt));

      res.json(results);
    } catch (error) {
      console.error("Error fetching listings:", error);
      res.status(500).json({ error: "Failed to fetch listings" });
    }
  });

  app.get("/api/listings/:id", async (req, res) => {
    try {
      const results = await db
        .select({
          id: listings.id,
          userId: listings.userId,
          title: listings.title,
          description: listings.description,
          price: listings.price,
          category: listings.category,
          condition: listings.condition,
          brand: listings.brand,
          model: listings.model,
          year: listings.year,
          size: listings.size,
          location: listings.location,
          images: listings.images,
          status: listings.status,
          createdAt: listings.createdAt,
          updatedAt: listings.updatedAt,
          sellerFirstName: users.firstName,
          sellerLastName: users.lastName,
          sellerAvatar: users.profileImageUrl,
          sellerEmail: users.email,
        })
        .from(listings)
        .leftJoin(users, eq(listings.userId, users.id))
        .where(eq(listings.id, req.params.id))
        .limit(1);

      if (!results.length) {
        return res.status(404).json({ error: "Listing not found" });
      }
      res.json(results[0]);
    } catch (error) {
      console.error("Error fetching listing:", error);
      res.status(500).json({ error: "Failed to fetch listing" });
    }
  });

  app.post("/api/listings", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // OWASP Security: Input validation and sanitization
      const result = insertListingSchema.safeParse({
        ...req.body,
        userId,
      });
      
      if (!result.success) {
        return res.status(400).json({
          error: fromZodError(result.error).message,
        });
      }

      // OWASP: Verify all image paths belong to the authenticated user
      const objectStorageService = new ObjectStorageService();
      for (const imagePath of result.data.images || []) {
        try {
          const objectFile = await objectStorageService.getObjectEntityFile(imagePath);
          const canAccess = await objectStorageService.canAccessObjectEntity({
            userId,
            objectFile,
            requestedPermission: undefined,
          });

          if (!canAccess) {
            return res.status(403).json({ 
              error: "You don't have permission to use one or more of the uploaded images" 
            });
          }
        } catch (error) {
          console.error("Image validation error:", error);
          return res.status(400).json({ 
            error: "One or more image paths are invalid" 
          });
        }
      }
      
      const listing = await storage.createListing(result.data);
      res.status(201).json(listing);
    } catch (error) {
      console.error("Error creating listing:", error);
      res.status(500).json({ error: "Failed to create listing" });
    }
  });

  app.put("/api/listings/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const listingId = req.params.id;

      // Check ownership
      const existingListing = await storage.getListing(listingId);
      if (!existingListing) {
        return res.status(404).json({ error: "Listing not found" });
      }

      const user = await storage.getUser(userId);
      if (existingListing.userId !== userId && user?.role !== "admin") {
        return res.status(403).json({ error: "Forbidden" });
      }

      const updated = await storage.updateListing(listingId, req.body);
      res.json(updated);
    } catch (error) {
      console.error("Error updating listing:", error);
      res.status(500).json({ error: "Failed to update listing" });
    }
  });

  app.delete("/api/listings/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const listingId = req.params.id;

      // Check ownership
      const existingListing = await storage.getListing(listingId);
      if (!existingListing) {
        return res.status(404).json({ error: "Listing not found" });
      }

      const user = await storage.getUser(userId);
      if (existingListing.userId !== userId && user?.role !== "admin") {
        return res.status(403).json({ error: "Forbidden" });
      }

      await storage.deleteListing(listingId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting listing:", error);
      res.status(500).json({ error: "Failed to delete listing" });
    }
  });

  // Conversation routes
  app.get("/api/conversations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversations = await storage.getUserConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ error: "Failed to fetch conversations" });
    }
  });

  app.post("/api/conversations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { listingId } = req.body;

      if (!listingId) {
        return res.status(400).json({ error: "listingId is required" });
      }

      // Get the listing to find the seller (recipient)
      const listing = await storage.getListing(listingId);
      if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
      }

      // Check if conversation already exists (targeted query, not N+1)
      const existingConversation = await storage.findConversationByListing(listingId, userId);
      
      if (existingConversation) {
        const enriched = await storage.enrichConversation(existingConversation, userId);
        return res.json(enriched);
      }

      // Create new conversation between buyer and seller
      const conversation = await storage.createConversation(listingId, [
        userId,
        listing.userId,
      ]);
      
      // Enrich conversation before returning
      const enriched = await storage.enrichConversation(conversation, userId);
      res.status(201).json(enriched);
    } catch (error) {
      console.error("Error creating conversation:", error);
      res.status(500).json({ error: "Failed to create conversation" });
    }
  });

  // Message routes
  app.get(
    "/api/conversations/:id/messages",
    isAuthenticated,
    async (req: any, res) => {
      try {
        const userId = req.user.claims.sub;
        const conversationId = req.params.id;

        // OWASP Security: Verify user is participant in conversation
        const isParticipant = await storage.isConversationParticipant(conversationId, userId);
        
        if (!isParticipant) {
          return res.status(403).json({ error: "You are not a participant in this conversation" });
        }

        const messages = await storage.getConversationMessages(conversationId);
        res.json(messages);
      } catch (error) {
        console.error("Error fetching messages:", error);
        res.status(500).json({ error: "Failed to fetch messages" });
      }
    },
  );

  app.post("/api/conversations/:id/messages", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversationId = req.params.id;
      const { content } = req.body;

      if (!content || !content.trim()) {
        return res.status(400).json({ error: "Message content is required" });
      }

      // OWASP Security: Verify user is participant in conversation
      const isParticipant = await storage.isConversationParticipant(conversationId, userId);
      
      if (!isParticipant) {
        return res.status(403).json({ error: "You are not a participant in this conversation" });
      }

      const result = insertMessageSchema.safeParse({
        conversationId,
        senderId: userId,
        content: content.trim(),
      });

      if (!result.success) {
        return res.status(400).json({
          error: fromZodError(result.error).message,
        });
      }

      const message = await storage.createMessage(result.data);
      res.status(201).json(message);
    } catch (error) {
      console.error("Error creating message:", error);
      res.status(500).json({ error: "Failed to create message" });
    }
  });

  app.put(
    "/api/conversations/:id/read",
    isAuthenticated,
    async (req: any, res) => {
      try {
        const userId = req.user.claims.sub;
        const conversationId = req.params.id;
        await storage.markMessagesAsRead(conversationId, userId);
        res.status(204).send();
      } catch (error) {
        console.error("Error marking messages as read:", error);
        res.status(500).json({ error: "Failed to mark messages as read" });
      }
    },
  );

  // Notification routes
  app.get("/api/notifications", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const notifications = await storage.getUserNotifications(userId);
      res.json(notifications);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      res.status(500).json({ error: "Failed to fetch notifications" });
    }
  });

  app.get(
    "/api/notifications/unread-count",
    isAuthenticated,
    async (req: any, res) => {
      try {
        const userId = req.user.claims.sub;
        const count = await storage.getUnreadNotificationCount(userId);
        res.json({ count });
      } catch (error) {
        console.error("Error fetching unread count:", error);
        res.status(500).json({ error: "Failed to fetch unread count" });
      }
    },
  );

  app.put(
    "/api/notifications/:id/read",
    isAuthenticated,
    async (req: any, res) => {
      try {
        await storage.markNotificationAsRead(req.params.id);
        res.status(204).send();
      } catch (error) {
        console.error("Error marking notification as read:", error);
        res.status(500).json({ error: "Failed to mark notification as read" });
      }
    },
  );

  // Object storage routes
  app.get("/objects/:objectPath(*)", isAuthenticated, async (req: any, res) => {
    const userId = req.user?.claims?.sub;
    const objectStorageService = new ObjectStorageService();
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(
        req.path,
      );
      const canAccess = await objectStorageService.canAccessObjectEntity({
        objectFile,
        userId: userId,
        requestedPermission: undefined,
      });
      if (!canAccess) {
        return res.sendStatus(401);
      }
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error checking object access:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

  // OWASP-compliant secure file upload with server-side validation
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB limit
      files: 1,
    },
  });

  // Multer error handler middleware
  const handleMulterError = (
    err: any,
    _req: any,
    res: Response,
    next: Function,
  ) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ error: "File size exceeds 5MB limit" });
      }
      if (err.code === "LIMIT_UNEXPECTED_FILE") {
        return res.status(400).json({ error: "Unexpected file field" });
      }
      return res.status(400).json({ error: `Upload error: ${err.message}` });
    }
    if (err) {
      return res.status(400).json({ error: err.message || "Upload failed" });
    }
    next();
  };

  app.post(
    "/api/upload",
    isAuthenticated,
    apiLimiter,
    upload.single("file"),
    handleMulterError,
    async (req: any, res) => {
      try {
        if (!req.file) {
          return res.status(400).json({ error: "No file uploaded" });
        }

        const userId = req.user?.claims?.sub;
        if (!userId) {
          return res.status(401).json({ error: "Unauthorized" });
        }

        // OWASP: Validate actual file content using magic numbers (file signatures)
        const fileType = await fileTypeFromBuffer(req.file.buffer);
        const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];
        const allowedExtensions = ["jpg", "jpeg", "png", "webp"];

        if (
          !fileType ||
          !allowedMimeTypes.includes(fileType.mime) ||
          !allowedExtensions.includes(fileType.ext)
        ) {
          return res.status(400).json({
            error:
              "Invalid file type. Only JPEG, PNG, and WebP images are allowed.",
          });
        }

        const objectStorageService = new ObjectStorageService();
        const privateDir = objectStorageService.getPrivateObjectDir();

        // Generate unique filename using validated extension
        const fileId = randomUUID();
        const fileExtension = fileType.ext;
        const objectPath = `${privateDir}/uploads/${fileId}.${fileExtension}`;

        // Parse bucket and object name
        const parts = objectPath.split("/");
        const bucketName = parts[1];
        const objectName = parts.slice(2).join("/");

        // Upload file to object storage with proper ACL
        const { objectStorageClient } = await import("./objectStorage");
        const bucket = objectStorageClient.bucket(bucketName);
        const file = bucket.file(objectName);

        // Create readable stream from buffer
        const stream = Readable.from(req.file.buffer);

        await new Promise((resolve, reject) => {
          stream
            .pipe(
              file.createWriteStream({
                metadata: {
                  contentType: fileType.mime, // Use validated MIME type
                },
              })
            )
            .on("error", reject)
            .on("finish", resolve);
        });

        // Set ACL policy with authenticated user as owner
        const { setObjectAclPolicy } = await import("./objectAcl");
        await setObjectAclPolicy(file, {
          owner: userId,
          visibility: "public",
        });

        // Return normalized object path
        const normalizedPath = `/objects/uploads/${fileId}.${fileExtension}`;

        res.status(200).json({
          objectPath: normalizedPath,
          message: "File uploaded successfully",
        });
      } catch (error: any) {
        console.error("Upload error:", error);
        res.status(500).json({ error: "Failed to upload file" });
      }
    }
  );

  // Admin routes
  app.get("/api/admin/users", isAdmin, async (req, res) => {
    try {
      const { limit, offset, sortBy, sortOrder } = req.query;
      const users = await storage.getAllUsers({
        limit: limit ? parseInt(limit as string) : undefined,
        offset: offset ? parseInt(offset as string) : undefined,
        sortBy: sortBy as "email" | "createdAt" | "role" | undefined,
        sortOrder: sortOrder as "asc" | "desc" | undefined,
      });
      
      // Sanitize user data - remove sensitive fields
      const sanitizedUsers = users.map(user => ({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        profileImage: user.profileImage,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      }));
      
      res.json(sanitizedUsers);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  app.put("/api/admin/users/:id/role", isAdmin, async (req, res) => {
    try {
      const { role } = req.body;
      const userId = req.params.id;

      // Validate role
      if (!role || !["user", "admin"].includes(role)) {
        return res.status(400).json({ error: "Invalid role. Must be 'user' or 'admin'" });
      }

      // Check if demoting from admin to user
      if (role === "user") {
        const targetUser = await storage.getUser(userId);
        if (targetUser?.role === "admin") {
          // Prevent demoting the last admin
          const adminCount = await storage.getAdminCount();
          if (adminCount <= 1) {
            return res.status(400).json({ 
              error: "Cannot demote the last admin. Promote another user to admin first." 
            });
          }
        }
      }

      // Update user role
      const updatedUser = await storage.updateUserRole(userId, role);
      if (!updatedUser) {
        return res.status(404).json({ error: "User not found" });
      }

      // Sanitize response - only return safe fields
      res.json({ 
        message: "Role updated successfully",
        user: {
          id: updatedUser.id,
          email: updatedUser.email,
          role: updatedUser.role,
        }
      });
    } catch (error) {
      console.error("Error updating user role:", error);
      res.status(500).json({ error: "Failed to update user role" });
    }
  });

  app.get("/api/admin/stats", isAdmin, async (req, res) => {
    try {
      const { timeframe } = req.query;
      const stats = await storage.getAdminStats({
        timeframe: timeframe as "7d" | "30d" | "all" | undefined,
      });
      res.json(stats);
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ error: "Failed to fetch admin stats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

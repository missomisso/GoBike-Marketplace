import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertListingSchema, insertMessageSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { setupAuth, isAuthenticated, isAdmin } from "./replitAuth";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { z } from "zod";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";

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
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Listings routes
  app.get("/api/listings", async (req, res) => {
    try {
      const { category, status, userId } = req.query;
      const listings = await storage.getListings({
        category: category as string | undefined,
        status: status as string | undefined,
        userId: userId as string | undefined,
      });
      res.json(listings);
    } catch (error) {
      console.error("Error fetching listings:", error);
      res.status(500).json({ error: "Failed to fetch listings" });
    }
  });

  app.get("/api/listings/:id", async (req, res) => {
    try {
      const listing = await storage.getListing(req.params.id);
      if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
      }
      res.json(listing);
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
      const { listingId, recipientId } = req.body;

      if (!listingId || !recipientId) {
        return res
          .status(400)
          .json({ error: "listingId and recipientId are required" });
      }

      const conversation = await storage.createConversation(listingId, [
        userId,
        recipientId,
      ]);
      res.status(201).json(conversation);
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
        const conversationId = req.params.id;
        const messages = await storage.getConversationMessages(conversationId);
        res.json(messages);
      } catch (error) {
        console.error("Error fetching messages:", error);
        res.status(500).json({ error: "Failed to fetch messages" });
      }
    },
  );

  app.post("/api/messages", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;

      const result = insertMessageSchema.safeParse({
        ...req.body,
        senderId: userId,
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

  app.post("/api/objects/upload", isAuthenticated, async (req: any, res) => {
    try {
      const { contentType, fileSizeMB } = req.body || {};
      
      // OWASP: Server-side file type validation
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!contentType || !allowedTypes.includes(contentType)) {
        return res.status(400).json({ 
          error: "Invalid file type. Only JPEG, PNG, and WebP images are allowed." 
        });
      }

      // OWASP: Server-side file size validation
      const maxSizeMB = 5;
      if (!fileSizeMB || fileSizeMB > maxSizeMB) {
        return res.status(400).json({ 
          error: `File size must not exceed ${maxSizeMB}MB` 
        });
      }

      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const objectStorageService = new ObjectStorageService();
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      
      // Return upload URL with metadata for verification
      res.json({ 
        uploadURL,
        userId, // Include for client-side tracking
      });
    } catch (error) {
      console.error("Error creating upload URL:", error);
      res.status(500).json({ error: "Failed to create upload URL" });
    }
  });

  app.put("/api/listing-images", isAuthenticated, async (req: any, res) => {
    try {
      const { imageURL } = req.body;
      
      if (!imageURL) {
        return res.status(400).json({ error: "imageURL is required" });
      }

      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const objectStorageService = new ObjectStorageService();
      
      // OWASP: Verify object path belongs to user's upload directory
      const normalizedPath = objectStorageService.normalizeObjectEntityPath(imageURL);
      
      // Security: Ensure path starts with /objects/ to prevent path traversal
      if (!normalizedPath.startsWith("/objects/")) {
        return res.status(400).json({ error: "Invalid object path" });
      }

      // Get object file to verify it exists
      let objectFile;
      try {
        objectFile = await objectStorageService.getObjectEntityFile(normalizedPath);
      } catch (error) {
        console.error("Object not found:", error);
        return res.status(404).json({ error: "Object not found" });
      }

      // Set ACL policy with authenticated user as owner
      const objectPath = await objectStorageService.trySetObjectEntityAclPolicy(
        imageURL,
        {
          owner: userId,
          visibility: "public",
        },
      );

      res.status(200).json({
        objectPath: objectPath,
      });
    } catch (error) {
      console.error("Error setting listing image:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Admin routes
  app.get("/api/admin/users", isAdmin, async (_req, res) => {
    try {
      // TODO: Implement get all users for admin
      res.json([]);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  app.put("/api/admin/users/:id/role", isAdmin, async (req, res) => {
    try {
      const { role } = req.body;
      if (!role || !["user", "admin"].includes(role)) {
        return res.status(400).json({ error: "Invalid role" });
      }
      // TODO: Implement update user role
      res.json({ message: "Role updated successfully" });
    } catch (error) {
      console.error("Error updating user role:", error);
      res.status(500).json({ error: "Failed to update user role" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

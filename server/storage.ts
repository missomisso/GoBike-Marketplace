import {
  users,
  listings,
  messages,
  conversations,
  conversationParticipants,
  notifications,
  type User,
  type UpsertUser,
  type Listing,
  type InsertListing,
  type Message,
  type InsertMessage,
  type Conversation,
  type Notification,
  type InsertNotification,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, or, inArray, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Listing operations
  getListings(filters?: {
    category?: string;
    status?: string;
    userId?: string;
  }): Promise<Listing[]>;
  getListing(id: string): Promise<Listing | undefined>;
  createListing(listing: InsertListing): Promise<Listing>;
  updateListing(
    id: string,
    listing: Partial<InsertListing>,
  ): Promise<Listing | undefined>;
  deleteListing(id: string): Promise<void>;

  // Conversation operations
  getConversation(id: string): Promise<Conversation | undefined>;
  getUserConversations(userId: string): Promise<any[]>;
  createConversation(
    listingId: string,
    participants: string[],
  ): Promise<Conversation>;
  isConversationParticipant(conversationId: string, userId: string): Promise<boolean>;
  enrichConversation(convo: Conversation, userId: string): Promise<any>;
  findConversationByListing(listingId: string, userId: string): Promise<Conversation | undefined>;

  // Message operations
  getConversationMessages(conversationId: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessagesAsRead(conversationId: string, userId: string): Promise<void>;

  // Notification operations
  getUserNotifications(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<void>;
  getUnreadNotificationCount(userId: string): Promise<number>;

  // Admin operations
  getAllUsers(options?: {
    limit?: number;
    offset?: number;
    sortBy?: "email" | "createdAt" | "role";
    sortOrder?: "asc" | "desc";
  }): Promise<User[]>;
  updateUserRole(userId: string, role: "user" | "admin"): Promise<User | undefined>;
  getAdminCount(): Promise<number>;
  getAdminStats(options?: {
    timeframe?: "7d" | "30d" | "all";
  }): Promise<{
    totalUsers: number;
    totalListings: number;
    activeListings: number;
    soldListings: number;
    totalMessages: number;
    listingsByCategory: Record<string, number>;
    listingsByStatus: Record<string, number>;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const { id, ...updateData } = userData;
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.email,
        set: {
          ...updateData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Listing operations
  async getListings(filters?: {
    category?: string;
    status?: string;
    userId?: string;
  }): Promise<Listing[]> {
    let query = db.select().from(listings);

    const conditions = [];
    if (filters?.category) {
      conditions.push(eq(listings.category, filters.category));
    }
    if (filters?.status) {
      conditions.push(eq(listings.status, filters.status as any));
    }
    if (filters?.userId) {
      conditions.push(eq(listings.userId, filters.userId));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }

    const results = await query.orderBy(desc(listings.createdAt));
    return results;
  }

  async getListing(id: string): Promise<Listing | undefined> {
    const [listing] = await db
      .select()
      .from(listings)
      .where(eq(listings.id, id));
    return listing;
  }

  async createListing(insertListing: InsertListing): Promise<Listing> {
    const [listing] = await db
      .insert(listings)
      .values(insertListing)
      .returning();
    return listing;
  }

  async updateListing(
    id: string,
    listingData: Partial<InsertListing>,
  ): Promise<Listing | undefined> {
    const [updated] = await db
      .update(listings)
      .set({
        ...listingData,
        updatedAt: new Date(),
      })
      .where(eq(listings.id, id))
      .returning();
    return updated;
  }

  async deleteListing(id: string): Promise<void> {
    await db.delete(listings).where(eq(listings.id, id));
  }

  // Conversation operations
  async getConversation(id: string): Promise<Conversation | undefined> {
    const [conversation] = await db
      .select()
      .from(conversations)
      .where(eq(conversations.id, id));
    return conversation;
  }

  async isConversationParticipant(conversationId: string, userId: string): Promise<boolean> {
    const [participant] = await db
      .select()
      .from(conversationParticipants)
      .where(
        and(
          eq(conversationParticipants.conversationId, conversationId),
          eq(conversationParticipants.userId, userId)
        )
      )
      .limit(1);
    return !!participant;
  }

  async findConversationByListing(listingId: string, userId: string): Promise<Conversation | undefined> {
    // Single join query to find conversation by listing + participant
    const result = await db
      .select({
        id: conversations.id,
        listingId: conversations.listingId,
        createdAt: conversations.createdAt,
        updatedAt: conversations.updatedAt,
      })
      .from(conversations)
      .innerJoin(
        conversationParticipants,
        eq(conversations.id, conversationParticipants.conversationId)
      )
      .where(
        and(
          eq(conversations.listingId, listingId),
          eq(conversationParticipants.userId, userId)
        )
      )
      .limit(1);

    if (result.length === 0) {
      return undefined;
    }

    return result[0] as Conversation;
  }

  async enrichConversation(convo: Conversation, userId: string): Promise<any> {
    // Reuse batched enrichment logic with single conversation for consistency
    const conversationIds = [convo.id];

    // Batch-load participants (single conversation)
    const allParticipants = await db
      .select()
      .from(conversationParticipants)
      .where(inArray(conversationParticipants.conversationId, conversationIds));

    const otherParticipantId = allParticipants.find((p) => p.userId !== userId)?.userId;

    // Batch-load user profile (single user)
    let otherParticipant = { id: "unknown", name: "Unknown User", avatar: undefined };
    if (otherParticipantId) {
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.id, otherParticipantId));
      if (user) {
        otherParticipant = {
          id: user.id,
          name: `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email || "Unknown",
          avatar: user.profileImageUrl || undefined,
        };
      }
    }

    // Batch-load listing (single listing)
    let listingTitle, listingImage;
    if (convo.listingId) {
      const [listing] = await db
        .select()
        .from(listings)
        .where(eq(listings.id, convo.listingId));
      if (listing) {
        listingTitle = listing.title;
        listingImage = listing.images?.[0];
      }
    }

    // Batch-load last message using DISTINCT ON (single conversation)
    const lastMessages = await db.execute<{
      conversation_id: string;
      content: string;
      created_at: Date;
    }>(sql`
      SELECT DISTINCT ON (conversation_id) 
        conversation_id,
        content,
        created_at
      FROM messages
      WHERE conversation_id = ANY(${sql.array(conversationIds)}::uuid[])
      ORDER BY conversation_id, created_at DESC
    `);

    const lastMsg = lastMessages.rows[0];

    return {
      ...convo,
      otherParticipant,
      listingTitle,
      listingImage,
      lastMessage: lastMsg?.content,
      lastMessageAt: lastMsg?.created_at,
    };
  }

  async getUserConversations(userId: string): Promise<any[]> {
    // Step 1: Get user's conversations
    const userParticipations = await db
      .select()
      .from(conversationParticipants)
      .where(eq(conversationParticipants.userId, userId));

    if (userParticipations.length === 0) {
      return [];
    }

    const conversationIds = userParticipations.map((p) => p.conversationId);

    const userConversations = await db
      .select()
      .from(conversations)
      .where(inArray(conversations.id, conversationIds))
      .orderBy(desc(conversations.updatedAt));

    if (userConversations.length === 0) {
      return [];
    }

    // Step 2: Batch-load all participants for these conversations
    const allParticipants = await db
      .select()
      .from(conversationParticipants)
      .where(inArray(conversationParticipants.conversationId, conversationIds));

    // Group participants by conversation and find counterparties
    const participantsByConvo = new Map<string, string>();
    for (const participant of allParticipants) {
      if (participant.userId !== userId) {
        participantsByConvo.set(participant.conversationId, participant.userId);
      }
    }

    // Step 3: Batch-load user profiles for all counterparties
    const counterpartyIds = Array.from(new Set(participantsByConvo.values()));
    const counterpartyProfiles = counterpartyIds.length > 0
      ? await db.select().from(users).where(inArray(users.id, counterpartyIds))
      : [];

    const profileMap = new Map(
      counterpartyProfiles.map((u) => [
        u.id,
        {
          id: u.id,
          name: `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.email || "Unknown",
          avatar: u.profileImageUrl || undefined,
        },
      ])
    );

    // Step 4: Batch-load listings
    const listingIds = userConversations
      .map((c) => c.listingId)
      .filter((id): id is string => id !== null);
    
    const listingData = listingIds.length > 0
      ? await db.select().from(listings).where(inArray(listings.id, listingIds))
      : [];

    const listingMap = new Map(
      listingData.map((l) => [l.id, { title: l.title, image: l.images?.[0] }])
    );

    // Step 5: Batch-load last messages using DISTINCT ON for efficiency
    const lastMessages = conversationIds.length > 0
      ? await db.execute<{
          conversation_id: string;
          content: string;
          created_at: Date;
        }>(sql`
          SELECT DISTINCT ON (conversation_id) 
            conversation_id,
            content,
            created_at
          FROM messages
          WHERE conversation_id = ANY(${sql.array(conversationIds)}::uuid[])
          ORDER BY conversation_id, created_at DESC
        `)
      : { rows: [] };

    const lastMessageMap = new Map(
      lastMessages.rows.map((msg) => [
        msg.conversation_id,
        { content: msg.content, createdAt: msg.created_at },
      ])
    );

    // Step 6: Assemble enriched DTOs
    return userConversations.map((convo) => {
      const otherParticipantId = participantsByConvo.get(convo.id);
      const otherParticipant = otherParticipantId
        ? profileMap.get(otherParticipantId) || { id: "unknown", name: "Unknown User", avatar: undefined }
        : { id: "unknown", name: "Unknown User", avatar: undefined };

      const listing = convo.listingId ? listingMap.get(convo.listingId) : undefined;
      const lastMsg = lastMessageMap.get(convo.id);

      return {
        ...convo,
        otherParticipant,
        listingTitle: listing?.title,
        listingImage: listing?.image,
        lastMessage: lastMsg?.content,
        lastMessageAt: lastMsg?.createdAt,
      };
    });
  }

  async createConversation(
    listingId: string,
    participantIds: string[],
  ): Promise<Conversation> {
    const [conversation] = await db
      .insert(conversations)
      .values({ listingId })
      .returning();

    for (const participantId of participantIds) {
      await db.insert(conversationParticipants).values({
        conversationId: conversation.id,
        userId: participantId,
      });
    }

    return conversation;
  }

  // Message operations
  async getConversationMessages(conversationId: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, conversationId))
      .orderBy(messages.createdAt);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db
      .insert(messages)
      .values(insertMessage)
      .returning();

    // Update conversation timestamp
    await db
      .update(conversations)
      .set({ updatedAt: new Date() })
      .where(eq(conversations.id, insertMessage.conversationId));

    return message;
  }

  async markMessagesAsRead(
    conversationId: string,
    userId: string,
  ): Promise<void> {
    await db
      .update(messages)
      .set({ isRead: true })
      .where(
        and(
          eq(messages.conversationId, conversationId),
          eq(messages.senderId, userId),
        ),
      );
  }

  // Notification operations
  async getUserNotifications(userId: string): Promise<Notification[]> {
    return await db
      .select()
      .from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt));
  }

  async createNotification(
    insertNotification: InsertNotification,
  ): Promise<Notification> {
    const [notification] = await db
      .insert(notifications)
      .values(insertNotification)
      .returning();
    return notification;
  }

  async markNotificationAsRead(id: string): Promise<void> {
    await db
      .update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.id, id));
  }

  async getUnreadNotificationCount(userId: string): Promise<number> {
    const result = await db
      .select()
      .from(notifications)
      .where(
        and(eq(notifications.userId, userId), eq(notifications.isRead, false)),
      );
    return result.length;
  }

  // Admin operations
  async getAllUsers(options?: {
    limit?: number;
    offset?: number;
    sortBy?: "email" | "createdAt" | "role";
    sortOrder?: "asc" | "desc";
  }): Promise<User[]> {
    let query = db.select().from(users);

    // Apply sorting
    if (options?.sortBy === "email") {
      query = query.orderBy(
        options.sortOrder === "desc" ? desc(users.email) : users.email
      ) as any;
    } else if (options?.sortBy === "role") {
      query = query.orderBy(
        options.sortOrder === "desc" ? desc(users.role) : users.role
      ) as any;
    } else {
      // Default to createdAt
      query = query.orderBy(
        options?.sortOrder === "asc" ? users.createdAt : desc(users.createdAt)
      ) as any;
    }

    // Apply pagination
    if (options?.limit) {
      query = query.limit(options.limit) as any;
    }
    if (options?.offset) {
      query = query.offset(options.offset) as any;
    }

    return await query;
  }

  async updateUserRole(
    userId: string,
    role: "user" | "admin",
  ): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ role, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async getAdminCount(): Promise<number> {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.role, "admin"));
    return result.length;
  }

  async getAdminStats(options?: {
    timeframe?: "7d" | "30d" | "all";
  }): Promise<{
    totalUsers: number;
    totalListings: number;
    activeListings: number;
    soldListings: number;
    totalMessages: number;
    listingsByCategory: Record<string, number>;
    listingsByStatus: Record<string, number>;
  }> {
    // Calculate date filter if needed
    let dateFilter: Date | undefined;
    if (options?.timeframe === "7d") {
      dateFilter = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    } else if (options?.timeframe === "30d") {
      dateFilter = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    }

    // Get total users
    const allUsers = await db.select().from(users);
    const totalUsers = dateFilter
      ? allUsers.filter((u) => u.createdAt && u.createdAt >= dateFilter).length
      : allUsers.length;

    // Get all listings
    const allListings = await db.select().from(listings);
    const filteredListings = dateFilter
      ? allListings.filter((l) => l.createdAt && l.createdAt >= dateFilter)
      : allListings;

    const totalListings = filteredListings.length;
    const activeListings = filteredListings.filter((l) => l.status === "active").length;
    const soldListings = filteredListings.filter((l) => l.status === "sold").length;

    // Get total messages
    const allMessages = await db.select().from(messages);
    const totalMessages = dateFilter
      ? allMessages.filter((m) => m.createdAt && m.createdAt >= dateFilter).length
      : allMessages.length;

    // Group by category
    const listingsByCategory: Record<string, number> = {};
    filteredListings.forEach((l) => {
      listingsByCategory[l.category] = (listingsByCategory[l.category] || 0) + 1;
    });

    // Group by status
    const listingsByStatus: Record<string, number> = {};
    filteredListings.forEach((l) => {
      listingsByStatus[l.status] = (listingsByStatus[l.status] || 0) + 1;
    });

    return {
      totalUsers,
      totalListings,
      activeListings,
      soldListings,
      totalMessages,
      listingsByCategory,
      listingsByStatus,
    };
  }
}

export const storage = new DatabaseStorage();

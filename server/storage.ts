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
import { eq, and, desc, or, inArray } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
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

  // Message operations
  getConversationMessages(conversationId: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessagesAsRead(conversationId: string, userId: string): Promise<void>;

  // Notification operations
  getUserNotifications(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<void>;
  getUnreadNotificationCount(userId: string): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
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

  async getUserConversations(userId: string): Promise<any[]> {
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

    // Enrich conversations with participant and listing data
    const enriched = await Promise.all(
      userConversations.map(async (convo) => {
        // Get all participants
        const participants = await db
          .select()
          .from(conversationParticipants)
          .where(eq(conversationParticipants.conversationId, convo.id));

        // Find other participant
        const otherParticipantId = participants.find(
          (p) => p.userId !== userId
        )?.userId;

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

        // Get listing details if available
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

        // Get last message
        const [lastMsg] = await db
          .select()
          .from(messages)
          .where(eq(messages.conversationId, convo.id))
          .orderBy(desc(messages.createdAt))
          .limit(1);

        return {
          ...convo,
          otherParticipant,
          listingTitle,
          listingImage,
          lastMessage: lastMsg?.content,
          lastMessageAt: lastMsg?.createdAt,
        };
      })
    );

    return enriched;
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
}

export const storage = new DatabaseStorage();

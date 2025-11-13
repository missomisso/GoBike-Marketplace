import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, useSearch } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Send, ArrowLeft } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

interface Conversation {
  id: string;
  listingId: string | null;
  listingTitle?: string;
  listingImage?: string;
  otherParticipant: {
    id: string;
    name: string;
    avatar?: string;
  };
  lastMessage?: string;
  lastMessageAt?: string;
  unreadCount?: number;
}

interface Message {
  id: string;
  senderId: string;
  content: string;
  createdAt: string;
  isRead: boolean;
}

export default function Messages() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const searchParams = useSearch();
  const { toast } = useToast();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageText, setMessageText] = useState("");

  // Parse query param for initial listing
  const listingIdFromQuery = new URLSearchParams(searchParams).get("listing");

  const { data: conversations, isLoading: conversationsLoading } = useQuery<Conversation[]>({
    queryKey: ["/api/conversations"],
  });

  const { data: messages, isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/conversations", selectedConversation, "messages"],
    enabled: !!selectedConversation,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async ({ conversationId, content }: { conversationId: string; content: string }) => {
      const res = await apiRequest("POST", `/api/conversations/${conversationId}/messages`, { content });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations", selectedConversation, "messages"] });
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      setMessageText("");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      });
    },
  });

  const createConversationMutation = useMutation({
    mutationFn: async (listingId: string) => {
      const res = await apiRequest("POST", "/api/conversations", { listingId });
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      setSelectedConversation(data.id);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create conversation",
        variant: "destructive",
      });
    },
  });

  // Handle initial listing from query param
  if (listingIdFromQuery && !selectedConversation && conversations) {
    const existingConvo = conversations.find((c) => c.listingId === listingIdFromQuery);
    if (existingConvo) {
      setSelectedConversation(existingConvo.id);
      window.history.replaceState({}, "", "/messages");
    } else {
      createConversationMutation.mutate(listingIdFromQuery);
      window.history.replaceState({}, "", "/messages");
    }
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || !selectedConversation) return;
    sendMessageMutation.mutate({
      conversationId: selectedConversation,
      content: messageText.trim(),
    });
  };

  const selectedConvo = conversations?.find((c) => c.id === selectedConversation);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
            {/* Conversation List */}
            <div className={`${selectedConversation ? "hidden md:block" : ""}`}>
              <Card className="h-full flex flex-col">
                <div className="p-4 border-b">
                  <h2 className="text-xl font-bold" data-testid="text-messages-title">Messages</h2>
                </div>
                <ScrollArea className="flex-1">
                  {conversationsLoading ? (
                    <div className="p-4 text-center text-muted-foreground">Loading...</div>
                  ) : !conversations || conversations.length === 0 ? (
                    <div className="p-4 text-center text-muted-foreground">
                      No conversations yet. Start messaging by clicking "Contact Seller" on a listing!
                    </div>
                  ) : (
                    conversations.map((convo) => (
                      <div
                        key={convo.id}
                        className={`p-4 border-b hover-elevate cursor-pointer ${
                          selectedConversation === convo.id ? "bg-accent" : ""
                        }`}
                        onClick={() => setSelectedConversation(convo.id)}
                        data-testid={`conversation-${convo.id}`}
                      >
                        <div className="flex gap-3">
                          <Avatar className="h-12 w-12 flex-shrink-0">
                            <AvatarImage src={convo.otherParticipant.avatar} />
                            <AvatarFallback>
                              {convo.otherParticipant.name[0]?.toUpperCase() || "?"}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-medium truncate">{convo.otherParticipant.name}</p>
                              {convo.lastMessageAt && (
                                <span className="text-xs text-muted-foreground flex-shrink-0">
                                  {new Date(convo.lastMessageAt).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                            {convo.listingTitle && (
                              <p className="text-sm text-muted-foreground truncate">{convo.listingTitle}</p>
                            )}
                            {convo.lastMessage && (
                              <p className="text-sm text-muted-foreground truncate mt-1">
                                {convo.lastMessage}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </ScrollArea>
              </Card>
            </div>

            {/* Chat Interface */}
            <div className={`md:col-span-2 ${!selectedConversation ? "hidden md:flex" : ""}`}>
              {selectedConversation && selectedConvo ? (
                <Card className="h-full flex flex-col">
                  <div className="p-4 border-b flex items-center gap-3">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="md:hidden"
                      onClick={() => setSelectedConversation(null)}
                      data-testid="button-back"
                    >
                      <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={selectedConvo.otherParticipant.avatar} />
                      <AvatarFallback>
                        {selectedConvo.otherParticipant.name[0]?.toUpperCase() || "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium" data-testid="text-chat-participant">
                        {selectedConvo.otherParticipant.name}
                      </p>
                      {selectedConvo.listingTitle && (
                        <p className="text-sm text-muted-foreground truncate">
                          {selectedConvo.listingTitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <ScrollArea className="flex-1 p-4">
                    {messagesLoading ? (
                      <div className="text-center text-muted-foreground">Loading messages...</div>
                    ) : !messages || messages.length === 0 ? (
                      <div className="text-center text-muted-foreground">
                        No messages yet. Start the conversation!
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {messages.map((msg) => {
                          const isCurrentUser = msg.senderId === user?.id;
                          return (
                            <div
                              key={msg.id}
                              className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}
                              data-testid={`message-${msg.id}`}
                            >
                              <div
                                className={`max-w-[70%] rounded-lg p-3 ${
                                  isCurrentUser
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted"
                                }`}
                              >
                                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                                <p className="text-xs opacity-70 mt-1">
                                  {new Date(msg.createdAt).toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </ScrollArea>

                  <div className="p-4 border-t">
                    <form onSubmit={handleSendMessage} className="flex gap-2">
                      <Input
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1"
                        data-testid="input-message"
                      />
                      <Button
                        type="submit"
                        size="icon"
                        disabled={!messageText.trim() || sendMessageMutation.isPending}
                        data-testid="button-send"
                      >
                        <Send className="h-5 w-5" />
                      </Button>
                    </form>
                  </div>
                </Card>
              ) : (
                <Card className="h-full hidden md:flex items-center justify-center">
                  <p className="text-muted-foreground">Select a conversation to start messaging</p>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

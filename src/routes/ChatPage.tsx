import { useState, useEffect } from "react";
import { SessionIdInput } from "@/components/SessionIdInput";
import { LanguageSelector } from "@/components/LanguageSelector";
import { AudioToggle } from "@/components/AudioToggle";
import { ChatBox } from "@/components/ChatBox";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { postChat } from "@/api/chat";
import { sessionIdSchema, messageSchema } from "@/lib/validators";
import {
  getChatHistory,
  addUserMessage,
  addAssistantMessage,
  clearChatHistory,
  getLastSessionId,
  saveLastSessionId,
  getLastLanguage,
  saveLastLanguage,
  getAudioEnabled,
  saveAudioEnabled,
} from "@/lib/storage";
import { StoredMessage } from "@/lib/storage";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

export default function ChatPage() {
  const [sessionId, setSessionId] = useState("");
  const [language, setLanguage] = useState("es");
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [messages, setMessages] = useState<StoredMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionIdError, setSessionIdError] = useState("");

  // Load last session and language on mount
  useEffect(() => {
    const lastSession = getLastSessionId();
    const lastLang = getLastLanguage();
    const lastAudio = getAudioEnabled();
    
    if (lastSession) {
      setSessionId(lastSession);
      setMessages(getChatHistory(lastSession));
    }
    if (lastLang) {
      setLanguage(lastLang);
    }
    setAudioEnabled(lastAudio);
  }, []);

  // Update messages when session ID changes
  useEffect(() => {
    if (sessionId.length >= 3) {
      setMessages(getChatHistory(sessionId));
      saveLastSessionId(sessionId);
    }
  }, [sessionId]);

  // Save language preference
  useEffect(() => {
    if (language) {
      saveLastLanguage(language);
    }
  }, [language]);

  // Save audio preference
  useEffect(() => {
    saveAudioEnabled(audioEnabled);
  }, [audioEnabled]);

  const handleSessionIdChange = (value: string) => {
    setSessionId(value);
    const validation = sessionIdSchema.safeParse(value);
    if (!validation.success && value.length > 0) {
      setSessionIdError(validation.error.errors[0].message);
    } else {
      setSessionIdError("");
    }
  };

  const handleSendMessage = async (message: string) => {
    // Validate
    const sessionValidation = sessionIdSchema.safeParse(sessionId);
    const messageValidation = messageSchema.safeParse(message);

    if (!sessionValidation.success) {
      toast.error(sessionValidation.error.errors[0].message);
      return;
    }

    if (!messageValidation.success) {
      toast.error(messageValidation.error.errors[0].message);
      return;
    }

    setIsLoading(true);

    // Add user message to UI
    const updatedMessages = addUserMessage(sessionId, message);
    setMessages(updatedMessages);

    try {
      const response = await postChat({
        session_id: sessionId,
        message,
        language: language || null,
        audio_response: audioEnabled,
      });

      // Add assistant response
      const finalMessages = addAssistantMessage(sessionId, response);
      setMessages(finalMessages);
      
      toast.success("Response received");
    } catch (error) {
      // Error is handled by interceptor
      console.error("Chat error:", error);
      
      // Remove the user message that failed
      const history = getChatHistory(sessionId);
      const revertedHistory = history.slice(0, -1);
      setMessages(revertedHistory);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (sessionId) {
      clearChatHistory(sessionId);
      setMessages([]);
      toast.success("Chat history cleared");
    }
  };

  const isSessionValid = sessionId.length >= 3 && !sessionIdError;

  return (
    <div className="container mx-auto max-w-6xl p-4 h-screen flex flex-col">
      <div className="mb-4">
        <h1 className="text-3xl font-bold mb-2">Chat</h1>
        <p className="text-muted-foreground">
          Conversational AI assistant with multi-turn memory
        </p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4 min-h-0">
        {/* Sidebar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <SessionIdInput
              value={sessionId}
              onChange={handleSessionIdChange}
              error={sessionIdError}
            />
            <LanguageSelector value={language} onChange={setLanguage} />
            <AudioToggle value={audioEnabled} onChange={setAudioEnabled} />
            <Button
              variant="destructive"
              onClick={handleClearChat}
              disabled={!sessionId || messages.length === 0}
              className="w-full"
              size="sm"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear Chat
            </Button>
            <div className="pt-4 border-t">
              <p className="text-xs text-muted-foreground">
                Session, language, and audio are automatically saved
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Chat area */}
        <Card className="lg:col-span-3 flex flex-col min-h-0">
          <CardHeader className="border-b">
            <CardTitle>Conversation</CardTitle>
            {sessionId && (
              <p className="text-sm text-muted-foreground">
                Session: {sessionId}
              </p>
            )}
          </CardHeader>
          <CardContent className="flex-1 p-0 min-h-0">
            <ChatBox
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              disabled={!isSessionValid}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

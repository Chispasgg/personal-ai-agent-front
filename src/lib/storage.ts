import { ChatResponse } from "@/api/types";

export interface StoredMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  turnNumber?: number;
  soundFileBase64?: string;
}

const CHAT_HISTORY_PREFIX = "chat:";
const LAST_SESSION_KEY = "last_session_id";
const LAST_LANGUAGE_KEY = "last_language";
const AUDIO_ENABLED_KEY = "audio_enabled";

export const getChatHistory = (sessionId: string): StoredMessage[] => {
  const key = `${CHAT_HISTORY_PREFIX}${sessionId}`;
  const stored = localStorage.getItem(key);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
};

export const saveChatHistory = (
  sessionId: string,
  messages: StoredMessage[]
): void => {
  const key = `${CHAT_HISTORY_PREFIX}${sessionId}`;
  localStorage.setItem(key, JSON.stringify(messages));
};

export const addUserMessage = (
  sessionId: string,
  message: string
): StoredMessage[] => {
  const history = getChatHistory(sessionId);
  const newMessage: StoredMessage = {
    role: "user",
    content: message,
    timestamp: Date.now(),
  };
  const updated = [...history, newMessage];
  saveChatHistory(sessionId, updated);
  return updated;
};

export const addAssistantMessage = (
  sessionId: string,
  response: ChatResponse
): StoredMessage[] => {
  const history = getChatHistory(sessionId);
  const newMessage: StoredMessage = {
    role: "assistant",
    content: response.reply,
    timestamp: Date.now(),
    turnNumber: response.turn_number,
    soundFileBase64: response.sound_file_base64,
  };
  const updated = [...history, newMessage];
  saveChatHistory(sessionId, updated);
  return updated;
};

export const clearChatHistory = (sessionId: string): void => {
  const key = `${CHAT_HISTORY_PREFIX}${sessionId}`;
  localStorage.removeItem(key);
};

export const getLastSessionId = (): string | null => {
  return localStorage.getItem(LAST_SESSION_KEY);
};

export const saveLastSessionId = (sessionId: string): void => {
  localStorage.setItem(LAST_SESSION_KEY, sessionId);
};

export const getLastLanguage = (): string | null => {
  return localStorage.getItem(LAST_LANGUAGE_KEY);
};

export const saveLastLanguage = (language: string): void => {
  localStorage.setItem(LAST_LANGUAGE_KEY, language);
};

export const getAudioEnabled = (): boolean => {
  const stored = localStorage.getItem(AUDIO_ENABLED_KEY);
  if (stored === null) return false; // default to false
  return stored === "true";
};

export const saveAudioEnabled = (enabled: boolean): void => {
  localStorage.setItem(AUDIO_ENABLED_KEY, enabled.toString());
};

import { z } from "zod";

export const sessionIdSchema = z
  .string()
  .min(3, "Session ID must be at least 3 characters")
  .max(100, "Session ID must be less than 100 characters");

export const messageSchema = z
  .string()
  .min(1, "Message cannot be empty")
  .max(5000, "Message is too long");

export const apiKeySchema = z
  .string()
  .min(1, "API key is required");

export const chatRequestSchema = z.object({
  session_id: sessionIdSchema,
  message: messageSchema,
  language: z.string().nullable().optional(),
  audio_response: z.boolean().optional(),
});

export type ChatRequestValidated = z.infer<typeof chatRequestSchema>;

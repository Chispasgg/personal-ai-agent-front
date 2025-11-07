// Types derived from OpenAPI spec

export interface ChatRequest {
  session_id: string;
  message: string;
  language?: string | null;
  audio_response?: boolean;
}

export interface ExtractedData {
  order_id?: string | null;
  category?: "shipping" | "billing" | "technical" | "other" | null;
  description?: string | null;
  urgency?: "low" | "medium" | "high" | null;
}

export interface ChatResponse {
  reply: string;
  language: "es" | "en";
  sentiment: "negative" | "neutral" | "positive";
  extracted: ExtractedData;
  missing_fields?: string[];
  summary_ready?: boolean;
  summary?: string | null;
  session_id: string;
  turn_number: number;
  sound_file_base64?: string;
}

export interface IngestRequest {
  kb_path?: string;
}

export interface IngestResponse {
  status: string;
  message: string;
}

export interface HealthResponse {
  status?: string;
  version: string;
}

export interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface HTTPValidationError {
  detail?: ValidationError[];
}

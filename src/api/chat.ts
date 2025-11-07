import { apiClient } from "./client";
import {
  ChatRequest,
  ChatResponse,
  IngestRequest,
  IngestResponse,
  HealthResponse,
} from "./types";

export const postChat = async (request: ChatRequest): Promise<ChatResponse> => {
  const response = await apiClient.post<ChatResponse>("/api/v1/chat/", request);
  return response.data;
};

export const triggerIngest = async (
  request: IngestRequest,
  apiKey: string
): Promise<IngestResponse> => {
  const response = await apiClient.post<IngestResponse>(
    "/api/v1/admin/ingest",
    request,
    {
      headers: {
        "X-API-Key": apiKey,
      },
    }
  );
  return response.data;
};

export const getSession = async (
  sessionId: string,
  apiKey: string
): Promise<any> => {
  const response = await apiClient.get(`/api/v1/admin/session/${sessionId}`, {
    headers: {
      "X-API-Key": apiKey,
    },
  });
  return response.data;
};

export const getHealth = async (): Promise<HealthResponse> => {
  const response = await apiClient.get<HealthResponse>("/api/health/");
  return response.data;
};

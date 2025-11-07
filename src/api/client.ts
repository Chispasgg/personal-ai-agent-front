import axios, { AxiosError } from "axios";
import apiConfig from "@/config/apiConfig.json";
import { toast } from "sonner";

// Create axios instance with config
export const apiClient = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: apiConfig.timeoutMs,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data as any;

      if (status === 422) {
        // Validation error
        const detail = data?.detail;
        if (Array.isArray(detail)) {
          const messages = detail.map((err: any) => err.msg).join(", ");
          toast.error(`Validation error: ${messages}`);
        } else {
          toast.error("Validation error. Please check your input.");
        }
      } else if (status === 404) {
        toast.error("Resource not found");
      } else if (status === 401 || status === 403) {
        toast.error("Unauthorized. Please check your API key.");
      } else if (status >= 500) {
        toast.error("Server error. Please try again later.");
      } else {
        toast.error(data?.message || "An error occurred");
      }
    } else if (error.request) {
      // Network error
      toast.error("Network error. Please check your connection.");
    } else {
      toast.error("An unexpected error occurred");
    }

    return Promise.reject(error);
  }
);

"use client";

import { toast } from "sonner";
import { logger } from "@/lib/logger";

type ApiResponse<T = any> = {
  success: boolean;
  message: string;
  data?: T;
};

interface ApiRequestOptions extends Omit<RequestInit, "body" | "method"> {
  body?: any; // DTO object
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  successMessage?: string;
  errorMessage?: string;
  auth?: boolean; // include auth header automatically
}

export async function apiRequest<T>(
  url: string,
  options: ApiRequestOptions = {},
): Promise<T | null> {
  const method = options.method?.toUpperCase() || "GET";

  try {
    // GET/DELETE query params
    if ((method === "GET" || method === "DELETE") && options.body) {
      const query = new URLSearchParams(options.body).toString();
      url += `?${query}`;
    }

    const fetchOptions: RequestInit = {
      ...options,
      method,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      credentials: "include",
      body:
        method !== "GET" && method !== "DELETE" && options.body
          ? JSON.stringify(options.body)
          : undefined,
    };

    // Optionally attach auth token
    if (options.auth) {
      const token = localStorage.getItem("token"); // or cookie/session
      if (token) {
        (fetchOptions.headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
      }
    }

    // Log request
    logger.info({ method, url, body: options.body }, "API Request");

    const res = await fetch(url, fetchOptions);

    let json: ApiResponse<T> | null = null;
    try {
      json = await res.json();
    } catch {
      toast.error("Server returned invalid response");
      logger.error({ method, url }, "Invalid JSON response");
      return null;
    }

    // Log response
    logger.info({ method, url, status: res.status, success: json?.success }, "API Response");

    if (res.ok && json?.success) {
      toast.success(options.successMessage || json.message || "Success");
      return json.data ?? ({} as T);
    } else {
      toast.error(options.errorMessage || json?.message || "Something went wrong");
      return null;
    }
  } catch (err: any) {
    logger.error({ method, url, error: err }, "API Error");
    toast.error("Network error. Please try again.");
    return null;
  }
}

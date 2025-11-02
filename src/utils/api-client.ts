import { toast } from "sonner";

export async function apiRequest<T>(
  url: string,
  {
    method = "GET",
    data,
    successMessage,
    errorMessage,
  }: {
    method?: string;
    data?: any;
    successMessage?: string;
    errorMessage?: string;
  } = {},
): Promise<T | null> {
  console.log(`[API] ${method} ${url}`, data ? { data } : "");

  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: data ? JSON.stringify(data) : undefined,
    });

    const json = await res.json();

    if (!res.ok) {
      toast.error(errorMessage || json.message || "Request failed");
      return null;
    }

    if (json.success && successMessage) toast.success(successMessage);

    return json.data;
  } catch (err: any) {
    console.error("[API ERROR]", err);
    toast.error("Network error");
    return null;
  }
}

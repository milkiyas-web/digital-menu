import { clientEnv } from "@/lib/env/client";

function buildBaseUrl() {
  if (typeof window !== "undefined") {
    return "";
  }

  return clientEnv.NEXT_PUBLIC_APP_URL;
}

export async function requestJson<T extends { success: boolean; message: string }>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const url = typeof window === "undefined" ? new URL(path, buildBaseUrl()).toString() : path;

  const response = await fetch(url, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
    },
    cache: init?.cache ?? "no-store",
  });

  const body = (await response.json()) as T;

  if (!response.ok) {
    throw new Error(body.message || "Request failed");
  }

  return body;
}

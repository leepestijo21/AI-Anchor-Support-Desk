import type { LookupRequest, LookupResponse } from "./types";

async function readJson<T>(response: Response): Promise<T> {
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      body && typeof body.error === "string"
        ? body.error
        : `Request failed with HTTP ${response.status}`;
    throw new Error(message);
  }

  return body as T;
}

export async function lookupSupportCase(
  payload: LookupRequest
): Promise<LookupResponse> {
  const response = await fetch("/api/support/lookup", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });

  return readJson<LookupResponse>(response);
}

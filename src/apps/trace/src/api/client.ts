const baseUrl = `${import.meta.env.VITE_GATEWAY_URL ?? 'http://localhost:5000'}/srv-trace`

/** Tiny fetch wrapper for the Trace API behind the gateway. Not called at startup. */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`, init)
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`)
  }
  return (await response.json()) as T
}

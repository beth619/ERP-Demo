// Read the backend base URL from Vite env, fall back to localhost, and strip trailing slashes.
const rawBaseUrl = (import.meta.env.VITE_API_URL as string | undefined)?.trim()
const BASE_URL = (rawBaseUrl || 'http://localhost:4000').replace(/\/+$/, '')

const TOKEN_KEY = 'erp_token'

// Read the saved JWT from localStorage.
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

// Save the JWT to localStorage after signing in.
export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

// Remove the saved JWT from localStorage on sign-out or 401 responses.
export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

// Error thrown for failed HTTP responses (with status code) or network errors (status 0).
export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

// Send an HTTP request to the backend API and return parsed JSON typed as T.
async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const headers: Record<string, string> = {}

  // Only set JSON content type when sending a request body.
  const hasBody = body !== undefined
  if (hasBody) {
    headers['Content-Type'] = 'application/json'
  }

  // Attach the bearer token if one is stored.
  const token = getToken()
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  let res: Response
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: hasBody ? JSON.stringify(body) : undefined,
    })
  } catch {
    // Network failure (for example, backend server is offline).
    throw new ApiError('Cannot reach the server. Is the backend running?', 0)
  }

  // Parse JSON safely so empty or non-JSON responses never crash the caller.
  const data: unknown = await res.json().catch(() => null)

  if (!res.ok) {
    // Clear invalid or expired credentials before throwing on 401.
    if (res.status === 401) {
      clearToken()
    }

    const serverMessage =
      data !== null &&
      typeof data === 'object' &&
      'error' in data &&
      typeof (data as { error: unknown }).error === 'string' &&
      (data as { error: string }).error.length > 0
        ? (data as { error: string }).error
        : `Request failed (${res.status})`

    throw new ApiError(serverMessage, res.status)
  }

  return data as T
}

// Public API client methods wrapping the internal request helper.
export const api = {
  get<T>(path: string): Promise<T> {
    return request<T>('GET', path)
  },
  post<T>(path: string, body?: unknown): Promise<T> {
    return request<T>('POST', path, body)
  },
  patch<T>(path: string, body?: unknown): Promise<T> {
    return request<T>('PATCH', path, body)
  },
}

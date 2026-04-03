/**
 * Octorate API client.
 * Handles OAuth 2.0 token management (client_credentials) and all API calls.
 * Server-side only — never import this from client components.
 */

import {
  type OctorateTokenResponse,
  type OctorateAvailabilityResponse,
  type OctorateReservationPayload,
  type OctorateReservationResponse,
  type OctorateRoom,
  type OctorateApiError,
} from '@/types/octorate';
import { mockAvailability, mockRooms, mockReservation } from '@/lib/mock-data';

const BASE_URL = process.env.OCTORATE_BASE_URL ?? 'https://api.octorate.com';
const USE_MOCK = process.env.USE_MOCK === 'true';

// ─── Token Cache ─────────────────────────────────────────────────────────────
// In-memory cache — valid for a single server process lifetime.
// For multi-instance deploys, replace with Redis / Vercel KV.

interface TokenCache {
  accessToken: string;
  expiresAt: number;
}

let tokenCache: TokenCache | null = null;

/** Fetches a fresh OAuth 2.0 token using client_credentials flow. */
async function fetchToken(): Promise<string> {
  const res = await fetch(`${BASE_URL}/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: process.env.OCTORATE_CLIENT_ID ?? '',
      client_secret: process.env.OCTORATE_CLIENT_SECRET ?? '',
    }),
    // Next.js fetch — no-store: token must always be fresh
    cache: 'no-store',
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Octorate OAuth failed (${res.status}): ${err}`);
  }

  const data: OctorateTokenResponse = await res.json();
  return data.access_token;
}

/**
 * Returns a valid access token, refreshing from Octorate if expired.
 * Caches the token for (expires_in - 60s) to avoid edge-case expiry.
 */
async function getAccessToken(): Promise<string> {
  const now = Date.now();
  if (tokenCache && tokenCache.expiresAt > now) {
    return tokenCache.accessToken;
  }

  const accessToken = await fetchToken();
  // Octorate tokens typically last 3600s; we subtract 60s as safety margin
  tokenCache = { accessToken, expiresAt: now + (3600 - 60) * 1000 };
  return accessToken;
}

// ─── Base fetch wrapper ───────────────────────────────────────────────────────

interface FetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: unknown;
  /** Next.js fetch cache options */
  nextOptions?: RequestInit['next'];
}

async function octorateRequest<T>(
  path: string,
  { method = 'GET', body, nextOptions }: FetchOptions = {},
): Promise<T> {
  const token = await getAccessToken();

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    next: nextOptions,
    cache: nextOptions ? undefined : 'no-store',
  });

  if (!res.ok) {
    let errorPayload: OctorateApiError = { code: String(res.status), message: res.statusText };
    try { errorPayload = await res.json(); } catch { /* ignore parse error */ }
    throw new OctorateError(errorPayload.message, res.status, errorPayload.code);
  }

  return res.json() as Promise<T>;
}

// ─── Custom Error ─────────────────────────────────────────────────────────────

export class OctorateError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
    public readonly code?: string,
  ) {
    super(message);
    this.name = 'OctorateError';
  }
}

// ─── API Methods ──────────────────────────────────────────────────────────────

/**
 * Check real-time availability for a property in a date range.
 * Uses the ARI check endpoint to prevent overbooking.
 *
 * @param propertyId  Octorate internal property ID
 * @param checkIn     ISO date "YYYY-MM-DD"
 * @param checkOut    ISO date "YYYY-MM-DD"
 * @param portalId    Your registered portal ID
 */
export async function getAvailability(
  propertyId: string,
  checkIn: string,
  checkOut: string,
  portalId: string,
): Promise<OctorateAvailabilityResponse> {
  if (USE_MOCK) return mockAvailability(checkIn, checkOut);

  return octorateRequest<OctorateAvailabilityResponse>(
    `/connect/rest/ari/availability?propertyId=${propertyId}&checkIn=${checkIn}&checkOut=${checkOut}&portalId=${portalId}`,
    { nextOptions: { revalidate: 0 } },
  );
}

/**
 * Fetch room/product details for a property.
 * Response is cached for 5 minutes — room details rarely change.
 */
export async function getRooms(propertyId: string): Promise<OctorateRoom[]> {
  if (USE_MOCK) return mockRooms();

  return octorateRequest<OctorateRoom[]>(
    `/connect/rest/properties/${propertyId}/rooms`,
    { nextOptions: { revalidate: 300 } },
  );
}

/**
 * Validates that a specific room/rate is still bookable before creating
 * the reservation. Octorate mandates this call to prevent overbooking.
 */
export async function checkAvailabilityPreBook(
  propertyId: string,
  portalId: string,
  roomId: number,
  checkIn: string,
  checkOut: string,
): Promise<{ available: boolean; reason?: string }> {
  if (USE_MOCK) return { available: true };

  try {
    await octorateRequest(
      `/connect/rest/ari/check?propertyId=${propertyId}&portalId=${portalId}&roomId=${roomId}&checkIn=${checkIn}&checkOut=${checkOut}`,
      { nextOptions: { revalidate: 0 } },
    );
    return { available: true };
  } catch (err) {
    if (err instanceof OctorateError) {
      return { available: false, reason: err.message };
    }
    throw err;
  }
}

/**
 * Creates a reservation in Octorate.
 * Always call checkAvailabilityPreBook first.
 */
export async function createReservation(
  payload: OctorateReservationPayload,
): Promise<OctorateReservationResponse> {
  if (USE_MOCK) return mockReservation(payload);

  return octorateRequest<OctorateReservationResponse>(
    '/connect/rest/reservations',
    { method: 'POST', body: payload },
  );
}

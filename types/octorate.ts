/**
 * TypeScript types for Octorate API responses.
 * Based on Octorate Connect API documentation.
 */

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface OctorateTokenResponse {
  access_token: string;
  token_type: 'Bearer';
  expires_in: number;
  scope?: string;
}

// ─── Availability & Rates ────────────────────────────────────────────────────

export interface OctorateAvailabilityDay {
  availability: number;
  closeToArrival: boolean;
  closeToDeparture: boolean;
  cutOffDays: number;
  days: string[];           // ISO date strings "YYYY-MM-DD"
  maxStay: number;
  minStay: number;
  price: number;
  stopSells: boolean;
}

export interface OctorateRoomAvailability {
  id: number;
  name: string;
  days: OctorateAvailabilityDay[];
}

export interface OctorateAvailabilityResponse {
  data: OctorateRoomAvailability[];
}

// ─── Room / Product ──────────────────────────────────────────────────────────

export interface OctorateRoomImage {
  url: string;
  caption?: string;
  order: number;
}

export interface OctorateRoom {
  id: number;
  name: string;
  description?: string;
  maxOccupancy: number;
  images: OctorateRoomImage[];
  amenities?: string[];
  size?: number;            // sqm
}

// ─── Rate Plan ───────────────────────────────────────────────────────────────

export interface OctorateRate {
  id: number;
  name: string;
  roomId: number;
  pricePerNight: number;
  totalPrice: number;
  cancellationPolicy?: string;
  mealPlan?: 'RO' | 'BB' | 'HB' | 'FB' | 'AI';
}

// ─── Reservation ─────────────────────────────────────────────────────────────

export interface OctorateGuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface OctorateReservationPayload {
  portalId: string | number;
  propertyId: string | number;
  roomId: number;
  rateId?: number;
  checkIn: string;          // "YYYY-MM-DD"
  checkOut: string;         // "YYYY-MM-DD"
  guests: number;
  totalPrice: number;
  currency: string;
  guest: OctorateGuestDetails;
  externalRef?: string;     // your booking ID for reconciliation
}

export interface OctorateReservationResponse {
  id: number | string;
  confirmationCode: string;
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED';
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  currency: string;
  createdAt: string;
}

// ─── Errors ──────────────────────────────────────────────────────────────────

export interface OctorateApiError {
  code: string;
  message: string;
  details?: unknown;
}

// ─── Internal app types ──────────────────────────────────────────────────────

/** Enriched room available for booking, computed from rooms + availability */
export interface AvailableRoom {
  id: number;
  name: string;
  description: string;
  maxOccupancy: number;
  images: OctorateRoomImage[];
  amenities: string[];
  size?: number;
  pricePerNight: number;
  totalPrice: number;
  nights: number;
  minStay: number;
  cancellationPolicy: string;
  mealPlan?: string;
}

/** Booking state passed between pages via URL search params + sessionStorage */
export interface BookingState {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: number;
  rateId?: number;
  roomName: string;
  pricePerNight: number;
  totalPrice: number;
  nights: number;
}

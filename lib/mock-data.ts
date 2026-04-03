/**
 * Realistic mock data for Octorate API responses.
 * Active when USE_MOCK=true in .env.local
 */

import { differenceInDays, eachDayOfInterval, parseISO, format } from 'date-fns';
import type {
  OctorateAvailabilityResponse,
  OctorateRoom,
  OctorateReservationPayload,
  OctorateReservationResponse,
} from '@/types/octorate';

export function mockAvailability(checkIn: string, checkOut: string): OctorateAvailabilityResponse {
  const days = eachDayOfInterval({
    start: parseISO(checkIn),
    end: parseISO(checkOut),
  }).map((d) => format(d, 'yyyy-MM-dd'));

  return {
    data: [
      {
        id: 101,
        name: 'Camera Doppia Standard',
        days: [
          {
            availability: 2,
            closeToArrival: false,
            closeToDeparture: false,
            cutOffDays: 0,
            days,
            maxStay: 14,
            minStay: 1,
            price: 95.0,
            stopSells: false,
          },
        ],
      },
      {
        id: 102,
        name: 'Camera Doppia Superior',
        days: [
          {
            availability: 1,
            closeToArrival: false,
            closeToDeparture: false,
            cutOffDays: 0,
            days,
            maxStay: 14,
            minStay: 2,
            price: 130.0,
            stopSells: false,
          },
        ],
      },
      {
        id: 103,
        name: 'Suite Deluxe',
        days: [
          {
            availability: 1,
            closeToArrival: false,
            closeToDeparture: false,
            cutOffDays: 0,
            days,
            maxStay: 7,
            minStay: 2,
            price: 220.0,
            stopSells: false,
          },
        ],
      },
      {
        // Fully booked room — to test unavailable state
        id: 104,
        name: 'Camera Singola',
        days: [
          {
            availability: 0,
            closeToArrival: false,
            closeToDeparture: false,
            cutOffDays: 0,
            days,
            maxStay: 14,
            minStay: 1,
            price: 65.0,
            stopSells: true,
          },
        ],
      },
    ],
  };
}

export function mockRooms(): OctorateRoom[] {
  return [
    {
      id: 101,
      name: 'Camera Doppia Standard',
      description: 'Spaziosa camera doppia con vista sul cortile interno. Dotata di TV, aria condizionata, minibar e bagno privato con doccia.',
      maxOccupancy: 2,
      size: 22,
      amenities: ['Wi-Fi gratuito', 'TV LCD', 'Aria condizionata', 'Minibar', 'Cassaforte', 'Asciugacapelli'],
      images: [
        { url: 'https://picsum.photos/seed/room101a/800/500', caption: 'Camera', order: 0 },
        { url: 'https://picsum.photos/seed/room101b/800/500', caption: 'Bagno', order: 1 },
      ],
    },
    {
      id: 102,
      name: 'Camera Doppia Superior',
      description: 'Camera superior con vista panoramica sulla città. Arredata con cura, offre massima comodità per soggiorni di lavoro o piacere.',
      maxOccupancy: 2,
      size: 28,
      amenities: ['Wi-Fi gratuito', 'TV LCD', 'Aria condizionata', 'Minibar', 'Cassaforte', 'Accappatoio', 'Vista città'],
      images: [
        { url: 'https://picsum.photos/seed/room102a/800/500', caption: 'Camera', order: 0 },
        { url: 'https://picsum.photos/seed/room102b/800/500', caption: 'Vista', order: 1 },
      ],
    },
    {
      id: 103,
      name: 'Suite Deluxe',
      description: 'Suite di lusso con soggiorno separato, vasca idromassaggio e vista esclusiva. L\'esperienza più esclusiva della struttura.',
      maxOccupancy: 3,
      size: 55,
      amenities: ['Wi-Fi gratuito', 'TV LCD 55"', 'Aria condizionata', 'Minibar premium', 'Cassaforte', 'Accappatoio & ciabatte', 'Vasca idromassaggio', 'Vista panoramica'],
      images: [
        { url: 'https://picsum.photos/seed/room103a/800/500', caption: 'Suite', order: 0 },
        { url: 'https://picsum.photos/seed/room103b/800/500', caption: 'Bagno', order: 1 },
        { url: 'https://picsum.photos/seed/room103c/800/500', caption: 'Soggiorno', order: 2 },
      ],
    },
    {
      id: 104,
      name: 'Camera Singola',
      description: 'Camera singola accogliente, ideale per viaggiatori solitari. Compatta ma dotata di tutti i comfort essenziali.',
      maxOccupancy: 1,
      size: 15,
      amenities: ['Wi-Fi gratuito', 'TV LCD', 'Aria condizionata', 'Scrivania'],
      images: [
        { url: 'https://picsum.photos/seed/room104a/800/500', caption: 'Camera', order: 0 },
      ],
    },
  ];
}

export function mockReservation(
  payload: OctorateReservationPayload,
): OctorateReservationResponse {
  return {
    id: Math.floor(Math.random() * 900000) + 100000,
    confirmationCode: `OCT-${Date.now().toString(36).toUpperCase()}`,
    status: 'CONFIRMED',
    checkIn: payload.checkIn,
    checkOut: payload.checkOut,
    totalPrice: payload.totalPrice,
    currency: payload.currency,
    createdAt: new Date().toISOString(),
  };
}

/** Returns number of nights between two ISO date strings */
export function calcNights(checkIn: string, checkOut: string): number {
  return differenceInDays(parseISO(checkOut), parseISO(checkIn));
}

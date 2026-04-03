import { NextRequest, NextResponse } from 'next/server';
import { getAvailability, getRooms, OctorateError } from '@/lib/octorate';
import { calcNights } from '@/lib/mock-data';
import type { AvailableRoom } from '@/types/octorate';
import propertyConfig from '@/config/property';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const checkIn  = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const guests   = parseInt(searchParams.get('guests') ?? '1', 10);

  if (!checkIn || !checkOut) {
    return NextResponse.json({ error: 'checkIn e checkOut sono richiesti' }, { status: 400 });
  }

  const nights = calcNights(checkIn, checkOut);
  if (nights < 1 || nights > 30) {
    return NextResponse.json({ error: 'Range date non valido (1–30 notti)' }, { status: 400 });
  }

  try {
    const [availRes, rooms] = await Promise.all([
      getAvailability(
        propertyConfig.octoratePropertyId,
        checkIn,
        checkOut,
        propertyConfig.octoratePortalId,
      ),
      getRooms(propertyConfig.octoratePropertyId),
    ]);

    const roomMap = new Map(rooms.map((r) => [r.id, r]));

    const available: AvailableRoom[] = availRes.data
      .filter((ar) => {
        const day = ar.days[0];
        return (
          day &&
          day.availability > 0 &&
          !day.stopSells &&
          !day.closeToArrival &&
          nights >= day.minStay &&
          nights <= day.maxStay
        );
      })
      .filter((ar) => {
        const room = roomMap.get(ar.id);
        return room && room.maxOccupancy >= guests;
      })
      .map((ar): AvailableRoom => {
        const room = roomMap.get(ar.id)!;
        const day  = ar.days[0]!;
        return {
          id:                 room.id,
          name:               room.name,
          description:        room.description ?? '',
          maxOccupancy:       room.maxOccupancy,
          images:             room.images,
          amenities:          room.amenities ?? [],
          size:               room.size,
          pricePerNight:      day.price,
          totalPrice:         day.price * nights,
          nights,
          minStay:            day.minStay,
          cancellationPolicy: 'Cancellazione gratuita fino a 48h prima del check-in',
        };
      });

    return NextResponse.json({ data: available, checkIn, checkOut, nights, guests });
  } catch (err) {
    if (err instanceof OctorateError) {
      return NextResponse.json({ error: err.message }, { status: err.statusCode });
    }
    console.error('[availability] Unexpected error:', err);
    return NextResponse.json({ error: 'Errore interno' }, { status: 500 });
  }
}

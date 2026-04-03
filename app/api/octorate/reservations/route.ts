import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { checkAvailabilityPreBook, createReservation, OctorateError } from '@/lib/octorate';
import { generateExternalRef } from '@/lib/utils';
import propertyConfig from '@/config/property';

export const runtime = 'nodejs';

const ReservationSchema = z.object({
  checkIn:    z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  checkOut:   z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  roomId:     z.number().int().positive(),
  guests:     z.number().int().min(1).max(10),
  totalPrice: z.number().positive(),
  firstName:  z.string().min(1).max(100),
  lastName:   z.string().min(1).max(100),
  email:      z.string().email(),
  phone:      z.string().min(6).max(30),
  notes:      z.string().max(500).optional(),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try { body = await req.json(); }
  catch { return NextResponse.json({ error: 'Body JSON non valido' }, { status: 400 }); }

  const parsed = ReservationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Dati non validi', details: parsed.error.flatten() },
      { status: 422 },
    );
  }

  const d = parsed.data;

  const preCheck = await checkAvailabilityPreBook(
    propertyConfig.octoratePropertyId,
    propertyConfig.octoratePortalId,
    d.roomId,
    d.checkIn,
    d.checkOut,
  );
  if (!preCheck.available) {
    return NextResponse.json(
      { error: 'Camera non più disponibile', reason: preCheck.reason },
      { status: 409 },
    );
  }

  try {
    const reservation = await createReservation({
      portalId:    propertyConfig.octoratePortalId,
      propertyId:  propertyConfig.octoratePropertyId,
      roomId:      d.roomId,
      checkIn:     d.checkIn,
      checkOut:    d.checkOut,
      guests:      d.guests,
      totalPrice:  d.totalPrice,
      currency:    propertyConfig.currency,
      externalRef: generateExternalRef(),
      guest: {
        firstName: d.firstName,
        lastName:  d.lastName,
        email:     d.email,
        phone:     d.phone,
        notes:     d.notes,
      },
    });
    return NextResponse.json({ data: reservation }, { status: 201 });
  } catch (err) {
    if (err instanceof OctorateError) {
      return NextResponse.json({ error: err.message }, { status: err.statusCode });
    }
    console.error('[reservations] Unexpected error:', err);
    return NextResponse.json({ error: 'Errore creazione prenotazione' }, { status: 500 });
  }
}

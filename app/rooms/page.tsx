import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { calcNights } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';
import RoomCard from '@/components/RoomCard';
import type { AvailableRoom } from '@/types/octorate';

interface Props {
  searchParams: { checkIn?: string; checkOut?: string; guests?: string };
}

async function fetchRooms(checkIn: string, checkOut: string, guests: string) {
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
  const res = await fetch(
    `${base}/api/octorate/availability?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`,
    { cache: 'no-store' },
  );
  if (!res.ok) throw new Error('Fetch failed');
  return res.json() as Promise<{ data: AvailableRoom[]; nights: number }>;
}

export default async function RoomsPage({ searchParams }: Props) {
  const { checkIn, checkOut, guests = '1' } = searchParams;
  if (!checkIn || !checkOut) notFound();

  const nights = calcNights(checkIn, checkOut);

  return (
    <div className="mx-auto max-w-[var(--content-default)] px-4 py-10 sm:px-8">
      <div className="mb-8">
        <h1 className="font-display text-[var(--text-xl)]">Disponibilità</h1>
        <p className="mt-1 text-sm text-gray-500">
          {formatDate(checkIn)} → {formatDate(checkOut)} · {nights} {nights === 1 ? 'notte' : 'notti'} · {guests} {Number(guests) === 1 ? 'ospite' : 'ospiti'}
        </p>
        <a href="/" className="mt-1 inline-block text-sm text-[var(--color-brand)] hover:underline">← Modifica ricerca</a>
      </div>
      <Suspense fallback={<RoomsSkeleton />}>
        <RoomsResult checkIn={checkIn} checkOut={checkOut} guests={guests} nights={nights} />
      </Suspense>
    </div>
  );
}

async function RoomsResult({ checkIn, checkOut, guests, nights }: {
  checkIn: string; checkOut: string; guests: string; nights: number;
}) {
  let rooms: AvailableRoom[] = [];
  try {
    const res = await fetchRooms(checkIn, checkOut, guests);
    rooms = res.data;
  } catch {
    return (
      <div className="rounded-[var(--radius-lg)] border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        Errore nel recupero delle disponibilità. Riprova o contattaci direttamente.
      </div>
    );
  }

  if (rooms.length === 0) {
    return (
      <div className="py-16 text-center text-gray-500">
        <p className="text-4xl mb-4">😔</p>
        <p className="font-medium text-gray-700">Nessuna camera disponibile</p>
        <p className="mt-1 text-sm">Prova con date o numero ospiti diversi.</p>
        <a href="/" className="mt-4 inline-block text-sm font-medium text-[var(--color-brand)] hover:underline">← Modifica ricerca</a>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {rooms.map((room) => (
        <RoomCard key={room.id} room={room} checkIn={checkIn} checkOut={checkOut} guests={Number(guests)} />
      ))}
    </div>
  );
}

function RoomsSkeleton() {
  return (
    <div className="grid gap-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex gap-4 rounded-[var(--radius-xl)] border border-black/8 bg-white p-5">
          <div className="skeleton h-40 w-48 shrink-0 rounded-[var(--radius-lg)]" />
          <div className="flex-1 space-y-3 pt-1">
            <div className="skeleton h-5 w-2/5" />
            <div className="skeleton h-4 w-3/4" />
            <div className="skeleton h-4 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

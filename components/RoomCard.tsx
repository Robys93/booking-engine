'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { formatCurrency } from '@/lib/utils';
import type { AvailableRoom } from '@/types/octorate';

interface Props {
  room: AvailableRoom;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export default function RoomCard({ room, checkIn, checkOut, guests }: Props) {
  const router   = useRouter();
  const mainImage = room.images[0]?.url ?? 'https://picsum.photos/seed/room/800/500';

  function handleSelect() {
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests:       String(guests),
      roomId:       String(room.id),
      roomName:     room.name,
      pricePerNight: String(room.pricePerNight),
      totalPrice:   String(room.totalPrice),
      nights:       String(room.nights),
    });
    router.push(`/booking?${params.toString()}`);
  }

  return (
    <article className="overflow-hidden rounded-[var(--radius-xl)] border border-black/8 bg-white shadow-sm hover:shadow-[var(--shadow-md)] transition-shadow">
      <div className="flex flex-col sm:flex-row">
        <div className="relative h-52 w-full shrink-0 sm:h-auto sm:w-56">
          <Image
            src={mainImage}
            alt={room.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 224px"
            loading="lazy"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h2 className="font-display text-lg font-normal text-gray-900">{room.name}</h2>
            {room.size && (
              <p className="mt-0.5 text-xs text-gray-400">{room.size} m² · max {room.maxOccupancy} ospiti</p>
            )}
            <p className="mt-2 line-clamp-2 text-sm text-gray-500">{room.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {room.amenities.slice(0, 5).map((a) => (
                <span key={a} className="rounded-full border border-black/10 px-2.5 py-0.5 text-xs text-gray-600">
                  {a}
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs text-green-700">{room.cancellationPolicy}</p>
          </div>
          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm text-gray-400">{room.nights} {room.nights === 1 ? 'notte' : 'notti'}</p>
              <p className="text-[var(--text-lg)] font-semibold text-gray-900 tabular-nums">
                {formatCurrency(room.totalPrice)}
              </p>
              <p className="text-xs text-gray-400">{formatCurrency(room.pricePerNight)} / notte</p>
            </div>
            <button
              onClick={handleSelect}
              className="shrink-0 rounded-[var(--radius-md)] bg-[var(--color-brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-brand-hover)] active:scale-[0.98]"
            >
              Seleziona →
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

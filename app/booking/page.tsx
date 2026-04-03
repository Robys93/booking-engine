import { notFound } from 'next/navigation';
import { formatDate, formatCurrency } from '@/lib/utils';
import BookingForm from '@/components/BookingForm';

interface Props {
  searchParams: Record<string, string | undefined>;
}

export default function BookingPage({ searchParams }: Props) {
  const { checkIn, checkOut, roomId, roomName, totalPrice, nights, guests, pricePerNight } = searchParams;
  if (!checkIn || !checkOut || !roomId || !totalPrice) notFound();

  const summary = {
    checkIn:      checkIn!,
    checkOut:     checkOut!,
    roomId:       Number(roomId),
    roomName:     roomName ?? '',
    totalPrice:   Number(totalPrice),
    pricePerNight: Number(pricePerNight),
    nights:       Number(nights),
    guests:       Number(guests ?? 1),
  };

  return (
    <div className="mx-auto max-w-[var(--content-default)] px-4 py-10 sm:px-8">
      <h1 className="font-display text-[var(--text-xl)] mb-8">Completa la prenotazione</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <BookingForm summary={summary} />
        <aside className="rounded-[var(--radius-xl)] border border-black/8 bg-white p-6 h-fit">
          <h2 className="font-display text-lg mb-4">Riepilogo</h2>
          <p className="font-medium text-gray-800">{summary.roomName}</p>
          <p className="text-sm text-gray-500 mt-1">{formatDate(summary.checkIn)} → {formatDate(summary.checkOut)}</p>
          <p className="text-sm text-gray-500">{summary.nights} notti · {summary.guests} ospiti</p>
          <div className="mt-4 border-t border-black/8 pt-4 flex justify-between">
            <span className="text-sm text-gray-500">Totale</span>
            <span className="font-semibold text-gray-900 tabular-nums">{formatCurrency(summary.totalPrice)}</span>
          </div>
          <p className="mt-3 text-xs text-green-700">✓ Cancellazione gratuita fino a 48h prima</p>
        </aside>
      </div>
    </div>
  );
}

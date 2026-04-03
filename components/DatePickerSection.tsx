'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { format, addDays, isBefore, startOfToday } from 'date-fns';
import { it } from 'date-fns/locale';
import { DayPicker, type DateRange } from 'react-day-picker';
import 'react-day-picker/dist/style.css';

export default function DatePickerSection() {
  const router = useRouter();
  const today = startOfToday();

  const [range, setRange] = useState<DateRange | undefined>({
    from: addDays(today, 1),
    to:   addDays(today, 3),
  });
  const [guests, setGuests] = useState(2);
  const [error, setError]   = useState('');

  function handleSearch() {
    if (!range?.from || !range?.to) {
      setError('Seleziona le date di arrivo e partenza.');
      return;
    }
    if (isBefore(range.to, range.from) || range.from.getTime() === range.to.getTime()) {
      setError("La data di partenza deve essere successiva all'arrivo.");
      return;
    }
    setError('');
    const params = new URLSearchParams({
      checkIn:  format(range.from, 'yyyy-MM-dd'),
      checkOut: format(range.to,   'yyyy-MM-dd'),
      guests:   String(guests),
    });
    router.push(`/rooms?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <div className="flex-1">
        <DayPicker
          mode="range"
          selected={range}
          onSelect={setRange}
          locale={it}
          disabled={{ before: addDays(today, 1) }}
          numberOfMonths={2}
          classNames={{
            day_selected:     '!bg-[var(--color-brand)] !text-white',
            day_today:        '!font-bold',
            day_range_middle: '!bg-[var(--color-brand-light)]',
          }}
        />
      </div>

      <div className="flex min-w-[220px] flex-col gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="guests">
            Ospiti
          </label>
          <select
            id="guests"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full rounded-[var(--radius-md)] border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[var(--color-brand)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)]/20"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? 'ospite' : 'ospiti'}</option>
            ))}
          </select>
        </div>

        {range?.from && range?.to && (
          <div className="rounded-[var(--radius-md)] bg-gray-50 p-3 text-sm text-gray-600">
            <p><span className="font-medium">Arrivo:</span> {format(range.from, 'dd MMM yyyy', { locale: it })}</p>
            <p><span className="font-medium">Partenza:</span> {format(range.to, 'dd MMM yyyy', { locale: it })}</p>
          </div>
        )}

        {error && <p className="text-sm text-red-600" role="alert">{error}</p>}

        <button
          onClick={handleSearch}
          className="rounded-[var(--radius-md)] bg-[var(--color-brand)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--color-brand-hover)] active:scale-[0.98]"
        >
          Cerca disponibilità →
        </button>
      </div>
    </div>
  );
}

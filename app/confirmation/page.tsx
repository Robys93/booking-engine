import Link from 'next/link';
import { formatDate, formatCurrency } from '@/lib/utils';

interface Props {
  searchParams: { code?: string; name?: string; checkIn?: string; checkOut?: string; total?: string };
}

export default function ConfirmationPage({ searchParams }: Props) {
  const { code, name, checkIn, checkOut, total } = searchParams;

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="text-5xl mb-4">🎉</div>
      <h1 className="font-display text-[var(--text-xl)] text-gray-900">Prenotazione confermata!</h1>
      <p className="mt-2 text-gray-500">Grazie {name}, riceverai una email di conferma a breve.</p>
      <div className="mt-8 rounded-[var(--radius-xl)] border border-black/8 bg-white p-6 text-left space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Codice prenotazione</span>
          <span className="font-mono font-semibold text-gray-900">{code}</span>
        </div>
        {checkIn && checkOut && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Soggiorno</span>
            <span className="text-gray-900">{formatDate(checkIn)} → {formatDate(checkOut)}</span>
          </div>
        )}
        {total && (
          <div className="flex justify-between text-sm border-t border-black/8 pt-3">
            <span className="text-gray-500">Totale</span>
            <span className="font-semibold text-gray-900 tabular-nums">{formatCurrency(Number(total))}</span>
          </div>
        )}
      </div>
      <Link href="/" className="mt-8 inline-block rounded-[var(--radius-md)] border border-black/15 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
        ← Torna alla home
      </Link>
    </div>
  );
}

'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const schema = z.object({
  firstName: z.string().min(1, 'Campo obbligatorio'),
  lastName:  z.string().min(1, 'Campo obbligatorio'),
  email:     z.string().email('Email non valida'),
  phone:     z.string().min(6, 'Telefono non valido'),
  notes:     z.string().max(500).optional(),
});

type FormValues = z.infer<typeof schema>;

interface Summary {
  checkIn: string; checkOut: string; roomId: number;
  totalPrice: number; guests: number; nights: number;
}

export default function BookingForm({ summary }: { summary: Summary }) {
  const router = useRouter();
  const [serverError, setServerError] = useState('');

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormValues) {
    setServerError('');
    try {
      const res = await fetch('/api/octorate/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, ...summary }),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error ?? 'Errore sconosciuto');
        return;
      }
      const conf = json.data;
      router.push(
        `/confirmation?code=${conf.confirmationCode}&name=${encodeURIComponent(data.firstName)}&checkIn=${summary.checkIn}&checkOut=${summary.checkOut}&total=${summary.totalPrice}`,
      );
    } catch {
      setServerError('Errore di rete. Riprova.');
    }
  }

  const fieldClass = "w-full rounded-[var(--radius-md)] border border-black/15 px-3 py-2.5 text-sm focus:border-[var(--color-brand)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)]/20";
  const labelClass = "mb-1 block text-sm font-medium text-gray-700";
  const errorClass = "mt-1 text-xs text-red-600";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="firstName">Nome *</label>
          <input id="firstName" {...register('firstName')} className={fieldClass} />
          {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="lastName">Cognome *</label>
          <input id="lastName" {...register('lastName')} className={fieldClass} />
          {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="email">Email *</label>
        <input id="email" type="email" {...register('email')} className={fieldClass} />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="phone">Telefono *</label>
        <input id="phone" type="tel" {...register('phone')} className={fieldClass} />
        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="notes">Note (opzionale)</label>
        <textarea id="notes" {...register('notes')} rows={3} className={fieldClass} />
      </div>
      {serverError && (
        <p className="rounded-[var(--radius-md)] bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {serverError}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-[var(--radius-md)] bg-[var(--color-brand)] px-6 py-3 font-semibold text-white hover:bg-[var(--color-brand-hover)] disabled:opacity-60"
      >
        {isSubmitting ? 'Invio in corso...' : 'Conferma prenotazione →'}
      </button>
      <p className="text-xs text-gray-400">Cliccando confermi di aver letto le condizioni di cancellazione.</p>
    </form>
  );
}

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, parseISO } from 'date-fns';
import { it, enUS } from 'date-fns/locale';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'EUR', locale = 'it-IT'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(isoDate: string, locale: 'it' | 'en' = 'it'): string {
  return format(parseISO(isoDate), 'd MMMM yyyy', {
    locale: locale === 'it' ? it : enUS,
  });
}

export function formatDateShort(isoDate: string): string {
  return format(parseISO(isoDate), 'dd/MM/yyyy');
}

/** Generates a unique client-side booking reference for reconciliation */
export function generateExternalRef(): string {
  return `BE-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

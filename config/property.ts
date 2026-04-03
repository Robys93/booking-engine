/**
 * White-label property configuration.
 * Each deployment customises this file (or loads from env/CMS).
 */

export interface PropertyConfig {
  name: string;
  tagline: string;
  logoUrl: string;
  octoratePropertyId: string;
  octoratePortalId: string;
  brandColor: string;         // CSS hex, e.g. "#01696f"
  brandColorHover: string;
  locale: 'it' | 'en';
  currency: string;           // ISO 4217, e.g. "EUR"
  currencySymbol: string;
  checkInTime: string;
  checkOutTime: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  metaTitle: string;
  metaDescription: string;
}

const propertyConfig: PropertyConfig = {
  name: process.env.NEXT_PUBLIC_PROPERTY_NAME ?? 'Hotel Esempio',
  tagline: process.env.NEXT_PUBLIC_PROPERTY_TAGLINE ?? 'La tua casa lontano da casa',
  logoUrl: process.env.NEXT_PUBLIC_LOGO_URL ?? '/logo.svg',
  octoratePropertyId: process.env.OCTORATE_PROPERTY_ID ?? '',
  octoratePortalId: process.env.OCTORATE_PORTAL_ID ?? '',
  brandColor: process.env.NEXT_PUBLIC_BRAND_COLOR ?? '#01696f',
  brandColorHover: process.env.NEXT_PUBLIC_BRAND_COLOR_HOVER ?? '#0c4e54',
  locale: (process.env.NEXT_PUBLIC_LOCALE as 'it' | 'en') ?? 'it',
  currency: process.env.NEXT_PUBLIC_CURRENCY ?? 'EUR',
  currencySymbol: process.env.NEXT_PUBLIC_CURRENCY_SYMBOL ?? '€',
  checkInTime: '15:00',
  checkOutTime: '11:00',
  address: 'Via Roma 1, 00100 Roma (RM)',
  phone: '+39 06 1234567',
  email: 'info@hotelEsempio.it',
  metaTitle: 'Hotel Esempio – Prenota Direttamente',
  metaDescription: 'Prenota direttamente al miglior prezzo garantito. Disponibilità in tempo reale.',
};

export default propertyConfig;

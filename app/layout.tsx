import type { Metadata } from 'next';
import { Work_Sans, Instrument_Serif } from 'next/font/google';
import './globals.css';
import propertyConfig from '@/config/property';

const workSans = Work_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: propertyConfig.metaTitle,
  description: propertyConfig.metaDescription,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={propertyConfig.locale} className={`${workSans.variable} ${instrumentSerif.variable}`}>
      <head>
        <style>{`
          :root {
            --color-brand: ${propertyConfig.brandColor};
            --color-brand-hover: ${propertyConfig.brandColorHover};
          }
        `}</style>
      </head>
      <body>
        <header className="sticky top-0 z-50 border-b border-black/8 bg-white/90 backdrop-blur-sm">
          <div className="mx-auto flex max-w-[var(--content-wide)] items-center justify-between px-4 py-3 sm:px-8">
            <a href="/" className="font-display text-xl font-medium text-[var(--color-brand)]">
              {propertyConfig.name}
            </a>
            <div className="hidden text-sm text-gray-500 sm:block">{propertyConfig.phone}</div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-16 border-t border-black/8 bg-white py-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} {propertyConfig.name} · {propertyConfig.address}</p>
          <p className="mt-1">
            <a href={`mailto:${propertyConfig.email}`} className="hover:text-[var(--color-brand)]">
              {propertyConfig.email}
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}

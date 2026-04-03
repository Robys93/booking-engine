import type { Metadata } from 'next';
import propertyConfig from '@/config/property';
import DatePickerSection from '@/components/DatePickerSection';

export const metadata: Metadata = {
  title: propertyConfig.metaTitle,
  description: propertyConfig.metaDescription,
};

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-[#1a1917] text-white">
        {/* Background image placeholder — replace with real property photo */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('https://picsum.photos/seed/hotel-hero/1600/900')" }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-2xl px-4 text-center">
          <h1 className="font-display text-[var(--text-2xl)] font-normal leading-tight">
            {propertyConfig.name}
          </h1>
          <p className="mt-3 text-lg text-white/80">{propertyConfig.tagline}</p>
          <p className="mt-1 text-sm text-white/60">
            Check-in {propertyConfig.checkInTime} · Check-out {propertyConfig.checkOutTime}
          </p>
        </div>
      </section>

      {/* Search widget */}
      <section className="mx-auto -mt-8 max-w-[var(--content-default)] px-4 pb-16 sm:px-8">
        <div className="rounded-[var(--radius-xl)] bg-white shadow-[var(--shadow-lg)] p-6 sm:p-8">
          <h2 className="mb-5 font-display text-[var(--text-lg)] font-normal text-gray-800">
            Verifica disponibilità
          </h2>
          {/* Client component for interactivity */}
          <DatePickerSection />
        </div>
      </section>

      {/* Property highlights — static, SEO-friendly */}
      <section className="mx-auto max-w-[var(--content-default)] px-4 pb-20 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { icon: '🔒', title: 'Prezzo garantito', desc: 'Prenota direttamente e risparmia rispetto alle OTA.' },
            { icon: '✅', title: 'Conferma immediata', desc: 'Ricevi email di conferma in pochi secondi.' },
            { icon: '💬', title: 'Assistenza diretta', desc: 'Contattaci per richieste speciali prima del soggiorno.' },
          ].map((item) => (
            <div key={item.title} className="rounded-[var(--radius-lg)] border border-black/8 bg-white p-5">
              <span className="text-2xl">{item.icon}</span>
              <h3 className="mt-2 text-base font-semibold text-gray-800">{item.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

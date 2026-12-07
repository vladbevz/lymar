import type { Metadata } from "next";
import { FadeUp } from "@/components/AnimatedSection";
import { MapPin, Clock, CreditCard, Phone } from "lucide-react";
import Image from "next/image";
import MapboxMap from "@/components/MapboxMap";
import BookingButtons from "@/components/BookingButtons";
import { PLANITY, PHONE, PHONE_HREF } from "@/lib/site";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Rendez-vous — Lymar Dermo Esthetic · Saint-Georges-de-Didonne",
  description:
    "Prenez rendez-vous avec Anastasiia Lymar. Cabinet de maquillage permanent à Saint-Georges-de-Didonne. Réservation en ligne via Planity.",
  alternates: { canonical: "https://www.lymardermoesthetic.fr/contact" },
};

const cabinets = [
  {
    ville: "Saint-Georges-de-Didonne",
    adresse: "34 Rue Henri Collignon",
    cp: "17110",
    maps: "https://maps.google.com/?q=34+Rue+Henri+Collignon,+17110+Saint-Georges-de-Didonne",
    planity: PLANITY,
    lng: -1.0008,
    lat: 45.6025,
    zoom: 16,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative mt-16 bg-white lg:flex lg:h-[calc(100svh-64px)]">

        {/* Mobile image */}
        <div className="relative h-100 w-full lg:hidden">
          <Image src="/images/contact.webp" alt="Cabinet Lymar Dermo Esthetic" fill priority sizes="100vw" className="object-cover object-center" />
        </div>

        {/* Left — text */}
        <div className="flex flex-col justify-center px-8 lg:px-16 xl:px-24 w-full lg:w-1/2 shrink-0 py-10 lg:py-14">
          <FadeUp>
            <p className="text-xs tracking-[0.25em] uppercase font-(family-name:--font-inter) text-zinc-400 mb-4">
              Contact
            </p>
            <h1 className="font-logo text-[2.8rem] sm:text-5xl lg:text-[3.8rem] font-light text-black leading-[1.05] mb-8 lg:whitespace-nowrap">
              Prenons contact
            </h1>

            <div className="space-y-4 mb-10">
              {cabinets.map((c) => (
                <div key={c.ville} className="flex items-start gap-3">
                  <MapPin size={14} className="text-zinc-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-(family-name:--font-inter) text-xs font-medium text-black">
                      {c.ville}
                    </p>
                    <p className="font-(family-name:--font-inter) text-xs text-zinc-500">
                      {c.adresse}, {c.cp}
                    </p>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-zinc-400 shrink-0" />
                <a
                  href={PHONE_HREF}
                  className="font-(family-name:--font-inter) text-xs text-zinc-500 hover:text-black transition-colors"
                >
                  {PHONE}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={14} className="text-zinc-400 shrink-0" />
                <p className="font-(family-name:--font-inter) text-xs text-zinc-500">
                  Sur rendez-vous uniquement
                </p>
              </div>
              <div className="flex items-center gap-3">
                <CreditCard size={14} className="text-zinc-400 shrink-0" />
                <p className="font-(family-name:--font-inter) text-xs text-zinc-500">
                  Chèque · Espèces · Wero — CB non acceptée
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-6">
              <BookingButtons />
              <a
                href="https://www.instagram.com/lymar.dermo.esthetic/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 group whitespace-nowrap"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400 group-hover:text-black transition-colors">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span className="font-(family-name:--font-inter) text-xs tracking-widest uppercase text-zinc-400 group-hover:text-black transition-colors">
                  Voir sur Instagram
                </span>
              </a>
            </div>
          </FadeUp>
        </div>

        {/* Right — photo */}
        <div className="hidden lg:block relative flex-1">
          <Image
            src="/images/contact.webp"
            alt="Cabinet Lymar Dermo Esthetic"
            fill
            priority
            sizes="50vw"
            className="object-cover object-center"
          />
        </div>

      </section>

      {/* Cartes */}
      <section className="py-12 lg:py-24 bg-white border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <p className="text-xs tracking-[0.25em] uppercase font-(family-name:--font-inter) text-zinc-400 mb-3">
              Notre cabinet
            </p>
            <h2 className="font-logo text-4xl font-semibold text-black mb-14">
              Une adresse, une expertise
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 gap-8 max-w-5xl">
            {cabinets.map((c) => (
              <FadeUp key={c.ville}>
                <div className="border border-zinc-100 overflow-hidden grid grid-cols-1 md:grid-cols-2">
                  <div className="aspect-4/3 relative bg-zinc-100">
                    <MapboxMap
                      lng={c.lng}
                      lat={c.lat}
                      zoom={c.zoom}
                      alt={`Localisation ${c.ville}`}
                    />
                  </div>
                  <div className="p-6 md:p-10 flex flex-col justify-center items-start">
                    <h3 className="font-logo text-2xl font-bold text-black mb-3">
                      {c.ville}
                    </h3>
                    <div className="flex items-start gap-3 mb-4">
                      <MapPin size={15} className="text-zinc-400 mt-0.5 shrink-0" />
                      <p className="font-(family-name:--font-inter) text-sm text-zinc-600">
                        {c.adresse}<br />{c.cp} {c.ville}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 flex-wrap">
                      <a
                        href={c.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-(family-name:--font-inter) text-xs tracking-widest uppercase text-black border-b border-black pb-0.5 hover:opacity-50 transition-opacity"
                      >
                        Voir sur Google Maps
                      </a>
                      <a
                        href={c.planity}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-(family-name:--font-inter) text-xs tracking-widest uppercase text-black border-b border-black pb-0.5 hover:opacity-50 transition-opacity"
                      >
                        Réserver sur Planity
                      </a>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <ContactForm />
    </>
  );
}

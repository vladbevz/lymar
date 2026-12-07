import { FadeUp } from "@/components/AnimatedSection";
import { MapPin } from "lucide-react";
import MapboxMap from "@/components/MapboxMap";

const cabinets = [
  {
    ville: "Saint-Georges-de-Didonne",
    adresse: "34 Rue Henri Collignon",
    cp: "17110",
    horaires: "Sur rendez-vous uniquement",
    maps: "https://maps.google.com/?q=34+Rue+Henri+Collignon,+17110+Saint-Georges-de-Didonne",
    lng: -1.0008,
    lat: 45.6025,
    zoom: 16,
  },
];

export default function LocalisationSection() {
  return (
    <section className="py-12 lg:py-32 bg-white border-t border-zinc-100">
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
                  <div className="flex items-start gap-3 mb-2">
                    <MapPin size={15} className="text-zinc-400 mt-0.5 shrink-0" />
                    <p className="font-(family-name:--font-inter) text-sm text-zinc-600">
                      {c.adresse}<br />{c.cp} {c.ville}
                    </p>
                  </div>
                  <p className="font-(family-name:--font-inter) text-xs text-zinc-400 mb-4 ml-6">
                    {c.horaires}
                  </p>
                  <a
                    href={c.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-(family-name:--font-inter) text-xs tracking-widest uppercase text-black border-b border-black pb-0.5 hover:opacity-50 transition-opacity"
                  >
                    Voir sur Google Maps
                  </a>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

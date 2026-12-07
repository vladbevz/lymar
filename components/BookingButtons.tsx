import { Phone } from "lucide-react";
import { PLANITY, PHONE, PHONE_HREF } from "@/lib/site";

interface Props {
  className?: string;
}

export default function BookingButtons({ className }: Props) {
  return (
    <div className={`relative z-10 w-fit flex flex-wrap items-center gap-3 ${className ?? ""}`}>
      <a
        href={PLANITY}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center bg-black text-white hover:bg-zinc-800 transition-colors font-(family-name:--font-inter) text-xs tracking-widest uppercase px-7 py-2.5 border border-black"
      >
        Réserver
      </a>
      <a
        href={PHONE_HREF}
        aria-label={`Appeler le ${PHONE}`}
        className="inline-flex items-center gap-2 border border-black text-black hover:bg-black hover:text-white transition-colors font-(family-name:--font-inter) text-xs tracking-widest uppercase px-7 py-2.5"
      >
        <Phone size={12} strokeWidth={1.5} />
        Appeler
      </a>
    </div>
  );
}

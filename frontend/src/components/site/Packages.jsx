import { useState } from "react";
import { Clock, ArrowRight } from "lucide-react";
import { PACKAGES, rupiah } from "@/data/content";
import { useLang } from "@/lib/lang";
import { SectionHead } from "./SectionHead";
import { BookingModal } from "./BookingModal";

export const Packages = () => {
  const { t, tx, lang } = useLang();
  const [sel, setSel] = useState(null);
  return (
    <section id="paket" data-testid="packages-section" className="py-24 md:py-32 bg-elev parang">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHead kicker={tx("PAKET WISATA", "TOUR PACKAGES")} title={tx("Pilih Petualanganmu", "Choose Your Adventure")} sub={tx("Pilih paket, tentukan tanggal, lalu bayar dalam beberapa langkah.", "Pick a package, choose a date, and pay in a few steps.")} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PACKAGES.map((p) => (
            <article key={p.id} data-testid={`paket-card-${p.id}`} className="group relative rounded-3xl overflow-hidden border border-gold/15 bg-card flex flex-col hover:border-gold/50 transition-colors">
              <div className="relative h-44 overflow-hidden">
                <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                {p.badge && <span className="absolute top-4 left-4 text-[11px] font-semibold uppercase tracking-wider bg-gold text-ink px-3 py-1 rounded-full">{t(p.badge)}</span>}
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <p className="text-xs text-jade flex items-center gap-1.5"><Clock size={12} />{t(p.dur)}</p>
                <h3 className="font-serif text-2xl text-ivory mt-2">{lang === "en" ? p.nameEn : p.name}</h3>
                <p className="text-sm text-sand mt-3 leading-relaxed flex-1">{p.route}</p>
                <div className="mt-6 flex items-end justify-between">
                  <div><p className="text-xs text-muted">{tx("per orang", "per person")}</p><p data-testid={`paket-price-${p.id}`} className="font-serif text-2xl text-gold">{rupiah(p.price)}</p></div>
                  <button data-testid={`paket-book-btn-${p.id}`} onClick={() => setSel(p)} className="btn-gold text-sm">{tx("Lihat Detail", "View Details")}<ArrowRight size={15} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted">{tx("Harga per orang (minimal 2 orang), sudah termasuk pemandu, transportasi lokal, dan tiket masuk sesuai itinerary.", "Price per person (min. 2 people), includes guide, local transport and entrance tickets on the itinerary.")}</p>
      </div>
      <BookingModal pkg={sel} onClose={() => setSel(null)} />
    </section>
  );
};

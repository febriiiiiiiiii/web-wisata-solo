import { Store } from "lucide-react";
import { CULINARY } from "@/data/content";
import { useLang } from "@/lib/lang";
import { SectionHead } from "./SectionHead";

export const Culinary = () => {
  const { t, tx } = useLang();
  return (
    <section id="kuliner" data-testid="culinary-section" className="py-24 md:py-32 bg-elev relative overflow-hidden">
      <div className="absolute inset-0 kawung opacity-50" />
      <div className="relative max-w-7xl mx-auto px-5 md:px-10">
        <SectionHead kicker={tx("KULINER", "CULINARY")} title={tx("Cita Rasa Solo", "Flavors of Solo")} sub={tx("Manis, gurih, dan lembut: kuliner Solo yang bikin rindu.", "Sweet, savory and tender: Solo's food will make you long to return.")} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {CULINARY.map((c, i) => (
            <article key={c.name} data-testid={`kuliner-item-${i}`} className={`group ${i % 3 === 1 ? "lg:translate-y-12" : ""}`}>
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
                <img src={c.img} alt={c.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <span className="absolute top-4 right-4 bg-ink/75 backdrop-blur text-gold text-xs font-semibold px-3 py-1.5 rounded-full">{c.price}</span>
                <span className="absolute -bottom-px left-0 font-serif text-7xl text-ivory/10 leading-none pl-3">0{i + 1}</span>
              </div>
              <h3 className="font-serif text-2xl text-ivory mt-5">{c.name}</h3>
              <p className="text-sand text-sm leading-relaxed mt-2">{t(c.desc)}</p>
              <p className="text-xs text-jade mt-3 flex items-center gap-1.5"><Store size={13} />{c.where}</p>
            </article>
          ))}
        </div>
        <p className="mt-20 text-xs text-muted">{tx("Tambahan untuk dicoba: sate buntel, cabuk rambak, intip, es krim Tentrem, wedang ronde. Nama kedai hanya contoh populer.", "Also try: sate buntel, cabuk rambak, intip, Tentrem ice cream, wedang ronde. Stall names are popular examples.")}</p>
      </div>
    </section>
  );
};

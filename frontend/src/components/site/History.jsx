import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HISTORY } from "@/data/content";
import { useLang } from "@/lib/lang";
import { SectionHead } from "./SectionHead";

export const History = () => {
  const { t, tx } = useLang();
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  const goTo = (i) => {
    const el = ref.current?.children[i];
    if (el) ref.current.scrollTo({ left: el.offsetLeft - ref.current.offsetLeft, behavior: "smooth" });
    setActive(i);
  };
  const onScroll = () => {
    const el = ref.current;
    const w = el.children[0]?.offsetWidth || 1;
    setActive(Math.min(HISTORY.length - 1, Math.round(el.scrollLeft / (w + 24))));
  };

  return (
    <section id="sejarah" data-testid="history-section" className="relative py-24 md:py-32 parang">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHead kicker={tx("SEJARAH SOLO", "SOLO'S HISTORY")} title={tx("Jejak Waktu Surakarta", "Surakarta Through Time")} sub={tx("Dari pindahnya keraton hingga pengakuan dunia — empat babak yang membentuk Solo.", "From the palace move to world recognition — four chapters that shaped Solo.")} />
          <div className="flex gap-2 mb-14">
            <button data-testid="history-prev-btn" onClick={() => goTo(Math.max(0, active - 1))} className="icon-btn"><ChevronLeft size={18} /></button>
            <button data-testid="history-next-btn" onClick={() => goTo(Math.min(HISTORY.length - 1, active + 1))} className="icon-btn"><ChevronRight size={18} /></button>
          </div>
        </div>
        <div className="flex gap-6 sm:gap-10 mb-8 border-b border-gold/15">
          {HISTORY.map((h, i) => (
            <button key={h.year} data-testid={`history-year-${i}`} onClick={() => goTo(i)} className={`pb-3 font-serif text-lg sm:text-2xl transition-colors border-b-2 -mb-px ${active === i ? "text-gold border-gold" : "text-muted border-transparent hover:text-sand"}`}>{h.year}</button>
          ))}
        </div>
        <div ref={ref} onScroll={onScroll} data-testid="history-track" className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4">
          {HISTORY.map((h, i) => (
            <article key={h.year} data-testid={`history-slide-${i}`} className="snap-start shrink-0 w-[88%] md:w-[70%] lg:w-[58%] grid md:grid-cols-2 rounded-3xl overflow-hidden border border-gold/15 bg-card">
              <div className="h-56 md:h-auto overflow-hidden"><img src={h.img} alt={t(h.title)} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" /></div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <p className="font-serif text-6xl text-gold/90">{h.year}</p>
                <h3 className="font-serif text-2xl text-ivory mt-4">{t(h.title)}</h3>
                <p className="mt-4 text-sand leading-relaxed">{t(h.body)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

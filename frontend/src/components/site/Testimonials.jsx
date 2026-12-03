import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/content";
import { useLang } from "@/lib/lang";
import { SectionHead } from "./SectionHead";

const Item = ({ x, i }) => {
  const { t } = useLang();
  return (
    <figure data-testid={`testimonial-${i}`} className="shrink-0 w-80 mx-3 rounded-3xl border border-gold/15 bg-card p-7">
      <Quote className="text-gold/60" size={22} />
      <blockquote className="mt-4 font-serif text-lg text-ivory leading-snug">“{t(x)}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-gold/15 text-gold grid place-items-center font-semibold text-sm">{x.name[0]}</span>
        <span><span className="block text-sm text-ivory">{x.name}</span><span className="block text-xs text-muted">{x.from}</span></span>
      </figcaption>
    </figure>
  );
};

export const Testimonials = () => {
  const { tx } = useLang();
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section data-testid="testimonials-section" className="py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10"><SectionHead kicker={tx("TESTIMONI", "TESTIMONIALS")} title={tx("Kata Mereka Tentang Solo", "What Travelers Say")} /></div>
      <div className="marquee-wrap"><div className="marquee">{loop.map((x, i) => <Item key={i} x={x} i={i} />)}</div></div>
    </section>
  );
};

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS, PRACTICAL } from "@/data/content";
import { useLang } from "@/lib/lang";
import { SectionHead } from "./SectionHead";

export const Faq = () => {
  const { t, tx } = useLang();
  return (
    <section id="faq" data-testid="faq-section" className="py-24 md:py-32 bg-elev">
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <SectionHead kicker="FAQ" title={tx("Pertanyaan Umum Wisata Solo", "Solo Travel FAQ")} />
          <Accordion type="single" collapsible className="border-t border-gold/15">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`f${i}`} data-testid={`faq-accordion-item-${i}`} className="border-gold/15">
                <AccordionTrigger data-testid={`faq-trigger-${i}`} className="text-left font-serif text-lg text-ivory hover:text-gold hover:no-underline py-5">{t(f.q)}</AccordionTrigger>
                <AccordionContent className="text-sand leading-relaxed text-sm">{t(f.a)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <aside className="lg:col-span-5" data-testid="practical-info">
          <div className="rounded-3xl border border-gold/20 bg-card p-8 lg:sticky lg:top-28">
            <p className="kicker mb-3">{tx("INFO PRAKTIS", "PRACTICAL INFO")}</p>
            <h3 className="font-serif text-2xl text-ivory mb-6">{tx("Sebelum Berangkat", "Before You Go")}</h3>
            <dl className="space-y-5">
              {PRACTICAL.map((p, i) => (
                <div key={i} className="border-b border-gold/10 pb-4 last:border-0"><dt className="text-xs uppercase tracking-wider text-gold">{t(p.t)}</dt><dd className="text-sm text-sand mt-1 leading-relaxed">{t(p.v)}</dd></div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
};

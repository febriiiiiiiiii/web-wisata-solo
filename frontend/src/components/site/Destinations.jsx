import { useState } from "react";
import { MapPin, Clock, Ticket, Lightbulb, Map } from "lucide-react";
import { CATEGORIES, DESTINATIONS, rupiah } from "@/data/content";
import { useLang, scrollTo } from "@/lib/lang";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { SectionHead } from "./SectionHead";

const fromLabel = (d, tx) => (d.from === 0 ? tx("Gratis", "Free") : `${tx("Mulai", "From")} ${rupiah(d.from)}`);

export const focusOnMap = (id) => {
  scrollTo("peta");
  setTimeout(() => window.dispatchEvent(new CustomEvent("solo:focus", { detail: id })), 600);
};

const Card = ({ d, onOpen }) => {
  const { t, tx } = useLang();
  return (
    <button data-testid={`destinasi-card-${d.id}`} onClick={() => onOpen(d)} className="dest-card group text-left rounded-3xl overflow-hidden border border-gold/10 bg-card hover:border-gold/40">
      <div className="relative h-56 overflow-hidden">
        <img src={d.img} alt={d.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent" />
        {d.badge && <span className="absolute top-4 left-4 text-[11px] font-semibold uppercase tracking-wider bg-gold text-ink px-3 py-1 rounded-full">{t(d.badge)}</span>}
        <span className="absolute bottom-4 right-4 text-xs font-semibold bg-ink/70 backdrop-blur text-jade px-3 py-1 rounded-full">{fromLabel(d, tx)}</span>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-xl text-ivory group-hover:text-gold transition-colors">{d.name}</h3>
        <p className="mt-2 text-sm text-sand leading-relaxed">{t(d.short)}</p>
        <p className="mt-4 text-xs text-muted flex items-center gap-1.5"><MapPin size={12} />{d.loc}</p>
      </div>
    </button>
  );
};

const Row = ({ icon: Icon, label, value }) => (
  <div className="flex gap-3"><Icon size={18} className="text-gold shrink-0 mt-0.5" /><div><p className="text-xs uppercase tracking-wider text-muted">{label}</p><p className="text-sm text-ivory">{value}</p></div></div>
);

const Detail = ({ d, onClose }) => {
  const { t, tx } = useLang();
  return (
    <Dialog open={!!d} onOpenChange={(o) => !o && onClose()}>
      <DialogContent data-testid="destinasi-detail-modal" className="bg-elev border-gold/20 text-ivory max-w-2xl p-0 overflow-hidden max-h-[90vh] overflow-y-auto">
        {d && (<>
          <img src={d.img} alt={d.name} className="w-full h-60 object-cover" />
          <div className="p-7">
            <DialogTitle className="font-serif text-3xl">{d.name}</DialogTitle>
            <DialogDescription className="mt-3 text-sand leading-relaxed">{t(d.full)}</DialogDescription>
            <div className="mt-6 grid sm:grid-cols-2 gap-5">
              <Row icon={MapPin} label={tx("Lokasi", "Location")} value={d.loc} />
              <Row icon={Clock} label={tx("Jam buka (estimasi)", "Opening hours (est.)")} value={t(d.hours)} />
              <Row icon={Ticket} label={tx("Tiket (estimasi)", "Ticket (est.)")} value={d.ticket} />
              <Row icon={Lightbulb} label="Tips" value={t(d.tips)} />
            </div>
            <button data-testid="destinasi-view-map-btn" onClick={() => { onClose(); focusOnMap(d.id); }} className="btn-gold mt-7"><Map size={16} />{tx("Lihat di Peta", "View on Map")}</button>
          </div>
        </>)}
      </DialogContent>
    </Dialog>
  );
};

export const Destinations = () => {
  const { t, tx } = useLang();
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState(null);
  const list = cat === "all" ? DESTINATIONS : DESTINATIONS.filter((d) => d.cat === cat);
  return (
    <section id="destinasi" data-testid="destinations-section" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHead kicker={tx("DESTINASI", "DESTINATIONS")} title={tx("Jelajahi Pesona Solo", "Discover the Charm of Solo")} sub={tx("Dari keraton hingga jajanan malam, temukan 14 tempat terbaik dalam satu rencana perjalanan.", "From royal palaces to night snacks, find the 14 best places in one travel plan.")} />
        <div className="flex flex-wrap gap-2 mb-10" data-testid="destinasi-filter-tabs">
          {CATEGORIES.map((c) => (
            <button key={c.id} data-testid={`destinasi-filter-${c.id}`} onClick={() => setCat(c.id)} className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors ${cat === c.id ? "bg-gold text-ink border-gold" : "border-gold/25 text-sand hover:text-ivory hover:border-gold/50"}`}>{t(c.label)}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="destinasi-grid">
          {list.map((d) => <Card key={d.id} d={d} onOpen={setOpen} />)}
        </div>
        <p className="mt-8 text-xs text-muted">{tx("* Harga & jam buka adalah estimasi, mohon cek ulang ke pengelola.", "* Prices & hours are estimates; please verify with the venue.")}</p>
      </div>
      <Detail d={open} onClose={() => setOpen(null)} />
    </section>
  );
};

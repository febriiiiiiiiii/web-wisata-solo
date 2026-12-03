import { MapPin, Phone, Mail, Instagram, Facebook, Music2 } from "lucide-react";
import { NAV } from "@/data/content";
import { useLang, scrollTo } from "@/lib/lang";
import { Logo } from "./Navbar";

export const Footer = () => {
  const { lang, tx } = useLang();
  return (
    <footer data-testid="site-footer" className="relative pt-24 pb-10 border-t border-gold/15 overflow-hidden">
      <div className="absolute inset-0 kawung opacity-40" />
      <div className="relative max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <Logo className="text-5xl" />
            <p className="mt-2 kicker">Spirit of Java</p>
            <p className="mt-6 text-sand text-sm leading-relaxed max-w-sm">{tx("Platform wisata digital Kota Solo. Kami berkomitmen mempromosikan budaya, kuliner, dan pelaku usaha lokal.", "Solo's digital tourism platform. We're committed to promoting local culture, cuisine and businesses.")}</p>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-wider text-gold mb-4">{tx("Menu", "Menu")}</p>
            <ul className="space-y-2">{NAV.map((n) => <li key={n.id}><button data-testid={`footer-link-${n.id}`} onClick={() => scrollTo(n.id)} className="text-sm text-sand hover:text-ivory transition-colors">{lang === "en" ? n.en : n.id_}</button></li>)}</ul>
          </div>
          <div className="md:col-span-4 space-y-3 text-sm text-sand">
            <p className="text-xs uppercase tracking-wider text-gold mb-4">{tx("Kontak", "Contact")}</p>
            <p className="flex gap-2"><MapPin size={16} className="text-gold" />Jl. Slamet Riyadi, Surakarta, Jawa Tengah</p>
            <a data-testid="footer-whatsapp" href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="flex gap-2 hover:text-ivory"><Phone size={16} className="text-gold" />+62 812-3456-7890</a>
            <a data-testid="footer-email" href="mailto:halo@solospiritofjava.id" className="flex gap-2 hover:text-ivory"><Mail size={16} className="text-gold" />halo@solospiritofjava.id</a>
            <div className="flex gap-3 pt-3">
              {[[Instagram, "ig"], [Music2, "tiktok"], [Facebook, "fb"]].map(([I, k]) => <a key={k} data-testid={`footer-social-${k}`} href="#home" className="icon-btn"><I size={16} /></a>)}
            </div>
          </div>
        </div>
        <p className="font-serif font-bold text-[18vw] leading-none text-ivory/[0.04] mt-12 select-none text-center">SURAKARTA</p>
        <div className="mt-4 pt-6 border-t border-gold/10 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted">
          <span>© 2026 SOLO — Spirit of Java. All rights reserved.</span>
          <span>{tx("Prototipe · harga, jam, dan kontak bersifat perkiraan", "Prototype · prices, hours and contacts are estimates")}</span>
        </div>
      </div>
    </footer>
  );
};

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/data/content";
import { useLang, scrollTo } from "@/lib/lang";

export const Logo = ({ className = "" }) => (
  <span className={`font-serif font-bold tracking-wide ${className}`}>SO<i className="text-gold">LO</i></span>
);

export const Navbar = () => {
  const { lang, setLang, tx } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  const go = (id) => { setOpen(false); scrollTo(id); };

  return (
    <header data-testid="main-navbar" className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color] duration-300 ${scrolled ? "bg-ink/85 backdrop-blur-xl border-b border-gold/15" : "bg-transparent border-b border-transparent"}`}>
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <button data-testid="nav-logo" onClick={() => go("home")} className="text-2xl"><Logo /></button>
        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <button key={n.id} data-testid={`nav-link-${n.id}`} onClick={() => go(n.id)} className="nav-link text-sm text-sand hover:text-ivory">
              {lang === "en" ? n.en : n.id_}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div data-testid="language-toggle-btn" className="flex rounded-full border border-gold/30 p-0.5 text-xs font-semibold">
            {["id", "en"].map((l) => (
              <button key={l} data-testid={`lang-${l}-btn`} onClick={() => setLang(l)} className={`px-3 py-1.5 rounded-full uppercase transition-colors ${lang === l ? "bg-gold text-ink" : "text-sand hover:text-ivory"}`}>{l}</button>
            ))}
          </div>
          <button data-testid="nav-cta-btn" onClick={() => go("paket")} className="hidden md:inline-flex btn-gold text-sm">{tx("Pesan Tur", "Book a Tour")}</button>
          <button data-testid="mobile-menu-btn" className="lg:hidden text-ivory" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div data-testid="mobile-menu" className="lg:hidden bg-ink/95 backdrop-blur-xl border-t border-gold/15 px-5 py-6 flex flex-col gap-4">
          {NAV.map((n) => (
            <button key={n.id} data-testid={`mobile-nav-${n.id}`} onClick={() => go(n.id)} className="text-left text-lg font-serif text-ivory">{lang === "en" ? n.en : n.id_}</button>
          ))}
        </div>
      )}
    </header>
  );
};

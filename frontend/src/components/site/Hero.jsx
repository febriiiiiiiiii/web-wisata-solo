import { useEffect, useState } from "react";
import { Play, Pause, CloudSun, ArrowDown } from "lucide-react";
import { HERO, IMAGES } from "@/data/content";
import { useLang, scrollTo } from "@/lib/lang";

const VideoWidget = () => {
  const { tx } = useLang();
  const [playing, setPlaying] = useState(false);
  const [sec, setSec] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const iv = setInterval(() => setSec((s) => (s >= 80 ? (setPlaying(false), 0) : s + 1)), 1000);
    return () => clearInterval(iv);
  }, [playing]);
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  return (
    <div data-testid="hero-video-widget" className="glass rounded-2xl p-3 w-full sm:w-72">
      <div className="relative h-32 rounded-xl overflow-hidden">
        <img src={IMAGES.mangkunegaran} alt="Pesona Solo" className={`w-full h-full object-cover transition-transform duration-[6000ms] ${playing ? "scale-125" : "scale-100"}`} />
        <button data-testid="hero-video-play-btn" onClick={() => setPlaying(!playing)} className="absolute inset-0 grid place-items-center bg-ink/40 hover:bg-ink/20 transition-colors">
          <span className="w-12 h-12 rounded-full bg-gold text-ink grid place-items-center pulse-gold">{playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}</span>
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="text-ivory font-semibold">{tx("Video \u201cPesona Solo\u201d", "\u201cCharm of Solo\u201d video")}</span>
        <span data-testid="hero-video-time" className="text-sand tabular-nums">{fmt(sec)} / 1:20</span>
      </div>
      <div className="mt-2 h-1 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-gold transition-[width] duration-1000" style={{ width: `${(sec / 80) * 100}%` }} /></div>
    </div>
  );
};

const WeatherWidget = () => {
  const { tx } = useLang();
  return (
    <div data-testid="hero-weather-widget" className="glass rounded-2xl p-4 flex items-center gap-4 w-full sm:w-72">
      <CloudSun className="text-gold" size={36} />
      <div>
        <p className="text-xs text-sand">{tx("Cuaca hari ini · Surakarta", "Today's weather · Surakarta")}</p>
        <p className="text-2xl font-serif text-ivory">29°C <span className="text-sm font-sans text-sand">{tx("Cerah berawan", "Partly cloudy")}</span></p>
      </div>
    </div>
  );
};

export const Hero = () => {
  const { t } = useLang();
  return (
    <section id="home" data-testid="hero-section" className="relative min-h-screen flex items-end overflow-hidden">
      <img src={IMAGES.keraton} alt="Keraton Surakarta" className="absolute inset-0 w-full h-full object-cover hero-zoom" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />
      <div className="absolute inset-0 kawung opacity-60" />
      <div className="relative max-w-7xl mx-auto w-full px-5 md:px-10 pb-16 pt-32 grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8">
          <p className="kicker mb-6 fade-up" style={{ whiteSpace: "pre" }}>{HERO.kicker}</p>
          <h1 data-testid="hero-title" className="font-serif font-bold text-ivory leading-[0.85] text-[7rem] sm:text-[10rem] lg:text-[13rem] fade-up delay-1">SO<i className="text-gold">LO</i></h1>
          <p className="font-serif italic text-xl sm:text-2xl text-gold/90 mt-4 fade-up delay-2">{t(HERO.tagline)}</p>
          <p className="mt-5 max-w-xl text-sand text-base leading-relaxed fade-up delay-3">{t(HERO.desc)}</p>
          <div className="mt-8 flex flex-wrap gap-4 fade-up delay-4">
            <button data-testid="hero-cta-btn" onClick={() => scrollTo("destinasi")} className="btn-gold">{t(HERO.cta)} <ArrowDown size={16} /></button>
            <button data-testid="hero-packages-btn" onClick={() => scrollTo("paket")} className="btn-ghost">{t(HERO.cta2)}</button>
          </div>
          <div data-testid="hero-stats-bar" className="mt-12 flex gap-10 fade-up delay-5">
            {HERO.stats.map((s) => (
              <div key={s.v + s.id}><p className="font-serif text-4xl text-gold">{s.v}</p><p className="text-xs uppercase tracking-[0.2em] text-sand mt-1">{t(s)}</p></div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 flex flex-col gap-4 lg:items-end fade-up delay-4">
          <VideoWidget />
          <WeatherWidget />
        </div>
      </div>
    </section>
  );
};

import { useEffect, useState } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { LangContext } from "@/lib/lang";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { History } from "@/components/site/History";
import { Destinations } from "@/components/site/Destinations";
import { Culinary } from "@/components/site/Culinary";
import { MapSection } from "@/components/site/MapSection";
import { Packages } from "@/components/site/Packages";
import { Testimonials } from "@/components/site/Testimonials";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { Chatbot } from "@/components/site/Chatbot";

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("solo_lang") || "id");
  useEffect(() => { localStorage.setItem("solo_lang", lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="App bg-ink text-ivory min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <History />
          <Destinations />
          <Culinary />
          <MapSection />
          <Packages />
          <Testimonials />
          <Faq />
        </main>
        <Footer />
        <Chatbot />
        <Toaster theme="dark" position="top-center" />
      </div>
    </LangContext.Provider>
  );
}

export default App;

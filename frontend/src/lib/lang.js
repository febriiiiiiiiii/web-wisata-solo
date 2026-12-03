import { createContext, useContext } from "react";

export const LangContext = createContext({ lang: "id", setLang: () => {} });

export const useLang = () => {
  const { lang, setLang } = useContext(LangContext);
  const t = (o) => (o && typeof o === "object" ? o[lang] ?? o.id : o);
  const tx = (id, en) => (lang === "en" ? en : id);
  return { lang, setLang, t, tx };
};

export const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

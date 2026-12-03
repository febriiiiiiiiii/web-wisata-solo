import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { CHAT_FALLBACK, CHAT_DEFAULT } from "@/data/content";
import { useLang } from "@/lib/lang";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const sid = () => {
  let s = localStorage.getItem("solo_chat_sid");
  if (!s) { s = "s-" + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("solo_chat_sid", s); }
  return s;
};
const fallback = (q) => "⚠ Asisten AI sedang tidak tersedia. Jawaban cepat: " + (CHAT_FALLBACK.find((r) => r.k.some((k) => q.toLowerCase().includes(k)))?.a || CHAT_DEFAULT);

const streamChat = async (message, onDelta) => {
  const res = await fetch(`${API}/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ session_id: sid(), message }) });
  if (!res.ok) throw new Error("chat failed");
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "", got = false;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const parts = buf.split("\n\n"); buf = parts.pop();
    for (const p of parts) {
      const data = p.replace(/^data: /, "");
      if (data === "[DONE]") return got;
      const j = JSON.parse(data);
      if (j.error) throw new Error("llm error");
      if (j.delta) { got = true; onDelta(j.delta); }
    }
  }
  return got;
};

export const Chatbot = () => {
  const { tx } = useLang();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ role: "bot", text: "Halo! Saya asisten SOLO. Tanya soal paket, kuliner, jam kunjungan, atau cara bayar." }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs]);

  const append = (d) => setMsgs((m) => { const c = [...m]; c[c.length - 1] = { ...c[c.length - 1], text: c[c.length - 1].text + d }; return c; });
  const send = async (text) => {
    const q = (text ?? input).trim();
    if (!q || busy) return;
    setInput(""); setBusy(true);
    setMsgs((m) => [...m, { role: "user", text: q }, { role: "bot", text: "" }]);
    try { const ok = await streamChat(q, append); if (!ok) append(fallback(q)); }
    catch { setMsgs((m) => { const c = [...m]; c[c.length - 1] = { role: "bot", text: c[c.length - 1].text || fallback(q) }; return c; }); }
    setBusy(false);
  };
  const quick = [tx("Berapa harga paket?", "How much are packages?"), tx("Kuliner wajib coba?", "Must-try food?"), tx("Cara bayar?", "How to pay?")];

  return (<>
    <button data-testid="floating-ai-chatbot-btn" onClick={() => setOpen(!open)} className="fixed bottom-6 right-6 z-[1000] w-14 h-14 rounded-full bg-gold text-ink grid place-items-center shadow-[0_10px_40px_rgba(232,185,75,0.35)] hover:scale-105 transition-transform">{open ? <X /> : <MessageCircle />}</button>
    {open && (
      <div data-testid="chatbot-panel" className="fixed bottom-24 right-4 sm:right-6 z-[1000] w-[calc(100vw-2rem)] sm:w-96 h-[520px] max-h-[75vh] glass rounded-3xl flex flex-col overflow-hidden fade-up">
        <div className="px-5 py-4 border-b border-gold/15 flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-gold/15 text-gold grid place-items-center font-serif font-bold">S</span>
          <div><p className="text-sm text-ivory font-semibold">{tx("Asisten SOLO", "SOLO Assistant")}</p><p className="text-[11px] text-jade">● Online · AI</p></div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3" data-testid="chatbot-messages">
          {msgs.map((m, i) => (
            <div key={i} data-testid={`chat-msg-${m.role}`} className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${m.role === "user" ? "ml-auto bg-gold text-ink rounded-br-sm" : "bg-card text-ivory border border-gold/10 rounded-bl-sm"}`}>{m.text || <span className="typing"><i /><i /><i /></span>}</div>
          ))}
          {msgs.length === 1 && <div className="flex flex-wrap gap-2">{quick.map((q, i) => <button key={q} data-testid={`chat-quick-${i}`} onClick={() => send(q)} className="text-xs px-3 py-1.5 rounded-full border border-gold/30 text-gold hover:bg-gold/10">{q}</button>)}</div>}
          <div ref={end} />
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(); }} className="p-3 border-t border-gold/15 flex gap-2">
          <input data-testid="chatbot-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder={tx("Tulis pertanyaan…", "Type a question…")} className="field !mt-0 flex-1" />
          <button data-testid="chatbot-send-btn" disabled={busy} className="w-11 h-11 shrink-0 rounded-xl bg-gold text-ink grid place-items-center disabled:opacity-50"><Send size={16} /></button>
        </form>
      </div>
    )}
  </>);
};

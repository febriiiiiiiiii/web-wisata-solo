import { useEffect, useState } from "react";
import { Copy, CreditCard, Wallet, QrCode, CheckCircle2, Printer } from "lucide-react";
import { toast } from "sonner";
import { rupiah } from "@/data/content";
import { useLang } from "@/lib/lang";

const Nav = ({ back, next, nextLabel, disabled, testid }) => {
  const { tx } = useLang();
  return (
    <div className="flex justify-between gap-3 mt-6">
      {back ? <button data-testid="booking-back-btn" onClick={back} className="btn-ghost text-sm">{tx("Kembali", "Back")}</button> : <span />}
      <button data-testid={testid} onClick={next} disabled={disabled} className="btn-gold text-sm disabled:opacity-40 disabled:cursor-not-allowed">{nextLabel}</button>
    </div>
  );
};

export const StepDetail = ({ pkg, next }) => {
  const { tx, lang } = useLang();
  return (
    <div data-testid="booking-step-detail">
      <ol className="mt-4 border-l border-gold/30 ml-2 space-y-4">
        {pkg.itin.map(([time, id, en]) => (
          <li key={time + id} className="pl-5 relative"><span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-gold" /><p className="text-xs text-gold font-semibold">{time}</p><p className="text-sm text-ivory">{lang === "en" ? en : id}</p></li>
        ))}
      </ol>
      <p className="mt-5 text-xs text-muted">{tx("Termasuk pemandu, transportasi lokal, dan tiket masuk. Minimal 2 orang.", "Includes guide, local transport and entrance tickets. Minimum 2 people.")}</p>
      <Nav next={next} nextLabel={tx("Pesan Sekarang", "Book Now")} testid="booking-start-btn" />
    </div>
  );
};

const Field = ({ label, children }) => (<label className="block"><span className="text-xs uppercase tracking-wider text-muted">{label}</span>{children}</label>);

export const StepForm = ({ form, setForm, total, back, next }) => {
  const { tx } = useLang();
  const today = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  const set = (k) => (e) => setForm({ ...form, [k]: k === "pax" ? Math.max(1, Math.min(20, Number(e.target.value) || 1)) : e.target.value });
  const valid = form.date && form.name.trim().length >= 1 && form.pax >= 1 && form.pax <= 20;
  return (
    <div data-testid="booking-step-form" className="mt-4 space-y-4">
      <Field label={tx("Tanggal tur", "Tour date")}><input data-testid="booking-date-input" type="date" min={today} value={form.date} onChange={set("date")} className="field" /></Field>
      <Field label={tx("Jumlah peserta (1–20)", "Participants (1–20)")}><input data-testid="booking-participants-input" type="number" min={1} max={20} value={form.pax} onChange={set("pax")} className="field" /></Field>
      <Field label={tx("Nama pemesan", "Full name")}><input data-testid="booking-name-input" value={form.name} onChange={set("name")} className="field" placeholder="Nama lengkap" /></Field>
      <Field label={tx("No. WhatsApp (opsional)", "WhatsApp (optional)")}><input data-testid="booking-phone-input" value={form.phone} onChange={set("phone")} className="field" placeholder="+62" /></Field>
      <div className="flex justify-between items-center rounded-2xl bg-ink/60 border border-gold/15 p-4"><span className="text-sm text-sand">Total</span><span data-testid="booking-total" className="font-serif text-2xl text-gold">{rupiah(total)}</span></div>
      <Nav back={back} next={next} disabled={!valid} nextLabel={tx("Lanjut ke Pembayaran", "Continue to Payment")} testid="booking-form-next-btn" />
    </div>
  );
};

const METHODS = [
  { id: "va", label: "BCA Virtual Account", icon: CreditCard },
  { id: "ewallet", label: "e-Wallet (GoPay / OVO / DANA)", icon: Wallet },
  { id: "qris", label: "QRIS", icon: QrCode },
];
export const methodLabel = (id) => METHODS.find((m) => m.id === id)?.label;

export const StepPay = ({ method, setMethod, total, back, next }) => {
  const { tx } = useLang();
  return (
    <div data-testid="booking-payment-select" className="mt-4 space-y-3">
      {METHODS.map((m) => (
        <button key={m.id} data-testid={`booking-method-${m.id}`} onClick={() => setMethod(m.id)} className={`w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-colors ${method === m.id ? "border-gold bg-gold/10" : "border-gold/15 hover:border-gold/40"}`}>
          <m.icon className="text-gold" size={22} /><span className="text-sm text-ivory flex-1">{m.label}</span>
          <span className={`w-4 h-4 rounded-full border-2 ${method === m.id ? "border-gold bg-gold" : "border-muted"}`} />
        </button>
      ))}
      <p className="text-sm text-sand pt-2">Total: <span className="text-gold font-semibold">{rupiah(total)}</span></p>
      <Nav back={back} next={next} disabled={!method} nextLabel={tx("Bayar Sekarang", "Pay Now")} testid="booking-pay-btn" />
    </div>
  );
};

export const FakeQR = ({ seed, size = 21 }) => {
  let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const cells = Array.from({ length: size * size }, (_, i) => { h = (h * 1103515245 + 12345) >>> 0; const x = i % size, y = Math.floor(i / size); const finder = (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7); return finder ? (x % 6 === 0 || y % 6 === 0 || (x % 7 > 1 && x % 7 < 5 && y % 7 > 1 && y % 7 < 5) || (x >= size - 7 && ((size - 1 - x) % 6 === 0 || ((size - 1 - x) > 1 && (size - 1 - x) < 5 && y > 1 && y < 5))) || (y >= size - 7 && ((size - 1 - y) % 6 === 0 || ((size - 1 - y) > 1 && (size - 1 - y) < 5 && x > 1 && x < 5)))) : (h >> 16) & 1; });
  return <div data-testid="fake-qr" className="grid bg-white p-2 rounded-lg w-40 h-40" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>{cells.map((c, i) => <span key={i} className={c ? "bg-ink" : ""} />)}</div>;
};

const Countdown = ({ deadline }) => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const iv = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(iv); }, []);
  const s = Math.max(0, Math.floor((deadline - now) / 1000));
  const p = (n) => String(n).padStart(2, "0");
  return <span data-testid="booking-countdown" className="font-mono text-gold text-lg">{p(Math.floor(s / 3600))}:{p(Math.floor((s % 3600) / 60))}:{p(s % 60)}</span>;
};

export const StepInstruction = ({ method, total, booking, paid }) => {
  const { tx } = useLang();
  const copy = (v) => { navigator.clipboard?.writeText(v); toast(tx("Disalin", "Copied")); };
  return (
    <div data-testid="booking-step-instruction" className="mt-4 space-y-4">
      <div className="rounded-2xl bg-ink/60 border border-gold/15 p-5 space-y-3">
        <div className="flex justify-between text-sm"><span className="text-muted">{tx("Metode", "Method")}</span><span className="text-ivory">{methodLabel(method)}</span></div>
        <div className="flex justify-between text-sm"><span className="text-muted">{tx("Penerima", "Recipient")}</span><span className="text-ivory font-semibold">SOLO SPIRIT OF JAVA</span></div>
        <div className="flex justify-between text-sm"><span className="text-muted">Total</span><span className="text-gold font-semibold">{rupiah(total)}</span></div>
        <div className="flex justify-between text-sm items-center"><span className="text-muted">{tx("Batas bayar", "Pay within")}</span><Countdown deadline={booking.deadline} /></div>
      </div>
      {method === "qris" ? (
        <div className="flex flex-col items-center gap-2"><FakeQR seed={booking.code} /><p className="text-xs text-sand">{tx("Pindai QRIS dengan aplikasi bank / e-wallet", "Scan QRIS with any bank / e-wallet app")}</p></div>
      ) : (
        <div className="rounded-2xl border border-gold/30 p-5 flex items-center justify-between">
          <div><p className="text-xs text-muted">{method === "va" ? tx("Nomor Virtual Account BCA", "BCA Virtual Account number") : tx("Nomor tujuan e-wallet", "E-wallet destination number")}</p><p data-testid="booking-va-number" className="font-mono text-xl text-ivory tracking-wider">{method === "va" ? booking.va : "0812-3456-7890"}</p></div>
          <button data-testid="booking-copy-btn" onClick={() => copy(method === "va" ? booking.va : "081234567890")} className="icon-btn"><Copy size={16} /></button>
        </div>
      )}
      <p className="text-xs text-muted">{tx("Simulasi saja — tidak ada pembayaran sungguhan.", "Simulation only — no real payment is made.")}</p>
      <button data-testid="booking-pay-confirm-btn" onClick={paid} className="btn-gold w-full justify-center">{tx("Saya Sudah Bayar", "I Have Paid")}</button>
    </div>
  );
};

export const StepTicket = ({ pkg, form, total, method, booking, close }) => {
  const { tx, lang } = useLang();
  const rows = [[tx("Paket", "Package"), lang === "en" ? pkg.nameEn : pkg.name], [tx("Tanggal", "Date"), new Date(form.date + "T00:00:00").toLocaleDateString(lang === "en" ? "en-GB" : "id-ID", { dateStyle: "long" })], [tx("Peserta", "Guests"), `${form.pax} ${tx("orang", "people")}`], [tx("Pemesan", "Name"), form.name], [tx("Pembayaran", "Payment"), methodLabel(method)], ["Total", rupiah(total)]];
  return (
    <div data-testid="booking-eticket-card" className="mt-4">
      <div className="rounded-3xl overflow-hidden border border-gold/40 bg-gradient-to-br from-card to-ink">
        <div className="p-5 bg-gold text-ink flex items-center justify-between"><span className="font-serif text-xl font-bold">SO<i>LO</i> E-Ticket</span><CheckCircle2 /></div>
        <div className="p-6 grid sm:grid-cols-[1fr_auto] gap-6">
          <div className="space-y-2">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 text-sm"><span className="text-muted">{k}</span><span className="text-ivory text-right">{v}</span></div>)}</div>
          <div className="flex flex-col items-center gap-2"><FakeQR seed={booking.code} /><p data-testid="booking-code" className="font-mono text-gold text-sm">{booking.code}</p></div>
        </div>
        <div className="border-t border-dashed border-gold/30 px-6 py-3 text-xs text-jade">{tx("LUNAS · Tunjukkan e-ticket ini kepada pemandu", "PAID · Show this e-ticket to your guide")}</div>
      </div>
      <div className="flex gap-3 mt-5">
        <button data-testid="booking-print-btn" onClick={() => window.print()} className="btn-ghost text-sm"><Printer size={15} />{tx("Cetak", "Print")}</button>
        <button data-testid="booking-done-btn" onClick={close} className="btn-gold text-sm flex-1 justify-center">{tx("Selesai", "Done")}</button>
      </div>
    </div>
  );
};

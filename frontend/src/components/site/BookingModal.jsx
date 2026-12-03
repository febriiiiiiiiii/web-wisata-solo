import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { rupiah } from "@/data/content";
import { useLang } from "@/lib/lang";
import { StepDetail, StepForm, StepPay, StepInstruction, StepTicket } from "./BookingSteps";

const code = () => "SOLO-" + new Date().getFullYear() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();

export const BookingModal = ({ pkg, onClose }) => {
  const { tx, lang } = useLang();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ date: "", pax: 2, name: "", phone: "" });
  const [method, setMethod] = useState("");
  const [booking, setBooking] = useState(null);

  useEffect(() => { if (pkg) { setStep(0); setMethod(""); setBooking(null); setForm({ date: "", pax: 2, name: "", phone: "" }); } }, [pkg]);

  const total = pkg ? pkg.price * form.pax : 0;
  const titles = [tx("Detail Paket", "Package Details"), tx("Data Pemesanan", "Booking Details"), tx("Metode Pembayaran", "Payment Method"), tx("Instruksi Pembayaran", "Payment Instructions"), "E-Ticket"];

  const toInstruction = () => {
    setBooking({ code: code(), deadline: Date.now() + 24 * 3600 * 1000, va: "8808" + Math.floor(1e8 + Math.random() * 9e8) });
    setStep(3);
  };
  const paid = () => { setStep(4); toast.success(tx("Pembayaran terkonfirmasi (simulasi)", "Payment confirmed (simulation)")); };

  return (
    <Dialog open={!!pkg} onOpenChange={(o) => !o && onClose()}>
      <DialogContent data-testid="booking-modal" className="bg-elev border-gold/20 text-ivory max-w-xl max-h-[92vh] overflow-y-auto">
        {pkg && (<>
          <div className="flex gap-1.5 mb-1">{titles.map((_, i) => <span key={i} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-gold" : "bg-white/10"}`} />)}</div>
          <p className="kicker">{tx("Langkah", "Step")} {step + 1}/5 · {titles[step]}</p>
          <DialogTitle className="font-serif text-2xl">{lang === "en" ? pkg.nameEn : pkg.name}</DialogTitle>
          <DialogDescription className="text-sand text-sm">{rupiah(pkg.price)} / {tx("orang", "person")}</DialogDescription>
          {step === 0 && <StepDetail pkg={pkg} next={() => setStep(1)} />}
          {step === 1 && <StepForm form={form} setForm={setForm} total={total} back={() => setStep(0)} next={() => setStep(2)} />}
          {step === 2 && <StepPay method={method} setMethod={setMethod} total={total} back={() => setStep(1)} next={toInstruction} />}
          {step === 3 && <StepInstruction method={method} total={total} booking={booking} paid={paid} />}
          {step === 4 && <StepTicket pkg={pkg} form={form} total={total} method={method} booking={booking} close={onClose} />}
        </>)}
      </DialogContent>
    </Dialog>
  );
};

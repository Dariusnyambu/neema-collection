import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { z } from "zod";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { FiCheck, FiCreditCard, FiSmartphone, FiTruck, FiLock } from "react-icons/fi";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout · Neema Collections" }] }),
  component: CheckoutPage,
});

const schema = z.object({
  fullName: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^(\+?254|0)?7\d{8}$/, "Valid Kenyan phone required"),
  county: z.string().trim().min(2).max(50),
  town: z.string().trim().min(2).max(80),
  address: z.string().trim().min(3).max(200),
  notes: z.string().max(300).optional(),
});

const counties = ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika", "Nyeri", "Machakos", "Kakamega", "Other"];

const deliveryOptions = [
  { id: "express", label: "Nairobi Express", desc: "Same-day delivery", fee: 300 },
  { id: "standard", label: "Standard Delivery", desc: "2-4 business days", fee: 500 },
  { id: "pickup", label: "Pickup Station", desc: "Collect at nearest point", fee: 150 },
];

function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [delivery, setDelivery] = useState(deliveryOptions[0]);
  const [payment, setPayment] = useState<"mpesa" | "card" | "cod">("mpesa");
  const [mpesaOpen, setMpesaOpen] = useState(false);
  const [processing, setProcessing] = useState(false);

  const [form, setForm] = useState({
    fullName: user?.name || "",
    phone: user?.phone || "",
    county: "Nairobi",
    town: "",
    address: "",
    notes: "",
  });

  const upd = (k: string) => (e: any) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const deliveryFee = subtotal >= 5000 && delivery.id === "express" ? 0 : delivery.fee;
  const total = subtotal + deliveryFee;

  if (items.length === 0 && !processing) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto px-6 py-32 text-center">
          <h1 className="font-display text-4xl mb-4">Your bag is empty</h1>
          <p className="text-muted-foreground mb-8">Add some products to checkout.</p>
          <Link to="/" className="inline-block bg-gradient-brand text-white px-8 py-4 rounded-full font-semibold">
            Continue Shopping
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const submitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) { toast.error(r.error.issues[0].message); return; }
    setStep(1);
  };

  const placeOrder = async () => {
    if (payment === "mpesa") {
      setMpesaOpen(true);
      return;
    }
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));
    toast.success("Order placed successfully! 🎉");
    clear();
    navigate({ to: "/" });
  };

  const confirmMpesa = async () => {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 2200));
    setMpesaOpen(false);
    toast.success(`Mpesa payment of KES ${total.toLocaleString()} confirmed! 🎉`);
    clear();
    navigate({ to: "/" });
  };

  return (
    <div className="bg-secondary/30 min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 sm:px-6 py-8 lg:py-12">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">Checkout</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <FiLock className="text-[#FF1493]" /> Secure checkout
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Steps */}
            <div className="flex gap-2 mb-2">
              {["Details", "Payment"].map((s, i) => (
                <div key={s} className={`flex-1 h-1.5 rounded-full ${i <= step ? "bg-gradient-brand" : "bg-border"}`} />
              ))}
            </div>

            {step === 0 && (
              <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                onSubmit={submitDetails} className="bg-card rounded-3xl p-6 sm:p-8 space-y-4 shadow-soft">
                <h2 className="font-display text-2xl mb-2">Delivery Details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name" value={form.fullName} onChange={upd("fullName")} />
                  <Field label="Phone" value={form.phone} onChange={upd("phone")} placeholder="07XXXXXXXX" />
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">County</label>
                    <select value={form.county} onChange={upd("county")}
                      className="w-full px-4 py-3 rounded-2xl bg-secondary border border-transparent focus:border-[#FF1493] focus:outline-none">
                      {counties.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <Field label="Town / Area" value={form.town} onChange={upd("town")} />
                </div>
                <Field label="Delivery Address" value={form.address} onChange={upd("address")} />
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Order Notes (optional)</label>
                  <textarea value={form.notes} onChange={upd("notes")} rows={2}
                    className="w-full px-4 py-3 rounded-2xl bg-secondary border border-transparent focus:border-[#FF1493] focus:outline-none resize-none" />
                </div>

                <div className="pt-2">
                  <h3 className="font-display text-lg mb-3">Delivery Method</h3>
                  <div className="space-y-2">
                    {deliveryOptions.map((d) => (
                      <button key={d.id} type="button" onClick={() => setDelivery(d)}
                        className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-smooth ${
                          delivery.id === d.id ? "border-[#FF1493] bg-[#FF1493]/5" : "border-border hover:border-[#FF1493]/40"
                        }`}>
                        <FiTruck className="text-[#2D0AA8] w-5 h-5" />
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{d.label}</p>
                          <p className="text-xs text-muted-foreground">{d.desc}</p>
                        </div>
                        <p className="font-semibold">{d.fee === 0 ? "FREE" : `KES ${d.fee}`}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="w-full bg-gradient-brand text-white py-4 rounded-full font-semibold hover:shadow-glow transition-smooth">
                  Continue to Payment
                </button>
              </motion.form>
            )}

            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card rounded-3xl p-6 sm:p-8 space-y-4 shadow-soft">
                <h2 className="font-display text-2xl mb-2">Payment Method</h2>
                <div className="space-y-2">
                  {[
                    { id: "mpesa", icon: <FiSmartphone />, label: "M-Pesa", desc: "Pay via Safaricom STK Push" },
                    { id: "card", icon: <FiCreditCard />, label: "Visa / Mastercard", desc: "Secure card payment" },
                    { id: "cod", icon: <FiTruck />, label: "Cash on Delivery", desc: "Pay when you receive" },
                  ].map((p) => (
                    <button key={p.id} type="button" onClick={() => setPayment(p.id as any)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-smooth ${
                        payment === p.id ? "border-[#FF1493] bg-[#FF1493]/5" : "border-border hover:border-[#FF1493]/40"
                      }`}>
                      <span className="w-10 h-10 rounded-full bg-gradient-brand text-white flex items-center justify-center">{p.icon}</span>
                      <div className="flex-1">
                        <p className="font-semibold">{p.label}</p>
                        <p className="text-xs text-muted-foreground">{p.desc}</p>
                      </div>
                      {payment === p.id && <FiCheck className="text-[#FF1493] w-5 h-5" />}
                    </button>
                  ))}
                </div>

                <div className="flex gap-3 pt-4">
                  <button onClick={() => setStep(0)} className="flex-1 py-4 rounded-full border-2 border-border font-semibold hover:bg-secondary">
                    Back
                  </button>
                  <button onClick={placeOrder} disabled={processing}
                    className="flex-[2] bg-gradient-brand text-white py-4 rounded-full font-semibold hover:shadow-glow transition-smooth disabled:opacity-60">
                    {processing ? "Processing..." : `Place Order · KES ${total.toLocaleString()}`}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <aside className="lg:sticky lg:top-28 h-fit bg-card rounded-3xl p-6 shadow-soft">
            <h2 className="font-display text-xl mb-4">Order Summary</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
              {items.map((it) => (
                <div key={it.id} className="flex gap-3">
                  <div className="relative">
                    <img src={it.image} alt={it.name} className="w-14 h-16 object-cover rounded-lg" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#FF1493] text-white text-[10px] rounded-full flex items-center justify-center font-bold">{it.qty}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{it.name}</p>
                    <p className="text-xs text-muted-foreground">{it.category}</p>
                  </div>
                  <p className="text-sm font-semibold">KES {(it.price * it.qty).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">KES {subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span className="font-semibold">{deliveryFee === 0 ? "FREE" : `KES ${deliveryFee}`}</span></div>
              <div className="flex justify-between text-base pt-2 border-t mt-2">
                <span className="font-display font-bold">Total</span>
                <span className="font-display font-bold text-[#2D0AA8]">KES {total.toLocaleString()}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* M-Pesa Modal */}
      <AnimatePresence>
        {mpesaOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-3xl max-w-sm w-full overflow-hidden">
              <div className="bg-[#1B7A3E] text-white p-6 text-center">
                <div className="font-bold text-2xl tracking-wide">M-PESA</div>
                <p className="text-sm opacity-90">Safaricom STK Push</p>
              </div>
              <div className="p-6 space-y-4">
                {!processing ? (
                  <>
                    <p className="text-sm text-center text-muted-foreground">
                      Confirm your Mpesa number to receive a payment prompt
                    </p>
                    <input defaultValue={form.phone} className="w-full px-4 py-3 rounded-2xl bg-secondary text-center font-semibold tracking-wider" />
                    <div className="bg-secondary rounded-2xl p-4 text-center">
                      <p className="text-xs text-muted-foreground">Amount</p>
                      <p className="font-display text-3xl font-bold text-[#1B7A3E]">KES {total.toLocaleString()}</p>
                    </div>
                    <button onClick={confirmMpesa} className="w-full bg-[#1B7A3E] text-white py-3.5 rounded-full font-semibold">
                      Send Payment Request
                    </button>
                    <button onClick={() => setMpesaOpen(false)} className="w-full text-sm text-muted-foreground py-2">Cancel</button>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-14 h-14 mx-auto mb-4 border-4 border-[#1B7A3E] border-t-transparent rounded-full animate-spin" />
                    <p className="font-semibold">Waiting for confirmation...</p>
                    <p className="text-sm text-muted-foreground mt-2">Check your phone and enter your M-Pesa PIN</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

function Field({ label, ...props }: any) {
  return (
    <div>
      <label className="text-xs text-muted-foreground mb-1.5 block">{label}</label>
      <input {...props}
        className="w-full px-4 py-3 rounded-2xl bg-secondary border border-transparent focus:border-[#FF1493] focus:outline-none transition-smooth" />
    </div>
  );
}

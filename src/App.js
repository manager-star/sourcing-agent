import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Package, ClipboardList, CreditCard, Truck, Phone, Send, Loader2, CheckCircle2, Link as LinkIcon } from "lucide-react";

const CONFIG = {
  BRAND: {
    name: "ATG Sourcing",
    tagline: "Tell us what you need — we’ll source, invoice, and ship.",
  },
  CONTACT: {
    email: "you@example.com",
    phone: "+233 00 000 0000",
    whatsapp: "233000000000",
  },
  EMAILJS: {
    ENABLED: false,
    PUBLIC_KEY: "YOUR_PUBLIC_KEY",
    SERVICE_ID: "YOUR_SERVICE_ID",
    TEMPLATE_ID: "YOUR_TEMPLATE_ID",
  },
};

export default function SourcingAgentSite() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    itemDescription: "",
    targetPrice: "",
    quantity: "",
    destinationCountry: "",
    notes: "",
  });

  const [trackingNumber, setTrackingNumber] = useState("");
  const trackingUrl = useMemo(() => buildTrackingURL(trackingNumber), [trackingNumber]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      if (CONFIG.EMAILJS.ENABLED) {
        const emailjs = (await import("@emailjs/browser")).default;
        emailjs.init(CONFIG.EMAILJS.PUBLIC_KEY);
        await emailjs.send(CONFIG.EMAILJS.SERVICE_ID, CONFIG.EMAILJS.TEMPLATE_ID, {
          name: form.name,
          email: form.email,
          phone: form.phone,
          itemDescription: form.itemDescription,
          targetPrice: form.targetPrice,
          quantity: form.quantity,
          destinationCountry: form.destinationCountry,
          notes: form.notes,
        });
      } else {
        const subject = encodeURIComponent("New sourcing enquiry");
        const body = encodeURIComponent(
          `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nItem: ${form.itemDescription}\nTarget Price: ${form.targetPrice}\nQuantity: ${form.quantity}\nDestination: ${form.destinationCountry}\nNotes: ${form.notes}`
        );
        window.location.href = `mailto:${CONFIG.CONTACT.email}?subject=${subject}&body=${body}`;
      }

      setSent(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        itemDescription: "",
        targetPrice: "",
        quantity: "",
        destinationCountry: "",
        notes: "",
      });
    } catch (err) {
      console.error(err);
      setError("Could not send your enquiry. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-black text-white grid place-items-center font-bold">ATG</div>
            <div className="leading-tight">
              <h1 className="text-xl font-semibold">{CONFIG.BRAND.name}</h1>
              <p className="text-xs text-gray-500">Sourcing • Invoicing • Shipping</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="#enquiry" className="hover:underline">Enquiry</a>
            <a href="#process" className="hover:underline">Process</a>
            <a href="#track" className="hover:underline">Track</a>
            <a href={`https://wa.me/${CONFIG.CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl border hover:bg-gray-100">
              <Phone className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 pt-10 pb-8">
        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.5}} className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{CONFIG.BRAND.tagline}</h2>
            <p className="text-gray-600 mb-6">Share your request, we confirm availability and pricing, send an invoice, and ship with tracking. Simple.</p>
            <div className="flex flex-wrap gap-3">
              <a href="#enquiry" className="px-4 py-2 rounded-2xl bg-black text-white inline-flex items-center gap-2">
                <ClipboardList className="w-4 h-4"/> Start an enquiry
              </a>
              <a href="#track" className="px-4 py-2 rounded-2xl border inline-flex items-center gap-2">
                <Truck className="w-4 h-4"/> Track order
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="enquiry" className="max-w-6xl mx-auto px-4 pb-12">
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <ClipboardList className="w-5 h-5"/>
            <h3 className="text-xl font-semibold">Send an enquiry</h3>
          </div>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            <Input label="Your Name" required value={form.name} onChange={(v)=>setForm({...form, name:v})} />
            <Input label="Email" type="email" required value={form.email} onChange={(v)=>setForm({...form, email:v})} />
            <Input label="Phone / WhatsApp" value={form.phone} onChange={(v)=>setForm({...form, phone:v})} />
            <Input label="Target Price (optional)" value={form.targetPrice} onChange={(v)=>setForm({...form, targetPrice:v})} />
            <Input label="Quantity" required value={form.quantity} onChange={(v)=>setForm({...form, quantity:v})} />
            <Input label="Destination Country" required value={form.destinationCountry} onChange={(v)=>setForm({...form, destinationCountry:v})} />
            <Textarea className="md:col-span-2" label="What do you need?" required value={form.itemDescription} onChange={(v)=>setForm({...form, itemDescription:v})} />
            <Textarea className="md:col-span-2" label="Notes" value={form.notes} onChange={(v)=>setForm({...form, notes:v})} />
            <div className="md:col-span-2 flex items-center gap-3">
              <button disabled={sending} className="px-4 py-2 rounded-2xl bg-black text-white inline-flex items-center gap-2 disabled:opacity-60">
                {sending ? <Loader2 className="w-4 h-4 animate-spin"/> : <Send className="w-4 h-4"/>}
                {sending ? "Sending..." : "Send enquiry"}
              </button>
              {sent && (<span className="inline-flex items-center gap-2 text-green-600 text-sm"><CheckCircle2 className="w-4 h-4"/> Enquiry sent.</span>)}
              {error && <span className="text-red-600 text-sm">{error}</span>}
            </div>
          </form>
        </div>
      </section>

      <section id="track" className="max-w-6xl mx-auto px-4 pb-20">
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Truck className="w-5 h-5"/>
            <h3 className="text-xl font-semibold">Track your shipment</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Input label="Tracking number" value={trackingNumber} onChange={setTrackingNumber} placeholder="Enter tracking" />
              {trackingUrl && (<a href={trackingUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm px-3 py-2 rounded-2xl border hover:bg-gray-50"><LinkIcon className="w-4 h-4"/> Open link</a>)}
            </div>
            <div>
              <iframe title="17TRACK" className="w-full h-64 rounded-xl border" src="https://t.17track.net/en#nums=" />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="font-semibold mb-2">{CONFIG.BRAND.name}</div>
            <p className="text-gray-600">Licensed sourcing agent. Reliable procurement and logistics.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Input({label, className = "", onChange, ...rest}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm text-gray-700">{label}</span>
      <input {...rest} onChange={(e)=>onChange?.(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded-xl" />
    </label>
  );
}

function Textarea({label, className = "", onChange, ...rest}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm text-gray-700">{label}</span>
      <textarea {...rest} onChange={(e)=>onChange?.(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded-xl h-28 resize-y" />
    </label>
  );
}

function buildTrackingURL(code) {
  if (!code || code.trim().length < 5) return "";
  const c = code.trim().toUpperCase();
  if (c.startsWith("1Z")) return `https://www.ups.com/track?tracknum=${encodeURIComponent(c)}`;
  if (/^[0-9]{12,15}$/.test(c)) return `https://tools.usps.com/go/TrackConfirmAction?tLabels=${encodeURIComponent(c)}`;
  if (/^[0-9]{10,20}$/.test(c) && c.includes("DHL")) return `https://www.dhl.com/global-en/home/tracking/tracking-express.html?tracking-id=${encodeURIComponent(c)}`;
  if (/^[A-Z]{2}[0-9]{9}[A-Z]{2}$/.test(c)) return `https://www.17track.net/en?nums=${encodeURIComponent(c)}`;
  return `https://www.17track.net/en?nums=${encodeURIComponent(c)}`;
}

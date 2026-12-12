"use client";
import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", phone:"", eventType:"", eventDate:"", guests:"", budget:"", location:"", message:"" });
  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website event enquiry - ${form.name}`);
    const body = encodeURIComponent(Object.entries(form).map(([k,v]) => `${k}: ${v}`).join("\n"));
    window.location.href = `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@your-domain.com"}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  const field = "w-full border border-[#d8d3c9] bg-white px-4 py-3 text-sm outline-none focus:border-[#b18c4d]";
  return <form onSubmit={submit} className="grid gap-5 bg-white p-6 md:p-9">
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="text-xs font-bold uppercase tracking-wider">Full name *<input required name="name" value={form.name} onChange={update} className={`${field} mt-2`} /></label>
      <label className="text-xs font-bold uppercase tracking-wider">Email *<input required type="email" name="email" value={form.email} onChange={update} className={`${field} mt-2`} /></label>
      <label className="text-xs font-bold uppercase tracking-wider">Phone / WhatsApp<input name="phone" value={form.phone} onChange={update} className={`${field} mt-2`} /></label>
      <label className="text-xs font-bold uppercase tracking-wider">Event type<select name="eventType" value={form.eventType} onChange={update} className={`${field} mt-2`}><option value="">Select event type</option><option>Corporate event</option><option>Anniversary / celebration</option><option>Networking event</option><option>Private event</option><option>Other</option></select></label>
      <label className="text-xs font-bold uppercase tracking-wider">Event date<input type="date" name="eventDate" value={form.eventDate} onChange={update} className={`${field} mt-2`} /></label>
      <label className="text-xs font-bold uppercase tracking-wider">Expected guests<input name="guests" value={form.guests} onChange={update} className={`${field} mt-2`} placeholder="e.g. 100" /></label>
      <label className="text-xs font-bold uppercase tracking-wider">Indicative budget<select name="budget" value={form.budget} onChange={update} className={`${field} mt-2`}><option value="">Prefer to discuss</option><option>Under AED 5,000</option><option>AED 5,000–15,000</option><option>AED 15,000–30,000</option><option>AED 30,000–75,000</option><option>AED 75,000+</option></select></label>
      <label className="text-xs font-bold uppercase tracking-wider">Event location<input name="location" value={form.location} onChange={update} className={`${field} mt-2`} placeholder="Dubai, Sharjah, Ajman..." /></label>
    </div>
    <label className="text-xs font-bold uppercase tracking-wider">Tell us about your event<textarea name="message" value={form.message} onChange={update} rows={5} className={`${field} mt-2`} placeholder="Your vision, requirements, venue ideas or anything else we should know." /></label>
    <p className="text-xs leading-5 text-[#77736b]">By submitting, you agree that our team may use these details to respond to your enquiry. Add your approved Privacy Policy before launch.</p>
    <button className="gold-button w-fit" type="submit">Send enquiry</button>
    {sent && <p role="status" className="text-sm text-[#65502d]">Your email application should open with the enquiry details. If it does not, please contact us directly.</p>}
  </form>;
}

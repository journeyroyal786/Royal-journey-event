import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
export const metadata: Metadata = { title: "Contact & Request a Quote", description: "Tell Royal Journey about your event and request a tailored quotation." };
export default function ContactPage() {
 return <section className="section-pad min-h-[70vh] pt-40"><div className="container grid gap-14 md:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">Let’s plan something memorable</p><div className="gold-rule"/><h1 className="section-title">Tell us what you’re imagining.</h1><p className="mt-6 leading-8 text-[#625e56]">Share a few details and our team can follow up to understand your requirements and prepare the next steps.</p><p className="mt-8 text-sm text-[#625e56]">Dubai, United Arab Emirates<br/>Serving Dubai, Sharjah and Ajman</p></div><ContactForm /></div></section>;
}

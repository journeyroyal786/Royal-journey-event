import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";

const services = [
  "Corporate events & conferences",
  "Anniversaries & private celebrations",
  "Networking & brand events",
  "Stage, lighting & visual production",
  "Venue, catering & hospitality",
  "Photography, entertainment & staffing"
];

const steps = [
  ["01", "Tell us your idea", "Share the occasion, date, guest count and the atmosphere you have in mind."],
  ["02", "Shape the experience", "We develop a tailored concept, recommend suppliers and prepare your quotation."],
  ["03", "Bring it to life", "Our team coordinates the details and manages delivery on the event day."]
];

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[760px] items-end overflow-hidden bg-[#11100e] text-white md:min-h-[850px]">
        <Image
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=2200&q=85"
          alt="Elegant event venue set for a celebration"
          fill priority sizes="100vw" className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/20" />
        <div className="container relative z-10 pb-24 pt-40">
          <p className="eyebrow mb-7">Event management · Dubai · UAE</p>
          <h1 className="max-w-4xl font-serif text-5xl leading-[1.03] tracking-[-.045em] md:text-8xl">
            Moments made<br /><span className="text-[#d2b477] italic">extraordinary.</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            Thoughtfully planned events, creative production and seamless execution — shaped around your vision and your budget.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link className="gold-button" href="/contact">Plan your event <ArrowUpRight size={15} className="ml-3" /></Link>
            <Link className="outline-button" href="/services">Explore services</Link>
          </div>
          <div className="mt-20 flex items-center gap-4 text-xs uppercase tracking-[.18em] text-white/55">
            <span className="h-px w-12 bg-[#c7a66a]" /> Dubai · Sharjah · Ajman
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container grid gap-12 md:grid-cols-[.9fr_1.1fr] md:items-end">
          <div>
            <p className="eyebrow">The Royal Journey approach</p>
            <div className="gold-rule" />
            <h2 className="section-title">A remarkable event should feel like <em>you.</em></h2>
          </div>
          <div className="max-w-xl md:pb-2">
            <p className="text-lg leading-8 text-[#5e5a53]">From the first idea to the final guest departure, we bring creativity, careful planning and dependable coordination together to create experiences worth remembering.</p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[.15em]">Discover our story <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-[#151411] py-24 text-white">
        <div className="container">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div><p className="eyebrow">What we do</p><h2 className="section-title mt-5">Every detail.<br /><em className="text-[#d2b477]">One clear vision.</em></h2></div>
            <Link href="/services" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-[#d2b477]">All services <ArrowUpRight size={16} /></Link>
          </div>
          <div className="mt-16 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <div key={service} className="min-h-44 bg-[#151411] p-8 transition-colors hover:bg-[#211e18]">
                <span className="text-xs text-[#c7a66a]">0{i + 1}</span>
                <h3 className="mt-8 max-w-xs font-serif text-2xl leading-snug">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">How we work</p>
            <h2 className="section-title mx-auto mt-5">Clear thinking. Calm execution.</h2>
            <p className="mt-6 leading-8 text-[#6b675f]">A collaborative process that keeps your goals, guests and budget at the centre.</p>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {steps.map(([number, title, body]) => (
              <div key={number} className="border-t border-[#c7a66a] pt-6">
                <span className="font-serif text-4xl text-[#c7a66a]">{number}</span>
                <h3 className="mt-6 font-serif text-2xl">{title}</h3>
                <p className="mt-4 leading-7 text-[#6b675f]">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#d8c49e] py-20">
        <div className="container grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="eyebrow text-[#65502d]">Your occasion starts here</p><h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">Have an idea? Let’s make it happen.</h2></div>
          <Link href="/contact" className="inline-flex min-h-14 items-center justify-center bg-[#171511] px-8 text-xs font-bold uppercase tracking-[.16em] text-white">Start an enquiry <ArrowUpRight size={16} className="ml-3" /></Link>
        </div>
      </section>
    </>
  );
}

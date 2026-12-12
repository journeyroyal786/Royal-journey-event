import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#11100e] py-16 text-white">
      <div className="container grid gap-12 md:grid-cols-[1.2fr_.8fr]">
        <div>
          <Link href="/" className="font-serif text-3xl tracking-wide">ROYAL JOURNEY</Link>
          <p className="mt-2 text-[10px] tracking-[.3em] text-[#c7a66a]">EVENTS MANAGEMENT</p>
          <p className="mt-7 max-w-md text-sm leading-7 text-white/55">Creative event planning and management in Dubai, Sharjah and Ajman. Extraordinary experiences, thoughtfully tailored to your budget.</p>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div><p className="eyebrow">Explore</p><div className="mt-5 flex flex-col gap-3 text-sm text-white/70"><Link href="/about">About us</Link><Link href="/services">Services</Link><Link href="/portfolio">Our work</Link><Link href="/contact">Contact</Link></div></div>
          <div><p className="eyebrow">Get in touch</p><div className="mt-5 flex flex-col gap-3 text-sm text-white/70"><Link href="/contact">Request a quote</Link><span>Dubai, United Arab Emirates</span><span>Dubai · Sharjah · Ajman</span></div></div>
        </div>
      </div>
      <div className="container mt-14 border-t border-white/15 pt-6 text-xs text-white/40">© {new Date().getFullYear()} Royal Journey Events Management. All rights reserved.</div>
    </footer>
  );
}

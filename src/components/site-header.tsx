import Link from "next/link";

const nav = [
  ["About", "/about"], ["Services", "/services"], ["Our Work", "/portfolio"], ["Contact", "/contact"]
];

export function SiteHeader() {
  return (
    <header className="absolute left-0 right-0 top-0 z-30 border-b border-white/15 text-white">
      <div className="container flex min-h-24 items-center justify-between gap-6">
        <Link href="/" className="leading-tight">
          <span className="block font-serif text-2xl tracking-wide">ROYAL JOURNEY</span>
          <span className="mt-1 block text-[9px] tracking-[.34em] text-[#d2b477]">EVENTS MANAGEMENT</span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map(([label, href]) => <Link key={href} href={href} className="text-[11px] font-semibold uppercase tracking-[.15em] text-white/80 transition hover:text-[#d2b477]">{label}</Link>)}
        </nav>
        <Link href="/contact" className="hidden border border-[#c7a66a] px-5 py-3 text-[10px] font-bold uppercase tracking-[.15em] text-[#e0c58f] sm:block">Request a quote</Link>
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none border border-white/40 px-4 py-3 text-xs uppercase tracking-widest">Menu</summary>
          <nav className="absolute right-0 top-14 flex min-w-48 flex-col gap-4 bg-[#171511] p-5 shadow-xl">
            {nav.map(([label, href]) => <Link key={href} href={href} className="text-xs uppercase tracking-widest">{label}</Link>)}
          </nav>
        </details>
      </div>
    </header>
  );
}

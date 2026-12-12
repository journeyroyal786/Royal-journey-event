import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export const metadata: Metadata = { title: "Event Management Services", description: "Explore event planning, production, venue, decor and event management services in Dubai and the UAE." };
const items = ["Event planning & management","Venue selection & booking","Event decoration & styling","Stage design & fabrication","Lighting & sound systems","LED screens & visual production","Photography & videography","Catering & hospitality","Entertainment, artists & performers","Hostesses, ushers & event staff","Invitation & guest management","Corporate branding & printing","Event logistics & transportation","End-to-end event execution"];
export default function ServicesPage() {
 return <section className="section-pad min-h-[70vh] pt-40"><div className="container"><p className="eyebrow">Our capabilities</p><div className="gold-rule"/><h1 className="section-title">Everything your event needs.</h1><p className="mt-6 max-w-2xl leading-8 text-[#625e56]">A coordinated range of services, delivered by our team and trusted specialist partners.</p><div className="mt-14 grid gap-px bg-[#d9d4ca] sm:grid-cols-2 lg:grid-cols-3">{items.map((item,i)=><div key={item} className="bg-[#f7f5f0] p-7"><span className="text-xs text-[#b18c4d]">0{i+1}</span><h2 className="mt-5 font-serif text-2xl">{item}</h2></div>)}</div><Link href="/contact" className="gold-button mt-12">Discuss your event <ArrowUpRight size={16} className="ml-3"/></Link></div></section>;
}

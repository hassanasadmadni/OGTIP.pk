import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { FEATURES, STATS, VALUES } from "@/data/content";
import { WHATSAPP_URL } from "@/config/site";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { WhatsAppIcon } from "./SocialIcon";
import { Icon } from "./icons";
import { Band, ContactBand, ConsultancySection, CourseSelector, Credentials, FacilitiesGrid, LeadershipBlock, ProgramGrid, RetailBlock, SectionTitle, TestimonialsFAQ, WorkforceCTA, YouTubeBlock } from "./Sections";
// Hero background video: picked up automatically from anywhere under src/assets (oilrefinery.mp4).
// If the file is missing, the page simply keeps showing the refinery photo.
const heroVideos = import.meta.glob("/src/assets/**/oilrefinery.mp4", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const HERO_VIDEO = Object.values(heroVideos)[0];
function Count({value,suffix}:{value:number;suffix:string}) {
 const ref=useRef<HTMLSpanElement>(null); const [number,setNumber]=useState(0);
 useEffect(()=>{let raf=0; const observer=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))return;observer.disconnect();const start=performance.now();const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const tick=(now:number)=>{const progress=reduced?1:Math.min((now-start)/1200,1);setNumber(Math.round(value*(1-Math.pow(1-progress,3))));if(progress<1)raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);});if(ref.current)observer.observe(ref.current);return()=>{observer.disconnect();cancelAnimationFrame(raf);};},[value]);
 return <span ref={ref}>{number.toLocaleString("en-US")}{suffix}</span>;
}
export function Home() {
 const {lang,t,dir}=useLang();
 return <main>
  <section className="relative isolate overflow-hidden bg-navy-deep text-navy-foreground" lang={lang} dir={dir}>
   <img src={IMG.heroRefinery} alt="Refinery illuminated at sunset" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
   {HERO_VIDEO && <video src={HERO_VIDEO} poster={IMG.heroRefinery} autoPlay muted loop playsInline preload="auto" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover object-center motion-reduce:hidden" />}
   <div className="absolute inset-0 -z-10 bg-gradient-hero" />
   <div className="mx-auto max-w-7xl px-5 pb-14 pt-12 md:px-8 md:pb-32 md:pt-28">
    <p className="eyebrow eyebrow-on-dark text-[0.65rem] sm:text-xs">{t.heroEyebrow}</p>
    <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-7xl">{lang==="ur" ? <>{t.heroTitleA}<br />{t.heroTitleB}</> : <>Building Skills.<br /><span className="text-steel-gradient">Powering Careers.</span><br />Transforming Futures.</>}</h1>
    <p className="mt-4 max-w-xl text-sm leading-6 md:mt-6 md:leading-7 text-on-dark-muted md:text-base">{lang==="ur"?t.heroBody:"OGTIP is committed to providing industry-focused training, practical education and professional development for the Oil, Gas, LPG and Energy sectors."}</p>
    <div className="mt-5 flex flex-wrap gap-3 md:mt-8"><Button asChild variant="cta" size="lg" className="h-11 px-4 md:h-12 md:px-8"><Link to="/programs">{lang==="ur"?t.exploreCourses:"Explore Programs"}<ArrowRight /></Link></Button><Button asChild variant="outline-light" size="lg" className="h-11 px-4 md:h-12 md:px-8"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{t.whatsappUs}</a></Button></div>
    <div className="mt-6 flex items-center gap-3 md:mt-10 text-xs text-steel"><ShieldCheck className="size-5 text-electric" /><span>Industry expertise. Practical learning. Safety first.</span></div>
   </div>
   <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-navy-foreground/20 bg-navy-deep/70 px-5 py-5 text-xs font-semibold sm:text-sm">{VALUES.map(v=><span key={v} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-eco" />{v}</span>)}</div>
  </section>
  <section className="border-b bg-card"><div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-9 sm:grid-cols-2 md:px-8 lg:grid-cols-5">{FEATURES.map(f=><div key={f.title} className="flex gap-3"><Icon name={f.icon} className="size-7 shrink-0 text-royal" /><div><h2 className="text-sm font-bold leading-snug">{f.title}</h2><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{f.text}</p></div></div>)}</div></section>
  <Band><div className="flex flex-wrap items-end justify-between gap-4"><SectionTitle tag="Build your expertise" title={t.programsTitle} text="Purpose-built learning for the people powering Pakistan's energy sector." /><Button asChild variant="link" className="mb-9 px-0"><Link to="/programs">View all programs <ArrowUpRight /></Link></Button></div><ProgramGrid /></Band>
  <RetailBlock />
  <Band muted><SectionTitle tag="Find your next course" title="The right skills. The right direction." text="Explore practical courses for every stage of your professional journey." /><CourseSelector /></Band>
  <ConsultancySection />
  <Band muted><div className="grid items-center gap-12 lg:grid-cols-2"><div className="relative"><img src={IMG.technicians} alt="Energy sector technicians working together" loading="lazy" className="aspect-[4/3] w-full rounded-sm object-cover" /><div className="absolute bottom-0 left-0 bg-royal px-6 py-5 text-primary-foreground"><p className="font-display text-xl font-semibold">A Safer Tomorrow</p><p className="mt-1 text-xs">Built on knowledge. Driven by people.</p></div></div><div><SectionTitle tag="About OGTIP" title="Grounded in industry. Invested in people." /><p className="leading-relaxed text-muted-foreground">Oil & Gas Training Institute of Pakistan (OGTIP) is a professional organization providing specialized technical consultancy, training, safety and capacity-building solutions for Pakistan's oil & gas, LPG, petroleum and energy sectors.</p><p className="mt-4 leading-relaxed text-muted-foreground">OGTIP focuses on practical, industry-oriented solutions in LPG Infrastructure, Gas Supply Systems, Petroleum Operations, Process Safety, Fire & Emergency Response, HSE, Technical Training and Energy Infrastructure Development.</p><Button asChild variant="royal" size="lg" className="mt-7"><Link to="/about">Read More <ArrowRight /></Link></Button></div></div></Band>
  <Band><SectionTitle tag="Learn by doing" title="Our Facilities" text="Spaces that connect classroom knowledge with real-world practice." /><FacilitiesGrid /></Band>
  <Band muted><SectionTitle tag="The people behind OGTIP" title="Leadership with a practical vision." /><LeadershipBlock /></Band>
  <section className="relative isolate overflow-hidden bg-navy-deep py-24 text-center text-navy-foreground"><img src={IMG.heroRefinery} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" /><div className="absolute inset-0 -z-10 bg-navy-deep/90" /><div className="mx-auto max-w-4xl px-5"><p className="eyebrow eyebrow-on-dark">Our Commitment</p><h2 className="mt-5 text-2xl font-medium leading-relaxed md:text-4xl">We are dedicated to delivering high quality education, promoting safety culture and developing competent professionals who contribute to the growth and sustainability of Pakistan's Energy Sector.</h2></div></section>
  <section className="border-b bg-card"><div className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 md:px-8">{STATS.map(s=><div key={s.label} className="px-3 py-8 text-center max-md:[&:nth-child(odd)]:border-r max-md:[&:nth-child(-n+2)]:border-b md:border-r md:py-12 md:last:border-r-0"><p className="font-display text-4xl font-semibold tabular-nums text-navy whitespace-nowrap md:text-5xl"><Count value={s.value} suffix={s.suffix}/></p><p className="mt-2 text-xs font-medium text-muted-foreground md:mt-3 md:text-sm">{s.label}</p></div>)}</div></section>
  <div className="mx-auto max-w-7xl px-5 md:px-8"><Credentials /></div>
  <TestimonialsFAQ /><WorkforceCTA /><YouTubeBlock /><ContactBand />
 </main>;
}

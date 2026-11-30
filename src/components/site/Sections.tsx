import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, GraduationCap, Handshake, Play, Quote, ShieldCheck } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PROGRAMS } from "@/data/programs";
import { ACCREDITATIONS, CHAIRMAN, CONSULTANCY, CONSULTANCY_CLOSING, FACILITIES, FAQS, LEADERS, RETAIL_STEPS, TESTIMONIALS } from "@/data/content";
import { SITE, WHATSAPP_URL, YOUTUBE_CHANNEL } from "@/config/site";
import { IMG } from "@/lib/images";
import { useLang } from "@/lib/i18n";
import { Icon } from "./icons";
import { WhatsAppIcon } from "./SocialIcon";
import { EnquiryForm } from "./EnquiryForm";

export function SectionTitle({ tag, title, text }: { tag: string; title: string; text?: string }) {
  return <div className="mb-12 max-w-3xl"><p className="eyebrow">{tag}</p><h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">{title}</h2>{text && <p className="mt-4 leading-relaxed text-muted-foreground">{text}</p>}</div>;
}
export function Band({ children, muted = false, id }: { children: ReactNode; muted?: boolean; id?: string }) {
  return <section id={id} className={muted ? "bg-muted py-20 md:py-28" : "py-20 md:py-28"}><div className="mx-auto max-w-7xl px-5 md:px-8">{children}</div></section>;
}
export function PageCover({ tag, title, description, image = IMG.heroRefinery }: { tag: string; title: string; description: string; image?: string }) {
  return <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-navy-foreground md:py-28"><img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" /><div className="absolute inset-0 -z-10 bg-gradient-hero" /><div className="mx-auto max-w-7xl px-5 md:px-8"><p className="eyebrow eyebrow-on-dark">{tag}</p><h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight md:text-5xl">{title}</h1><p className="mt-6 max-w-2xl leading-relaxed text-on-dark-muted">{description}</p></div></section>;
}
export function ProgramGrid() {
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PROGRAMS.map((p) => <Link to="/programs/$slug" params={{ slug: p.slug }} key={p.slug} className="group overflow-hidden rounded-lg border bg-card transition duration-300 hover:border-royal/30 hover:shadow-lift"><div className="relative h-48 overflow-hidden"><img src={p.image} alt={p.title + " training"} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" /><span className="absolute bottom-0 left-6 grid size-12 translate-y-1/2 place-items-center rounded-md bg-royal text-primary-foreground"><Icon name={p.icon} className="size-6" /></span></div><div className="p-6 pt-9"><h3 className="text-xl font-semibold">{p.title}</h3><p className="mt-3 min-h-16 text-sm leading-relaxed text-muted-foreground">{p.short}</p><div className="mt-5 flex items-center gap-2 text-sm font-bold text-royal">Explore Program <ArrowRight className="size-4" /></div></div></Link>)}</div>;
}
export function CourseSelector() {
  const programs = PROGRAMS.filter(p => p.inSelector);
  return <Tabs defaultValue="lpg"><TabsList className="mb-7 flex h-auto w-full flex-wrap justify-start gap-2 bg-transparent p-0">{programs.map(p => <TabsTrigger key={p.slug} value={p.slug} className="rounded-md border px-4 py-3 data-[state=active]:bg-royal data-[state=active]:text-primary-foreground">{p.tabLabel}</TabsTrigger>)}</TabsList>{programs.map(p => <TabsContent key={p.slug} value={p.slug}><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{p.courses.map(c => <Link key={c.slug} to="/courses/$slug" params={{ slug: c.slug }} className="flex min-h-24 items-center justify-between gap-4 rounded-md border bg-card p-5 transition hover:border-royal"><span><span className="block text-sm font-semibold">{c.title}</span><span className="mt-2 block text-xs text-muted-foreground">{c.duration} · {c.level}</span></span><ArrowUpRight className="size-5 shrink-0 text-royal" /></Link>)}</div></TabsContent>)}</Tabs>;
}
export function RetailBlock({ detail = false }: { detail?: boolean }) {
  const { lang, t, dir } = useLang();
  const Heading = detail ? "h1" : "h2";
  return <section className="bg-navy-deep py-20 text-navy-foreground md:py-28" dir={dir} lang={lang}><div className="mx-auto max-w-7xl px-5 md:px-8"><div className="grid items-center gap-10 lg:grid-cols-2"><div><p className="eyebrow eyebrow-on-dark">{t.retailTag}</p><Heading lang="en" dir="ltr" className="mt-5 text-left font-display text-3xl font-semibold leading-tight md:text-5xl">Safety Training &amp; Awareness Programme for Petroleum Retail Stations</Heading><p className="mt-5 leading-relaxed text-on-dark-muted">{lang === "ur" ? t.retailSub : "A practical safety, emergency preparedness and staff competency initiative for petroleum retail stations."}</p><div className="mt-7 flex flex-wrap gap-3"><Button asChild variant="cta" size="lg"><Link to={detail ? "/contact" : "/petroleum-retail-safety"}>{lang === "ur" ? "پروگرام کی درخواست کریں" : detail ? "Request This Program" : "Discover the Programme"}<ArrowRight /></Link></Button><Button asChild variant="outline-light" size="lg"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{lang === "ur" ? "واٹس ایپ کریں" : "WhatsApp Now"}</a></Button></div></div><img src={IMG.petrolStation} alt="Petroleum retail station" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" /></div><div className="mt-12 grid grid-cols-2 gap-5 border-t border-navy-foreground/20 pt-9 sm:grid-cols-5">{RETAIL_STEPS.map(s => <div key={s.key} className="relative"><Icon name={s.icon} className="mb-3 size-7 text-electric" /><h3 className="font-display text-sm font-bold">{s[lang].t}</h3><p className="mt-2 text-xs text-on-dark-muted">{s[lang].s}</p></div>)}</div></div></section>;
}
export function ConsultancySection() {
  return <Band><SectionTitle tag="Beyond the classroom" title="Consultancy & Engineering Solutions" text="OGTIP and its associated technical professionals have practical experience in:" /><div className="grid items-start gap-10 lg:grid-cols-[1fr_1.6fr]"><img src={IMG.engineers} loading="lazy" alt="Technical professionals reviewing refinery equipment" className="aspect-[4/5] max-h-[480px] w-full rounded-lg object-cover" /><div><div className="grid gap-6 sm:grid-cols-2">{CONSULTANCY.map(c => <div key={c.title} className="flex gap-3"><Icon name={c.icon} className="size-6 shrink-0 text-royal" /><h3 className="text-sm font-semibold leading-relaxed">{c.title}</h3></div>)}</div><p className="mt-8 text-sm leading-relaxed text-muted-foreground">{CONSULTANCY_CLOSING}</p><Button asChild variant="royal" size="lg" className="mt-7"><Link to="/contact">Request a Consultation <ArrowRight /></Link></Button></div></div></Band>;
}
export function FacilitiesGrid() {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{FACILITIES.map(f => <article key={f.title} className="overflow-hidden rounded-lg border bg-card"><img src={f.image} alt={f.title} loading="lazy" className="aspect-[4/3] w-full object-cover" /><div className="p-4"><h3 className="font-bold leading-snug">{f.title}</h3><p className="mt-3 text-xs leading-relaxed text-muted-foreground">{f.text}</p></div></article>)}</div>;
}
const QUOTE_LIMIT = 80;
function LeaderCard({ leader: l }: { leader: (typeof LEADERS)[number] }) {
  const needsMore = Boolean(l.credentials) || l.quote.length > QUOTE_LIMIT;
  const short = l.quote.length > QUOTE_LIMIT ? l.quote.slice(0, QUOTE_LIMIT).replace(/\s+\S*$/, "") + "…" : l.quote;
  return (
    <Dialog>
      <article className="group flex flex-col overflow-hidden rounded-sm border bg-card text-left shadow-card transition duration-300 hover:shadow-lift">
        <div className="relative aspect-[4/4.2] overflow-hidden bg-gradient-navy">
          {l.image && <img src={l.image} alt={`${l.name}, ${l.role} at OGTIP`} loading="lazy" className="absolute inset-0 size-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" />}
          <div className="absolute inset-x-0 bottom-0 h-1 bg-cta" />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-semibold leading-snug text-navy">{l.name}</h3>
          <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[oklch(0.5_0.1_75)]">{l.role}</p>
          <div className="mt-4 border-t pt-4">
            <p className="line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-muted-foreground">
              “{short}{needsMore ? "" : "”"}
              {needsMore && <> <DialogTrigger className="font-semibold text-royal hover:underline">See more</DialogTrigger></>}
            </p>
          </div>
        </div>
      </article>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-semibold text-navy">{l.name}</DialogTitle>
          <DialogDescription className="text-xs font-bold uppercase tracking-[0.14em] text-[oklch(0.5_0.1_75)]">{l.role}</DialogDescription>
        </DialogHeader>
        <p className="leading-7 text-muted-foreground">“{l.quote}”</p>
        {l.credentials && <p className="border-l-2 border-cta pl-4 text-sm leading-6 text-foreground/80">{l.credentials}</p>}
      </DialogContent>
    </Dialog>
  );
}

export function LeadershipBlock({ full = false }: { full?: boolean }) {
  return <><article className="grid overflow-hidden rounded-sm bg-gradient-navy text-navy-foreground shadow-lift md:grid-cols-[0.8fr_1.5fr]"><div className="relative min-h-[22rem] md:min-h-[34rem]"><img src={CHAIRMAN.image} alt="Imran Farooqi, Founder and Chairman of OGTIP" loading="lazy" className="absolute inset-0 size-full object-cover object-top" /><div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-deep/80 to-transparent md:hidden" /></div><div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14"><p className="eyebrow eyebrow-on-dark">Message from the Chairman</p><Quote className="mt-7 size-9 text-cta" /><blockquote><h2 className="mt-4 font-display text-2xl font-medium leading-snug md:text-3xl lg:text-4xl">{CHAIRMAN.quote}</h2></blockquote>{(full ? CHAIRMAN.message : CHAIRMAN.message.slice(0,1)).map(p => <p key={p} className="mt-5 max-w-2xl leading-7 text-on-dark-muted">{p}</p>)}<div className="mt-8 grid gap-4 border-t border-navy-foreground/15 pt-7 sm:grid-cols-3">{[{i:GraduationCap,t:"Practical training",s:"Learning tied to field reality"},{i:Handshake,t:"Honest consultancy",s:"Advice built on experience"},{i:ShieldCheck,t:"Safety first",s:"A culture of competence"}].map(x => <div key={x.t} className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-sm bg-navy-foreground/10 text-cta"><x.i className="size-5" /></span><div><p className="text-sm font-semibold">{x.t}</p><p className="mt-0.5 text-xs leading-5 text-on-dark-muted">{x.s}</p></div></div>)}</div><div className="mt-8 flex flex-wrap items-end justify-between gap-5"><div className="border-l-2 border-cta pl-4"><p className="font-display text-xl font-semibold">{CHAIRMAN.name}</p><p className="mt-1 text-sm font-semibold text-cta">{CHAIRMAN.role}</p><p className="mt-0.5 text-sm text-on-dark-muted">{CHAIRMAN.org}</p></div>{!full && <Button asChild variant="outline-light" size="lg"><Link to="/leadership">Meet our leadership <ArrowRight /></Link></Button>}</div></div></article><p className="eyebrow mt-16">Leadership team</p><div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{LEADERS.map(l => <LeaderCard key={l.name} leader={l} />)}</div></>;
}
export function Credentials() {
  return <div className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 md:grid-cols-5">{ACCREDITATIONS.map(a => <div key={a.code} className="flex items-start gap-3"><ShieldCheck className="size-8 shrink-0 text-royal" /><div><h3 className="text-sm font-bold">{a.title}</h3><p className="mt-1 text-xs text-muted-foreground">{a.sub}</p></div></div>)}</div>;
}
export function TestimonialsFAQ() {
  const [idx, setIdx] = useState(0);
  const item = TESTIMONIALS[idx];
  return <Band muted><div className="grid gap-12 lg:grid-cols-2"><div><SectionTitle tag="From the field" title="Skills that make a difference" />{item && <><Quote className="size-10 text-royal" /><blockquote className="mt-5 text-xl leading-relaxed">{item.text}</blockquote><p className="mt-7 font-bold">{item.name}</p><p className="mt-1 text-sm text-muted-foreground">{item.role}</p></>}<div className="mt-6 flex gap-3"><Button variant="outline" size="icon" aria-label="Previous testimonial" onClick={()=>setIdx((idx+TESTIMONIALS.length-1)%TESTIMONIALS.length)}><ChevronLeft /></Button><Button variant="outline" size="icon" aria-label="Next testimonial" onClick={()=>setIdx((idx+1)%TESTIMONIALS.length)}><ChevronRight /></Button></div></div><div><SectionTitle tag="Your questions" title="Before you get started" /><Accordion type="single" collapsible>{FAQS.map((f,i)=><AccordionItem value={String(i)} key={f.q}><AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger><AccordionContent className="leading-relaxed text-muted-foreground">{f.a}</AccordionContent></AccordionItem>)}</Accordion></div></div></Band>;
}
export function WorkforceCTA() {
  return <section className="bg-royal py-12 text-primary-foreground"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-5 md:flex-row md:items-center md:px-8"><div><p className="mb-3 text-sm text-steel">BUILT AROUND YOUR TEAM</p><h2 className="max-w-2xl text-2xl font-bold md:text-3xl">Train your workforce with customized industrial programs.</h2></div><Button asChild variant="cta" size="lg"><Link to="/contact">Let's Talk <ArrowRight /></Link></Button></div></section>;
}
export function YouTubeBlock() {
  return <Band><div className="flex flex-col items-start justify-between gap-6 border-b pb-8 sm:flex-row sm:items-center"><div><p className="eyebrow">OGTIP on YouTube</p><h2 className="mt-4 text-2xl font-bold md:text-3xl">Knowledge beyond the classroom.</h2><p className="mt-3 text-muted-foreground">Safety insights, industry conversations and practical learning.</p></div><Button asChild variant="royal" size="lg"><a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer"><Play /> Subscribe to OGTIP</a></Button></div></Band>;
}
export function ContactBand() {
  return <Band muted><div className="grid gap-12 lg:grid-cols-2"><div><SectionTitle tag="Take the next step" title="Your future in energy starts here." text="Tell us what you want to learn or what your organization needs. Our team will help you find the right program." /><div className="space-y-4 text-sm">{["Industry-focused learning", "Programs for individuals and corporate teams", "English and Urdu training sessions"].map(t=><p key={t} className="flex gap-3"><Check className="size-5 text-eco" />{t}</p>)}</div><p className="mt-8 font-semibold"><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div><EnquiryForm /></div></Band>;
}

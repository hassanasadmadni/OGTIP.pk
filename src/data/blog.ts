import { IMG } from "@/lib/images";

/** Sample blog posts — edit or add posts here. */
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readTime: string;
  category: string;
  image: string;
  body: { h?: string; p: string }[];
};

export const POSTS: Post[] = [
  {
    slug: "lpg-safety-essentials",
    title: "LPG Safety Essentials Every Plant Worker Should Know",
    excerpt: "From leak detection to safe cylinder handling — the everyday habits that prevent LPG incidents.",
    date: "2026-11-10",
    readTime: "5 min read",
    category: "LPG Safety",
    image: IMG.lpgPlant,
    body: [
      { p: "LPG is heavier than air, highly flammable and stored under pressure. That combination makes it an excellent fuel — and a serious hazard when basic precautions are ignored." },
      { h: "1. Know how LPG behaves", p: "Leaking LPG sinks and collects in low areas such as drains, pits and basements. Ventilation and gas detection at floor level are essential." },
      { h: "2. Handle cylinders correctly", p: "Always keep cylinders upright, never roll or drop them, and inspect valves and test dates before filling. Damaged or out-of-date cylinders must be quarantined." },
      { h: "3. Control ignition sources", p: "Use flameproof equipment in classified areas, enforce a strict no-smoking policy and control hot work through a permit-to-work system." },
      { h: "4. Practise emergency response", p: "Every team member should know how to isolate supply, raise the alarm and use fire protection equipment. Regular drills turn procedures into reflexes." },
    ],
  },
  {
    slug: "fire-safety-petrol-stations",
    title: "Fire Safety at Petrol Stations: A Practical Checklist",
    excerpt: "A simple daily checklist forecourt managers can use to keep staff and customers safe.",
    date: "2026-10-28",
    readTime: "4 min read",
    category: "Petroleum Retail",
    image: IMG.petrolStation,
    body: [
      { p: "Petrol stations handle large volumes of flammable fuel in busy public spaces. Most fires start from simple, preventable causes — spills, static, smoking and poor housekeeping." },
      { h: "Daily checks", p: "Confirm fire extinguishers are in place, charged and unobstructed. Check emergency stop buttons, spill kits and that no-smoking signs are clearly visible." },
      { h: "During operations", p: "Engines off during refuelling, no mobile phone use at the dispenser, and spills cleaned immediately with absorbent material." },
      { h: "Tanker decanting", p: "Bond and earth the tanker, cordon off the area, keep an extinguisher at hand and never leave the delivery unattended." },
      { h: "Train, drill and record", p: "Staff competency is the strongest control. Regular training, fire drills and written records — the core of OGTIP's Petroleum Retail Safety Programme — keep standards high." },
    ],
  },
  {
    slug: "careers-in-oil-and-gas-pakistan",
    title: "Building a Career in Pakistan's Oil & Gas Sector",
    excerpt: "Which roles are in demand, what employers look for, and how to get your first break.",
    date: "2026-10-12",
    readTime: "6 min read",
    category: "Careers",
    image: IMG.engineers,
    body: [
      { p: "Pakistan's oil, gas and LPG industries employ thousands of engineers, technicians, operators and HSE professionals — and employers consistently report a shortage of job-ready candidates." },
      { h: "Roles in demand", p: "Process and production operators, mechanical and instrumentation technicians, HSE officers, LPG plant staff and pipeline and terminal personnel are among the most sought-after." },
      { h: "What employers look for", p: "Beyond a degree or diploma, employers want practical exposure, a strong safety mindset, and recognised training certificates that show you can work safely from day one." },
      { h: "How to get started", p: "Start with an industry foundation course, add HSE essentials such as fire safety, first aid and permit-to-work, then specialise in a technical or operational track." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

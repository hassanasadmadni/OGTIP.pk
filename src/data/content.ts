import { IMG } from "@/lib/images";

/* ---------- Why choose OGTIP ---------- */
export const FEATURES = [
  { icon: "factory", title: "Industry-Focused Training", text: "Curricula built around real plants, terminals and retail stations." },
  { icon: "users", title: "Experienced Industry Experts", text: "Learn from engineers and HSE professionals with field experience." },
  { icon: "wrench", title: "Practical Hands-on Learning", text: "Labs, workshops and live drills — not just slides." },
  { icon: "award", title: "Certified Professional Training", text: "Assessed courses with certificates and training records." },
  { icon: "trending", title: "Better Skills, Brighter Futures", text: "Skills that open doors across Pakistan's energy sector." },
] as const;

export const VALUES = ["Safety", "Knowledge", "Skills", "Integrity", "Excellence"] as const;
export const PILLARS = ["Safety First", "People Development", "Sustainable Growth", "Progress"] as const;

/* ---------- Petroleum Retail Safety Programme ---------- */
export const RETAIL_STEPS = [
  { key: "train", icon: "presentation", en: { t: "TRAIN", s: "Build Competency" }, ur: { t: "تربیت", s: "عملے کی صلاحیت میں اضافہ" } },
  { key: "assess", icon: "clipboard", en: { t: "ASSESS", s: "Identify Risks" }, ur: { t: "خطرات کا جائزہ", s: "ممکنہ رسک کی پہچان" } },
  { key: "drill", icon: "extinguisher", en: { t: "DRILL", s: "Be Prepared" }, ur: { t: "عملی مشق", s: "ہنگامی صورتحال کے لیے تیاری" } },
  { key: "certify", icon: "certificate", en: { t: "CERTIFY", s: "Maintain Records" }, ur: { t: "سرٹیفکیشن", s: "ریکارڈز کا تحفظ" } },
  { key: "improve", icon: "chart", en: { t: "IMPROVE", s: "A Safer Tomorrow" }, ur: { t: "بہتر مستقبل", s: "محفوظ اور پائیدار توانائی کے لیے" } },
] as const;

/* ---------- Consultancy & Engineering Solutions ---------- */
export const CONSULTANCY = [
  { icon: "cylinder", title: "LPG Storage, Bottling, Distribution & Marketing" },
  { icon: "cog", title: "LPG Plant Planning & Technical Consultancy" },
  { icon: "pipe", title: "LPG Infrastructure & Gas Supply Solutions" },
  { icon: "fuel", title: "Petroleum Equipment & Retail Infrastructure" },
  { icon: "users", title: "Gas & Petroleum Project Consultancy" },
  { icon: "hardhat", title: "Engineering, Procurement & Project Coordination" },
  { icon: "file", title: "Regulatory & Licensing Support" },
  { icon: "shield", title: "HSE, Fire Safety & Emergency Response" },
  { icon: "graduation", title: "Technical Training & Workforce Capacity Building" },
] as const;

export const CONSULTANCY_CLOSING =
  "Our experience includes involvement in LPG projects, petroleum equipment, engineering consultancy, petroleum retail infrastructure and regulatory/licensing matters, providing a practical understanding of the technical, operational and safety requirements associated with gas and petroleum infrastructure.";

/* ---------- Facilities ----------
 * NOTE FOR OWNER: confirm each facility below exists as described before publishing.
 * Photos are illustrative; replace them with real photos of the OGTIP centre when available.
 */
export const FACILITIES = [
  { title: "Modern Classrooms", image: IMG.facClassroom, text: "Air-conditioned classrooms with large displays for interactive, instructor-led sessions." },
  { title: "Practical Labs", image: IMG.facLab, text: "Process skids with valves, gauges and pumps for hands-on operating practice." },
  { title: "HSE & Fire Safety Training", image: IMG.facFire, text: "Controlled fire-ground exercises with extinguishers and emergency drills." },
  { title: "Advanced Workshops", image: IMG.facWorkshop, text: "Mechanical workshop for maintenance and rotating-equipment training." },
  { title: "Library & Resource Centre", image: IMG.facLibrary, text: "Technical books, codes and standards for study and research." },
] as const;

/* ---------- Leadership (swap photos by changing `image`) ---------- */
export const CHAIRMAN = {
  name: "Imran Farooqi",
  role: "Founder & Chairman",
  org: "Oil & Gas Training Institute of Pakistan",
  image: IMG.chairman,
  quote: "Building Human Capital for a Stronger Energy Sector.",
  // PLACEHOLDER — replace with the chairman's approved message.
  message: [
    "Pakistan's energy sector runs on people — skilled, safety-conscious professionals who understand the equipment they operate and the risks they manage every day.",
    "OGTIP was founded to close the gap between academic knowledge and field reality. Through practical training, honest consultancy and a relentless focus on safety, we aim to build the human capital that a stronger, safer energy sector needs.",
  ],
};

export const LEADERS: { name: string; role: string; image: string | null; quote: string; credentials?: string }[] = [
  { name: "Malik Khuda Baksh", role: "Chief Patron", image: IMG.chiefPatron, quote: "Supporting excellence in training to build a safer and more prosperous Pakistan." },
  { name: "Shaikh Imtiaz Hussain", role: "Patron", image: IMG.patron, quote: "Supporting excellence in training to build a safer and more prosperous Pakistan." },
  { name: "Syed Waseem Ahmed", role: "Principal", image: IMG.principal, quote: "Developing skills, promoting safety and creating opportunities for a brighter energy future." },
  { name: "S.M. Asghar", role: "Executive Director", image: IMG.executiveDirector, quote: "Developing skills, promoting safety and creating opportunities for a brighter energy future." },
  { name: "Akram Khan Kohati", role: "Director", image: IMG.director, quote: "Investing in people today for a stronger, safer and more prosperous Pakistan tomorrow.", credentials: "CEO Saif & Associates. Convener Central SC “Youth and Development” & “Social Media” FPCCI; Member “Diplomatic Affairs” Committee FPCCI, Pakistan." },
  { name: "Adnan Khan", role: "Director", image: IMG.director2, quote: "Committed to building skills, enhancing safety and contributing to a stronger energy sector for a prosperous Pakistan." },
];

/* ---------- Stats ----------
 * TODO: replace these placeholder numbers with OGTIP's real figures before publishing.
 */
export const STATS = [
  { value: 40, suffix: "+", label: "Programs" },
  { value: 2500, suffix: "+", label: "Trained Professionals" },
  { value: 30, suffix: "+", label: "Expert Instructors" },
  { value: 50, suffix: "+", label: "Industry Partners" },
];

/* ---------- Accreditations ----------
 * Show only credentials OGTIP actually holds. Remove or edit any entry below.
 */
export const ACCREDITATIONS = [
  { code: "ISO", title: "ISO 9001:2015", sub: "Quality Management" },
  { code: "IOSH", title: "IOSH", sub: "Approved Training Provider" },
  { code: "IADC", title: "IADC", sub: "Member" },
  { code: "API", title: "API", sub: "American Petroleum Institute" },
  { code: "EI", title: "Energy Institute", sub: "Member" },
];

/* ---------- Testimonials (PLACEHOLDERS — replace with real feedback) ---------- */
export const TESTIMONIALS = [
  { name: "Ahmed R.", role: "LPG Plant Supervisor", text: "The LPG safety course was extremely practical. Our team now follows filling and emergency procedures with real confidence." },
  { name: "Sana K.", role: "HSE Officer", text: "Instructors explained permit-to-work and confined space entry with real site examples. The drills were the best part." },
  { name: "Bilal M.", role: "Fresh Mechanical Engineer", text: "The Introduction to Oil & Gas course gave me the industry understanding I needed for my first interview — and I got the job." },
  { name: "Station Manager", role: "Petroleum Retail Network", text: "OGTIP trained our forecourt staff in Urdu, ran fire drills on-site and gave us proper training records for our files." },
];

/* ---------- FAQ ---------- */
export const FAQS = [
  { q: "Who is eligible to join OGTIP courses?", a: "Most foundation courses are open to anyone with basic education who wants to work in the energy sector. Intermediate and advanced courses are designed for diploma holders, graduates and working professionals. Contact us and we will recommend the right level." },
  { q: "How long are the courses?", a: "Courses range from one-day safety sessions to multi-week programs. Each course page shows its typical duration; corporate programs are scheduled around your operations." },
  { q: "Will I receive a certificate?", a: "Yes. Participants who complete the course and pass the assessment receive an OGTIP Certificate of Completion. Training records are also available for employers." },
  { q: "What are the fees?", a: "Fees depend on the course, group size and delivery location. Send us an enquiry or WhatsApp us and we will share the current fee schedule and any group discounts." },
  { q: "Do you offer on-site or corporate training?", a: "Yes. We deliver customised programs at your plant, terminal, depot or petrol station anywhere in Pakistan, as well as at our Karachi training office." },
  { q: "Are sessions available in Urdu?", a: "Yes. Many programs — including the Petroleum Retail Safety & Training Programme — can be delivered fully in Urdu, with English technical terms where needed." },
];

/* ---------- Gallery ---------- */
export type GalleryCategory = "Training" | "Facilities" | "Industry" | "Safety";
export const GALLERY: { src: string; alt: string; category: GalleryCategory }[] = [
  { src: IMG.facClassroom, alt: "Trainees in an OGTIP classroom session", category: "Training" },
  { src: IMG.facLab, alt: "Hands-on practice on a process skid in the practical lab", category: "Facilities" },
  { src: IMG.facFire, alt: "Fire extinguisher training on the fire ground", category: "Safety" },
  { src: IMG.lpgPlant, alt: "LPG storage tanks and bottling carousel", category: "Industry" },
  { src: IMG.facWorkshop, alt: "Technician servicing a centrifugal pump in the workshop", category: "Facilities" },
  { src: IMG.rig, alt: "Offshore oil platform at sunset", category: "Industry" },
  { src: IMG.engineers, alt: "Engineers reviewing data at a refinery", category: "Training" },
  { src: IMG.petrolStation, alt: "Petroleum retail station at sunset", category: "Safety" },
  { src: IMG.corporateWorkshop, alt: "Leadership workshop for professionals", category: "Training" },
  { src: IMG.lpgTank, alt: "LPG storage sphere with safety pipework", category: "Industry" },
  { src: IMG.facLibrary, alt: "Library and resource centre", category: "Facilities" },
  { src: IMG.refineryTall, alt: "Refinery distillation columns", category: "Industry" },
  { src: IMG.technicians, alt: "OGTIP technicians reviewing a tablet on site", category: "Training" },
];

/**
 * OGTIP site settings — edit contact details, social links and office hours here.
 * Every phone link is generated as tel: and the email as mailto:.
 */

export const SITE = {
  name: "Oil & Gas Training Institute of Pakistan",
  shortName: "OGTIP",
  legalName: "OGTIP (Pvt) Ltd.",
  website: "www.ogtip.com.pk",
  websiteUrl: "https://www.ogtip.com.pk",
  email: "info@ogtip.com.pk",
  taglines: {
    primary: "Training | Consultancy | Engineering Solutions",
    safer: "A Safer Tomorrow",
    skillsSafer: "Building Skills for a Safer Tomorrow",
    skillsSafety: "Skills | Safety | Sustainable Energy",
    empowering: "Empowering Professionals. Energizing the Future.",
    careers: "Building Skills, Powering Careers, Transforming Futures",
  },
} as const;

export type Phone = { label: string; display: string; tel: string };

export const PHONES = {
  mobile1: { label: "Mobile / WhatsApp", display: "0300-2666363", tel: "+923002666363" },
  mobile2: { label: "Mobile / WhatsApp", display: "0333-2283990", tel: "+923332283990" },
  dha: { label: "Training Office", display: "021-38924718", tel: "+922138924718" },
  corporate: { label: "Corporate Office", display: "021-34166174", tel: "+922134166174" },
} satisfies Record<string, Phone>;

export const OFFICES = [
  {
    id: "dha",
    title: "Training Office (DHA)",
    lines: ["15C, 2nd Floor, Khayaban-e-Saadi,", "Phase 7, DHA Karachi, Pakistan"],
    phone: PHONES.dha,
    mapQuery: "Khayaban-e-Saadi, Phase 7, DHA, Karachi, Pakistan",
  },
  {
    id: "corporate",
    title: "Corporate Office",
    lines: [
      "OGTIP (Pvt) Ltd., Plot No. 8, Block 7/8, Shabbirabad,",
      "Dawoodi Bohra Co-operative Housing Society, Karachi",
    ],
    phone: PHONES.corporate,
    mapQuery: "Shabbirabad, Dawoodi Bohra Cooperative Housing Society, Karachi, Pakistan",
  },
] as const;

export const mapEmbedUrl = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

/** Editable office hours. */
export const OFFICE_HOURS = {
  days: "Monday to Saturday",
  hours: "9:00 AM to 5:00 PM",
  closed: "Sunday closed",
};

export const WHATSAPP_URL =
  "https://wa.me/923002666363?text=Hello%20OGTIP%2C%20I%20would%20like%20to%20know%20about%20your%20programs";

export const YOUTUBE_CHANNEL = "https://youtube.com/@ogtipofficial";

export type SocialId = "facebook" | "youtube" | "instagram" | "tiktok" | "linkedin";

/**
 * Social links shown in the header, footer and contact page.
 * TODO: paste the Instagram, TikTok and LinkedIn URLs below — empty links are hidden automatically.
 */
export const SOCIALS: { id: SocialId; label: string; url: string }[] = [
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/pakistanogtip/" },
  { id: "youtube", label: "YouTube", url: YOUTUBE_CHANNEL },
  { id: "instagram", label: "Instagram", url: "" }, // [PASTE INSTAGRAM URL]
  { id: "tiktok", label: "TikTok", url: "" }, // [PASTE TIKTOK URL]
  { id: "linkedin", label: "LinkedIn", url: "" }, // [PASTE LINKEDIN URL] — Oil & Gas Training Institute of Pakistan
];

export const activeSocials = () => SOCIALS.filter((s) => s.url.trim() !== "");

export const NAV = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/programs", key: "programs" },
  { to: "/consultancy", key: "consultancy" },
  { to: "/facilities", key: "facilities" },
  { to: "/leadership", key: "leadership" },
  { to: "/gallery", key: "gallery" },
  { to: "/blog", key: "blog" },
  { to: "/contact", key: "contact" },
] as const;

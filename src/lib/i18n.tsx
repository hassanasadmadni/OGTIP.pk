import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "ur";

const DICT = {
  en: {
    nav: { home: "Home", about: "About Us", programs: "Programs", consultancy: "Consultancy", facilities: "Facilities", leadership: "Leadership", gallery: "Gallery", blog: "Blog", contact: "Contact" },
    enrollNow: "Enroll Now",
    applyNow: "Apply Now",
    exploreCourses: "Explore Courses",
    contactUs: "Contact Us",
    whatsappUs: "WhatsApp Us",
    callNow: "Call Now",
    search: "Search",
    heroEyebrow: "Training | Consultancy | Engineering Solutions",
    heroTitleA: "Building Skills",
    heroTitleB: "for a Safer Tomorrow",
    heroSub: "Empowering Professionals. Energizing the Future.",
    heroBody: "Practical, industry-focused training for Pakistan's Oil, Gas and LPG sector — delivered by experienced professionals.",
    programsTitle: "Our Programs",
    programsSub: "Six focused program areas covering every stage of the energy value chain.",
    retailTag: "Featured Programme",
    retailTitle: "Petroleum Retail Safety & Training Programme",
    retailSub: "Comprehensive training for petroleum retail outlets — safety, compliance and operational excellence.",
    learnMore: "Learn More",
    footerQuick: "Quick Links",
    footerPrograms: "Programs",
    footerContact: "Contact",
    footerNewsletter: "Stay Updated",
    language: "اردو",
  },
  ur: {
    nav: { home: "ہوم", about: "ہمارے بارے میں", programs: "پروگرامز", consultancy: "کنسلٹنسی", facilities: "سہولیات", leadership: "قیادت", gallery: "گیلری", blog: "بلاگ", contact: "رابطہ" },
    enrollNow: "داخلہ لیں",
    applyNow: "ابھی اپلائی کریں",
    exploreCourses: "کورسز دیکھیں",
    contactUs: "رابطہ کریں",
    whatsappUs: "واٹس ایپ کریں",
    callNow: "ابھی کال کریں",
    search: "تلاش",
    heroEyebrow: "ٹریننگ | کنسلٹنسی | انجینئرنگ سلوشنز",
    heroTitleA: "مہارت کی تعمیر",
    heroTitleB: "ایک محفوظ کل کے لیے",
    heroSub: "پیشہ ور افراد کو بااختیار بنانا، مستقبل کو توانائی دینا",
    heroBody: "پاکستان کے تیل، گیس اور ایل پی جی شعبے کے لیے عملی اور صنعت پر مبنی تربیت — تجربہ کار ماہرین کے ذریعے۔",
    programsTitle: "ہمارے پروگرامز",
    programsSub: "توانائی کے ہر شعبے کا احاطہ کرنے والے چھ پروگرامز۔",
    retailTag: "نمایاں پروگرام",
    retailTitle: "پٹرولیم ریٹیل سیفٹی اینڈ ٹریننگ پروگرام",
    retailSub: "پٹرول پمپس کے لیے حفاظت، قوانین کی پاسداری اور بہترین آپریشنز کی جامع تربیت۔",
    learnMore: "مزید جانیں",
    footerQuick: "فوری لنکس",
    footerPrograms: "پروگرامز",
    footerContact: "رابطہ",
    footerNewsletter: "اپ ڈیٹس حاصل کریں",
    language: "English",
  },
} as const;

type Dict = (typeof DICT)["en"];

type Ctx = { lang: Lang; setLang: (l: Lang) => void; toggle: () => void; t: Dict; dir: "ltr" | "rtl" };

const LangContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "ogtip-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ur" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang(lang === "en" ? "ur" : "en"),
      t: DICT[lang] as Dict,
      dir: lang === "ur" ? "rtl" : "ltr",
    }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

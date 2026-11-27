import { IMG } from "@/lib/images";

/**
 * Programs and courses — EDITABLE PLACEHOLDERS.
 * Course titles, durations and outlines are sensible samples based on the program descriptions.
 * Replace them with OGTIP's confirmed course catalogue before publishing.
 */

export type ProgramIcon = "lpg" | "oilgas" | "technical" | "hse" | "professional" | "corporate";

export type Course = {
  slug: string;
  title: string;
  duration: string;
  level: "Foundation" | "Intermediate" | "Advanced";
  overview?: string;
  outline?: string[];
};

export type Program = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  description: string;
  icon: ProgramIcon;
  image: string;
  audience: string[];
  courses: Course[];
  /** Shown as a tab in the course selector */
  inSelector: boolean;
  tabLabel: string;
};

export const PROGRAMS: Program[] = [
  {
    slug: "lpg",
    title: "LPG Courses",
    tabLabel: "LPG",
    short: "LPG Operations, Safety, Handling, Storage, Transportation & Plant Management",
    summary:
      "Specialised training across the LPG value chain — from storage and bottling to safe transportation and plant management.",
    description:
      "Our LPG programs build practical competence for people who design, operate, maintain and supervise LPG facilities. Every course combines classroom fundamentals with hands-on exercises on real equipment and site-based case studies from Pakistan's LPG sector.",
    icon: "lpg",
    image: IMG.lpgPlant,
    audience: ["LPG plant operators & supervisors", "Bottling & filling staff", "Distribution & transport teams", "Marketing company technical staff"],
    inSelector: true,
    courses: [
      { slug: "lpg-plant-operations", title: "LPG Plant Operations", duration: "5 days", level: "Intermediate" },
      { slug: "lpg-safety-handling", title: "LPG Safety & Safe Handling", duration: "3 days", level: "Foundation" },
      { slug: "lpg-storage-bottling", title: "LPG Storage & Bottling Operations", duration: "4 days", level: "Intermediate" },
      { slug: "lpg-cylinder-inspection", title: "LPG Cylinder Inspection & Testing", duration: "3 days", level: "Intermediate" },
      { slug: "lpg-road-transportation", title: "LPG Road Transportation Safety", duration: "2 days", level: "Foundation" },
      { slug: "lpg-plant-management", title: "LPG Plant Management & Compliance", duration: "5 days", level: "Advanced" },
    ],
  },
  {
    slug: "oil-gas",
    title: "Oil & Gas Courses",
    tabLabel: "Oil & Gas",
    short: "Upstream, Midstream, Downstream, Refining, Production, Pipelines & Terminal Operations",
    summary:
      "A complete view of the oil & gas industry, from exploration and production to refining, pipelines and terminals.",
    description:
      "These programs give fresh graduates and working professionals a practical understanding of how the oil & gas value chain works — the processes, equipment, safety requirements and commercial realities of upstream, midstream and downstream operations.",
    icon: "oilgas",
    image: IMG.rig,
    audience: ["Fresh engineering & science graduates", "Operations & production staff", "Pipeline & terminal personnel", "Professionals moving into energy"],
    inSelector: true,
    courses: [
      { slug: "intro-oil-gas-industry", title: "Introduction to the Oil & Gas Industry", duration: "3 days", level: "Foundation" },
      { slug: "upstream-exploration-production", title: "Upstream: Exploration & Production", duration: "5 days", level: "Intermediate" },
      { slug: "refinery-process-operations", title: "Refinery Process Operations", duration: "5 days", level: "Intermediate" },
      { slug: "pipeline-operations-integrity", title: "Pipeline Operations & Integrity", duration: "4 days", level: "Advanced" },
      { slug: "oil-terminal-operations", title: "Oil Terminal & Depot Operations", duration: "3 days", level: "Intermediate" },
      { slug: "gas-processing-fundamentals", title: "Gas Processing Fundamentals", duration: "4 days", level: "Intermediate" },
    ],
  },
  {
    slug: "technical",
    title: "Technical Courses",
    tabLabel: "Technical",
    short: "Mechanical, Electrical, Instrumentation, Process Automation, Maintenance & Engineering",
    summary:
      "Hands-on engineering and maintenance skills for the people who keep plants running safely and reliably.",
    description:
      "Technical courses develop job-ready skills in mechanical, electrical and instrumentation disciplines. Trainees work in our practical labs and workshops on pumps, valves, motors, transmitters and control loops under the guidance of experienced industry instructors.",
    icon: "technical",
    image: IMG.facWorkshop,
    audience: ["Maintenance technicians", "Mechanical, electrical & instrumentation engineers", "Diploma holders (DAE)", "Plant reliability teams"],
    inSelector: true,
    courses: [
      { slug: "rotating-equipment-maintenance", title: "Rotating Equipment Maintenance", duration: "5 days", level: "Intermediate" },
      { slug: "industrial-electrical-systems", title: "Industrial Electrical Systems", duration: "5 days", level: "Intermediate" },
      { slug: "instrumentation-control", title: "Instrumentation & Control Fundamentals", duration: "5 days", level: "Foundation" },
      { slug: "plc-process-automation", title: "PLC & Process Automation", duration: "5 days", level: "Advanced" },
      { slug: "valves-piping-systems", title: "Valves & Piping Systems", duration: "3 days", level: "Foundation" },
      { slug: "preventive-maintenance-planning", title: "Preventive Maintenance Planning", duration: "3 days", level: "Intermediate" },
    ],
  },
  {
    slug: "hse-safety",
    title: "HSE & Safety",
    tabLabel: "HSE & Safety",
    short: "Fire Safety, First Aid, PTW, Confined Space, Working at Height, LOTO & Risk Management",
    summary:
      "Safety-first training that builds a strong HSE culture and prepares teams to prevent and respond to emergencies.",
    description:
      "Our HSE programs turn safety rules into everyday habits. Courses include live fire-ground exercises, emergency drills, permit-to-work simulations and risk assessment workshops tailored to oil, gas, LPG and petroleum retail environments.",
    icon: "hse",
    image: IMG.facFire,
    audience: ["HSE officers & supervisors", "Plant & site workers", "Petroleum retail staff", "Contractors working on energy sites"],
    inSelector: true,
    courses: [
      { slug: "fire-safety-firefighting", title: "Fire Safety & Firefighting", duration: "2 days", level: "Foundation" },
      { slug: "first-aid-cpr", title: "First Aid & CPR", duration: "1 day", level: "Foundation" },
      { slug: "permit-to-work", title: "Permit to Work (PTW)", duration: "2 days", level: "Intermediate" },
      { slug: "confined-space-entry", title: "Confined Space Entry", duration: "2 days", level: "Intermediate" },
      { slug: "working-at-height", title: "Working at Height", duration: "1 day", level: "Foundation" },
      { slug: "lockout-tagout", title: "Lockout / Tagout (LOTO)", duration: "1 day", level: "Foundation" },
      { slug: "hazard-risk-assessment", title: "Hazard Identification & Risk Assessment", duration: "3 days", level: "Advanced" },
      { slug: "emergency-response-planning", title: "Emergency Response Planning", duration: "2 days", level: "Intermediate" },
    ],
  },
  {
    slug: "professional-development",
    title: "Professional Development",
    tabLabel: "Professional Development",
    short: "Leadership, Communication, Project Management, Quality, Ethics & Personal Growth",
    summary:
      "Leadership and people skills that help technical professionals grow into confident supervisors and managers.",
    description:
      "Professional development programs strengthen the human side of engineering — leading teams, communicating clearly, managing projects and upholding quality and ethics in high-risk industries.",
    icon: "professional",
    image: IMG.corporateWorkshop,
    audience: ["Supervisors & team leaders", "Engineers moving into management", "Project & quality staff", "Young professionals"],
    inSelector: true,
    courses: [
      { slug: "leadership-for-supervisors", title: "Leadership for Supervisors", duration: "3 days", level: "Intermediate" },
      { slug: "effective-communication", title: "Effective Workplace Communication", duration: "2 days", level: "Foundation" },
      { slug: "project-management-essentials", title: "Project Management Essentials", duration: "4 days", level: "Intermediate" },
      { slug: "quality-management-systems", title: "Quality Management Systems", duration: "3 days", level: "Intermediate" },
      { slug: "professional-ethics", title: "Professional Ethics & Integrity", duration: "1 day", level: "Foundation" },
      { slug: "career-growth-energy", title: "Career Growth in the Energy Sector", duration: "1 day", level: "Foundation" },
    ],
  },
  {
    slug: "corporate-training",
    title: "Corporate Training",
    tabLabel: "Corporate",
    short: "Customized training solutions for organizations and industry professionals",
    summary:
      "Programs designed around your organisation's sites, equipment, procedures and competency gaps — delivered at our centre or on-site.",
    description:
      "We work with your management and HSE teams to assess training needs, design a tailored curriculum and deliver it at your facility or our Karachi centre, in English or Urdu. Every engagement closes with assessments, certificates and training records for your compliance files.",
    icon: "corporate",
    image: IMG.engineers,
    audience: ["Oil & gas and LPG companies", "Oil marketing companies & retail networks", "Industrial plants & contractors", "Government & regulatory bodies"],
    inSelector: false,
    courses: [
      { slug: "training-needs-assessment", title: "Training Needs Assessment", duration: "Custom", level: "Foundation" },
      { slug: "onsite-hse-program", title: "On-site HSE Program", duration: "Custom", level: "Intermediate" },
      { slug: "custom-technical-program", title: "Custom Technical Program", duration: "Custom", level: "Intermediate" },
    ],
  },
];

export const getProgram = (slug: string) => PROGRAMS.find((p) => p.slug === slug);

export const ALL_COURSES = PROGRAMS.flatMap((p) => p.courses.map((c) => ({ ...c, program: p })));

export const getCourse = (slug: string) => ALL_COURSES.find((c) => c.slug === slug);

/** Builds the course detail page content from a course and its program. */
export function courseDetail(course: Course, program: Program) {
  return {
    overview:
      course.overview ??
      `${course.title} is a practical, industry-focused course within OGTIP's ${program.title} program. It combines classroom sessions, real-world case studies from Pakistan's energy sector and hands-on exercises so participants can apply what they learn on the job from day one.`,
    objectives: [
      `Understand the core principles, equipment and terminology of ${course.title.toLowerCase()}`,
      "Apply safe work practices and relevant codes, standards and regulations",
      "Identify hazards and take correct preventive and emergency actions",
      "Perform key tasks confidently through supervised practical exercises",
      "Document work correctly and contribute to a strong safety culture",
    ],
    audience: program.audience,
    outline: course.outline ?? [
      "Module 1 — Introduction, scope and industry context",
      "Module 2 — Principles, processes and equipment",
      "Module 3 — Codes, standards and regulatory requirements",
      "Module 4 — Hazards, risk control and safe work procedures",
      "Module 5 — Practical session and case studies",
      "Module 6 — Assessment, review and certification",
    ],
    certification:
      "Participants who complete the course and pass the assessment receive an OGTIP Certificate of Completion. Training records are provided to sponsoring organisations on request.",
  };
}

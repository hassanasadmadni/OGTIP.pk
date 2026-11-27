import {
  Award, BadgeCheck, BarChart3, BookOpen, Briefcase, ClipboardCheck, Cog, Cylinder, Factory, FileText,
  Flame, Fuel, GraduationCap, HardHat, Presentation, ShieldCheck, TrendingUp, Users, Wrench, Droplet,
  FireExtinguisher, Waypoints, type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  // programs
  lpg: Cylinder,
  oilgas: Droplet,
  technical: Cog,
  hse: ShieldCheck,
  professional: GraduationCap,
  corporate: Briefcase,
  // features
  factory: Factory,
  users: Users,
  wrench: Wrench,
  award: Award,
  trending: TrendingUp,
  // retail steps
  presentation: Presentation,
  clipboard: ClipboardCheck,
  extinguisher: FireExtinguisher,
  certificate: BadgeCheck,
  chart: BarChart3,
  // consultancy
  cylinder: Cylinder,
  cog: Cog,
  pipe: Waypoints,
  fuel: Fuel,
  hardhat: HardHat,
  file: FileText,
  shield: Flame,
  graduation: BookOpen,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = ICONS[name] ?? Cog;
  return <C className={className} aria-hidden="true" />;
}

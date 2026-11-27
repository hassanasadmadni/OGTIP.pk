import { createFileRoute } from "@tanstack/react-router";
import { ConsultancyPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
export const Route = createFileRoute("/consultancy")({
  head: () => pageHead("Consultancy & Engineering Solutions — OGTIP", "LPG, gas, petroleum infrastructure and HSE consultancy from experienced technical professionals.", IMG.engineers),
  component: ConsultancyPage,
});

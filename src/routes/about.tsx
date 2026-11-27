import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us — OGTIP", "Practical training, safety and technical consultancy for Pakistan’s energy sector.", IMG.technicians),
  component: AboutPage,
});

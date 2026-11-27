import { createFileRoute } from "@tanstack/react-router";
import { ProgramsPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
export const Route = createFileRoute("/programs/")({
  head: () => pageHead("Training Programs — OGTIP", "Explore LPG, Oil & Gas, Technical, HSE, Professional Development and Corporate Training programs.", IMG.lpgPlant),
  component: ProgramsPage,
});

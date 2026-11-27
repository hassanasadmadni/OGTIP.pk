import { createFileRoute } from "@tanstack/react-router";
import { BlogPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
export const Route = createFileRoute("/blog/")({
  head: () => pageHead("The OGTIP Journal — Safety & Energy Careers", "Practical articles on LPG safety, fire safety at petrol stations and oil and gas careers in Pakistan.", IMG.lpgPlant),
  component: BlogPage,
});

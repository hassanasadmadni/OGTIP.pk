import { createFileRoute } from "@tanstack/react-router";
import { RetailPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
export const Route = createFileRoute("/petroleum-retail-safety")({
  head: () => pageHead("Petroleum Retail Safety & Training Programme — OGTIP", "Practical safety, emergency response and staff competency training for petroleum retail stations, in English and Urdu.", IMG.petrolStation),
  component: RetailPage,
});

import { createFileRoute } from "@tanstack/react-router";
import { LeadershipPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
export const Route = createFileRoute("/leadership")({
  head: () => pageHead("Leadership — OGTIP", "Meet Imran Farooqi, Founder and Chairman, and the leadership of OGTIP.", IMG.heroRefinery),
  component: LeadershipPage,
});

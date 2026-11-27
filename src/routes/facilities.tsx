import { createFileRoute } from "@tanstack/react-router";
import { FacilitiesPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
export const Route = createFileRoute("/facilities")({
  head: () => pageHead("Training Facilities — OGTIP", "Classrooms, practical labs, fire safety training, workshops and resources for industry-focused learning.", IMG.facClassroom),
  component: FacilitiesPage,
});

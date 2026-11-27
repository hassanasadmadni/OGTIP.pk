import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site/GalleryPage";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Training & Industry Gallery — OGTIP", "Explore training, facilities, safety exercises and energy industry photographs.", IMG.facWorkshop),
  component: GalleryPage,
});

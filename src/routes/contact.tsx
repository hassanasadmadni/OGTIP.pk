import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact & Enrollment — OGTIP", "Contact OGTIP in Karachi by phone, WhatsApp or email, or submit a training and consultancy enquiry.", IMG.engineers),
  component: ContactPage,
});

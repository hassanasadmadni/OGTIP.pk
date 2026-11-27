import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/site/Home";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/images";
import { OFFICES, PHONES, SITE } from "@/config/site";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead("Oil & Gas Training Institute of Pakistan (OGTIP) | Training, Consultancy & Safety Solutions in Karachi", "OGTIP offers industry-focused oil & gas, LPG, HSE and technical training plus consultancy and engineering solutions in Karachi. Skills, safety, sustainable energy.", IMG.heroRefinery),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": ["EducationalOrganization", "LocalBusiness"],
      name: SITE.name, legalName: SITE.legalName, url: SITE.websiteUrl, logo: IMG.logo,
      email: SITE.email, telephone: [PHONES.mobile1.tel, PHONES.mobile2.tel, PHONES.dha.tel, PHONES.corporate.tel],
      address: OFFICES.map(o => ({ "@type": "PostalAddress", streetAddress: o.lines.join(" "), addressLocality: "Karachi", addressCountry: "PK" })),
      openingHours: "Mo-Sa 09:00-17:00",
    }) }],
  }),
  component: Home,
});

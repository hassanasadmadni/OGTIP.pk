import { Button } from "@/components/ui/button";
import { Mail, Phone } from "lucide-react";
import { PHONES, SITE, WHATSAPP_URL, activeSocials } from "@/config/site";
import { SocialIcon } from "./SocialIcon";

export function TopBar() {
  return (
    <div className="bg-navy-deep text-on-dark-muted">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-4 px-4 text-xs md:px-6">
        <div className="flex items-center gap-4 overflow-hidden">
          <a href={`tel:${PHONES.mobile1.tel}`} className="flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-navy-foreground">
            <Phone className="size-3.5" /> {PHONES.mobile1.display}
          </a>
          <a href={`tel:${PHONES.mobile2.tel}`} className="hidden items-center gap-1.5 whitespace-nowrap transition-colors hover:text-navy-foreground sm:flex">
            <Phone className="size-3.5" /> {PHONES.mobile2.display}
          </a>
          <a href={`mailto:${SITE.email}`} className="hidden items-center gap-1.5 whitespace-nowrap transition-colors hover:text-navy-foreground md:flex">
            <Mail className="size-3.5" /> {SITE.email}
          </a>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2.5 lg:flex">
            {activeSocials().map((s) => (
              <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="transition-colors hover:text-navy-foreground">
                <SocialIcon id={s.id} className="size-4" />
              </a>
            ))}
          </div>
          <Button asChild variant="cta" size="sm"><a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5"
          >
            Book Free Consultation
          </a></Button>
        </div>
      </div>
    </div>
  );
}

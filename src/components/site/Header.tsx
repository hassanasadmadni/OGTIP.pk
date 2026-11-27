import { Link } from "@tanstack/react-router";
import { ChevronDown, Languages, Menu, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV, PHONES, WHATSAPP_URL } from "@/config/site";
import { PROGRAMS } from "@/data/programs";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { HeaderLogo } from "./Logo";
import { SearchDialog } from "./SearchDialog";
import { WhatsAppIcon } from "./SocialIcon";
import { Icon } from "./icons";

const linkBase = "relative whitespace-nowrap px-2.5 py-2 text-[0.875rem] font-medium transition-colors hover:text-royal-bright xl:px-3";

export function Header() {
  const { t, toggle, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-background/95 backdrop-blur transition-shadow duration-300",
        scrolled ? "border-border shadow-card" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 px-4 md:px-6 xl:px-10 md:h-[4.5rem]">
        <HeaderLogo />

        <nav className="hidden items-center xl:flex" aria-label="Main">
          {NAV.map((item) =>
            item.key === "programs" ? (
              <div key={item.key} className="group relative">
                <Link
                  to="/programs"
                  className={cn(linkBase, "flex items-center gap-1 text-foreground")}
                  activeProps={{ className: "text-royal-bright" }}
                >
                  {t.nav.programs}
                  <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-[34rem] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="grid grid-cols-2 gap-1 rounded-lg border bg-popover p-3 shadow-lift">
                    {PROGRAMS.map((p) => (
                      <Link
                        key={p.slug}
                        to="/programs/$slug"
                        params={{ slug: p.slug }}
                        className="flex items-start gap-3 rounded-md p-3 transition-colors hover:bg-accent"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-md bg-navy text-primary-foreground">
                          <Icon name={p.icon} className="size-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-foreground">{p.title}</span>
                          <span className="line-clamp-1 text-xs text-muted-foreground">{p.short}</span>
                        </span>
                      </Link>
                    ))}
                    <Link
                      to="/petroleum-retail-safety"
                      className="col-span-2 mt-1 flex items-center justify-between rounded-md bg-gradient-navy p-3 text-sm font-semibold text-navy-foreground"
                    >
                      Petroleum Retail Safety &amp; Training Programme
                      <span className="rounded-full bg-cta px-2 py-0.5 text-[0.65rem] uppercase tracking-wider text-cta-foreground">Featured</span>
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.key}
                to={item.to}
                className={cn(linkBase, "text-foreground")}
                activeProps={{ className: "text-royal-bright" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {t.nav[item.key]}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="size-10" onClick={() => setSearchOpen(true)} aria-label={t.search}>
            <Search className="size-5" />
          </Button>
          <Button variant="ghost" size="sm" onClick={toggle} className="hidden gap-1.5 font-semibold sm:inline-flex" aria-label="Switch language">
            <Languages className="size-4" />
            <span className={lang === "en" ? "font-urdu" : undefined}>{t.language}</span>
          </Button>
          <Button asChild variant="cta" size="pill" className="hidden sm:inline-flex">
            <Link to="/contact" hash="enroll">{t.enrollNow}</Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-10 xl:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="text-left">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-2 flex flex-col" aria-label="Mobile">
                {NAV.map((item) => (
                  <Link
                    key={item.key}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="border-b py-3 text-base font-semibold text-foreground"
                    activeProps={{ className: "text-royal-bright" }}
                    activeOptions={{ exact: item.to === "/" }}
                  >
                    {t.nav[item.key]}
                  </Link>
                ))}
                <Link to="/petroleum-retail-safety" onClick={() => setMenuOpen(false)} className="border-b py-3 text-base font-semibold text-royal">
                  Petroleum Retail Programme
                </Link>
              </nav>
              <div className="mt-6 flex flex-col gap-3">
                <Button asChild variant="cta" size="xl">
                  <Link to="/contact" hash="enroll" onClick={() => setMenuOpen(false)}>{t.enrollNow}</Link>
                </Button>
                <Button asChild variant="whatsapp" size="xl">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-5" /> {t.whatsappUs}</a>
                </Button>
                <Button asChild variant="outline-royal" size="xl">
                  <a href={`tel:${PHONES.mobile1.tel}`}>{t.callNow}: {PHONES.mobile1.display}</a>
                </Button>
                <Button variant="ghost" onClick={toggle} className="gap-2">
                  <Languages className="size-4" /> {t.language}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
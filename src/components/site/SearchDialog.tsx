import { useNavigate } from "@tanstack/react-router";
import { BookOpen, FileText, Layers } from "lucide-react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { PROGRAMS } from "@/data/programs";
import { POSTS } from "@/data/blog";

const PAGES = [
  { label: "About Us", to: "/about" },
  { label: "Petroleum Retail Safety & Training Programme", to: "/petroleum-retail-safety" },
  { label: "Consultancy & Engineering Solutions", to: "/consultancy" },
  { label: "Facilities", to: "/facilities" },
  { label: "Leadership", to: "/leadership" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blog", to: "/blog" },
  { label: "Contact & Enrollment", to: "/contact" },
] as const;

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const navigate = useNavigate();
  const go = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search programs, courses and pages…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Programs">
          {PROGRAMS.map((p) => (
            <CommandItem key={p.slug} value={`${p.title} ${p.short}`} onSelect={() => go(() => navigate({ to: "/programs/$slug", params: { slug: p.slug } }))}>
              <Layers /> {p.title}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Courses">
          {PROGRAMS.flatMap((p) =>
            p.courses.map((c) => (
              <CommandItem key={c.slug} value={`${c.title} ${p.title}`} onSelect={() => go(() => navigate({ to: "/courses/$slug", params: { slug: c.slug } }))}>
                <BookOpen /> {c.title}
                <span className="ml-auto text-xs text-muted-foreground">{p.tabLabel}</span>
              </CommandItem>
            )),
          )}
        </CommandGroup>
        <CommandGroup heading="Pages & articles">
          {PAGES.map((pg) => (
            <CommandItem key={pg.to} value={pg.label} onSelect={() => go(() => navigate({ to: pg.to }))}>
              <FileText /> {pg.label}
            </CommandItem>
          ))}
          {POSTS.map((post) => (
            <CommandItem key={post.slug} value={post.title} onSelect={() => go(() => navigate({ to: "/blog/$slug", params: { slug: post.slug } }))}>
              <FileText /> {post.title}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

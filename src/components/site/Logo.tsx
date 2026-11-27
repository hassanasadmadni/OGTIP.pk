import { Link } from "@tanstack/react-router";
import { IMG } from "@/lib/images";
import { cn } from "@/lib/utils";

/** Header logo: the official OGTIP gear-and-drop symbol with the institute name. */
export function HeaderLogo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex min-w-0 items-center gap-2.5 md:gap-3", className)} aria-label="OGTIP — Oil & Gas Training Institute of Pakistan, home">
      <img src={IMG.mark} alt="" width={256} height={203} className="h-9 w-auto shrink-0 md:h-12" />
      <span className="flex min-w-0 flex-col gap-1 leading-none">
        <span className="font-display text-lg font-bold text-navy md:text-2xl">OGTIP</span>
        <span className="max-w-[9rem] text-[0.56rem] font-medium uppercase leading-[1.25] tracking-[0.06em] text-muted-foreground sm:max-w-none sm:text-[0.68rem] sm:font-semibold sm:tracking-[0.12em]">
          Oil &amp; Gas Training Institute of Pakistan
        </span>
      </span>
    </Link>
  );
}

/** Full official logo, used as-is. */
export function FullLogo({ className }: { className?: string }) {
  return <img src={IMG.logo} alt="Oil & Gas Training Institute of Pakistan logo" width={480} height={488} className={className} />;
}
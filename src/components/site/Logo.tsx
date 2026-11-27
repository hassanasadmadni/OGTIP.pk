import { Link } from "@tanstack/react-router";
import { IMG } from "@/lib/images";
import { cn } from "@/lib/utils";

/** Header logo: the official OGTIP gear-and-drop symbol with the institute name. */
export function HeaderLogo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex min-w-0 items-center gap-2.5", className)} aria-label="OGTIP — Oil & Gas Training Institute of Pakistan, home">
      <img src={IMG.mark} alt="" width={256} height={203} className="h-12 w-auto shrink-0 md:h-14" />
      <span className="flex flex-col justify-center">
        <span className="font-display text-[1.35rem] font-semibold leading-[0.95] tracking-wide text-navy md:text-[1.6rem]">OGTIP</span>
        <span className="mt-0.5 text-[0.52rem] font-medium uppercase leading-[1.2] tracking-[0.06em] text-royal md:text-[0.58rem]">
          Oil &amp; Gas Training<br />Institute of Pakistan
        </span>
      </span>
    </Link>
  );
}

/** Full official logo, used as-is. */
export function FullLogo({ className }: { className?: string }) {
  return <img src={IMG.logo} alt="Oil & Gas Training Institute of Pakistan logo" width={480} height={488} className={className} />;
}

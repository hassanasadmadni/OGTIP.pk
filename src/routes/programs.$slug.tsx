import { createFileRoute, notFound } from "@tanstack/react-router";
import { getProgram } from "@/data/programs";
import { ProgramPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/programs/$slug")({
  loader: ({ params }) => { const program = getProgram(params.slug); if (!program) throw notFound(); return program; },
  head: ({ loaderData: program }) => program ? pageHead(`${program.title} — OGTIP`, program.description, program.image, false) : pageHead("Unavailable — OGTIP", "The requested page is unavailable."),
  component: Page,
});
function Page() { const program = Route.useLoaderData(); return <ProgramPage program={program} />; }

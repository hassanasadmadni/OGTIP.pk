import { createFileRoute, notFound } from "@tanstack/react-router";
import { getCourse } from "@/data/programs";
import { CoursePage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => { const course = getCourse(params.slug); if (!course) throw notFound(); return course; },
  head: ({ loaderData: course }) => course ? pageHead(`${course.title} — OGTIP`, course.overview ?? "Practical industry-focused training at OGTIP.", course.program.image, false) : pageHead("Unavailable — OGTIP", "The requested page is unavailable."),
  component: Page,
});
function Page() { const course = Route.useLoaderData(); return <CoursePage course={course} program={course.program} />; }

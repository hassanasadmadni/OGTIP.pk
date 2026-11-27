import { createFileRoute, notFound } from "@tanstack/react-router";
import { getPost } from "@/data/blog";
import { PostPage } from "@/components/site/ContentPages";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => { const post = getPost(params.slug); if (!post) throw notFound(); return post; },
  head: ({ loaderData: post }) => post ? pageHead(`${post.title} — OGTIP`, post.excerpt, post.image, true) : pageHead("Unavailable — OGTIP", "The requested page is unavailable."),
  component: Page,
});
function Page() { const post = Route.useLoaderData(); return <PostPage post={post} />; }

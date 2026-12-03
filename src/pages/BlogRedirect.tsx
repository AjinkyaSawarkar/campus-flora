import { Redirect } from "wouter";
import { useCatalog } from "../lib/catalog";

/**
 * The Blogger blog links each post to /blog/<post id>. This finds the plant that post belongs to (the same
 * matching the rest of the site uses) and opens its page. If the post is unknown, the list of all plants opens.
 */
export default function BlogRedirect({ postId }: { postId: string }) {
  const { report, isLoading } = useCatalog();
  const hit = report.posts.find((p) => p.post.id === postId);
  if (hit) return <Redirect to={`/plant/${hit.slug}`} replace />;
  if (isLoading) return <p className="px-8 py-20 text-center text-ink/60">Opening plant…</p>;
  return <Redirect to="/flora/all" replace />;
}

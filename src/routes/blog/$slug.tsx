import { createFileRoute } from "@tanstack/react-router";
import { blogPosts } from "../../data/blogPosts";
import BlogDetailPage from "../../pages/BlogDetailPage";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    const title = post ? `${post.title} — DFJ Clinics` : "Article — DFJ Clinics";
    const desc = post ? post.excerpt : "Read our health & wellness article.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
    };
  },
  component: BlogDetailPage,
});

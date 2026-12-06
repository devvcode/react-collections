import { useMemo } from "react";
import { ArrowRight, Heart } from "lucide-react";
import { Link, useLoaderData, useOutletContext } from "react-router";
import BlogCard from "../../src/components/BlogCard.jsx";
import { getAllBlogPosts } from "../../src/services/postsApi.js";
import { createPageMeta } from "../../src/services/seo.js";

export async function loader() {
  return { posts: await getAllBlogPosts() };
}

export function meta() {
  return createPageMeta({
    title: "The Journal | Serene",
    description: "Explore all stories from Serene: travel, lifestyle, fashion, wellness, home decor and recipes.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85",
    path: "blog/"
  });
}

export default function BlogIndexPage() {
  const { posts } = useLoaderData();
  const { searchQuery } = useOutletContext();

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter((post) =>
      (post.title + " " + post.excerpt + " " + post.category).toLowerCase().includes(query)
    );
  }, [posts, searchQuery]);

  return (
    <main className="archive-page">
      <section className="archive-intro">
        <span className="eyebrow">Stories for a beautiful everyday</span>
        <h1>{searchQuery.trim() ? "Search results" : "The Journal"}</h1>
        <p>Thoughtful ideas, places and little rituals worth keeping.</p>
        <div className="heading-ornament"><span /><Heart size={13} /><span /></div>
      </section>

      <section className="archive-content" aria-label="Blog stories">
        {filteredPosts.length ? (
          <div className="blog-grid">
            {filteredPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-state-heart">♡</span>
            <h3>No stories found just yet</h3>
            <p>Try a different phrase or browse the complete journal.</p>
            <Link className="text-back-button" to="/blog/">
              Clear search <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

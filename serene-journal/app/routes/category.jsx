import { useMemo } from "react";
import { ArrowRight, Heart } from "lucide-react";
import { Link, useLoaderData, useOutletContext } from "react-router";
import BlogCard from "../../src/components/BlogCard.jsx";
import { CATEGORIES } from "../../src/data/editorialPosts.js";
import { getAllBlogPosts } from "../../src/services/postsApi.js";
import { createPageMeta } from "../../src/services/seo.js";
import { slugifyCategory } from "../../src/components/CategorySidebar.jsx";

export async function loader({ params }) {
  const category = CATEGORIES.find(
    (item) => slugifyCategory(item) === params.categorySlug
  );

  if (!category) {
    throw new Response("Category not found", { status: 404 });
  }

  const allPosts = await getAllBlogPosts();
  return {
    category,
    posts: allPosts.filter((post) => post.category === category)
  };
}

export function meta({ data }) {
  const category = data?.category || "Stories";
  return createPageMeta({
    title: category + " | Serene Journal",
    description: "Browse Serene's " + category.toLowerCase() + " stories and inspiration.",
    image: data?.posts?.[0]?.image,
    path: "category/" + slugifyCategory(category) + "/"
  });
}

export default function CategoryPage() {
  const { category, posts } = useLoaderData();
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
        <span className="eyebrow">Explore by category</span>
        <h1>{category}</h1>
        <p>A curated collection of ideas and inspiration for your everyday.</p>
        <div className="heading-ornament"><span /><Heart size={13} /><span /></div>
      </section>

      <section className="archive-content" aria-label={category + " stories"}>
        {filteredPosts.length ? (
          <div className="blog-grid">
            {filteredPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-state-heart">♡</span>
            <h3>No stories match that search</h3>
            <p>Clear the search to see every story in this category.</p>
            <Link className="text-back-button" to={"/category/" + slugifyCategory(category) + "/"}>
              Clear search <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

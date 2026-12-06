import { useMemo } from "react";
import { ArrowRight, Heart } from "lucide-react";
import { Link, useLoaderData, useOutletContext } from "react-router";
import BlogCard from "./components/BlogCard.jsx";
import CategorySidebar from "./components/CategorySidebar.jsx";
import Newsletter from "./components/Newsletter.jsx";
import { FEATURED_STORY } from "./data/editorialPosts.js";
import { getBlogPosts } from "./services/postsApi.js";
import { createPageMeta } from "./services/seo.js";

export async function loader() {
  return { posts: await getBlogPosts() };
}

export function meta() {
  return createPageMeta({
    title: "Serene — Beautiful Life & Style Blog",
    description: "Ideas and inspiration for a life well-lived. Discover simple living, travel, fashion, wellness, home decor and easy recipes.",
    image: FEATURED_STORY.image,
    path: ""
  });
}

function AboutPanel() {
  return (
    <section className="about-panel" id="about">
      <div className="about-photo">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"
          alt="A quiet, sunlit travel moment"
          loading="lazy"
        />
      </div>
      <div className="about-copy">
        <span className="eyebrow">About me</span>
        <h2>Hello, I’m Salma!</h2>
        <Heart className="about-heart" size={14} strokeWidth={1.4} />
        <p>
          I’m a lifestyle blogger sharing inspiration on simple living, travel,
          wellness, and creating a home you love.
        </p>
        <a className="soft-button" href="mailto:hello@sereneblog.example">
          More about me
        </a>
      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <div className="empty-state">
      <span className="empty-state-heart">♡</span>
      <h3>No stories found just yet</h3>
      <p>Try another search or browse all of our categories.</p>
      <Link className="text-back-button" to="/blog/">
        Explore all stories <ArrowRight size={15} />
      </Link>
    </div>
  );
}

export default function HomePage() {
  const { posts } = useLoaderData();
  const { searchQuery } = useOutletContext();

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter((post) =>
      (post.title + " " + post.excerpt + " " + post.category).toLowerCase().includes(query)
    );
  }, [posts, searchQuery]);

  const displayedPosts = filteredPosts.slice(0, 3);

  return (
    <main>
      <section
        className="hero"
        aria-labelledby="hero-title"
        style={{ "--hero-image": "url(" + FEATURED_STORY.image + ")" }}
      >
        <div className="hero-inner">
          <div className="hero-card">
            <span className="hero-eyebrow">{FEATURED_STORY.eyebrow}</span>
            <h1 id="hero-title">
              {FEATURED_STORY.title.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p>{FEATURED_STORY.excerpt}</p>
            <Link className="soft-button" to={"/blog/" + FEATURED_STORY.slug + "/"}>
              Read more
            </Link>
          </div>
        </div>
      </section>

      <section className="latest-section" id="latest">
        <div className="section-heading">
          <h2>{searchQuery.trim() ? "Search results" : "Latest on the blog"}</h2>
          <div className="heading-ornament"><span /><Heart size={13} /><span /></div>
        </div>

        {displayedPosts.length ? (
          <div className="blog-grid">
            {displayedPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        ) : (
          <EmptyState />
        )}

        {filteredPosts.length > 3 && (
          <Link className="view-all-button" to={"/blog/" + (searchQuery.trim() ? "?q=" + encodeURIComponent(searchQuery.trim()) : "")}>
            Explore all stories <ArrowRight size={15} />
          </Link>
        )}
        {!searchQuery.trim() && filteredPosts.length <= 3 && (
          <Link className="view-all-button" to="/blog/">
            Visit the journal <ArrowRight size={15} />
          </Link>
        )}
      </section>

      <section className="lower-content">
        <AboutPanel />
        <CategorySidebar />
      </section>

      <Newsletter />
    </main>
  );
}

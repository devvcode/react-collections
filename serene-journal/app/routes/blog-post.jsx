import { Link, useLoaderData } from "react-router";
import { ArrowLeft, Clock, Heart } from "lucide-react";
import BlogCard from "../../src/components/BlogCard.jsx";
import { getAllBlogPosts, getBlogPostBySlug } from "../../src/services/postsApi.js";
import { createPageMeta, getCanonicalUrl } from "../../src/services/seo.js";
import { slugifyCategory } from "../../src/components/CategorySidebar.jsx";

export async function loader({ params }) {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    throw new Response("Article not found", { status: 404 });
  }

  const allPosts = await getAllBlogPosts();
  const relatedPosts = allPosts
    .filter((item) => item.slug !== post.slug && item.category === post.category)
    .slice(0, 3);

  return { post, relatedPosts };
}

export function meta({ data }) {
  const post = data?.post;
  if (!post) return [{ title: "Article | Serene" }];

  return createPageMeta({
    title: post.title + " | Serene",
    description: post.excerpt,
    image: post.image,
    path: "blog/" + post.slug + "/",
    type: "article"
  });
}

function ArticleStructuredData({ post }) {
  const canonicalUrl = getCanonicalUrl("blog/" + post.slug + "/");
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title.replace(/\n/g, " "),
    description: post.excerpt,
    image: [post.image],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Person",
      name: "Salma"
    },
    publisher: {
      "@type": "Organization",
      name: "Serene"
    },
    mainEntityOfPage: canonicalUrl || undefined
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c")
      }}
    />
  );
}

export default function BlogPostPage() {
  const { post, relatedPosts } = useLoaderData();
  const paragraphs = (post.body || "")
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <main className="article-page">
      <ArticleStructuredData post={post} />

      <nav className="article-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/blog/">The Journal</Link>
        <span>/</span>
        <Link to={"/category/" + slugifyCategory(post.category) + "/"}>
          {post.category}
        </Link>
      </nav>

      <header className="article-header">
        <span className="eyebrow">{post.category}</span>
        <h1>{post.title}</h1>
        <p className="article-excerpt">{post.excerpt}</p>
        <div className="article-byline">
          <span>By Salma</span>
          <i aria-hidden="true" />
          <time dateTime={post.publishedAt}>{post.date}</time>
          <i aria-hidden="true" />
          <span><Clock size={14} /> {post.readTime}</span>
        </div>
      </header>

      <div className="article-cover">
        <img src={post.image} alt={post.imageAlt || post.title} fetchPriority="high" />
      </div>

      <article className="article-body">
        <p className="article-lead">{post.excerpt}</p>
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <div className="article-signoff">
          <Heart size={16} strokeWidth={1.4} />
          <span>With love, Salma</span>
        </div>
        <div className="article-back">
          <Link className="text-back-button" to="/blog/">
            <ArrowLeft size={15} /> Back to the journal
          </Link>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="related-section">
          <div className="section-heading">
            <h2>More to enjoy</h2>
            <div className="heading-ornament"><span /><Heart size={13} /><span /></div>
          </div>
          <div className="blog-grid">
            {relatedPosts.map((related) => (
              <BlogCard key={related.slug} post={related} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

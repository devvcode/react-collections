import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { slugifyCategory } from "./CategorySidebar.jsx";

export default function BlogCard({ post }) {
  const articlePath = "/blog/" + post.slug + "/";

  return (
    <article className="blog-card">
      <Link className="card-image-button" to={articlePath} aria-label={"Read " + post.title}>
        <img src={post.image} alt={post.imageAlt || post.title} loading="lazy" />
        <span className="image-arrow"><ArrowUpRight size={17} strokeWidth={1.5} /></span>
      </Link>
      <div className="card-content">
        <Link
          className="category-tag"
          to={"/category/" + slugifyCategory(post.category) + "/"}
        >
          {post.category}
        </Link>
        <Link className="card-title-button" to={articlePath}>
          <h3>{post.title}</h3>
        </Link>
        <p className="card-excerpt">{post.excerpt}</p>
        <div className="card-meta">
          <time dateTime={post.publishedAt}>{post.date}</time>
          <i aria-hidden="true" />
          <Link to={articlePath}>Read more</Link>
        </div>
      </div>
    </article>
  );
}

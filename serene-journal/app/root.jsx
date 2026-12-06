import { useEffect, useMemo, useState } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useNavigate,
  useRouteError
} from "react-router";
import stylesheetUrl from "../src/styles.css?url";
import Header from "../src/components/Header.jsx";
import Footer from "../src/components/Footer.jsx";
import { CATEGORIES } from "../src/data/editorialPosts.js";

function slugifyCategory(category) {
  return category
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function links() {
  return [
    { rel: "stylesheet", href: stylesheetUrl },
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    { rel: "preconnect", href: "https://images.unsplash.com" },
    {
      rel: "alternate",
      type: "application/rss+xml",
      title: "Serene RSS Feed",
      href: import.meta.env.BASE_URL + "feed.xml"
    },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap"
    }
  ];
}

export function meta() {
  return [
    { title: "Serene — Beautiful Life & Style Blog" },
    { name: "description", content: "Ideas and inspiration for a life well-lived." }
  ];
}

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fbf7f5" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState(
    () => new URLSearchParams(location.search).get("q") || ""
  );

  useEffect(() => {
    setSearchQuery(new URLSearchParams(location.search).get("q") || "");
  }, [location.search]);

  const activeCategory = useMemo(() => {
    const match = location.pathname.match(/^\/category\/([^/]+)/);
    if (!match) return "All";
    return CATEGORIES.find((category) => slugifyCategory(category) === match[1]) || "All";
  }, [location.pathname]);

  function handleSearchChange(value) {
    setSearchQuery(value);
    const isArticlePath = /^\/blog\/[^/]+\/?$/.test(location.pathname);
    const pathname = isArticlePath ? "/blog" : location.pathname;
    const search = value.trim()
      ? "?q=" + encodeURIComponent(value.trim())
      : "";

    navigate(
      { pathname, search },
      { replace: true, preventScrollReset: true }
    );
  }

  return (
    <div className="app-shell">
      <Header
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />
      <Outlet context={{ searchQuery }} />
      <Footer />
    </div>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div className="app-shell">
      <main className="status-page">
        <span className="eyebrow">{isNotFound ? "A little detour" : "Something went wrong"}</span>
        <h1>{isNotFound ? "This page has wandered off." : "We couldn't open this page."}</h1>
        <p>
          {isNotFound
            ? "The story may have moved, or the address may be incorrect."
            : "Please return to the journal and try again."}
        </p>
        <a className="soft-button" href={import.meta.env.BASE_URL}>Back to Serene</a>
      </main>
    </div>
  );
}

const configuredSiteUrl = (import.meta.env.VITE_SITE_URL || "").replace(/\/+$/, "");
const assetBase = import.meta.env.BASE_URL || "/";

function absolutePageUrl(path) {
  if (!configuredSiteUrl) return null;
  const relativePath = path.replace(/^\/+/, "");
  return new URL(assetBase + relativePath, configuredSiteUrl).toString();
}

export function createPageMeta({
  title,
  description,
  image,
  path = "",
  type = "website"
}) {
  const canonicalUrl = absolutePageUrl(path);
  const tags = [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: type },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image }
  ];

  if (canonicalUrl) {
    tags.push(
      { tagName: "link", rel: "canonical", href: canonicalUrl },
      { property: "og:url", content: canonicalUrl }
    );
  }

  return tags;
}

export function getCanonicalUrl(path) {
  return absolutePageUrl(path);
}

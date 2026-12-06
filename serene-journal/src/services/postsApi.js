import {
  EDITORIAL_POSTS,
  FEATURED_STORY
} from "../data/editorialPosts.js";

const API_URL =
  import.meta.env.VITE_BLOG_API_URL || "https://dummyjson.com/posts?limit=30";

let postsRequest;

async function fetchEditorialPosts() {
  const response = await fetch(API_URL, {
    headers: { Accept: "application/json" }
  });

  if (!response.ok) {
    throw new Error("The demo posts service returned " + response.status);
  }

  const payload = await response.json();
  const remotePosts = Array.isArray(payload.posts) ? payload.posts : [];

  if (!remotePosts.length) {
    throw new Error("The demo posts service returned no posts");
  }

  // Stable editorial slugs and photography are paired with remote mock content.
  return EDITORIAL_POSTS.map((editorial, index) => {
    const remote = remotePosts[index % remotePosts.length];

    return {
      ...editorial,
      apiId: remote.id,
      apiTitle: remote.title,
      body: remote.body || editorial.body,
      userId: remote.userId,
      views: remote.views ?? 0,
      likes: remote.reactions?.likes ?? 0,
      source: "DummyJSON"
    };
  });
}

export function getFallbackPosts() {
  return EDITORIAL_POSTS.map((post) => ({ ...post, source: "Local fallback" }));
}

export function getBlogPosts() {
  if (!postsRequest) {
    postsRequest = fetchEditorialPosts().catch((error) => {
      console.warn("Serene is using local editorial content:", error.message);
      return getFallbackPosts();
    });
  }

  return postsRequest;
}

export async function getAllBlogPosts() {
  const posts = await getBlogPosts();
  return [{ ...FEATURED_STORY, source: "Editorial" }, ...posts];
}

export async function getBlogPostBySlug(slug) {
  const posts = await getAllBlogPosts();
  return posts.find((post) => post.slug === slug) || null;
}

export async function getPostsByCategory(category) {
  const posts = await getAllBlogPosts();
  return posts.filter((post) => post.category === category);
}

import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main className="status-page">
      <span className="eyebrow">A little detour</span>
      <h1>This page has wandered off.</h1>
      <p>The story may have moved, or the address may be incorrect.</p>
      <Link className="soft-button" to="/">Back to Serene</Link>
    </main>
  );
}

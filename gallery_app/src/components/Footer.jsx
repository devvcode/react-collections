import React from "react";
import { ArrowUp } from "lucide-react";

export default function Footer({ totalCount }) {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="gallery-footer">
      <div className="footer-green-rule" aria-hidden="true">
        <span className="rule-red" />
        <span className="rule-yellow" />
        <span className="rule-green" />
        <span className="rule-blue" />
      </div>

      <div className="footer-inner">
        <div>
          <p className="footer-brand">Noor — Women&apos;s Portrait Gallery</p>
          <p className="footer-sub">
            Featuring {totalCount} curated portraits · Styled with emerald green
            lining &amp; festive jewel tones
          </p>
        </div>

        <button
          type="button"
          className="footer-top-btn"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
}

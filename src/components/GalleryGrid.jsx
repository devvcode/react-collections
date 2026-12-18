import React, { useEffect, useRef, useState } from "react";
import { Expand, Heart, Sparkles } from "lucide-react";

function PortraitCard({
  item,
  viewMode,
  isFavorite,
  onToggleFavorite,
  onOpenLightbox,
  staggerIndex
}) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "80px 0px", threshold: 0.06 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const spanClass = viewMode === "bento" ? item.bentoSpan : "";
  const delayMs = Math.min((staggerIndex % 8) * 55, 385);

  return (
    <article
      ref={cardRef}
      className={`portrait-card ${spanClass} ${isVisible ? "is-visible" : ""} accent-${item.accent}`}
      style={{
        "--card-accent": item.accentHex,
        "--card-soft": item.accentSoftBg,
        "--card-glow": item.accentGlow,
        "--reveal-delay": `${delayMs}ms`
      }}
    >
      {/* Signature Emerald Green Outer Lining */}
      <div className="portrait-green-border">
        <div
          className="portrait-media-wrap"
          role="button"
          tabIndex={0}
          aria-label={`Open ${item.title} in lightbox`}
          onClick={() => onOpenLightbox(item)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenLightbox(item);
            }
          }}
        >
          {!isLoaded && <div className="portrait-skeleton" aria-hidden="true" />}

          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={`portrait-img ${isLoaded ? "is-loaded" : ""}`}
          />

          {/* Top-left festive jewel-tone ribbon */}
          <span className="portrait-color-tag">
            <span className="color-dot" />
            {item.accentLabel}
          </span>

          {/* Top-right favorite heart */}
          <button
            type="button"
            className={`portrait-fav-btn ${isFavorite ? "is-favorited" : ""}`}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={isFavorite}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(item.id);
            }}
          >
            <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
          </button>

          {/* Hover overlay with title & lightbox cue */}
          <div className="portrait-overlay">
            <div className="portrait-overlay-text">
              <span className="portrait-collection">{item.collection}</span>
              <h3 className="portrait-title">{item.title}</h3>
            </div>
            <span className="portrait-expand-pill" aria-hidden="true">
              <Expand size={16} />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function GalleryGrid({
  items,
  viewMode,
  favorites,
  onToggleFavorite,
  onOpenLightbox,
  onResetFilter
}) {
  if (items.length === 0) {
    return (
      <div className="empty-gallery-state">
        <div className="empty-state-card">
          <Sparkles size={28} />
          <h3>No portraits in this view yet</h3>
          <p>
            Try another color palette filter or tap the heart icon on any
            portrait to save your favorites.
          </p>
          <button
            type="button"
            className="btn-primary-emerald"
            onClick={onResetFilter}
          >
            Show All Portraits
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={
        viewMode === "masonry" ? "gallery-masonry" : "gallery-bento-grid"
      }
    >
      {items.map((item, idx) => (
        <PortraitCard
          key={item.id}
          item={item}
          viewMode={viewMode}
          isFavorite={favorites.includes(item.id)}
          onToggleFavorite={onToggleFavorite}
          onOpenLightbox={onOpenLightbox}
          staggerIndex={idx}
        />
      ))}
    </div>
  );
}

import React from "react";
import { ArrowDown, ArrowLeft, Play, Sparkles, Images } from "lucide-react";

export default function HeroSection({
  totalCount,
  showcaseItems,
  onExplore,
  onStartSlideshow,
  onSelectPortrait
}) {
  return (
    <header className="hero-section">
      {/* Decorative festive jewel-tone ambient orbs */}
      <div className="hero-orb hero-orb--green" aria-hidden="true" />
      <div className="hero-orb hero-orb--red" aria-hidden="true" />
      <div className="hero-orb hero-orb--blue" aria-hidden="true" />
      <div className="hero-orb hero-orb--yellow" aria-hidden="true" />

      {/* Outer emerald lining frame */}
      <div className="hero-green-frame">
        <span className="frame-corner frame-corner--tl" aria-hidden="true" />
        <span className="frame-corner frame-corner--tr" aria-hidden="true" />
        <span className="frame-corner frame-corner--bl" aria-hidden="true" />
        <span className="frame-corner frame-corner--br" aria-hidden="true" />

        {/* Top navigation strip */}
        <nav className="hero-nav" aria-label="Gallery navigation">
          <a href="../" className="nav-back-link">
            <ArrowLeft size={16} />
            <span>All Collections</span>
          </a>

          <div className="brand-mark">
            <span className="brand-dot brand-dot--green" />
            <span className="brand-dot brand-dot--red" />
            <span className="brand-dot brand-dot--blue" />
            <span className="brand-dot brand-dot--yellow" />
            <span className="brand-name">NOOR GALLERY</span>
          </div>

          <button
            type="button"
            className="nav-slideshow-btn"
            onClick={onStartSlideshow}
            disabled={totalCount === 0}
          >
            <Play size={14} fill="currentColor" />
            <span>Slideshow</span>
          </button>
        </nav>

        {/* Main Hero Grid */}
        <div className="hero-content-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <Sparkles size={14} />
              <span>Festive Jewel-Tone Edition</span>
              <span className="eyebrow-divider" />
              <span>{totalCount} Curated Portraits</span>
            </div>

            <h1 className="hero-title">
              Timeless Grace,
              <span className="hero-title-accent"> Framed in Color</span>
            </h1>

            <p className="hero-subtitle">
              A vibrant celebration of women&apos;s portraiture woven in emerald
              green lining, ruby red, sapphire blue, and marigold gold. Explore
              in Masonry or Bento views, or immerse yourself in the fullscreen
              slideshow.
            </p>

            {/* Four-color palette ribbon */}
            <div className="hero-palette-bar" aria-label="Color palette">
              <span className="palette-chip palette-chip--red">Ruby Red</span>
              <span className="palette-chip palette-chip--blue">Royal Blue</span>
              <span className="palette-chip palette-chip--green">
                Emerald Green
              </span>
              <span className="palette-chip palette-chip--yellow">
                Marigold Gold
              </span>
            </div>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary-emerald"
                onClick={onExplore}
              >
                <Images size={18} />
                <span>Explore Gallery</span>
                <ArrowDown size={16} />
              </button>

              <button
                type="button"
                className="btn-secondary-jewel"
                onClick={onStartSlideshow}
                disabled={totalCount === 0}
              >
                <Play size={16} fill="currentColor" />
                <span>Play Fullscreen Slideshow</span>
              </button>
            </div>
          </div>

          {/* Interactive 3-Card Showcase Fan */}
          <div className="hero-showcase" aria-label="Featured portraits preview">
            <div className="hero-showcase-ring" aria-hidden="true" />
            {showcaseItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`hero-card hero-card--pos-${idx}`}
                onClick={() => onSelectPortrait(item)}
                style={{
                  "--card-accent": item.accentHex,
                  "--card-glow": item.accentGlow
                }}
              >
                <div className="hero-card-inner">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="eager"
                    decoding="async"
                  />
                  <div className="hero-card-caption">
                    <span className="hero-card-badge">{item.accentLabel}</span>
                    <strong>{item.title}</strong>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom animated emerald divider line */}
        <div className="hero-bottom-line" aria-hidden="true">
          <span className="line-segment line-segment--red" />
          <span className="line-segment line-segment--yellow" />
          <span className="line-segment line-segment--green" />
          <span className="line-segment line-segment--blue" />
        </div>
      </div>
    </header>
  );
}

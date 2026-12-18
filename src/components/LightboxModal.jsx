import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Pause,
  Heart,
  ZoomIn,
  ZoomOut,
  Download,
  Keyboard
} from "lucide-react";

const SLIDESHOW_SPEEDS = [
  { label: "3s", ms: 3000 },
  { label: "5s", ms: 5000 },
  { label: "8s", ms: 8000 }
];

export default function LightboxModal({
  items,
  currentIndex,
  isAutoPlaying,
  onToggleAutoPlay,
  onChangeIndex,
  onClose,
  favorites,
  onToggleFavorite
}) {
  const [speedMs, setSpeedMs] = useState(5000);
  const [isZoomed, setIsZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const activeThumbRef = useRef(null);

  const total = items.length;
  const activeItem = items[currentIndex];
  const isFavorite = activeItem ? favorites.includes(activeItem.id) : false;

  // Lock body scroll while lightbox is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Reset zoom when switching images
  useEffect(() => {
    setIsZoomed(false);
  }, [currentIndex]);

  // Keep active thumbnail centered in the filmstrip
  useEffect(() => {
    if (activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
      });
    }
  }, [currentIndex]);

  // Keyboard navigation: Left, Right, Escape, Space (slideshow), F (favorite)
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onChangeIndex((currentIndex + 1) % total);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onChangeIndex((currentIndex - 1 + total) % total);
      } else if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        onToggleAutoPlay();
      } else if (e.key.toLowerCase() === "f" && activeItem) {
        e.preventDefault();
        onToggleFavorite(activeItem.id);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    currentIndex,
    total,
    activeItem,
    onClose,
    onChangeIndex,
    onToggleAutoPlay,
    onToggleFavorite
  ]);

  // Slideshow autoplay timer
  useEffect(() => {
    if (!isAutoPlaying || total <= 1) return;
    const timer = window.setInterval(() => {
      onChangeIndex((prev) => (prev + 1) % total);
    }, speedMs);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, speedMs, total, onChangeIndex]);

  if (!activeItem) return null;

  function handlePrev() {
    onChangeIndex((currentIndex - 1 + total) % total);
  }

  function handleNext() {
    onChangeIndex((currentIndex + 1) % total);
  }

  function handleTouchStart(e) {
    setTouchStartX(e.touches[0].clientX);
  }

  function handleTouchEnd(e) {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
    setTouchStartX(null);
  }

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing ${activeItem.title}`}
      onClick={onClose}
      style={{
        "--lb-accent": activeItem.accentHex,
        "--lb-glow": activeItem.accentGlow
      }}
    >
      <div
        className="lightbox-shell"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Autoplay animated progress bar */}
        {isAutoPlaying && (
          <div className="lightbox-progress-track" aria-hidden="true">
            <div
              key={`${currentIndex}-${speedMs}`}
              className="lightbox-progress-fill"
              style={{ animationDuration: `${speedMs}ms` }}
            />
          </div>
        )}

        {/* Top Control Bar */}
        <div className="lightbox-topbar">
          <div className="lightbox-meta">
            <span className="lightbox-counter">
              {currentIndex + 1} / {total}
            </span>
            <span className="lightbox-dot" />
            <span className="lightbox-title">{activeItem.title}</span>
            <span className="lightbox-accent-pill">
              {activeItem.accentLabel}
            </span>
          </div>

          <div className="lightbox-controls">
            {/* Slideshow Play / Pause */}
            <button
              type="button"
              className={`lb-btn lb-btn--slideshow ${
                isAutoPlaying ? "is-playing" : ""
              }`}
              onClick={onToggleAutoPlay}
              title="Toggle slideshow (Space)"
            >
              {isAutoPlaying ? (
                <>
                  <Pause size={16} />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play size={16} fill="currentColor" />
                  <span>Slideshow</span>
                </>
              )}
            </button>

            {/* Speed selector */}
            <div className="lb-speed-group" aria-label="Slideshow speed">
              {SLIDESHOW_SPEEDS.map((opt) => (
                <button
                  key={opt.ms}
                  type="button"
                  className={`lb-speed-btn ${speedMs === opt.ms ? "is-active" : ""}`}
                  onClick={() => setSpeedMs(opt.ms)}
                  title={`Set slideshow interval to ${opt.label}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`lb-icon-btn ${isFavorite ? "is-favorited" : ""}`}
              onClick={() => onToggleFavorite(activeItem.id)}
              title="Favorite (F)"
              aria-label="Toggle favorite"
            >
              <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
            </button>

            <button
              type="button"
              className="lb-icon-btn"
              onClick={() => setIsZoomed((z) => !z)}
              title={isZoomed ? "Zoom out" : "Zoom in"}
              aria-label={isZoomed ? "Zoom out" : "Zoom in"}
            >
              {isZoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
            </button>

            <a
              href={activeItem.src}
              download={activeItem.filename}
              className="lb-icon-btn"
              title="Download portrait"
              aria-label="Download portrait"
            >
              <Download size={18} />
            </a>

            <button
              type="button"
              className="lb-icon-btn lb-icon-btn--close"
              onClick={onClose}
              title="Close (Esc)"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Center Image Stage with Emerald Double-Line Frame */}
        <div className="lightbox-stage">
          <button
            type="button"
            className="lb-nav-arrow lb-nav-arrow--prev"
            onClick={handlePrev}
            aria-label="Previous portrait"
            title="Previous (←)"
          >
            <ChevronLeft size={28} />
          </button>

          <div
            className={`lightbox-frame ${isZoomed ? "is-zoomed" : ""}`}
            onClick={() => setIsZoomed((z) => !z)}
          >
            <img
              key={activeItem.id}
              src={activeItem.src}
              alt={activeItem.title}
              className="lightbox-image"
            />
          </div>

          <button
            type="button"
            className="lb-nav-arrow lb-nav-arrow--next"
            onClick={handleNext}
            aria-label="Next portrait"
            title="Next (→)"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* Keyboard Hint + Thumbnail Filmstrip */}
        <div className="lightbox-footer">
          <div className="lb-kbd-hint">
            <Keyboard size={14} />
            <span>← / → Navigate</span>
            <span>·</span>
            <span>Space Slideshow</span>
            <span>·</span>
            <span>F Favorite</span>
            <span>·</span>
            <span>Esc Close</span>
          </div>

          <div className="lb-filmstrip" role="listbox" aria-label="Portraits filmstrip">
            {items.map((item, idx) => (
              <button
                key={item.id}
                ref={idx === currentIndex ? activeThumbRef : null}
                type="button"
                role="option"
                aria-selected={idx === currentIndex}
                className={`lb-thumb ${idx === currentIndex ? "is-active" : ""}`}
                onClick={() => onChangeIndex(idx)}
                title={item.title}
              >
                <img src={item.src} alt={item.title} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

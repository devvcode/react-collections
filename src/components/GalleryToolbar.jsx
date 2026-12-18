import React from "react";
import {
  LayoutGrid,
  Columns3,
  Shuffle,
  Heart,
  Play,
  Sparkles
} from "lucide-react";
import { JEWEL_THEMES } from "../data/galleryData.js";

export default function GalleryToolbar({
  viewMode,
  onViewModeChange,
  activeFilter,
  onFilterChange,
  onShuffle,
  onStartSlideshow,
  shownCount,
  totalCount,
  favoritesCount
}) {
  return (
    <section className="toolbar-wrapper" aria-label="Gallery controls">
      <div className="toolbar-inner">
        {/* Left: Jewel-tone filter pills */}
        <div className="filter-pills" role="tablist" aria-label="Filter portraits">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "all"}
            className={`filter-pill ${activeFilter === "all" ? "is-active" : ""}`}
            onClick={() => onFilterChange("all")}
          >
            <Sparkles size={14} />
            <span>All ({totalCount})</span>
          </button>

          {JEWEL_THEMES.map((theme) => (
            <button
              key={theme.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === theme.id}
              className={`filter-pill filter-pill--${theme.id} ${
                activeFilter === theme.id ? "is-active" : ""
              }`}
              onClick={() => onFilterChange(theme.id)}
              style={{ "--pill-color": theme.hex }}
            >
              <span className="pill-swatch" aria-hidden="true" />
              <span>{theme.label}</span>
            </button>
          ))}

          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "favorites"}
            className={`filter-pill filter-pill--fav ${
              activeFilter === "favorites" ? "is-active" : ""
            }`}
            onClick={() => onFilterChange("favorites")}
          >
            <Heart
              size={14}
              fill={favoritesCount > 0 ? "currentColor" : "none"}
            />
            <span>Favorites ({favoritesCount})</span>
          </button>
        </div>

        {/* Right: View Switcher + Shuffle + Slideshow */}
        <div className="toolbar-actions">
          <span className="count-badge" aria-live="polite">
            Showing <strong>{shownCount}</strong> of {totalCount}
          </span>

          <div
            className="view-switcher"
            role="group"
            aria-label="Gallery layout view"
          >
            <button
              type="button"
              className={`view-btn ${viewMode === "masonry" ? "is-active" : ""}`}
              onClick={() => onViewModeChange("masonry")}
              title="Masonry View"
            >
              <Columns3 size={16} />
              <span>Masonry</span>
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === "bento" ? "is-active" : ""}`}
              onClick={() => onViewModeChange("bento")}
              title="Bento Grid View"
            >
              <LayoutGrid size={16} />
              <span>Bento Grid</span>
            </button>
          </div>

          <button
            type="button"
            className="icon-action-btn"
            onClick={onShuffle}
            title="Shuffle gallery order"
          >
            <Shuffle size={16} />
            <span className="hide-sm">Shuffle</span>
          </button>

          <button
            type="button"
            className="icon-action-btn icon-action-btn--play"
            onClick={onStartSlideshow}
            disabled={shownCount === 0}
            title="Start fullscreen slideshow"
          >
            <Play size={15} fill="currentColor" />
            <span className="hide-sm">Slideshow</span>
          </button>
        </div>
      </div>
    </section>
  );
}

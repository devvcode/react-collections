import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  GALLERY_ITEMS,
  getHeroShowcaseItems
} from "./data/galleryData.js";
import HeroSection from "./components/HeroSection.jsx";
import GalleryToolbar from "./components/GalleryToolbar.jsx";
import GalleryGrid from "./components/GalleryGrid.jsx";
import LightboxModal from "./components/LightboxModal.jsx";
import Footer from "./components/Footer.jsx";

const FAVORITES_STORAGE_KEY = "noor_gallery_favorites_v1";

function loadFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [orderedItems, setOrderedItems] = useState(GALLERY_ITEMS);
  const [viewMode, setViewMode] = useState("masonry");
  const [activeFilter, setActiveFilter] = useState("all");
  const [favorites, setFavorites] = useState(loadFavorites);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const gallerySectionRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  const showcaseItems = useMemo(
    () => getHeroShowcaseItems(GALLERY_ITEMS),
    []
  );

  const visibleItems = useMemo(() => {
    if (activeFilter === "all") return orderedItems;
    if (activeFilter === "favorites") {
      return orderedItems.filter((item) => favorites.includes(item.id));
    }
    return orderedItems.filter((item) => item.accent === activeFilter);
  }, [orderedItems, activeFilter, favorites]);

  function handleToggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleShuffle() {
    setOrderedItems((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
  }

  function handleExplore() {
    gallerySectionRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function handleOpenLightbox(item) {
    const idx = visibleItems.findIndex((p) => p.id === item.id);
    if (idx !== -1) {
      setIsAutoPlaying(false);
      setLightboxIndex(idx);
      return;
    }
    // If clicked from hero showcase while filtered, reset filter and open
    setActiveFilter("all");
    const fullIdx = orderedItems.findIndex((p) => p.id === item.id);
    setIsAutoPlaying(false);
    setLightboxIndex(fullIdx >= 0 ? fullIdx : 0);
  }

  function handleStartSlideshow() {
    if (visibleItems.length === 0) return;
    setLightboxIndex(0);
    setIsAutoPlaying(true);
  }

  function handleCloseLightbox() {
    setIsAutoPlaying(false);
    setLightboxIndex(null);
  }

  return (
    <div className="app-shell">
      <HeroSection
        totalCount={GALLERY_ITEMS.length}
        showcaseItems={showcaseItems}
        onExplore={handleExplore}
        onStartSlideshow={handleStartSlideshow}
        onSelectPortrait={handleOpenLightbox}
      />

      <main ref={gallerySectionRef} className="gallery-main">
        <GalleryToolbar
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onShuffle={handleShuffle}
          onStartSlideshow={handleStartSlideshow}
          shownCount={visibleItems.length}
          totalCount={GALLERY_ITEMS.length}
          favoritesCount={favorites.length}
        />

        <section className="gallery-canvas" aria-label="Portrait gallery">
          <GalleryGrid
            items={visibleItems}
            viewMode={viewMode}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenLightbox={handleOpenLightbox}
            onResetFilter={() => setActiveFilter("all")}
          />
        </section>
      </main>

      <Footer totalCount={GALLERY_ITEMS.length} />

      {lightboxIndex !== null && visibleItems.length > 0 && (
        <LightboxModal
          items={visibleItems}
          currentIndex={Math.min(lightboxIndex, visibleItems.length - 1)}
          isAutoPlaying={isAutoPlaying}
          onToggleAutoPlay={() => setIsAutoPlaying((p) => !p)}
          onChangeIndex={setLightboxIndex}
          onClose={handleCloseLightbox}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </div>
  );
}

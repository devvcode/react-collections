// Automatically bundles every image inside gallery_app/images/
// Works both in local dev and in the root monorepo build (/gallery_app/) on Vercel.
const imageModules = import.meta.glob(
  "../../images/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  {
    eager: true,
    import: "default"
  }
);

export const JEWEL_THEMES = [
  {
    id: "red",
    label: "Ruby Red",
    tagline: "Crimson & Festive Grace",
    hex: "#dc2626",
    softBg: "rgba(220, 38, 38, 0.10)",
    glow: "rgba(239, 68, 68, 0.28)"
  },
  {
    id: "blue",
    label: "Royal Blue",
    tagline: "Sapphire & Serenity",
    hex: "#1d4ed8",
    softBg: "rgba(29, 78, 216, 0.10)",
    glow: "rgba(59, 130, 246, 0.28)"
  },
  {
    id: "green",
    label: "Emerald Green",
    tagline: "Botanical & Timeless",
    hex: "#059669",
    softBg: "rgba(5, 150, 105, 0.12)",
    glow: "rgba(16, 185, 129, 0.30)"
  },
  {
    id: "yellow",
    label: "Marigold Gold",
    tagline: "Sunlit & Radiant",
    hex: "#d97706",
    softBg: "rgba(217, 119, 6, 0.12)",
    glow: "rgba(250, 204, 21, 0.32)"
  }
];

const POETIC_TITLES = [
  "Emerald Courtyard",
  "Crimson Radiance",
  "Sapphire Twilight",
  "Marigold Whisper",
  "Velvet Lotus",
  "Golden Silk",
  "Royal Heritage",
  "Sunlit Muse",
  "Festive Bloom",
  "Botanical Grace",
  "Saffron Breeze",
  "Peacock Elegance",
  "Evening Shimmer",
  "Garden Portrait",
  "Classic Charm",
  "Luminous Drape",
  "Veranda Glow",
  "Rosewood Poise",
  "Azure Reflections",
  "Amber Light"
];

function extractFilename(path) {
  const parts = path.split("/");
  return parts[parts.length - 1] || path;
}

function deriveCollectionTag(filename) {
  const lower = filename.toLowerCase();
  if (lower.includes("wedding") || lower.includes("wedmegood")) {
    return "Bridal & Festive";
  }
  if (lower.includes("saree")) {
    return "Saree Elegance";
  }
  if (lower.includes("indian_beauties")) {
    return "Heritage Muse";
  }
  if (lower.startsWith("instagram")) {
    return "Editorial Series";
  }
  return "Signature Portrait";
}

function buildDisplayTitle(filename, index) {
  const baseTitle = POETIC_TITLES[index % POETIC_TITLES.length];
  const collection = deriveCollectionTag(filename);
  const serial = String(index + 1).padStart(2, "0");
  return {
    title: `${baseTitle} #${serial}`,
    collection
  };
}

// Deterministic Bento Grid span pattern so every 6–7 cards feel like an editorial magazine spread
function getBentoSpan(index) {
  const slot = index % 10;
  if (slot === 0) return "bento-featured";
  if (slot === 4) return "bento-tall";
  if (slot === 7) return "bento-wide";
  return "bento-standard";
}

export const GALLERY_ITEMS = Object.entries(imageModules)
  .sort(([pathA], [pathB]) =>
    extractFilename(pathA).localeCompare(extractFilename(pathB), undefined, {
      numeric: true,
      sensitivity: "base"
    })
  )
  .map(([filePath, src], index) => {
    const filename = extractFilename(filePath);
    const theme = JEWEL_THEMES[index % JEWEL_THEMES.length];
    const { title, collection } = buildDisplayTitle(filename, index);

    return {
      id: `portrait-${index + 1}`,
      index,
      filename,
      src,
      title,
      collection,
      accent: theme.id,
      accentLabel: theme.label,
      accentHex: theme.hex,
      accentSoftBg: theme.softBg,
      accentGlow: theme.glow,
      bentoSpan: getBentoSpan(index)
    };
  });

export function getHeroShowcaseItems(items) {
  if (items.length <= 3) return items;
  // Pick 3 well-spaced portraits across the collection for the hero fan
  const picks = [0, Math.floor(items.length * 0.35), Math.floor(items.length * 0.72)];
  return picks.map((i) => items[i]).filter(Boolean);
}

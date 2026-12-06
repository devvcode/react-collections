import { Heart, HeartPulse, House, Leaf, Plane, Shirt, Utensils, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { CATEGORIES } from "../data/editorialPosts.js";

const categoryIcons = {
  Lifestyle: HeartPulse,
  Travel: Plane,
  Fashion: Shirt,
  Wellness: Heart,
  "Home Decor": House,
  Recipes: Utensils
};

export function slugifyCategory(category) {
  return category
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function CategoryList({ activeCategory = "All" }) {
  return (
    <div className="category-list">
      {CATEGORIES.map((category) => {
        const Icon = categoryIcons[category] || Leaf;
        return (
          <Link
            className={activeCategory === category ? "category-list-item active" : "category-list-item"}
            to={"/category/" + slugifyCategory(category) + "/"}
            key={category}
          >
            <Icon size={15} strokeWidth={1.5} />
            <span>{category}</span>
            <ChevronRight size={14} strokeWidth={1.6} />
          </Link>
        );
      })}
    </div>
  );
}

export default function CategorySidebar({ activeCategory = "All" }) {
  return (
    <aside className="category-sidebar">
      <h2 className="sidebar-title">Categories</h2>
      <CategoryList activeCategory={activeCategory} />
    </aside>
  );
}

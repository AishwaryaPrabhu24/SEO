import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  Folder,
  FileText,
  Newspaper,
  ClipboardList,
  Layers,
  Building2,
  Wrench,
} from "lucide-react";
import { seoKhazanaCategories } from "../data/seoKhazanaCategories";
import "../khazana.css";

const categoryIcons = [
  Bookmark,
  Folder,
  FileText,
  Newspaper,
  ClipboardList,
  Layers,
  Building2,
  Wrench,
];

function ResourceCategoryGrid() {
  return (
    <div className="khazana-category-grid">
      {seoKhazanaCategories.map((category, index) => {
        const Icon = categoryIcons[index];

        return (
          <Link
            to={`/resources/${category.slug}`}
            className="khazana-category-card"
            key={category.slug}
          >
            <span className="khazana-category-icon">
              <Icon size={24} />
            </span>
            <h2>{category.name}</h2>
            <p>{category.description}</p>
            <span className="khazana-card-link">
              View Subcategories <ArrowRight size={17} />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default ResourceCategoryGrid;

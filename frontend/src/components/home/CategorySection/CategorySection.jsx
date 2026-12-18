import { useEffect, useState } from "react";
import {
  FaBookOpen,
  FaBolt,
  FaDumbbell,
  FaHome,
  FaShapes,
  FaTshirt,
} from "react-icons/fa";
import { getAllCategories } from "../../../api/categoryApi";
import "./CategorySection.css";

const categoryIcons = [
  { match: "electronics", Icon: FaBolt },
  { match: "fashion", Icon: FaTshirt },
  { match: "home", Icon: FaHome },
  { match: "book", Icon: FaBookOpen },
  { match: "sport", Icon: FaDumbbell },
  { match: "beauty", Icon: FaShapes },
];

function CategorySection({ selectedCategoryId, onCategorySelect }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;

    getAllCategories()
      .then((response) => {
        if (active) {
          setCategories(response.data);
        }
      })
      .catch(() => {
        if (active) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="category-section container" id="categories">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Browse by interest</p>
          <h2>Shop by category</h2>
        </div>
        {selectedCategoryId && (
          <button
            className="category-clear"
            type="button"
            onClick={() => onCategorySelect(null)}
          >
            Clear filter
          </button>
        )}
      </div>

      <div className="category-grid">
        {categories.map((category) => {
          const isSelected =
            selectedCategoryId === String(category.categoryId);
          const icon = categoryIcons.find(({ match }) =>
            category.name.toLowerCase().includes(match),
          );
          const Icon = icon?.Icon || FaShapes;

          return (
            <button
              className={`category-card${isSelected ? " active" : ""}`}
              key={category.categoryId}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onCategorySelect(category.categoryId)}
            >
              <span className="category-icon"><Icon aria-hidden="true" /></span>
              <span className="category-name">{category.name}</span>
              <span className="category-arrow" aria-hidden="true">↗</span>
            </button>
          );
        })}
      </div>
      {loading && <p className="catalog-note" role="status">Loading categories…</p>}
      {hasError && (
        <p className="catalog-note catalog-error" role="alert">
          Categories could not be loaded. Please try again later.
        </p>
      )}
      {!loading && !hasError && categories.length === 0 && (
        <p className="catalog-note">No categories are available right now.</p>
      )}
    </section>
  );
}

export default CategorySection;

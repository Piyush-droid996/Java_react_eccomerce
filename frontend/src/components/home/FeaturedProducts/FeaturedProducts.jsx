import { useState } from "react";
import useProducts from "../../../hooks/useProducts";
import ProductGrid from "../ProductGrid/ProductGrid";
import "./FeaturedProducts.css";

function FeaturedProducts({ keyword = "", categoryId = "" }) {
  const [page, setPage] = useState(0);
  const { products, totalPages, loading, error, refresh } = useProducts(
    keyword,
    page,
    8,
    "productId",
    "asc",
    categoryId || undefined,
  );

  return (
    <section className="featured-products container" id="featured">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Picked from the catalog</p>
          <h2>{keyword || categoryId ? "Matching products" : "Featured products"}</h2>
        </div>
        <span className="catalog-result-note">
          {categoryId ? "Category filter applied" : "Browse the latest catalog"}
        </span>
      </div>

      {loading ? (
        <div className="product-grid" aria-label="Loading products" role="status">
          {Array.from({ length: 8 }, (_, index) => (
            <div className="product-skeleton" key={index}>
              <span />
              <span />
              <span />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="catalog-state catalog-error" role="alert">
          <h3>We couldn’t load the catalog</h3>
          <p>{error}</p>
          <button className="btn btn-primary" type="button" onClick={refresh}>
            Try again
          </button>
        </div>
      ) : products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="catalog-state">
          <h3>No matching products</h3>
          <p>Try a different search or clear the selected category.</p>
        </div>
      )}
      {totalPages > 1 && (
        <nav
          className="d-flex justify-content-center align-items-center gap-3 mt-4"
          aria-label="Product pages"
        >
          <button
            className="btn btn-outline-primary"
            type="button"
            disabled={page === 0 || loading}
            onClick={() => setPage((currentPage) => currentPage - 1)}
          >
            Previous
          </button>
          <span>
            Page {page + 1} of {totalPages}
          </span>
          <button
            className="btn btn-outline-primary"
            type="button"
            disabled={page + 1 >= totalPages || loading}
            onClick={() => setPage((currentPage) => currentPage + 1)}
          >
            Next
          </button>
        </nav>
      )}
    </section>
  );
}

export default FeaturedProducts;

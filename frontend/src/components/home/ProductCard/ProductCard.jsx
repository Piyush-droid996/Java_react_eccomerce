import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../../../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");

  async function handleAddToCart(e) {
    e.preventDefault(); // prevent card navigation
    e.stopPropagation();
    setAdding(true);
    setMessage("");

    try {
      await addItem(product.productId, 1);
      setMessage("Added to cart");
    } catch {
      setMessage("Could not add item. Please sign in and try again.");
    } finally {
      setAdding(false);
    }
  }

  return (
    <article className="product-card">
      <Link
        to={`/product/${product.productId}`}
        className="product-card-link"
      >
        <div className="product-image-frame">
          <img
            src={product.imageUrl}
            className="product-card-image"
            alt={product.name}
            loading="lazy"
          />
        </div>
        <div className="product-card-content">
          {product.categoryName && (
            <span className="product-category">{product.categoryName}</span>
          )}
          <h3>{product.name}</h3>
          <p className="product-description">{product.description}</p>
          <p className="product-price">₹ {product.price}</p>
        </div>
      </Link>
      <div className="product-card-actions">
        <button
          className="btn btn-primary"
          type="button"
          disabled={adding}
          onClick={handleAddToCart}
        >
          {adding ? "Adding…" : "Add to cart"}
        </button>
        <Link
          to={`/product/${product.productId}`}
          className="product-details-link"
        >
          View details
        </Link>
        {message && <span className="product-action-message" role="status">{message}</span>}
      </div>
    </article>
  );
}

export default ProductCard;

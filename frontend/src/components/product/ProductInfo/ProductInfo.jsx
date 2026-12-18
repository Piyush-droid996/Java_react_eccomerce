import { useCart } from "../../../context/CartContext";
import { useState } from "react";

function ProductInfo({ product }) {
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");

  async function handleAddToCart() {
    setAdding(true);
    setMessage("");
    try {
      await addItem(product.productId, 1);
      setMessage("Added to cart.");
    } catch {
      setMessage("Could not add this item. Please sign in and try again.");
    } finally {
      setAdding(false);
    }
  }

  return (
    <div className="product-info">
      {product.categoryName && (
        <span className="product-category">{product.categoryName}</span>
      )}
      <h2>{product.name}</h2>

      <p className="product-detail-price">₹ {product.price}</p>

      <p className="product-detail-description">{product.description}</p>

      <button
        className="btn btn-primary product-add-button"
        type="button"
        disabled={adding}
        onClick={handleAddToCart}
      >
        {adding ? "Adding…" : "Add to cart"}
      </button>
      {message && <p className="product-add-message" role="status">{message}</p>}
    </div>
  );
}

export default ProductInfo;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../../../api/orderApi";

function CartSummary({ cartItems }) {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + Number(item.totalPrice),
    0,
  );
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = async () => {
    setSubmitting(true);
    setError("");
    try {
      await placeOrder();
      navigate("/orders");
    } catch {
      setError("We couldn’t place your order. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <aside className="card cart-summary">
      <div className="card-body">
        <p className="eyebrow">Ready when you are</p>
        <h2>Order summary</h2>

        <hr />

        <div className="d-flex justify-content-between">
          <span>Total Items</span>
          <span>{totalItems}</span>
        </div>

        <div className="d-flex justify-content-between mt-3">
          <strong>Total Amount</strong>
          <strong>₹ {totalAmount}</strong>
        </div>

        {error && <p className="cart-summary-error" role="alert">{error}</p>}

        <button
          className="btn btn-primary w-100 mt-4"
          type="button"
          disabled={submitting || cartItems.length === 0}
          onClick={handleCheckout}
        >
          {submitting ? "Placing order…" : "Place order"}
        </button>
      </div>
    </aside>
  );
}

export default CartSummary;

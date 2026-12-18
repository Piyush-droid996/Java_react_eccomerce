import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function EmptyCart() {
  return (
    <section className="container empty-cart">
      <div className="empty-cart-icon" aria-hidden="true"><FaShoppingCart /></div>
      <h1>Your cart is empty</h1>
      <p>
        Looks like you haven't added anything yet.
      </p>
      <Link to="/" className="btn btn-primary">
        Continue Shopping
      </Link>
    </section>
  );
}

export default EmptyCart;

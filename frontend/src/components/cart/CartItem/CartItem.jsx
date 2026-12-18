import "./CartItem.css";

function CartItem({ item, onUpdateQuantity, onDelete }) {
  return (
    <article className="cart-item">
      <div className="cart-item-product">
        <h2>{item.productName}</h2>
        <span>₹ {item.price} each</span>
      </div>

      <div className="cart-item-quantity" aria-label="Quantity controls">
        <button
          className="btn btn-outline-secondary btn-sm"
          type="button"
          aria-label={`Decrease ${item.productName} quantity`}
          disabled={item.quantity <= 1}
          onClick={() => onUpdateQuantity(item, item.quantity - 1)}
        >
          −
        </button>
        <span aria-live="polite">{item.quantity}</span>
        <button
          className="btn btn-outline-secondary btn-sm"
          type="button"
          aria-label={`Increase ${item.productName} quantity`}
          onClick={() => onUpdateQuantity(item, item.quantity + 1)}
        >
          +
        </button>
      </div>

      <div className="cart-item-total">
        <strong>₹ {item.totalPrice}</strong>
        <button
          className="cart-remove-button"
          type="button"
          onClick={() => onDelete(item.cartId)}
        >
          Remove
        </button>
      </div>
    </article>
  );
}

export default CartItem;

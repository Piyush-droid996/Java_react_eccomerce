import { useCallback, useEffect, useState } from "react";
import {
  getCartItems,
  updateCartItem,
  deleteCartItem,
} from "../../api/cartApi";
import CartItem from "../../components/cart/CartItem/CartItem";
import CartSummary from "../../components/cart/CartSummary/CartSummary";
import EmptyCart from "../../components/cart/EmptyCart/EmptyCart";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const loadCartItems = useCallback(async () => {
    setLoading(true);
    setHasError(false);
    try {
      const response = await getCartItems();
      setCartItems(response.data);
      setHasError(false);
    } catch {
      setHasError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getCartItems()
      .then((response) => {
        if (active) {
          setCartItems(response.data);
          setHasError(false);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setHasError(true);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleUpdateQuantity = async (item, quantity) => {
    try {
      await updateCartItem(item.cartId, {
        productId: item.productId,
        quantity: quantity,
      });

      loadCartItems();
    } catch {
      setHasError(true);
    }
  };
  const handleDeleteItem = async (cartId) => {
    try {
      await deleteCartItem(cartId);

      loadCartItems();
    } catch {
      setHasError(true);
    }
  };
  if (loading) {
    return <div className="container cart-state" role="status">Loading your cart…</div>;
  }

  if (hasError) {
    return (
      <div className="container cart-state" role="alert">
        <h2>We couldn’t load your cart</h2>
        <p>Please check your connection and try again.</p>
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => {
            setLoading(true);
            loadCartItems();
          }}
        >
          Try again
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return <EmptyCart />;
  }

  return (
    <section className="container shopping-cart-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Your selections</p>
          <h1>Shopping cart</h1>
        </div>
      </div>

      <div className="shopping-cart-layout">
        <div className="shopping-cart-items">
          {cartItems.map((item) => (
            <CartItem
              key={item.cartId}
              item={item}
              onUpdateQuantity={handleUpdateQuantity}
              onDelete={handleDeleteItem}
            />
          ))}
        </div>

        <div className="shopping-cart-summary">
          <CartSummary cartItems={cartItems} />
        </div>
      </div>
    </section>
  );
}

export default Cart;

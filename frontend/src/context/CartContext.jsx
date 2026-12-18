import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  fetchCart,
  addItemToCart,
  removeItemFromCart,
  updateItemQuantity,
} from "../services/cartService";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const { token } = useAuth();
  const [cartState, setCartState] = useState({
    token: null,
    items: [],
    error: null,
  });

  const refreshCart = useCallback(async () => {
    if (!token) return;
    try {
      const data = await fetchCart();
      setCartState({ token, items: data, error: null });
    } catch {
      setCartState({
        token,
        items: [],
        error: "Your cart could not be loaded.",
      });
    }
  }, [token]);

  useEffect(() => {
    if (!token) return undefined;

    let active = true;
    fetchCart()
      .then((data) => {
        if (active) setCartState({ token, items: data, error: null });
      })
      .catch(() => {
        if (active) {
          setCartState({
            token,
            items: [],
            error: "Your cart could not be loaded.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [token]);

  async function addItem(productId, quantity = 1) {
    await addItemToCart(productId, quantity);
    await refreshCart();
  }

  async function removeItem(cartId) {
    await removeItemFromCart(cartId);
    await refreshCart();
  }

  async function updateQuantity(cartId, quantity) {
    await updateItemQuantity(cartId, quantity);
    await refreshCart();
  }

  const cartItems = cartState.token === token ? cartState.items : [];
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        loading: Boolean(token) && cartState.token !== token,
        error: cartState.token === token ? cartState.error : null,
        refreshCart,
        addItem,
        removeItem,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// A context hook belongs beside its provider.
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext);
}

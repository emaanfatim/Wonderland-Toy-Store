import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // Add toy to cart
  const addToCart = (toy) => {
    const exists = cart.find((i) => i.id === toy.id);

    if (exists) {
      if (exists.qty + 1 > toy.stock) {
        toast.error("Stock limit reached");
        return;
      }

      setCart(
        cart.map((i) =>
          i.id === toy.id ? { ...i, qty: i.qty + 1 } : i
        )
      );
    } else {
      setCart([...cart, { ...toy, qty: 1 }]);
    }

    toast.success("Added to cart");
  };

  // Remove item
  const removeFromCart = (id) => {
    setCart(cart.filter((i) => i.id !== id));
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Total price
  const totalPrice = cart.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  // Go to checkout page
  const goToCheckout = () => {
    if (!cart.length) {
      toast.error("Cart is empty");
      return;
    }
    navigate("/checkout");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        totalPrice,
        goToCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { cart, removeFromCart, goToCheckout, totalPrice } = useCart();

  if (!cart.length) return null;

  return (
    <div className="fixed right-4 top-24 glass p-4 rounded w-72">
      <h3 className="font-bold mb-2">Cart</h3>

      {cart.map(i => (
        <div key={i.id} className="flex justify-between mb-1">
          <span>{i.name} x {i.qty}</span>
          <button onClick={() => removeFromCart(i.id)}>❌</button>
        </div>
      ))}

      <p className="mt-2 font-bold">Total: Rs {totalPrice}</p>

      <button onClick={goToCheckout}>Checkout</button>
    </div>
  );
}

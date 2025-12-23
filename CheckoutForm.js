import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

export default function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);

    try {
      // 1️⃣ Create PaymentIntent
      const paymentRes = await axios.post(
        "http://localhost:8085/api/stripe/create-payment-intent",
        { amount: totalPrice },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      const clientSecret = paymentRes.data.clientSecret;

      // 2️⃣ Confirm payment
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        setMessage(result.error.message);
        setLoading(false);
        return;
      }

      if (result.paymentIntent.status === "succeeded") {
        // 3️⃣ Save orders AFTER successful payment
        for (const item of cart) {
          await axios.post(
            "http://localhost:8085/api/orders",
            {
              toyId: item.id,
              quantity: item.qty,
              email: user.email,
              paid: true, // mark paid
            },
            {
              headers: {
                Authorization: `Bearer ${user.token}`,
              },
            }
          );
        }

        clearCart();
        setMessage("Payment successful ✅");

        // ⚡ Optionally, notify admin in real-time
        // You can emit a WebSocket event here, or admin reloads orders
      }
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <CardElement />
      <button
        disabled={!stripe || loading}
        className="bg-pink-500 text-white w-full py-2 rounded"
      >
        {loading ? "Processing..." : `Pay Rs ${totalPrice}`}
      </button>
      {message && <p className="text-green-600">{message}</p>}
    </form>
  );
}
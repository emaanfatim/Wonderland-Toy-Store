import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "../stripe";
import CheckoutForm from "../pages/CheckoutForm";

export default function StripeCheckout({ amount }) {
  return (
    <div className="mt-2 p-4 border rounded shadow">
      <h3 className="font-bold mb-2">Pay ₹{amount}</h3>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
}

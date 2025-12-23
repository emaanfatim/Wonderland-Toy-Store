import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import StripeCheckout from "../components/StripeCheckout";

export default function MyOrders() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user?.email) return;

    fetch(`http://localhost:8085/api/orders/my?email=${user.email}`)
      .then((res) => res.json())
      .then(setOrders);
  }, [user]);

  return (
    <div>
      <h2>My Orders</h2>
      {orders.map((o) => (
        <div key={o.id}>
          <p>{o.toy.name}</p>
          <p>₹{o.totalPrice}</p>

          {!o.paid && o.status === "PENDING" && (
            <StripeCheckout amount={o.totalPrice} />
          )}

          {o.paid && <span style={{ color: "green" }}>Paid ✅</span>}
        </div>
      ))}
    </div>
  );
}
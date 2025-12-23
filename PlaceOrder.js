import { useState } from "react";
import { api } from "../services/api";

export default function PlaceOrder({ toy }) {
  const [qty, setQty] = useState(1);

  const placeOrder = async () => {
    try {
      await api.post("/orders", { toyId: toy.id, quantity: qty });
      alert("Order placed!");
    } catch (err) {
      alert(err.response?.data || "Failed to place order");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="font-bold text-xl">{toy.name}</h2>
      <p className="text-gray-500">Price: Rs {toy.price}</p>
      <input type="number" value={qty} min={1} onChange={e => setQty(Number(e.target.value))} className="border p-2 rounded w-20 mt-2"/>
      <button onClick={placeOrder} className="bg-pink-500 text-white px-4 py-2 rounded mt-2">Order</button>
    </div>
  );
}

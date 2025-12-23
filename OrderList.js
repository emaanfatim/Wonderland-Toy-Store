import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ total: 0, revenue: 0 });

  const load = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);

    const delivered = res.data.filter(o => o.status === "DELIVERED");
    setStats({
      total: res.data.length,
      revenue: delivered.reduce((s, o) => s + o.totalPrice, 0)
    });
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status?status=${status}`);
      load();
    } catch (err) {
      alert(err.response?.data || "Status update failed");
    }
  };

  return (
    <div className="pt-28 max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-4">Admin Orders</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="glass p-4 rounded">
          <p>Total Orders</p>
          <h2 className="text-2xl font-bold">{stats.total}</h2>
        </div>
        <div className="glass p-4 rounded">
          <p>Revenue</p>
          <h2 className="text-2xl font-bold">Rs {stats.revenue}</h2>
        </div>
      </div>

      {/* Orders Table */}
      <table className="w-full">
        <thead className="bg-pink-500 text-white">
          <tr>
            <th className="p-3">User</th>
            <th className="p-3">Toy</th>
            <th className="p-3">Qty</th>
            <th className="p-3">Total</th>
            <th className="p-3">Payment</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map(o => (
            <tr key={o.id} className="border-b">
              <td className="p-3">{o.user.email}</td>
              <td className="p-3">{o.toy.name}</td>
              <td className="p-3">{o.quantity}</td>
              <td className="p-3">Rs {o.totalPrice}</td>

              {/* ✅ PAID / UNPAID BADGE */}
              <td className="p-3">
                {o.paid ? (
                  <span className="px-2 py-1 bg-green-600 text-white rounded text-sm">
                    PAID
                  </span>
                ) : (
                  <span className="px-2 py-1 bg-red-600 text-white rounded text-sm">
                    UNPAID
                  </span>
                )}
              </td>

              {/* 🔒 STATUS CONTROL */}
              <td className="p-3">
                <select
                  value={o.status}
                  onChange={e => updateStatus(o.id, e.target.value)}
                  className="border rounded p-1"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="CONFIRMED">CONFIRMED</option>

                  {/* 🚫 Disable shipping if unpaid */}
                  <option value="SHIPPED" disabled={!o.paid}>
                    SHIPPED {!o.paid ? "(Pay first)" : ""}
                  </option>

                  <option value="DELIVERED" disabled={!o.paid}>
                    DELIVERED {!o.paid ? "(Pay first)" : ""}
                  </option>

                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

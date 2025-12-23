import { motion } from "framer-motion";

export default function OrderCard({ order }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-5 rounded-xl shadow-md"
    >
      <h3 className="font-bold">{order.toy.name}</h3>
      <p>Quantity: {order.quantity}</p>
      <p>Total: 💲{order.totalPrice}</p>
      <p className="text-sm text-gray-500">{order.status}</p>
    </motion.div>
  );
}

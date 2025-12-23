import { motion } from "framer-motion";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null; // Hide navbar if not logged in

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="glass fixed top-0 w-full z-50 shadow-md"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-pink-600">
          {user.role === "ADMIN" ? "🧸 Wonderland Admin" : "🧸 Wonderland Toys"}
        </h1>
        <div className="space-x-6 font-semibold flex items-center">
          <Link to="/" className="hover:text-pink-500">Home</Link>

          {/* User links */}
          {user.role !== "ADMIN" && (
            <>
              <Link to="/home" className="hover:text-pink-500">Toys</Link>
              <Link to="/orders" className="hover:text-pink-500">Orders</Link>
            </>
          )}

          {/* Admin links */}
          {user.role === "ADMIN" && (
            <>
              <Link to="/admin" className="hover:text-pink-500">Dashboard</Link>
              <Link to="/admin/toys" className="hover:text-pink-500">Manage Toys</Link>
              <Link to="/admin/categories" className="hover:text-pink-500">Categories</Link>
              <Link to="/admin/orders" className="hover:text-pink-500">Orders</Link>
            </>
          )}

          {/* Logout button */}
          <button onClick={logout} className="hover:text-red-500 ml-4">
            Logout
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

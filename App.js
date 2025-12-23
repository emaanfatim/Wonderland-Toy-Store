import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import ProtectedRoute from "./components/ProtectedRoute";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import AdminDashboard from "./pages/AdminDashboard";
import CategoryList from "./pages/CategoryList";
import AdminToyPage from "./pages/AdminToyPage";
import OrderList from "./pages/OrderList";
import MyOrders from "./pages/MyOrders";
import CheckoutPage from "./pages/CheckoutPage";

import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <Toaster position="top-right" />

          <Routes>
            {/* Public */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* User */}
            <Route
              path="/home"
              element={
                <ProtectedRoute role="USER">
                  <Home />
                </ProtectedRoute>
              }
            />

            <Route
              path="/checkout"
              element={
                <ProtectedRoute role="USER">
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/orders"
              element={
                <ProtectedRoute role="USER">
                  <MyOrders />
                </ProtectedRoute>
              }
            />

            {/* Admin */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="ADMIN">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/categories"
              element={
                <ProtectedRoute role="ADMIN">
                  <CategoryList />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/toys"
              element={
                <ProtectedRoute role="ADMIN">
                  <AdminToyPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/orders"
              element={
                <ProtectedRoute role="ADMIN">
                  <OrderList />
                </ProtectedRoute>
              }
            />
          </Routes>
        </CartProvider>
      </BrowserRouter>
    </AuthProvider>
  );
}

// Login.jsx
import { useState, useContext } from "react";
import { api } from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Heart, Lock, User, Sparkles } from "lucide-react";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await api.post("/auth/login", { username, password });
      login(res.data);
      if (res.data.role === "ADMIN") navigate("/admin");
      else navigate("/home");
    } catch (error) {
      alert(error.response?.data || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 flex items-center justify-center p-4">
      <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-gradient-to-r from-pink-200 to-transparent opacity-30 blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 rounded-full bg-gradient-to-l from-purple-200 to-transparent opacity-30 blur-2xl"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-pink-400" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Welcome Back!
            </h1>
            <Sparkles className="w-6 h-6 text-purple-400" />
          </div>
          <p className="text-gray-600">Enter your magical details ✨</p>
        </div>

        <form onSubmit={submit} className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-white/50">
          <div className="space-y-6">
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-1 text-pink-500" />
                Username
              </label>
              <div className="relative">
                <input
                  className="w-full p-4 pl-12 bg-gradient-to-r from-pink-50/50 to-purple-50/50 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-300"
                  placeholder="Your magical name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-pink-400" />
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Lock className="w-4 h-4 inline mr-1 text-purple-500" />
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  className="w-full p-4 pl-12 bg-gradient-to-r from-pink-50/50 to-purple-50/50 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-300"
                  placeholder="Your secret spell"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full group relative px-6 py-4 bg-gradient-to-r from-pink-400 to-purple-500 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-pink-200 hover:shadow-xl hover:shadow-pink-300 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Entering Wonderland...
                </span>
              ) : (
                <>
                  <Heart className="w-5 h-5 inline mr-2" />
                  Enter Wonderland
                  <Sparkles className="w-4 h-4 inline ml-2 group-hover:animate-pulse" />
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              New here?{" "}
              <a
                href="/register"
                className="text-pink-500 hover:text-pink-600 font-semibold transition-colors duration-300"
              >
                Create your magic ✨
              </a>
            </p>
          </div>
        </form>

        <div className="mt-8 flex justify-center space-x-6">
          <div className="w-3 h-3 rounded-full bg-pink-300 animate-bounce" style={{ animationDelay: "0ms" }}></div>
          <div className="w-3 h-3 rounded-full bg-purple-300 animate-bounce" style={{ animationDelay: "150ms" }}></div>
          <div className="w-3 h-3 rounded-full bg-rose-300 animate-bounce" style={{ animationDelay: "300ms" }}></div>
        </div>
      </div>
    </div>
  );
}
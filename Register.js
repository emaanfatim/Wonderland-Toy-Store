// Register.jsx
import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, Sparkles, Star } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.post("/auth/register", { username, email, password });
      alert("✨ Registration successful! Welcome to our magical family! ✨");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 flex items-center justify-center p-4">
      <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-gradient-to-l from-purple-200 to-transparent opacity-30 blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-gradient-to-r from-pink-200 to-transparent opacity-30 blur-2xl"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="w-6 h-6 text-pink-400 animate-spin" style={{ animationDuration: "3s" }} />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-pink-600 bg-clip-text text-transparent">
              Join the Magic!
            </h1>
            <Star className="w-6 h-6 text-purple-400 animate-spin" style={{ animationDuration: "3s", animationDelay: "0.5s" }} />
          </div>
          <p className="text-gray-600">Create your enchanted account 🎀</p>
        </div>

        <form onSubmit={submit} className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-white/50">
          <div className="space-y-6">
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-1 text-pink-500" />
                Choose Your Magical Name
              </label>
              <div className="relative">
                <input
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full p-4 pl-12 bg-gradient-to-r from-pink-50/50 to-purple-50/50 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-300"
                  placeholder="Princess Sparkle"
                />
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-pink-400" />
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="w-4 h-4 inline mr-1 text-purple-500" />
                Fairy Mail
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full p-4 pl-12 bg-gradient-to-r from-pink-50/50 to-purple-50/50 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-300"
                  placeholder="unicorn@wonderland.com"
                />
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Lock className="w-4 h-4 inline mr-1 text-rose-500" />
                Secret Spell
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full p-4 pl-12 bg-gradient-to-r from-pink-50/50 to-purple-50/50 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-300"
                  placeholder="Make it magical!"
                />
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-rose-400" />
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl border border-pink-200">
              <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <Sparkles className="w-4 h-4 mr-2 text-pink-500" />
                Why join us?
              </h3>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>🎀 Exclusive magical toys & gifts</li>
                <li>✨ Early access to new collections</li>
                <li>🧸 Personal fairy assistant</li>
                <li>💝 Special birthday surprises</li>
              </ul>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full group relative px-6 py-4 bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating magic...
                </span>
              ) : (
                <>
                  Start Your Adventure!
                  <Sparkles className="w-4 h-4 inline ml-2 group-hover:animate-spin" />
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have magic?{" "}
              <a
                href="/login"
                className="text-purple-500 hover:text-purple-600 font-semibold transition-colors duration-300"
              >
                Enter here 🎀
              </a>
            </p>
          </div>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500 flex items-center justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-pink-300"></div>
          <div>By joining, you agree to our magical terms</div>
          <div className="w-2 h-2 rounded-full bg-purple-300"></div>
        </div>
      </div>
    </div>
  );
}
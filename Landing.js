// Landing.jsx
import { Link } from "react-router-dom";
import { Sparkles, Gift } from "lucide-react";

export default function Landing() {
  return (
    <div className="h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50 flex flex-col items-center justify-center p-6">
      <div className="absolute top-10 left-10 w-24 h-24 rounded-full bg-gradient-to-r from-pink-200 to-purple-200 opacity-70 blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-gradient-to-r from-rose-200 to-pink-200 opacity-60 blur-xl"></div>

      <div className="relative z-10 text-center max-w-2xl">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Sparkles className="w-10 h-10 text-pink-400 animate-pulse" />
          <Gift className="w-10 h-10 text-purple-400" />
          <Sparkles className="w-10 h-10 text-pink-400 animate-pulse" />
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
          Welcome to Wonderland
        </h1>

        <p className="text-gray-600 text-lg mb-8 font-medium">
          Where dreams come to play and magic happens every day ✨
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/login"
            className="group relative px-8 py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-pink-200 hover:shadow-xl hover:shadow-pink-300 transition-all duration-300 transform hover:-translate-y-1 w-64 text-center"
          >
            <span className="relative z-10">Login</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Link>

          <Link
            to="/register"
            className="group relative px-8 py-4 bg-gradient-to-r from-purple-400 to-violet-500 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 transition-all duration-300 transform hover:-translate-y-1 w-64 text-center"
          >
            <span className="relative z-10">Create Account</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6 opacity-80">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-pink-100 to-pink-200 flex items-center justify-center mb-2">
              <span className="text-2xl">🎀</span>
            </div>
            <p className="text-sm text-gray-600">Unicorn Magic</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center mb-2">
              <span className="text-2xl">🧸</span>
            </div>
            <p className="text-sm text-gray-600">Cuddly Friends</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-rose-100 to-rose-200 flex items-center justify-center mb-2">
              <span className="text-2xl">🎨</span>
            </div>
            <p className="text-sm text-gray-600">Creative Play</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 text-gray-500 text-sm">
        ✨ Made with love for little dreamers ✨
      </div>
    </div>
  );
}
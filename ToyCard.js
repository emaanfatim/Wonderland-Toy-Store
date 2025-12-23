import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ToyCard({ toy }) {
  const { addToCart } = useContext(CartContext);

  // Same procedure as admin: use backend imageUrl
  const imageUrl = toy.imageUrl
    ? `http://localhost:8085${toy.imageUrl}` // prepend backend URL
    : "/placeholder.png"; // fallback image

  return (
    <div className="bg-white rounded-2xl shadow-xl p-5 hover:scale-105 transition">
      <img
        src={imageUrl}
        alt={toy.name}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h3 className="text-xl font-bold">{toy.name}</h3>
      <p className="text-gray-500">{toy.category?.name}</p>
      <div className="flex justify-between items-center mt-4">
        <span className="text-pink-500 font-bold text-lg">Rs {toy.price}</span>
        <button
          onClick={() => addToCart(toy)}
          className="bg-pink-500 text-white px-4 py-2 rounded-lg"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

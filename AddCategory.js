import { useState } from "react";
import { api } from "../services/api";

export default function AddCategory() {
  const [name, setName] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/categories", { name });
    alert("Category added!");
    setName("");
  };

  return (
    <div className="glass p-6 rounded-xl shadow-xl">
      <h2 className="text-2xl font-bold mb-4">Add Category</h2>

      <form onSubmit={submit} className="space-y-4">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Category Name"
          className="w-full p-3 rounded-lg border"
        />
        <button className="w-full bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600">
          Add Category
        </button>
      </form>
    </div>
  );
}

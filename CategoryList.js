import { useEffect, useState } from "react";
import { api } from "../services/api";
import CategoryCard from "../components/CategoryCard";

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");

  const fetchCategories = () => {
    api.get("/categories").then(res => setCategories(res.data));
  };

  useEffect(() => { fetchCategories(); }, []);

  const addCategory = async () => {
    if (!name) return alert("Enter category name");
    await api.post("/categories", { name });
    setName("");
    fetchCategories();
  };

  return (
    <div className="pt-28 max-w-5xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-6">Categories</h1>
      <div className="mb-4 flex gap-2">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Category name" className="border p-2 rounded w-60"/>
        <button onClick={addCategory} className="bg-pink-500 text-white px-4 py-2 rounded">Add</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map(cat => <CategoryCard key={cat.id} category={cat} />)}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { api } from "../services/api";
import ToyCard from "../components/ToyCard";

export default function Home() {
  const [toys, setToys] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    name: "",
    categoryId: "",
    minPrice: "",
    maxPrice: "",
  });

  // Fetch all toys
  const fetchToys = () => {
    const params = {};
    if (filters.name) params.name = filters.name;
    if (filters.categoryId) params.categoryId = filters.categoryId;
    if (filters.minPrice) params.minPrice = filters.minPrice;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;

    api.get("/toys/search", { params })
      .then(res => setToys(res.data))
      .catch(err => console.error(err));
  };

  // Fetch categories for filter dropdown
  const fetchCategories = () => {
    api.get("/categories").then(res => setCategories(res.data));
  };

  useEffect(() => {
    fetchCategories();
    fetchToys();
  }, []);

  const handleFilterChange = (e) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchToys();
  };

  return (
    <div className="pt-28 max-w-7xl mx-auto px-6">
      {/* Filter Form */}
      <form onSubmit={handleSearch} className="mb-6 flex flex-wrap gap-4">
        <input
          type="text"
          name="name"
          placeholder="Search by name"
          value={filters.name}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
        <select
          name="categoryId"
          value={filters.categoryId}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
        <input
          type="number"
          name="minPrice"
          placeholder="Min Price"
          value={filters.minPrice}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="maxPrice"
          placeholder="Max Price"
          value={filters.maxPrice}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-pink-500 text-white px-4 py-2 rounded">
          Search
        </button>
      </form>

      {/* Toys Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {toys.map(toy => <ToyCard key={toy.id} toy={toy} />)}
      </div>
    </div>
  );
}

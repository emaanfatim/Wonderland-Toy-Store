import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function AdminToyPage() {
  const [toys, setToys] = useState([]);
  const [categories, setCategories] = useState([]);

  // Form state
  const [id, setId] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  // Fetch toys
  const fetchToys = async () => {
    try {
      const res = await api.get("/admin/toys");
      setToys(res.data);
    } catch (err) {
      console.error("Error fetching toys:", err);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    fetchToys();
    fetchCategories();
  }, []);

  const resetForm = () => {
    setId(null);
    setName("");
    setPrice("");
    setStock("");
    setCategoryId("");
    setImage(null);
    setPreview(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!name || !price || !stock || !categoryId) return;

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("categoryId", Number(categoryId));
    if (image) formData.append("image", image);

    try {
      if (id) {
        await api.put(`/admin/toys/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Toy updated successfully!");
      } else {
        await api.post("/admin/toys", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Toy added successfully!");
      }
      fetchToys();
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  const editToy = (toy) => {
    setId(toy.id);
    setName(toy.name);
    setPrice(toy.price);
    setStock(toy.stock);
    setCategoryId(toy.category?.id);
    setPreview(toy.imageUrl ? `http://localhost:8085${toy.imageUrl}` : null);
  };

  const deleteToy = async (toyId) => {
    if (!window.confirm("Are you sure you want to delete this toy?")) return;
    try {
      await api.delete(`/admin/toys/${toyId}`);
      fetchToys();
    } catch (err) {
      console.error(err);
      alert("Failed to delete toy!");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Toys</h1>

      {/* Add/Edit Form */}
      <div className="mb-6 p-4 border rounded shadow-md bg-white">
        <h2 className="text-2xl font-semibold mb-4">{id ? "Edit Toy" : "Add Toy"}</h2>
        <form onSubmit={submit} className="space-y-3">
          <input
            required
            placeholder="Toy Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded"
          />
          <input
            required
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full p-2 border rounded"
          />
          <input
            required
            type="number"
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="w-full p-2 border rounded"
          />
          <select
            required
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full p-2 border rounded"
          />
          {preview && (
            <img src={preview} alt="Preview" className="w-32 h-32 object-cover mt-2 rounded" />
          )}
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600"
            >
              {id ? "Update Toy" : "Add Toy"}
            </button>
            {id && (
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Toy Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {toys.map((toy) => (
          <div
            key={toy.id}
            className="bg-white rounded-2xl shadow-xl p-4 hover:scale-105 transition-transform"
          >
            {toy.imageUrl && (
              <img
                src={`http://localhost:8085${toy.imageUrl}`}
                alt={toy.name}
                className="h-40 w-full object-cover rounded-2xl mb-3"
              />
            )}
            <h3 className="text-lg font-bold">{toy.name}</h3>
            <p className="text-gray-500 mb-1">Category: {toy.category?.name}</p>
            <p className="text-pink-500 font-semibold mb-2">Price: Rs {toy.price}</p>
            <p className="text-gray-600 mb-2">Stock: {toy.stock}</p>
            <div className="flex gap-2">
              <button
                onClick={() => editToy(toy)}
                className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
              >
                Edit
              </button>
              <button
                onClick={() => deleteToy(toy.id)}
                className="bg-red-500 px-3 py-1 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
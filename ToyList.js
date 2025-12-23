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

  // Fetch all toys and categories
  const fetchToys = async () => {
    const res = await api.get("/admin/toys");
    setToys(res.data);
  };

  const fetchCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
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
  };

  const submit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("categoryId", categoryId);
    if (image) formData.append("image", image);

    try {
      if (id) {
        await api.put(`/admin/toys/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        alert("Toy updated!");
      } else {
        await api.post("/admin/toys", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        alert("Toy added!");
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
    setCategoryId(toy.category.id);
  };

  const deleteToy = async (toyId) => {
    if (!window.confirm("Are you sure to delete?")) return;
    await api.delete(`/admin/toys/${toyId}`);
    fetchToys();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Toys</h2>

      {/* Form */}
      <div className="mb-6 p-4 border rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-2">{id ? "Edit Toy" : "Add Toy"}</h3>
        <form onSubmit={submit} className="space-y-3">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Toy Name"
            className="w-full p-2 border rounded"
          />
          <input
            required
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
            className="w-full p-2 border rounded"
          />
          <input
            required
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="Stock"
            className="w-full p-2 border rounded"
          />
          <select
            required
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Category</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full p-2 border rounded"
          />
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
              className="ml-2 px-4 py-2 border rounded hover:bg-gray-100"
            >
              Cancel
            </button>
          )}
        </form>
      </div>

     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
       {toys.map(toy => (
         <div key={toy.id} className="bg-white rounded-2xl shadow-xl p-4 hover:scale-105 transition-transform">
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

  );
}

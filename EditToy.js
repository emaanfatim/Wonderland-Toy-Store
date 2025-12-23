import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

export default function EditToy() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    api.get("/categories").then(res => setCategories(res.data));
    api.get(`/toys/${id}`).then(res => {
      const toy = res.data;
      setName(toy.name);
      setPrice(toy.price);
      setStock(toy.stock);
      setCategoryId(toy.category?.id);
      setPreview(toy.imageUrl); // Assuming backend returns image URL
    });
  }, [id]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const submit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("categoryId", categoryId);
    if (image) formData.append("image", image);

    await api.put(`/admin/toys/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    alert("Toy updated!");
    navigate("/admin/toys");
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Edit Toy</h1>

      <form onSubmit={submit} className="space-y-4">
        <input
          required
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Toy Name"
          className="w-full p-2 border rounded"
        />
        <input
          required
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value)}
          placeholder="Price"
          className="w-full p-2 border rounded"
        />
        <input
          required
          type="number"
          value={stock}
          onChange={e => setStock(e.target.value)}
          placeholder="Stock"
          className="w-full p-2 border rounded"
        />

        <select
          required
          value={categoryId}
          onChange={e => setCategoryId(e.target.value)}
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
          onChange={handleImageChange}
          className="w-full"
        />

        {preview && (
          <img src={preview} alt="Preview" className="w-32 h-32 object-cover mt-2 rounded" />
        )}

        <button className="bg-yellow-500 text-white w-full py-2 rounded hover:bg-yellow-600">
          Update Toy
        </button>
      </form>
    </div>
  );
}

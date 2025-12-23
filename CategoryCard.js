import React from "react";

export default function CategoryCard({ category }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="font-semibold text-xl">{category.name}</h2>
      <p>Toys Count: {category.toys?.length || 0}</p>
    </div>
  );
}

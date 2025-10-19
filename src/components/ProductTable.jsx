import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function ProductTable({ products, loading, onEdit, onDelete }) {
  if (loading) return <div>Loading...</div>;
  if (!products.length) return <div>No products found.</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map(p => (
        <div key={p.id} className="bg-white rounded shadow p-4 flex flex-col">
          <img src={p.image} alt={p.title} className="h-40 object-contain mb-4" />
          <h3 className="font-semibold">{p.title}</h3>
          <p className="text-sm text-gray-500 line-clamp-2">{p.description}</p>
          <div className="mt-auto flex items-center justify-between">
            <div className="text-lg font-bold">₹{p.price}</div>
            <div className="flex gap-2">
              <button onClick={() => onEdit(p)} className="p-2 bg-yellow-100 rounded">
                <FaEdit />
              </button>
              <button onClick={() => {
                if (confirm("Delete this product?")) onDelete(p.id);
              }} className="p-2 bg-red-100 rounded">
                <FaTrash />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

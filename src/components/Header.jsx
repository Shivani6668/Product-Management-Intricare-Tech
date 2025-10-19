
import React, { useEffect, useState } from "react";
import { fetchCategories } from "../api/products";

export default function Header({ onAdd, search, setSearch, setCategory }) {
  const [cats, setCats] = useState([]);
  useEffect(() => {
    fetchCategories().then(r => setCats(r.data)).catch(()=>{});
  }, []);

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-semibold">Products</h1>
        <div className="flex items-center bg-white p-2 rounded shadow-sm">
          <input
            className="outline-none px-2"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div>
        <button onClick={onAdd} className="bg-indigo-600 text-white px-4 py-2 rounded hover:opacity-90">
          + Add Product
        </button>
      </div>
    </div>
  );
}

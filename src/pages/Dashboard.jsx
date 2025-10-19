import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ProductTable from "../components/ProductTable";
import useProducts from "../hooks/useProducts";
import ProductForm from "../components/ProductForm";
import Modal from "../components/Modal";

export default function Dashboard() {
  const { products, loading, add, update, remove, setProducts } = useProducts();

  const [filters, setFilters] = useState({
    price: 0,
    categories: [],
  });
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        const uniqueCategories = [...new Set(data.map((p) => p.category))];
        setCategories(uniqueCategories);
      });
  }, [setProducts]);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      filters.categories.length === 0 || filters.categories.includes(p.category);
    const matchesPrice = p.price >= filters.price;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar filters={filters} setFilters={setFilters} categories={categories} />
      
      <div className="flex-1 p-6">
        <Header
          onAdd={() => { setEditing(null); setShowForm(true); }}
          search={search}
          setSearch={setSearch}
        />

        <div className="mt-6">
          <ProductTable
            products={filteredProducts}
            loading={loading}
            onEdit={(p) => { setEditing(p); setShowForm(true); }}
            onDelete={remove}
          />
        </div>

        <Modal isOpen={showForm} onClose={() => setShowForm(false)}>
          <ProductForm
            initialData={editing}
            onCancel={() => setShowForm(false)}
            onSave={async (data) => {
              if (editing) {
                await update(editing.id, data);
              } else {
                await add(data);
              }
              setShowForm(false);
            }}
          />
        </Modal>
      </div>
    </div>
  );
}

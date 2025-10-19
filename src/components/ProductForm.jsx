import React, { useState, useEffect } from "react";

export default function ProductForm({ initialData = null, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: ""
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        price: initialData.price || "",
        description: initialData.description || "",
        category: initialData.category || "",
        image: initialData.image || ""
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = {...form, price: Number(form.price)};
    await onSave(payload);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <h2 className="text-xl font-semibold">{initialData ? "Edit" : "Add"} Product</h2>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="w-full p-2 border rounded"/>
      <input name="price" value={form.price} onChange={handleChange} placeholder="Price" className="w-full p-2 border rounded" />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="w-full p-2 border rounded" />
      <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" className="w-full p-2 border rounded" />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full p-2 border rounded" />
      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded border">Cancel</button>
        <button type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white">{initialData ? "Update" : "Create"}</button>
      </div>
    </form>
  );
}

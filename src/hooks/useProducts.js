
import { useEffect, useState } from "react";
import * as api from "../api/products";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.fetchProducts();
      setProducts(res.data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const add = async (payload) => {
    const res = await api.addProduct(payload);
    setProducts((p) => [res.data, ...p]);
    return res.data;
  };

  const update = async (id, payload) => {
    const res = await api.editProduct(id, payload);
    setProducts((p) => p.map(item => item.id === id ? res.data : item));
    return res.data;
  };

  const remove = async (id) => {
    await api.deleteProduct(id);
    setProducts((p) => p.filter(item => item.id !== id));
  };

  return { products, loading, error, reload: load, add, update, remove, setProducts };
}

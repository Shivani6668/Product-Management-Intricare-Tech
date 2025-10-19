import axios from "axios";

const BASE = "https://fakestoreapi.com";

export const api = axios.create({
  baseURL: BASE,
  headers: { "Content-Type": "application/json" },
});

// fetch all
export const fetchProducts = () => api.get("/products");

// fetch by id
export const fetchProduct = (id) => api.get(`/products/${id}`);

// add product (mock)
export const addProduct = (payload) => api.post("/products", payload);

// edit product
export const editProduct = (id, payload) => api.put(`/products/${id}`, payload);

// delete product
export const deleteProduct = (id) => api.delete(`/products/${id}`);

// fetch categories
export const fetchCategories = () => api.get("/products/categories");

// fetch by category
export const fetchByCategory = (cat) => api.get(`/products/category/${cat}`);

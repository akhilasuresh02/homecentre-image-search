import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE;

export async function fetchProducts() {
  const response = await axios.get(`${API_BASE}/products.json`);
  return response.data;
}

import api from './axios';

export async function fetchProducts() {
  const res = await api.get('/products');
  return res.data.products;
}

export async function fetchProduct(id: string) {
  const res = await api.get(`/products/${id}`);
  return res.data.product;
}

import apiClient from "./apiClient";

export const getAllProducts = (
  keyword = "",
  page = 0,
  size = 5,
  sortBy = "productId",
  direction = "asc",
  categoryId,
  signal,
) => {
  return apiClient.get("/products", {
    params: {
      keyword,
      page,
      size,
      sortBy,
      direction,
      categoryId,
    },
    signal,
  });
};
export const getProductById = (id, signal) => {
  return apiClient.get(`/products/${id}`, { signal });
};

export const createProduct = (product) => {
  return apiClient.post("/products", product);
};
export const getProductsByCategory = (categoryId) => {
  return apiClient.get(`/products/category/${categoryId}`);
};

export const updateProduct = (id, product) => {
  return apiClient.put(`/products/${id}`, product);
};

export const deleteProduct = (id) => {
  return apiClient.delete(`/products/${id}`);
};

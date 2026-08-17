import axios from "axios";
import categoryMap from "../data/categoryMap";

const BASE_URL = "https://dummyjson.com/products";

export const getProductsByCategory = async (category) => {
  const response = await axios.get(`${BASE_URL}/category/${category}`);

  return response.data.products;
};

export const getProductsByCategories = async (categories) => {
  const requests = categories.map((category) =>
    getProductsByCategory(category)
  );

  const results = await Promise.all(requests);

  return results.flat();
};

export const getProductById = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);

  return response.data;
};

export const getRelatedProducts = async (category, productId) => {
  const products = await getProductsByCategory(category);

  return products.filter((product) => product.id !== productId).slice(0, 4);
};

export const getAllStoreProducts = async () => {
  const categories = Object.values(categoryMap).flat();

  return await getProductsByCategories(categories);
};

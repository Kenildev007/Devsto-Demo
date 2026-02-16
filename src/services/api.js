import axios from 'axios';

const BASE_URL = 'https://dummyjson.com';

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

export const fetchProducts = async (limit = 10) => {
    const response = await api.get(`/products?limit=${limit}`);
    return response.data.products;
};

export const fetchAllProducts = async () => {
    const response = await api.get('/products?limit=0');
    return response.data.products;
};

export const fetchCategories = async () => {
    const response = await api.get('/products/categories');
    return response.data;
};

export const fetchProductsByCategory = async (slug) => {
    const response = await api.get(`/products/category/${slug}`);
    return response.data.products;
};

export const fetchProductById = async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
};

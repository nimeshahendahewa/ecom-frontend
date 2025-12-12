import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const getProducts = async () => {
  const response = await axios.get(`${API_BASE_URL}/products`);
  return response.data;
};

export const getProductById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/products/${id}`);
  return response.data;
};

export const getCategories = async () => {
  const response = await axios.get(`${API_BASE_URL}/categories`);
  return response.data;
};

export const reduceStock = async (id, quantity) => {
  const response = await axios.put(`${API_BASE_URL}/products/${id}/reduce-stock`, null, {
    params: { quantity }
  });
  return response.data;
};

export const increaseStock = async (id, quantity) => {
  const response = await axios.put(`${API_BASE_URL}/products/${id}/increase-stock`, null, {
    params: { quantity }
  });
  return response.data;
};


export const createOrder = async (orderData) => {
  const response = await axios.post(`${API_BASE_URL}/orders`, orderData);
  return response.data;
};

export const getAllOrders = async () => {
  const response = await axios.get(`${API_BASE_URL}/orders`);
  return response.data;
};

export const getOrdersByCustomer = async (email) => {
  const response = await axios.get(`${API_BASE_URL}/orders/customer/${email}`);
  return response.data;
};
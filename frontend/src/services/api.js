import axios from 'axios';

const API_BASE_URL = '/api/products';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


export const fetchProducts = (params) => {
  return api.get('/products', { params });
};

export const fetchProductById = (id) => {
  return api.get(`/products/${id}`);
};

export const submitEnquiry = (enquiryData) => {
  return api.post('/enquiries', enquiryData);
};

export const fetchEnquiries = () => {
  return api.get('/enquiries');
};

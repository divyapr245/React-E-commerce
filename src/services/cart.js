import axios from 'axios';

const API_BASE = 'http://localhost:3000';

const getAuthHeaders = () => {
  const token = sessionStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
};

export const fetchCart = () => {
  return axios.get(`${API_BASE}/cart`, getAuthHeaders());
};

export const syncCart = (items) => {
  return axios.post(`${API_BASE}/cart/sync`, { items }, getAuthHeaders());
};

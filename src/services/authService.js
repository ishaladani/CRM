import axios from 'axios';

const API_URL = '/api/auth/';

const login = async (userData) => {
  const response = await axios.post(API_URL + 'login', userData);
  if (response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

const register = async (userData) => {
  const response = await axios.post(API_URL + 'register', userData);
  if (response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

const logout = () => {
  localStorage.removeItem('user');
};

const getCurrentUser = async () => {
  const response = await axios.get(API_URL + 'me');
  return response.data;
};

const authService = {
  login,
  register,
  logout,
  getCurrentUser,
};

export default authService;

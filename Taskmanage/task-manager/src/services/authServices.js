import axios from "axios";

export const signup = async (username, email, password) => {
  const response = await axios.post('/api/auth/register', {
    username,
    email,
    password,
  });
  return response.data;
};

export const login = async (email, password) => {
  const response = await axios.post('/api/auth/register', {
    email,
    password,
  });
  return response.data;
};

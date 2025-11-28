// taskService.js
import axios from "axios";

export const getTasks = async () => {
  const response = await axios.get(`/api/tasks`);
  return response.data;
};

export const addTask = async (task) => {
  const response = await axios.post(`/api/tasks`, task);
  return response.data;
};

export const toggleTaskCompletion = async (id) => {
  const response = await axios.put(`/api/tasks/${id}/toggle`);
  return response.data;
};

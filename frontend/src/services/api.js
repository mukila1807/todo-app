import axios from "axios";

const API_URL = "http://localhost:5000/tasks";

export const getTasks = async () => {
  return await axios.get(API_URL);
};

export const addTask = async (text) => {
  return await axios.post(API_URL, { text });
};

export const deleteTask = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};


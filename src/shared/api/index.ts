import axios from "axios";
import { store } from "../../app/store";

export const api = axios.create({
  baseURL: "https://api.errorchi.uz/",
});

api.interceptors.request.use((config) => {
  const state = store.getState();
  const token = state.auth.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

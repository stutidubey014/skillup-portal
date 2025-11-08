import axios from "axios";

const BASE_URL = "http://localhost:4000/api/v1"; // Backend URL

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // Important if backend sets cookies
});

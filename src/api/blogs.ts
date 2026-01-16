import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3001",
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(
        `API Error [${error.response.status}]: ${error.config.url}`,
        error.response.data
      );
    } else if (error.request) {
      console.error(
        "API Error: No response from server",
        error.request,
        error.message
      );
    } else {
      console.error("API Error:", error.message);
    }
    return Promise.reject(error);
  }
);

export type Blog = {
  id: number | string;
  title: string;
  category: string[];
  description: string;
  date: string;
  coverImage: string;
  content: string;
};

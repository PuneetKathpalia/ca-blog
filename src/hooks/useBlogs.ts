import { useQuery } from "@tanstack/react-query";
import { api } from "../api/blogs";
import type { Blog } from "../api/blogs";

export const useBlogs = () => {
  return useQuery<Blog[], Error>({
    queryKey: ["blogs"],
    queryFn: async () => {
      try {
        const response = await api.get("/blogs");
        return response.data;
      } catch (error) {
        console.error("✗ Failed to fetch blogs:", error);
        throw error;
      }
    },
  });
};

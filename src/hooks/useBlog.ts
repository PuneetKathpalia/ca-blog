import { useQuery } from "@tanstack/react-query";
import { api } from "../api/blogs";
import type { Blog } from "../api/blogs";

export const useBlog = (id: string | number) => {
  return useQuery<Blog, Error>({
    queryKey: ["blog", id],
    queryFn: async () => {
      try {
        const response = await api.get(`/blogs/${id}`);
        return response.data;
      } catch (error) {
        console.error("API Error:", error);
        throw error;
      }
    },
    enabled: !!id,
  });
};

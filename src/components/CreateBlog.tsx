import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/blogs";
import type { Blog } from "../api/blogs";

interface CreateBlogProps {
  onSuccess: () => void;
}

export const CreateBlog: React.FC<CreateBlogProps> = ({ onSuccess }) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    coverImage: "",
    content: "",
  });

  const createBlogMutation = useMutation({
    mutationFn: async (newBlog: Omit<Blog, "id">) => {
      const response = await api.post("/blogs", newBlog);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      onSuccess();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newBlog: Omit<Blog, "id"> = {
      title: formData.title,
      category: formData.category.split(",").map((c) => c.trim()),
      description: formData.description,
      coverImage: formData.coverImage,
      content: formData.content,
      date: new Date().toISOString(),
    };

    createBlogMutation.mutate(newBlog);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    backgroundColor: "#1a1a1a",
    border: "1px solid #2a2a2a",
    borderRadius: "6px",
    color: "#ffffff",
    fontSize: "14px",
    outline: "none",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    marginBottom: "8px",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div style={{
        backgroundColor: "#1a1a1a",
        border: "1px solid #2a2a2a",
        borderRadius: "8px",
        padding: "40px",
      }}>
        <h2 style={{
          fontSize: "28px",
          fontWeight: "700",
          color: "#ffffff",
          marginBottom: "24px",
        }}>
          Create New Article
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle}>Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              placeholder="Enter article title"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle}>Categories (comma-separated)</label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
              placeholder="e.g., FINANCE, TECH, CAREER"
              style={inputStyle}
            />
          </div>
          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle}>Cover Image URL</label>
            <input
              type="url"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              required
              placeholder="https://example.com/image.jpg"
              style={inputStyle}
            />
          </div>
          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle}>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              placeholder="Brief description of the article"
              rows={3}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>
          <div style={{ marginBottom: "32px" }}>
            <label style={labelStyle}>Content</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              required
              placeholder="Write your article content here..."
              rows={10}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>
          <button
            type="submit"
            disabled={createBlogMutation.isPending}
            style={{
              width: "100%",
              padding: "14px 24px",
              backgroundColor: "#2563eb",
              color: "white",
              fontSize: "16px",
              fontWeight: "600",
              border: "none",
              borderRadius: "6px",
              cursor: createBlogMutation.isPending ? "not-allowed" : "pointer",
              opacity: createBlogMutation.isPending ? 0.6 : 1,
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => {
              if (!createBlogMutation.isPending) {
                e.currentTarget.style.backgroundColor = "#1d4ed8";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#2563eb";
            }}
          >
            {createBlogMutation.isPending ? "Publishing..." : "Publish Article"}
          </button>

          {createBlogMutation.isError && (
            <p style={{ color: "#ef4444", fontSize: "14px", marginTop: "16px" }}>
              Error: {createBlogMutation.error instanceof Error ? createBlogMutation.error.message : "Failed to create article"}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

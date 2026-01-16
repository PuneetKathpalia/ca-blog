import React from "react";
import { useBlogs } from "../hooks/useBlogs";
import { BlogCard } from "./BlogCard";
import type { Blog } from "../api/blogs";

interface BlogListProps {
  onSelectBlog: (blog: Blog) => void;
}

export const BlogList: React.FC<BlogListProps> = ({ onSelectBlog }) => {
  const { data, isLoading, error } = useBlogs();
  if (isLoading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: "50px",
            height: "50px",
            border: "3px solid #2a2a2a",
            borderTop: "3px solid #2563eb",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
            margin: "0 auto 20px",
          }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <p style={{ fontSize: "16px", color: "#a0a0a0" }}>Loading articles...</p>
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
        <div style={{
          textAlign: "center",
          backgroundColor: "#1a1a1a",
          border: "1px solid #2a2a2a",
          borderRadius: "8px",
          padding: "40px",
          maxWidth: "500px"
        }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚠️</div>
          <p style={{ fontSize: "18px", fontWeight: "600", color: "#ffffff", marginBottom: "8px" }}>
            Failed to load articles
          </p>
          <p style={{ fontSize: "14px", color: "#a0a0a0" }}>
            {error instanceof Error ? error.message : "Please try again later"}
          </p>
        </div>
      </div>
    );
  }
  if (!data || data.length === 0) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "64px", marginBottom: "16px" }}>📝</div>
          <p style={{ fontSize: "18px", color: "#ffffff", fontWeight: "500" }}>No articles yet</p>
          <p style={{ fontSize: "14px", color: "#6a6a6a", marginTop: "8px" }}>Check back soon for new content</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
        gap: "32px",
      }}>
        {data.map((blog) => (
          <BlogCard key={blog.id} blog={blog} onClick={() => onSelectBlog(blog)} />
        ))}
      </div>
    </div>
  );
};

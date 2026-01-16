import React from "react";
import type { Blog } from "../api/blogs";

interface BlogCardProps {
  blog: Blog;
  onClick?: () => void;
}
export const BlogCard: React.FC<BlogCardProps> = ({ blog, onClick }) => {
  return (
    <article
      onClick={onClick}
      style={{
        backgroundColor: "#1a1a1a",
        border: "1px solid #2a2a2a",
        borderRadius: "8px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.2s ease",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        willChange: "transform",
        contentVisibility: "auto",
        containIntrinsicSize: "340px 420px",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.borderColor = "#3a3a3a";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "#2a2a2a";
      }}
    >
      <div style={{ width: "100%", height: "220px", overflow: "hidden", backgroundColor: "#0a0a0a" }}>
        <img
          src={blog.coverImage}
          alt={blog.title}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "translateZ(0)",
          }}
        />
      </div>
      <div style={{ padding: "24px", flex: 1, display: "flex", flexDirection: "column" }}>
        {blog.category && blog.category.length > 0 && (
          <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
            {blog.category.slice(0, 2).map((cat) => (
              <span
                key={cat}
                style={{
                  padding: "4px 12px",
                  backgroundColor: "#1e3a8a",
                  color: "#93c5fd",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: "600"
                }}
              >
                {cat}
              </span>
            ))}
          </div>
        )}
        <h3 style={{
          fontSize: "20px",
          fontWeight: "700",
          color: "#ffffff",
          marginBottom: "12px",
          lineHeight: "1.4",
          overflow: "hidden",
          textOverflow: "ellipsis",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical"
        }}>
          {blog.title}
        </h3>
        <p style={{
          fontSize: "15px",
          color: "#a0a0a0",
          lineHeight: "1.6",
          marginBottom: "16px",
          overflow: "hidden",
          textOverflow: "ellipsis",
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          flex: 1
        }}>
          {blog.description}
        </p>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          paddingTop: "16px",
          borderTop: "1px solid #2a2a2a"
        }}>
          <svg style={{ width: "16px", height: "16px", color: "#6a6a6a" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <time style={{ fontSize: "14px", color: "#6a6a6a" }}>
            {new Date(blog.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>
      </div>
    </article>
  );
};

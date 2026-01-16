import React from "react";
import type { Blog } from "../api/blogs";

interface BlogDetailProps {
  blog: Blog;
  onBack: () => void;
}

export const BlogDetail: React.FC<BlogDetailProps> = ({ blog, onBack }) => {
  return (
    <article style={{ maxWidth: "800px", margin: "0 auto" }}>
      <button
        onClick={onBack}
        style={{
          marginBottom: "32px",
          padding: "10px 20px",
          backgroundColor: "transparent",
          color: "#2563eb",
          border: "1px solid #2563eb",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: "600",
          transition: "all 0.2s"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#1e3a8a";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
        }}
      >
        ← Back to Articles
      </button>
      <img
        src={blog.coverImage}
        alt={blog.title}
        style={{
          width: "100%",
          height: "400px",
          objectFit: "cover",
          borderRadius: "8px",
          marginBottom: "32px"
        }}
      />
      <h1 style={{
        fontSize: "48px",
        fontWeight: "800",
        color: "#ffffff",
        marginBottom: "16px",
        lineHeight: "1.2"
      }}>
        {blog.title}
      </h1>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "24px",
        marginBottom: "32px",
        paddingBottom: "24px",
        borderBottom: "1px solid #2a2a2a"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <svg style={{ width: "18px", height: "18px", color: "#6a6a6a" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <time style={{ fontSize: "15px", color: "#a0a0a0" }}>
            {new Date(blog.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>
        {blog.category && blog.category.length > 0 && (
          <div style={{ display: "flex", gap: "8px" }}>
            {blog.category.map((cat) => (
              <span
                key={cat}
                style={{
                  padding: "6px 14px",
                  backgroundColor: "#1e3a8a",
                  color: "#93c5fd",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "600"
                }}
              >
                {cat}
              </span>
            ))}
          </div>
        )}
      </div>
      <p style={{
        fontSize: "18px",
        color: "#a0a0a0",
        lineHeight: "1.8",
        marginBottom: "32px",
        fontWeight: "500"
      }}>
        {blog.description}
      </p>
      <div style={{
        fontSize: "16px",
        color: "#c0c0c0",
        lineHeight: "1.8",
        whiteSpace: "pre-wrap"
      }}>
        {blog.content}
      </div>
    </article>
  );
};

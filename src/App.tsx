import { useState } from "react";
import { BlogList } from "./components/BlogList";
import { CreateBlog } from "./components/CreateBlog";
import { BlogDetail } from "./components/BlogDetail";
import type { Blog } from "./api/blogs";

export function App() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  const handleCreateCancel = () => {
    setShowCreateForm(false);
  };

  const handleBlogSelect = (blog: Blog) => {
    setSelectedBlog(blog);
  };

  const handleBackToList = () => {
    setSelectedBlog(null);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0a0a0a" }}>
      <div style={{
        backgroundColor: "#1a1a1a",
        padding: "10px 0",
        textAlign: "center",
        borderBottom: "1px solid #2a2a2a"
      }}>
        <p style={{ color: "#a0a0a0", fontSize: "13px", margin: 0 }}>
          ✨ Welcome to CA Monk Blog - Finance & Career Insights
        </p>
      </div>
      <nav style={{
        backgroundColor: "#141414",
        borderBottom: "1px solid #2a2a2a",
        padding: "18px 24px",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div 
            style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}
            onClick={() => {
              setSelectedBlog(null);
              setShowCreateForm(false);
            }}
          >
            <h1 style={{ fontSize: "26px", fontWeight: "700", color: "#ffffff", margin: 0 }}>
              CA Monk
            </h1>
          </div>
          <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                setSelectedBlog(null);
                setShowCreateForm(false);
              }}
              style={{ color: "#ffffff", fontSize: "14px", textDecoration: "none", fontWeight: "500", cursor: "pointer" }}
            >
              Home
            </a>
            <a href="#" style={{ color: "#a0a0a0", fontSize: "14px", textDecoration: "none" }}>Categories</a>
            <a href="#" style={{ color: "#a0a0a0", fontSize: "14px", textDecoration: "none" }}>About</a>
            <button
              onClick={() => {
                if (showCreateForm || selectedBlog) {
                  setShowCreateForm(false);
                  setSelectedBlog(null);
                } else {
                  setShowCreateForm(true);
                }
              }}
              style={{
                padding: "10px 20px",
                backgroundColor: "#2563eb",
                color: "white",
                fontSize: "14px",
                fontWeight: "600",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                transition: "background-color 0.2s"
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#1d4ed8"}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#2563eb"}
            >
              {showCreateForm || selectedBlog ? "Cancel" : "Write Article"}
            </button>
          </div>
        </div>
      </nav>
      <div style={{
        backgroundColor: "#141414",
        padding: "50px 24px",
        borderBottom: "1px solid #2a2a2a"
      }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{
            fontSize: "40px",
            fontWeight: "800",
            color: "#ffffff",
            marginBottom: "14px",
            lineHeight: "1.2"
          }}>Latest Articles & Insights</h2>
          <p style={{ color: "#a0a0a0", fontSize: "17px", lineHeight: "1.6", margin: 0 }}>
            Expert perspectives on finance, accounting, career development, and technology
          </p>
        </div>
      </div>
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "50px 24px" }}>
        {showCreateForm ? (
          <CreateBlog onSuccess={handleCreateCancel} />
        ) : selectedBlog ? (
          <BlogDetail blog={selectedBlog} onBack={handleBackToList} />
        ) : (
          <BlogList onSelectBlog={handleBlogSelect} />
        )}
      </main>
      <footer style={{
        backgroundColor: "#141414",
        borderTop: "1px solid #2a2a2a",
        padding: "32px 24px",
        marginTop: "60px"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <p style={{ color: "#6a6a6a", fontSize: "13px", margin: 0 }}>
            © 2026 CA Monk Blog. Built with React & TypeScript
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
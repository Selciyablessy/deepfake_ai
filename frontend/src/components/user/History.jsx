import React, { useEffect, useState } from "react";
import axiosInstance from "../../axios/axiosInstance";
import { useNavigate } from "react-router-dom";

function History() {
  const navigate = useNavigate();

  const [userId, setUserId] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch logged-in user (same as Profile)
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const storedEmail = localStorage.getItem("userEmail");

        if (!storedEmail) {
          alert("Session expired. Please login again.");
          navigate("/login");
          return;
        }

        const response = await axiosInstance.get("/api/users/all");
        const users = response.data;

        const loggedUser = users.find(
          (u) => u.email.toLowerCase() === storedEmail.toLowerCase()
        );

        if (!loggedUser) {
          alert("User not found. Please login again.");
          navigate("/login");
          return;
        }

        setUserId(loggedUser.id);
        fetchHistory(loggedUser.id);
      } catch (error) {
        console.error("User fetch error:", error);
        alert("Error loading user.");
      }
    };

    fetchUser();
  }, [navigate]);

  // 🔹 Fetch detection history from backend
  const fetchHistory = async (id) => {
    try {
      const response = await axiosInstance.get(
        `/api/deepfake/history/${id}`
      );
      setHistory(response.data);
    } catch (error) {
      console.error("History fetch error:", error);
      alert("Failed to load history.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <div
          style={styles.logoBox}
          onClick={() => navigate("/dashboard")}
        >
          <svg
            width="26"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7c3aed"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          <span style={styles.logo}>DeepShield</span>
        </div>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        <h1 style={styles.title}>Detection History</h1>
        <p style={styles.subtitle}>
          Complete record of all deepfake analysis performed in the system
        </p>

        {loading ? (
          <p style={{ color: "#9ca3af" }}>Loading history...</p>
        ) : history.length === 0 ? (
          <p style={{ color: "#9ca3af" }}>No detection records found.</p>
        ) : (
          <div style={styles.table}>
            {/* TABLE HEADER */}
            <div style={styles.tableHeader}>
              <span>File Name</span>
              <span>Status</span>
              <span>Confidence</span>
              <span>Date</span>
            </div>

            {/* TABLE ROWS */}
            {history.map((item) => (
              <div key={item.id} style={styles.tableRow}>
                <span>{item.fileName}</span>
                <span
                  style={{
                    color: item.status === "Fake" ? "#ef4444" : "#22c55e",
                    fontWeight: "700"
                  }}
                >
                  {item.status}
                </span>
                <span>{item.confidence}%</span>
                <span>
                  {new Date(item.scannedAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #0f172a, #020617)",
    fontFamily: "'Segoe UI', sans-serif",
    color: "#e5e7eb"
  },

  header: {
    height: "70px",
    padding: "0 40px",
    display: "flex",
    alignItems: "center",
    borderBottom: "1px solid #1f2937",
    background: "rgba(2,6,23,0.95)",
    backdropFilter: "blur(6px)"
  },

  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer"
  },

  logo: {
    fontSize: "20px",
    fontWeight: "800",
    color: "#7c3aed",
    letterSpacing: "1px"
  },

  content: {
    padding: "40px 60px"
  },

  title: {
    fontSize: "28px",
    fontWeight: "800",
    color: "#7c3aed",
    marginBottom: "6px"
  },

  subtitle: {
    fontSize: "14px",
    color: "#9ca3af",
    marginBottom: "28px"
  },

  table: {
    width: "100%",
    border: "1px solid #1f2937",
    borderRadius: "14px",
    overflow: "hidden",
    background: "linear-gradient(145deg, #0f172a, #020617)"
  },

  tableHeader: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    padding: "16px 24px",
    fontSize: "13px",
    fontWeight: "700",
    color: "#9ca3af",
    borderBottom: "1px solid #1f2937",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    background: "rgba(15, 23, 42, 0.9)"
  },

  tableRow: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    padding: "16px 24px",
    fontSize: "14px",
    borderBottom: "1px solid #1f2937",
    alignItems: "center"
  }
};

export default History;

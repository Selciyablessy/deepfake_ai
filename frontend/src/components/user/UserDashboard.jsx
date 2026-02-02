import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, Outlet } from "react-router-dom";
import axiosInstance from "../../axios/axiosInstance";

function UserDashboard() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  const navItems = [
    { path: "/upload", label: "Upload Media", icon: "📁" },
    { path: "/casestudy", label: "Learn things", icon: "📋" },
    { path: "/profile", label: "My Profile", icon: "👤" }
  ];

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

        setUser(loggedUser);

      } catch (error) {
        console.error("User fetch error:", error);
        alert("Error loading dashboard.");
      }
    };

    fetchUser();
  }, [navigate]);

  return (
    <div style={styles.page}>
      <motion.header style={styles.header}>
        <div style={styles.leftHeader}>
          <button style={styles.hamburger} onClick={() => setOpen(!open)}>☰</button>

          <div style={styles.logoBox}>
            <svg
              width="25"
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

        <button style={styles.logoutBtnSmall} onClick={handleLogout}>Logout</button>
      </motion.header>

      <div style={styles.body}>
        <AnimatePresence>
          {open && (
            <motion.aside
              style={styles.sidebar}
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.3 }}
            >
              <div>
                {user && (
                  <div style={styles.profileBox}>
                    <div style={styles.avatar}>👤</div>
                    <div>
                      <div style={styles.userName}>{user.name}</div>
                      <div style={styles.userEmail}>{user.email}</div>
                    </div>
                  </div>
                )}

                <nav style={styles.nav}>
                  {navItems.map((item) => (
                    <motion.button
                      key={item.path}
                      style={styles.navItem}
                      whileHover={{
                        scale: 1.05,
                        backgroundColor: "rgba(124,58,237,0.15)",
                        color: "#7c3aed",
                        boxShadow: "0 8px 25px rgba(124,58,237,0.35)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        navigate(item.path);
                        setOpen(false);
                      }}
                    >
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </motion.button>
                  ))}
                </nav>
              </div>

              <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* ===================== MAIN CONTENT ===================== */}
        <main style={styles.content}>

          {/* 🔥 DASHBOARD OVERVIEW */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={styles.dashboardTop}
          >
            <h2 style={styles.dashboardTitle}>AI Media Forensics Dashboard</h2>
            <p style={styles.dashboardSubtitle}>
              Secure platform for verifying the authenticity of images and videos using
              deep learning–based forensic analysis.
            </p>

            <div style={styles.kpiGrid}>
              <div style={styles.kpiCard}>
                <span style={styles.kpiLabel}>Files Analyzed</span>
                <h3 style={styles.kpiValue}>128</h3>
              </div>
              <div style={styles.kpiCard}>
                <span style={styles.kpiLabel}>Manipulated Media</span>
                <h3 style={{ ...styles.kpiValue, color: "#ef4444" }}>46</h3>
              </div>
              <div style={styles.kpiCard}>
                <span style={styles.kpiLabel}>Detection Accuracy</span>
                <h3 style={styles.kpiValue}>92.3%</h3>
              </div>
              <div style={styles.kpiCard}>
                <span style={styles.kpiLabel}>Inference Engine</span>
                <h3 style={{ ...styles.kpiValue, color: "#22c55e" }}>Operational</h3>
              </div>
            </div>
          </motion.div>

          {/* 🔥 INSIGHTS + SYSTEM STATUS */}
          <motion.div
            style={styles.dashboardGrid}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div style={styles.infoCard}>
              <h3 style={styles.cardTitle}>Forensic Analysis Engine</h3>
              <p style={styles.cardText}>
                DeepShield utilizes convolutional neural networks (CNNs) trained on large-scale
                datasets containing both authentic and manipulated media. The system evaluates
                pixel-level inconsistencies, facial landmark distortions, eye-blink irregularities,
                compression artifacts, and lighting mismatches commonly found in deepfake content.
              </p>
              <p style={styles.cardText}>
                During analysis, frames are extracted and processed through multiple detection
                layers. Each layer focuses on different visual characteristics, and the final
                authenticity score is computed using weighted confidence aggregation.
              </p>
              <p style={styles.cardText}>
                This approach allows the platform to detect face-swapping, expression synthesis,
                and AI-generated media that may not be identifiable through manual inspection.
              </p>
            </div>

            <div style={styles.statusCard}>
              <h3 style={styles.cardTitle}>System Health & Security</h3>

              <div style={styles.statusRow}>
                <span>Detection Model</span>
                <span style={styles.statusOk}>CNN-Based Visual Forensics</span>
              </div>

              <div style={styles.statusRow}>
                <span>Inference API</span>
                <span style={styles.statusOk}>Connected</span>
              </div>

              <div style={styles.statusRow}>
                <span>Threat Monitoring Level</span>
                <span style={styles.statusWarn}>Medium</span>
              </div>

              <div style={styles.statusRow}>
                <span>Integrity Verification</span>
                <span style={styles.statusOk}>Enabled</span>
              </div>

              <div style={styles.statusRow}>
                <span>Audit Logging</span>
                <span style={styles.statusOk}>Active</span>
              </div>
            </div>
          </motion.div>

          {/* 🔥 CHILD ROUTES */}
          <div style={{ marginTop: "30px" }}>
            <Outlet />
          </div>

        </main>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #0f172a, #020617)",
    fontFamily: "'Segoe UI', sans-serif",
    color: "#e5e7eb",
    display: "flex",
    flexDirection: "column"
  },
  header: {
    height: "64px",
    padding: "0 24px",
    borderBottom: "1px solid #1f2937",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  leftHeader: {
    display: "flex",
    alignItems: "center",
    gap: "14px"
  },
  hamburger: {
    fontSize: "22px",
    background: "transparent",
    border: "none",
    color: "#7c3aed",
    cursor: "pointer"
  },
  logo: {
    fontSize: "20px",
    fontWeight: "800",
    color: "#7c3aed"
  },
  body: {
    display: "flex",
    flex: 1
  },
  sidebar: {
    width: "240px",
    background: "linear-gradient(145deg, #0f172a, #020617)",
    borderRight: "1px solid #1f2937",
    padding: "30px 20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    position: "absolute",
    top: "64px",
    bottom: 0,
    left: 0,
    zIndex: 10
  },
  profileBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "30px",
    paddingBottom: "16px",
    borderBottom: "1px solid #1f2937"
  },
  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "rgba(124,58,237,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px"
  },
  userName: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#e5e7eb"
  },
  userEmail: {
    fontSize: "12px",
    color: "#9ca3af"
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  navItem: {
    background: "transparent",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    color: "#9ca3af",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    textAlign: "left",
    transition: "all 0.3s"
  },
  logoutBtn: {
    background: "transparent",
    border: "1px solid #7c3aed",
    padding: "10px",
    borderRadius: "10px",
    color: "#7c3aed",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600"
  },
  logoutBtnSmall: {
    background: "transparent",
    border: "1px solid #7c3aed",
    padding: "8px 16px",
    borderRadius: "8px",
    color: "#7c3aed",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600"
  },
  content: {
    flex: 1,
    padding: "40px"
  },
  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },

  /* 🔥 DASHBOARD ADDITIONS */
  dashboardTop: { marginBottom: "30px" },
  dashboardTitle: { fontSize: "26px", fontWeight: "800", color: "#7c3aed", marginBottom: "6px" },
  dashboardSubtitle: { fontSize: "14px", color: "#9ca3af", marginBottom: "22px" },

  kpiGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "18px" },
  kpiCard: {
    background: "linear-gradient(145deg, #0f172a, #020617)",
    border: "1px solid #1f2937",
    borderRadius: "14px",
    padding: "18px",
    textAlign: "center"
  },
  kpiLabel: { fontSize: "12px", color: "#9ca3af" },
  kpiValue: { fontSize: "22px", fontWeight: "800", marginTop: "6px" },

  dashboardGrid: { display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "22px" },

  infoCard: {
    background: "linear-gradient(145deg, #0f172a, #020617)",
    border: "1px solid #1f2937",
    borderRadius: "14px",
    padding: "22px"
  },
  statusCard: {
    background: "linear-gradient(145deg, #0f172a, #020617)",
    border: "1px solid #1f2937",
    borderRadius: "14px",
    padding: "22px"
  },

  cardTitle: { fontSize: "16px", fontWeight: "700", color: "#7c3aed", marginBottom: "10px" },
  cardText: { fontSize: "14px", color: "#d1d5db", lineHeight: "1.6", marginBottom: "10px" },

  statusRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "14px",
    padding: "6px 0",
    borderBottom: "1px solid #1f2937"
  },
  statusOk: { color: "#22c55e", fontWeight: "600" },
  statusWarn: { color: "#f59e0b", fontWeight: "600" }
};

export default UserDashboard;

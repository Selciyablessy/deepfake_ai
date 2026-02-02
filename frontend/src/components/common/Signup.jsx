import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axios/axiosInstance";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogoClick = () => {
    navigate("/");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await axiosInstance.post("/api/auth/signup", {
        name: form.name,
        email: form.email,
        password: form.password
      });

      alert("Account created successfully! ✅");
      navigate("/login");

    } catch (err) {
      console.error(err);
      setError(err.response?.data || "Signup failed ❌");
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER WITH CLICKABLE LOGO & CLOSE BUTTON */}
      <motion.div
        style={styles.header}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div 
          style={styles.logoBox}
          onClick={handleLogoClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleLogoClick();
            }
          }}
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
        
        {/* CLOSE BUTTON */}
        
      </motion.div>

      {/* SIGNUP CARD */}
      <motion.div
        style={styles.card}
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 style={styles.title}>Create Your Account</h2>
        <p style={styles.subtitle}>
          Join DeepShield to start detecting deepfakes with AI
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <motion.input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
            required
            whileFocus={{ scale: 1.02 }}
          />

          <motion.input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
            required
            whileFocus={{ scale: 1.02 }}
          />

          <motion.input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
            required
            whileFocus={{ scale: 1.02 }}
          />

          <motion.input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            style={styles.input}
            required
            whileFocus={{ scale: 1.02 }}
          />

          {error && (
            <p style={{ color: "red", fontSize: "13px" }}>{error}</p>
          )}

          <motion.button
            type="submit"
            style={styles.signupBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Sign Up
          </motion.button>
        </form>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
}

/* ===== STYLES (UPDATED) ===== */
const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#0b0f1a",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', sans-serif",
    color: "#e5e7eb",
    padding: "20px",
    position: "relative"
  },

  header: {
    position: "absolute",
    top: 30,
    left: 40,
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },

  // CLICKABLE LOGO BOX
  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
    padding: "8px",
    borderRadius: "8px",
    transition: "all 0.2s ease",
    ":hover": {
      background: "rgba(124, 58, 237, 0.1)"
    }
  },

  logo: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#7c3aed",
    letterSpacing: "1px"
  },

  closeBtn: {
    background: "rgba(31, 41, 55, 0.6)",
    border: "1px solid #374151",
    color: "#9ca3af",
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "20px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease"
  },

  card: {
    background: "linear-gradient(145deg, #0f172a, #020617)",
    padding: "40px 36px",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "420px",
    border: "1px solid #1f2937",
    boxShadow: "0 0 60px rgba(124,58,237,0.2)",
    textAlign: "center"
  },

  title: {
    fontSize: "28px",
    fontWeight: "800",
    marginBottom: "8px"
  },

  subtitle: {
    fontSize: "14px",
    color: "#9ca3af",
    marginBottom: "28px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },

  input: {
    padding: "12px 14px",
    borderRadius: "8px",
    border: "1px solid #1f2937",
    backgroundColor: "#020617",
    color: "#e5e7eb",
    fontSize: "14px",
    outline: "none"
  },

  signupBtn: {
    marginTop: "10px",
    padding: "12px",
    background: "#7c3aed",
    border: "none",
    borderRadius: "8px",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer"
  },

  footerText: {
    marginTop: "18px",
    fontSize: "13px",
    color: "#9ca3af"
  },

  link: {
    color: "#7c3aed",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default Signup;

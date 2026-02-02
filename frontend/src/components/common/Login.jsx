import React, { useState } from "react";
import { motion } from "framer-motion";
import axiosInstance from "../../axios/axiosInstance";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axiosInstance.post("/api/auth/login", {
        email: email,
        password: password,
      });

      // ✅ Save JWT token
      localStorage.setItem("token", response.data.token);

      // ✅ Save logged-in user email (needed for profile/dashboard)
      localStorage.setItem("userEmail", email);

      alert("Login successful ✅");
      window.location.href = "/dashboard";

    } catch (err) {
      console.error(err);
      setError("Invalid email or password ❌");
    }
  };

  return (
    <div style={styles.page}>
      {/* BACKGROUND GLOW */}
      <div style={styles.bgGlow}></div>

      <motion.div 
        style={styles.card}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* CLOSE BUTTON */}
        <motion.button
          style={styles.closeBtn}
          onClick={() => window.location.href = "/"}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          ×
        </motion.button>

        {/* LOGO */}
        <div style={styles.logoBox}>
          <svg
            width="28"
            height="24"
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
          <h1 style={styles.logo}>DeepShield</h1>
        </div>

        <p style={styles.subtitle}>
          Secure access to your AI Deepfake Detection Platform
        </p>

        {/* FORM */}
        <form style={styles.form} onSubmit={handleLogin}>
          <motion.input
            type="email"
            placeholder="Email address"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            whileFocus={{ scale: 1.02 }}
            required
          />

          <motion.input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            whileFocus={{ scale: 1.02 }}
            required
          />

          {error && (
            <p style={{ color: "red", fontSize: "13px" }}>{error}</p>
          )}

          <motion.button
            type="submit"
            style={styles.loginBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button>
        </form>

        <div style={styles.links}>
          <span style={styles.link} onClick={() => window.location.href = "/signup"}>
            Create Account
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ===== STYLES (UPDATED) ===== */
const styles = {
  page: {
    height: "100vh",
    background: "radial-gradient(circle at top, #0f172a, #020617)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', sans-serif",
    color: "#e5e7eb",
    position: "relative",
    overflow: "hidden"
  },

  bgGlow: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "radial-gradient(circle, rgba(124,58,237,0.25), transparent 70%)",
    top: "-100px",
    left: "50%",
    transform: "translateX(-50%)",
    filter: "blur(60px)"
  },

  card: {
    width: "380px",
    padding: "40px 40px 30px",
    borderRadius: "20px",
    background: "linear-gradient(145deg, #0f172a, #020617)",
    border: "1px solid #1f2937",
    boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
    textAlign: "center",
    position: "relative",
    zIndex: 2
  },

  // NEW CLOSE BUTTON STYLE
  closeBtn: {
    position: "absolute",
    top: "20px",
    right: "20px",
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

  logoBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "10px"
  },

  logo: {
    fontSize: "22px",
    fontWeight: "800",
    letterSpacing: "1px",
    color: "#7c3aed"
  },

  subtitle: {
    fontSize: "14px",
    color: "#9ca3af",
    marginBottom: "30px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },

  input: {
    background: "#020617",
    border: "1px solid #1f2937",
    padding: "12px 14px",
    borderRadius: "10px",
    color: "#e5e7eb",
    fontSize: "14px",
    outline: "none"
  },

  loginBtn: {
    marginTop: "10px",
    background: "#7c3aed",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 10px 30px rgba(124,58,237,0.35)"
  },

  links: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
    fontSize: "13px",
    color: "#9ca3af"
  },

  link: {
    cursor: "pointer",
    transition: "color 0.2s",
  }
};

export default Login;

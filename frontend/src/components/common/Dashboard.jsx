import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div style={styles.page}>
      {/* NAVBAR */}
      <motion.header 
        style={styles.navbar}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div style={styles.navInner}>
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

          <div style={styles.navLinks}>
            <span style={styles.link}>Platform</span>
            <span style={styles.link}>API</span>
            <span style={styles.link}>Threat Reports</span>
          </div>

          <div style={styles.navActions}>
            <motion.button
              style={styles.loginBtn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/login")}
            >
              Login
            </motion.button>

            <motion.button
              style={styles.signupBtn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* HERO */}
      <section style={styles.hero}>
        <motion.div 
          style={styles.heroContent}
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 style={styles.heroTitle}>AI-Powered Deepfake Detection</h1>
          <p style={styles.heroText}>
            Analyze images, videos, and audio using advanced machine learning models.
            Detect digital manipulation with speed, accuracy, and security.
          </p>

          <div style={styles.heroButtons}>
            <motion.button
              style={styles.primaryBtn}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/signup")}
            >
              Start Detection
            </motion.button>

            <motion.button
              style={styles.secondaryBtn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowDemo(true)}
            >
              View Demo
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          style={styles.heroVisual}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.div 
            style={styles.glowCard}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <p style={styles.glowTitle}>Threat Scan</p>
            <p style={styles.glowText}>Deepfake Probability</p>
            <h2 style={styles.glowValue}>87%</h2>
            <div style={styles.glowBar}>
              <motion.div 
                style={styles.glowFill}
                initial={{ width: 0 }}
                animate={{ width: "87%" }}
                transition={{ duration: 1.5 }}
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* DEMO MODAL */}
      {showDemo && (
        <motion.div
          style={styles.demoOverlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowDemo(false)}
        >
          <motion.div
            style={styles.demoModal}
            initial={{ scale: 0.7, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.7, opacity: 0, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={styles.demoHeader}>
              <h3 style={styles.demoTitle}>DeepShield Demo</h3>
              <motion.button
                style={styles.closeBtn}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowDemo(false)}
              >
                ×
              </motion.button>
            </div>
            
            <motion.div style={styles.demoVideoContainer}>
              <div style={styles.demoVideo}>
                {/* 3-Second Demo Animation */}
                <motion.div
                  style={styles.uploadArea}
                  initial={{ scale: 1 }}
                  animate={{
                    scale: [1, 1.02, 1],
                    rotate: [0, 2, -2, 0]
                  }}
                  transition={{
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  <motion.div
                    style={styles.videoUpload}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ 
                      scale: 1, 
                      opacity: 1,
                      y: [-20, 0]
                    }}
                    transition={{ 
                      delay: 0.3, 
                      duration: 0.8,
                      repeat: Infinity,
                      repeatDelay: 2.5
                    }}
                  >
                    <div style={styles.videoThumbnail} />
                    <div style={styles.uploadIcon} />
                  </motion.div>
                  
                  <motion.div
                    style={styles.progressBar}
                    initial={{ width: 0 }}
                    animate={{ width: "85%" }}
                    transition={{ 
                      delay: 1.2, 
                      duration: 1.2,
                      ease: "easeInOut"
                    }}
                  >
                    <motion.div
                      style={styles.progressFill}
                      animate={{ 
                        width: ["0%", "85%", "100%"],
                        backgroundColor: ["#7c3aed", "#7c3aed", "#ec4899"]
                      }}
                      transition={{ 
                        times: [0, 0.8, 1],
                        duration: 1.2,
                        delay: 1.2
                      }}
                    />
                  </motion.div>
                  
                  <motion.div
                    style={styles.resultCard}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2.6, duration: 0.4 }}
                  >
                    <div style={styles.resultIcon} />
                    <div style={styles.resultText}>
                      <span style={styles.resultLabel}>Real</span>
                      <span style={styles.resultScore}>94% Confidence</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
            
            <div style={styles.demoFooter}>
              <p style={styles.demoDesc}>
                Upload your media → AI Analysis → Instant Results
              </p>
              <motion.button
                style={styles.demoStartBtn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowDemo(false);
                  navigate("/signup");
                }}
              >
                Try It Now
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* STATS */}
      <section style={styles.stats}>
        {["5M+", "98.7%", "0.8s", "2.4K"].map((item, index) => (
          <motion.div
            key={index}
            style={styles.statCard}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ scale: 1.05 }}
          >
            <h2>{item}</h2>
            <p>
              {index === 0 && "Files Analyzed"}
              {index === 1 && "Detection Accuracy"}
              {index === 2 && "Avg Processing Time"}
              {index === 3 && "Threats Identified"}
            </p>
          </motion.div>
        ))}
      </section>

      {/* FEATURES */}
      <section style={styles.features}>
        <motion.h2 
          style={styles.sectionTitle}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Why DeepShield?
        </motion.h2>

        <div style={styles.featureGrid}>
          {["Face Forensics", "Audio Verification", "Video Analysis"].map((title, index) => (
            <motion.div
              key={index}
              style={styles.featureCard}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <h3>{title}</h3>
              <p>
                {index === 0 && "Detect facial manipulation, blending artifacts, and GAN traces."}
                {index === 1 && "Identify voice cloning, pitch distortion, and lip-sync mismatches."}
                {index === 2 && "Frame-by-frame analysis for lighting, motion, and temporal anomalies."}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <motion.section 
        style={styles.cta}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h2>Secure Your Media with AI</h2>
        <p>Protect against misinformation, identity fraud, and digital tampering.</p>

        <motion.button
          style={styles.primaryBtn}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/signup")}
        >
          Start Now
        </motion.button>
      </motion.section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © 2026 DeepShield. AI-Based Deepfake Detection Platform.
      </footer>
    </div>
  );
}

/* ===== STYLES (UPDATED) ===== */
const styles = {
  page: {
    fontFamily: "'Segoe UI', sans-serif",
    backgroundColor: "#0b0f1a",
    color: "#e5e7eb",
    minHeight: "100vh"
  },
  // ... all existing navbar/hero/stats/feature styles remain the same ...
  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "3px"
  },
  navbar: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(11,15,26,0.9)",
    backdropFilter: "blur(8px)",
    borderBottom: "1px solid #1f2937"
  },
  navInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "18px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  logo: {
    fontSize: "20px",
    fontWeight: "700",
    letterSpacing: "1px",
    color: "#7c3aed"
  },
  navLinks: { display: "flex", gap: "20px" },
  link: { cursor: "pointer", fontSize: "14px", color: "#cbd5f5" },
  navActions: { display: "flex", gap: "12px" },
  loginBtn: {
    background: "transparent",
    border: "1px solid #7c3aed",
    color: "#7c3aed",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  signupBtn: {
    background: "#7c3aed",
    border: "none",
    color: "#ffffff",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  hero: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "100px 40px 80px",
    display: "flex",
    gap: "60px",
    alignItems: "center"
  },
  heroContent: { flex: 1 },
  heroTitle: {
    fontSize: "44px",
    fontWeight: "800",
    lineHeight: "1.2",
    marginBottom: "20px"
  },
  heroText: {
    fontSize: "16px",
    color: "#9ca3af",
    maxWidth: "420px",
    marginBottom: "28px",
    lineHeight: "1.6"
  },
  heroButtons: { 
    display: "flex", 
    gap: "14px",
    marginTop: "8px" 
  },
  primaryBtn: {
    background: "#7c3aed",
    border: "none",
    color: "#ffffff",
    padding: "12px 22px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },
  secondaryBtn: {
    background: "transparent",
    border: "1px solid #374151",
    color: "#e5e7eb",
    padding: "12px 22px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  heroVisual: { flex: 1, display: "flex", justifyContent: "center" },
  glowCard: {
    width: "300px",
    padding: "30px",
    borderRadius: "16px",
    background: "linear-gradient(145deg, #0f172a, #020617)",
    border: "1px solid #1f2937",
    boxShadow: "0 0 40px rgba(124,58,237,0.25)"
  },
  glowTitle: { fontSize: "14px", color: "#9ca3af" },
  glowText: { fontSize: "12px", color: "#6b7280", marginBottom: "6px" },
  glowValue: { fontSize: "42px", color: "#ec4899", fontWeight: "700", marginBottom: "10px" },
  glowBar: { width: "100%", height: "6px", background: "#1f2937", borderRadius: "3px" },
  glowFill: {
    height: "100%",
    background: "linear-gradient(90deg, #7c3aed, #ec4899)",
    borderRadius: "3px"
  },
  stats: {
    maxWidth: "1200px",
    margin: "0 auto 80px",
    padding: "0 40px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px"
  },
  statCard: {
    background: "#020617",
    border: "1px solid #1f2937",
    borderRadius: "12px",
    padding: "24px",
    textAlign: "center"
  },
  features: {
    maxWidth: "1200px",
    margin: "0 auto 100px",
    padding: "0 40px"
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "40px"
  },
  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px"
  },
  featureCard: {
    background: "#020617",
    border: "1px solid #1f2937",
    borderRadius: "12px",
    padding: "28px",
    textAlign: "center"
  },
  cta: {
    textAlign: "center",
    padding: "80px 40px",
    background: "linear-gradient(135deg, #0f172a, #020617)"
  },
  footer: {
    textAlign: "center",
    padding: "20px",
    fontSize: "14px",
    color: "#6b7280",
    borderTop: "1px solid #1f2937"
  },
  // NEW DEMO STYLES
  demoOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(11,15,26,0.95)",
    backdropFilter: "blur(8px)",
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px"
  },
  demoModal: {
    background: "linear-gradient(145deg, #0f172a, #020617)",
    borderRadius: "20px",
    border: "1px solid #1f2937",
    maxWidth: "500px",
    width: "100%",
    maxHeight: "90vh",
    overflow: "hidden",
    boxShadow: "0 25px 50px rgba(0,0,0,0.5)"
  },
  demoHeader: {
    padding: "24px 24px 0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  demoTitle: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "700",
    color: "#e5e7eb"
  },
  closeBtn: {
    background: "none",
    border: "none",
    fontSize: "24px",
    color: "#9ca3af",
    cursor: "pointer",
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "&:hover": {
      background: "#1f2937"
    }
  },
  demoVideoContainer: {
    padding: "24px",
    display: "flex",
    justifyContent: "center"
  },
  demoVideo: {
    width: "100%",
    maxWidth: "400px"
  },
  uploadArea: {
    width: "100%",
    height: "300px",
    background: "linear-gradient(145deg, #020617, #0f172a)",
    border: "2px dashed #374151",
    borderRadius: "16px",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden"
  },
  videoUpload: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    marginBottom: "20px"
  },
  videoThumbnail: {
    width: "120px",
    height: "68px",
    background: "linear-gradient(45deg, #7c3aed, #ec4899)",
    borderRadius: "8px",
    position: "relative",
    overflow: "hidden"
  },
  uploadIcon: {
    width: "40px",
    height: "40px",
    background: "#7c3aed",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(124,58,237,0.4)"
  },
  progressBar: {
    width: "100%",
    height: "8px",
    background: "#1f2937",
    borderRadius: "4px",
    overflow: "hidden",
    marginBottom: "20px"
  },
  progressFill: {
    height: "100%",
    background: "#7c3aed",
    borderRadius: "4px"
  },
  resultCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "rgba(236, 72, 153, 0.1)",
    padding: "12px 20px",
    borderRadius: "12px",
    border: "1px solid rgba(236, 72, 153, 0.3)"
  },
  resultIcon: {
    width: "32px",
    height: "32px",
    background: "#10b981",
    borderRadius: "50%",
    position: "relative"
  },
  resultText: {
    display: "flex",
    flexDirection: "column"
  },
  resultLabel: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#10b981"
  },
  resultScore: {
    fontSize: "12px",
    color: "#9ca3af"
  },
  demoFooter: {
    padding: "0 24px 24px",
    textAlign: "center"
  },
  demoDesc: {
    color: "#9ca3af",
    fontSize: "14px",
    marginBottom: "20px"
  },
  demoStartBtn: {
    background: "#7c3aed",
    border: "none",
    color: "#ffffff",
    padding: "12px 24px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "16px"
  }
};

export default Dashboard;

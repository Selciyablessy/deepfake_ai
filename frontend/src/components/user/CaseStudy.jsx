import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function CaseStudy() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <motion.div
        style={styles.header}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div style={styles.logoBox} onClick={() => navigate("/dashboard")}>
          <svg width="26" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
            <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          <span style={styles.logo}>DeepShield Forensics</span>
        </div>
      </motion.div>

      {/* OVERVIEW BAR */}
      <motion.div
        style={styles.overviewStrip}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div>
          <span style={styles.stripLabel}>File</span>
          <p style={styles.stripValue}>Fake_vs_Real.png</p>
        </div>
        <div>
          <span style={styles.stripLabel}>Authenticity</span>
          <p style={{ ...styles.stripValue, color: "#ef4444" }}>Manipulated</p>
        </div>
        <div>
          <span style={styles.stripLabel}>Confidence</span>
          <p style={styles.stripValue}>76.05%</p>
        </div>
        <div>
          <span style={styles.stripLabel}>Detection Model</span>
          <p style={styles.stripValue}>CNN Visual Forensics</p>
        </div>
      </motion.div>

      {/* MAIN GRID */}
      <div style={styles.mainGrid}>

        {/* LEFT PANEL */}
        <motion.div
          style={styles.mediaPanel}
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h3 style={styles.panelTitle}>Media Examination</h3>

          <div style={styles.mediaBox}>
            <img src="/sample-image.png" alt="Analyzed" style={styles.mediaImage} />
          </div>

          <div style={styles.regionBox}>
            <h4 style={styles.subTitle}>Suspicious Regions</h4>
            <ul style={styles.list}>
              <li>Facial texture inconsistencies</li>
              <li>Abnormal eye reflections</li>
              <li>Boundary blending near mouth</li>
              <li>Lighting mismatch with background</li>
            </ul>
          </div>
        </motion.div>

        {/* RIGHT PANEL */}
        <motion.div
          style={styles.resultPanel}
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h3 style={styles.panelTitle}>Forensic Verdict</h3>

          <motion.div
            style={styles.verdictCard}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span style={styles.verdictLabel}>Authenticity Status</span>
            <h2 style={styles.verdictValue}>Likely Deepfake</h2>
            <p style={styles.verdictDesc}>
              The content exhibits strong indicators of AI-based facial manipulation.
            </p>
          </motion.div>

          {/* RISK BAR */}
          <div style={styles.riskCard}>
            <span style={styles.subTitle}>Manipulation Probability</span>
            <div style={styles.riskBar}>
              <motion.div
                style={styles.riskFill}
                initial={{ width: 0 }}
                animate={{ width: "76%" }}
                transition={{ duration: 1 }}
              />
            </div>
            <div style={styles.riskLabels}>
              <span>Low</span>
              <span>High</span>
            </div>
          </div>

          {/* INDICATORS */}
          <div style={styles.indicatorCard}>
            <h4 style={styles.subTitle}>Detection Indicators</h4>
            <div style={styles.indicatorGrid}>
              <motion.div whileHover={{ scale: 1.05 }} style={styles.indicator}>Texture Irregularity</motion.div>
              <motion.div whileHover={{ scale: 1.05 }} style={styles.indicator}>Blink Anomaly</motion.div>
              <motion.div whileHover={{ scale: 1.05 }} style={styles.indicator}>Boundary Artifacts</motion.div>
              <motion.div whileHover={{ scale: 1.05 }} style={styles.indicator}>Lighting Mismatch</motion.div>
            </div>
          </div>

          {/* 📊 AI CONFIDENCE GRAPH (NEW) */}
          <div style={styles.graphCard}>
            <h4 style={styles.subTitle}>CNN Feature Confidence</h4>
            <svg width="100%" height="120">
              <rect x="20" y="30" width="30" height="70" fill="#7c3aed" />
              <rect x="70" y="45" width="30" height="55" fill="#ef4444" />
              <rect x="120" y="40" width="30" height="60" fill="#22c55e" />
              <rect x="170" y="60" width="30" height="40" fill="#f59e0b" />

              <text x="20" y="115" fill="#9ca3af" fontSize="10">Texture</text>
              <text x="70" y="115" fill="#9ca3af" fontSize="10">Blink</text>
              <text x="120" y="115" fill="#9ca3af" fontSize="10">Edges</text>
              <text x="170" y="115" fill="#9ca3af" fontSize="10">Lighting</text>
            </svg>
            <p style={styles.graphText}>
              Each bar represents the model’s confidence in detecting manipulation artifacts
              from different facial features.
            </p>
          </div>
        </motion.div>
      </div>

      {/* TECHNICAL FINDINGS */}
      <motion.div
        style={styles.techSection}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <h3 style={styles.sectionTitle}>Technical Findings</h3>
        <div style={styles.techGrid}>
          <div style={styles.techCard}>
            <h4>Facial Geometry</h4>
            <p>
              Facial landmark alignment deviates from natural human movement patterns, a common
              artifact in GAN-based face synthesis.
            </p>
          </div>
          <div style={styles.techCard}>
            <h4>Pixel Consistency</h4>
            <p>
              Irregular blending detected along facial boundaries, indicating compositing or
              post-generation manipulation.
            </p>
          </div>
          <div style={styles.techCard}>
            <h4>Illumination Modeling</h4>
            <p>
              Light direction on facial features does not correspond with environmental shadows,
              suggesting artificial lighting reconstruction.
            </p>
          </div>
        </div>
      </motion.div>

      {/* 🖼 REAL VS FAKE IMAGE COMPARISON (NEW) */}
      <motion.div
        style={styles.compareSection}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h3 style={styles.sectionTitle}>Visual Comparison</h3>
        <div style={styles.compareGrid}>
          <div style={styles.compareCard}>
            <h4>Authentic Image</h4>
            <img src="/real-face.png" alt="Real" style={styles.compareImage} />
          </div>
          <div style={styles.compareCard}>
            <h4>Manipulated Image</h4>
            <img src="/fake-face.png" alt="Fake" style={styles.compareImage} />
          </div>
        </div>
      </motion.div>

      {/* CONCLUSION */}
      <motion.div
        style={styles.conclusionStrip}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div>
          <h3 style={styles.conclusionTitle}>Final Conclusion</h3>
          <p style={styles.conclusionText}>
            Multi-level visual analysis and confidence scoring classify this media as
            <strong> highly likely to be manipulated</strong>. The findings demonstrate the
            effectiveness of AI-driven forensic analysis in identifying synthetic media.
          </p>
        </div>
        <div style={styles.certificate}>🛡 Verified by DeepShield AI</div>
      </motion.div>
    </div>
  );
}

/* ========================= STYLES ========================= */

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
    background: "rgba(2,6,23,0.95)"
  },

  logoBox: { display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" },
  logo: { fontSize: "20px", fontWeight: "800", color: "#7c3aed" },

  overviewStrip: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    padding: "18px 60px",
    borderBottom: "1px solid #1f2937",
    background: "rgba(15,23,42,0.6)"
  },

  stripLabel: { fontSize: "12px", color: "#9ca3af" },
  stripValue: { fontSize: "14px", fontWeight: "700" },

  mainGrid: {
    padding: "40px 60px",
    display: "grid",
    gridTemplateColumns: "1.3fr 1fr",
    gap: "30px"
  },

  mediaPanel: {
    background: "linear-gradient(145deg, #0f172a, #020617)",
    border: "1px solid #1f2937",
    borderRadius: "16px",
    padding: "22px"
  },

  resultPanel: {
    background: "linear-gradient(145deg, #0f172a, #020617)",
    border: "1px solid #1f2937",
    borderRadius: "16px",
    padding: "22px",
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  panelTitle: { fontSize: "18px", fontWeight: "800", color: "#7c3aed", marginBottom: "8px" },

  mediaBox: { borderRadius: "12px", overflow: "hidden", border: "1px solid #1f2937" },
  mediaImage: { width: "100%", display: "block" },

  regionBox: { marginTop: "14px" },
  subTitle: { fontSize: "14px", color: "#9ca3af", marginBottom: "6px" },
  list: { paddingLeft: "18px", fontSize: "14px", lineHeight: "1.6", color: "#d1d5db" },

  verdictCard: {
    background: "rgba(239,68,68,0.08)",
    border: "1px solid rgba(239,68,68,0.4)",
    borderRadius: "12px",
    padding: "16px"
  },

  verdictLabel: { fontSize: "12px", color: "#fca5a5" },
  verdictValue: { fontSize: "24px", fontWeight: "800", color: "#ef4444", margin: "6px 0" },
  verdictDesc: { fontSize: "14px", color: "#fca5a5" },

  riskCard: { marginTop: "6px" },
  riskBar: { height: "8px", background: "#1f2937", borderRadius: "6px", overflow: "hidden" },
  riskFill: { height: "100%", background: "#ef4444" },
  riskLabels: { display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#9ca3af", marginTop: "4px" },

  indicatorCard: { background: "rgba(15,23,42,0.6)", padding: "14px", borderRadius: "12px", border: "1px solid #1f2937" },
  indicatorGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" },
  indicator: { background: "#020617", padding: "8px", borderRadius: "6px", fontSize: "13px", textAlign: "center", cursor: "pointer" },

  graphCard: {
    background: "rgba(15,23,42,0.6)",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #1f2937"
  },

  graphText: { fontSize: "12px", color: "#9ca3af", marginTop: "6px" },

  techSection: { padding: "0 60px 40px" },
  sectionTitle: { fontSize: "20px", fontWeight: "800", color: "#7c3aed", marginBottom: "14px" },

  techGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" },
  techCard: {
    background: "linear-gradient(145deg, #0f172a, #020617)",
    border: "1px solid #1f2937",
    borderRadius: "14px",
    padding: "18px",
    fontSize: "14px",
    color: "#d1d5db"
  },

  compareSection: { padding: "0 60px 40px" },
  compareGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
  compareCard: {
    background: "linear-gradient(145deg, #0f172a, #020617)",
    border: "1px solid #1f2937",
    borderRadius: "14px",
    padding: "18px",
    textAlign: "center"
  },
  compareImage: { width: "100%", borderRadius: "10px", marginTop: "10px" },

  conclusionStrip: {
    margin: "0 60px 40px",
    padding: "24px",
    borderRadius: "16px",
    border: "1px solid #1f2937",
    background: "linear-gradient(145deg, #0f172a, #020617)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "30px"
  },

  conclusionTitle: { fontSize: "18px", fontWeight: "800", color: "#7c3aed", marginBottom: "6px" },
  conclusionText: { fontSize: "14px", color: "#d1d5db", lineHeight: "1.6" },

  certificate: {
    background: "#7c3aed",
    color: "#fff",
    padding: "14px 20px",
    borderRadius: "12px",
    fontWeight: "700",
    whiteSpace: "nowrap"
  }
};

export default CaseStudy;

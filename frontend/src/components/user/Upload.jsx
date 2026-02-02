import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Upload() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploadType, setUploadType] = useState("image"); // "image" | "video"
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult(null);
    setError(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (!dropped) return;
    setFile(dropped);
    setPreview(URL.createObjectURL(dropped));
    setResult(null);
    setError(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const resetFile = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  // 🔥 SEND TO BACKEND
  const handleAnalyze = async () => {
    if (!file) return;

    setLoading(true);
    setResult(null);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    const endpoint =
      uploadType === "image"
        ? "http://localhost:5000/predict"
        : "http://localhost:5000/predict_video";

    try {
      const response = await axios.post(endpoint, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setResult(response.data);
    } catch (err) {
      console.error("Upload error:", err);
      setError(
        err.response?.data?.error || "Server error. Please try again."
      );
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

      {/* MAIN CONTENT */}
      <div style={styles.content}>
        <div style={styles.section}>
          <div style={styles.headerText}>
            <h2 style={styles.sectionTitle}>Media Authenticity Check</h2>
            <p style={styles.sectionText}>
              Upload an image or video to verify whether it is AI-generated or manipulated.
            </p>
          </div>

          {/* TOGGLE */}
          <div style={styles.toggleRow}>
            <button
              style={{
                ...styles.toggleBtn,
                ...(uploadType === "image" ? styles.activeToggle : {})
              }}
              onClick={() => {
                setUploadType("image");
                resetFile();
              }}
            >
              Image
            </button>

            <button
              style={{
                ...styles.toggleBtn,
                ...(uploadType === "video" ? styles.activeToggle : {})
              }}
              onClick={() => {
                setUploadType("video");
                resetFile();
              }}
            >
              Video
            </button>
          </div>

          {/* UPLOAD BOX */}
          <div
            style={styles.uploadBox}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            {!preview ? (
              <>
                <p style={styles.uploadHint}>
                  Drag & drop your {uploadType} file here or select from your device
                </p>

                <label style={styles.fileLabel}>
                  Choose {uploadType === "image" ? "Image" : "Video"}
                  <input
                    type="file"
                    accept={uploadType === "image" ? "image/*" : "video/*"}
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                </label>

                <p style={styles.fileTypes}>
                  Supported: {uploadType === "image" ? "JPG, PNG" : "MP4, MOV"}
                </p>
              </>
            ) : (
              <div style={styles.previewBox}>
                {/* 🔍 PREVIEW + SCAN + HEATMAP */}
                <div style={styles.previewRow}>
                  {/* ORIGINAL PREVIEW */}
                  <div style={styles.previewWrapper}>
                    {uploadType === "image" ? (
                      <img src={preview} alt="preview" style={styles.previewImage} />
                    ) : (
                      <video src={preview} controls style={styles.previewVideo} />
                    )}

                    {loading && (
                      <div style={styles.scanOverlay}>
                        <div style={styles.scanLine}></div>
                        <p style={styles.scanText}>Scanning Media...</p>
                      </div>
                    )}
                  </div>

                  {/* 🔥 HEATMAP PREVIEW */}
                  {uploadType === "image" && result?.heatmap_url && (
                    <div style={styles.previewWrapper}>
                      <img
                        src={result.heatmap_url}
                        alt="heatmap"
                        style={styles.previewImage}
                      />
                      <p style={styles.heatmapLabel}>AI Attention Heatmap</p>
                    </div>
                  )}
                </div>

                <p style={styles.fileName}>{file.name}</p>

                <button style={styles.secondaryBtn} onClick={resetFile}>
                  Remove File
                </button>
              </div>
            )}
          </div>

          {/* ACTION */}
          <div style={styles.actionRow}>
            <button
              style={{
                ...styles.primaryBtn,
                opacity: file && !loading ? 1 : 0.5,
                cursor: file && !loading ? "pointer" : "not-allowed"
              }}
              disabled={!file || loading}
              onClick={handleAnalyze}
            >
              {loading
                ? "Analyzing..."
                : `Analyze ${uploadType === "image" ? "Image" : "Video"}`}
            </button>
          </div>

          {/* ERROR */}
          {error && <p style={styles.errorText}>⚠ {error}</p>}

          {/* RESULT */}
          {result && (
            <div style={styles.resultCard}>
              <h3 style={styles.resultTitle}>Analysis Result</h3>

              <div style={styles.resultRow}>
                <span>Status:</span>
                <strong
                  style={{
                    color: result.result === "Fake" ? "#ef4444" : "#22c55e"
                  }}
                >
                  {result.result}
                </strong>
              </div>

              <div style={styles.resultRow}>
                <span>Confidence:</span>
                <strong>{result.confidence}%</strong>
              </div>

              {result.trust_level && (
                <div style={styles.resultRow}>
                  <span>Trust Level:</span>
                  <strong>{result.trust_level}</strong>
                </div>
              )}

              {result.reason && (
                <div style={styles.resultReason}>
                  <span>Reason:</span>
                  <p>{result.reason}</p>
                </div>
              )}

              {result.frames_analyzed && (
                <div style={styles.resultRow}>
                  <span>Frames Analyzed:</span>
                  <strong>{result.frames_analyzed}</strong>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 🔧 KEYFRAME FOR SCAN ANIMATION */}
      <style>
        {`
        @keyframes scanMove {
          0% { top: 0%; }
          100% { top: 100%; }
        }
      `}
      </style>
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
    minHeight: "calc(100vh - 70px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px"
  },

  section: {
    width: "100%",
    maxWidth: "900px",
    background: "linear-gradient(145deg, #0f172a, #020617)",
    padding: "40px",
    borderRadius: "18px",
    border: "1px solid #1f2937",
    boxShadow: "0 20px 60px rgba(124,58,237,0.15)"
  },

  headerText: { marginBottom: "24px" },

  sectionTitle: {
    fontSize: "26px",
    fontWeight: "800",
    color: "#7c3aed",
    marginBottom: "6px"
  },

  sectionText: {
    fontSize: "14px",
    color: "#9ca3af",
    lineHeight: "1.6"
  },

  toggleRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "24px"
  },

  toggleBtn: {
    flex: 1,
    background: "transparent",
    border: "1px solid #1f2937",
    padding: "10px",
    borderRadius: "10px",
    color: "#9ca3af",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer"
  },

  activeToggle: {
    background: "#7c3aed",
    color: "#ffffff",
    border: "1px solid #7c3aed",
    boxShadow: "0 0 15px rgba(124,58,237,0.4)"
  },

  uploadBox: {
    border: "2px dashed #7c3aed",
    padding: "50px 30px",
    borderRadius: "16px",
    textAlign: "center",
    background: "rgba(124,58,237,0.03)",
    marginBottom: "30px"
  },

  uploadHint: {
    marginBottom: "18px",
    fontSize: "15px",
    color: "#c7d2fe"
  },

  fileLabel: {
    display: "inline-block",
    background: "#7c3aed",
    padding: "12px 22px",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer"
  },

  fileTypes: {
    marginTop: "12px",
    fontSize: "12px",
    color: "#9ca3af"
  },

  previewBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "14px"
  },

  previewRow: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center"
  },

  previewWrapper: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },

  previewImage: {
    maxWidth: "300px",
    maxHeight: "300px",
    borderRadius: "12px",
    border: "1px solid #1f2937"
  },

  previewVideo: {
    maxWidth: "300px",
    maxHeight: "300px",
    borderRadius: "12px",
    border: "1px solid #1f2937"
  },

  heatmapLabel: {
    marginTop: "8px",
    fontSize: "12px",
    color: "#c7d2fe"
  },

  scanOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(2,6,23,0.6)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    zIndex: 10
  },

  scanLine: {
    position: "absolute",
    top: 0,
    width: "100%",
    height: "3px",
    background: "linear-gradient(90deg, transparent, #7c3aed, transparent)",
    animation: "scanMove 1.5s linear infinite"
  },

  scanText: {
    marginTop: "20px",
    color: "#c7d2fe",
    fontSize: "14px",
    letterSpacing: "1px"
  },

  fileName: {
    fontSize: "13px",
    color: "#9ca3af"
  },

  actionRow: {
    display: "flex",
    justifyContent: "flex-end"
  },

  primaryBtn: {
    background: "#7c3aed",
    border: "none",
    padding: "12px 26px",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "600"
  },

  secondaryBtn: {
    background: "transparent",
    border: "1px solid #7c3aed",
    padding: "8px 18px",
    borderRadius: "10px",
    color: "#7c3aed",
    fontSize: "13px",
    cursor: "pointer"
  },

  resultCard: {
    marginTop: "30px",
    padding: "24px",
    borderRadius: "14px",
    background: "rgba(124,58,237,0.05)",
    border: "1px solid #1f2937"
  },

  resultTitle: {
    marginBottom: "14px",
    color: "#7c3aed",
    fontWeight: "700"
  },

  resultRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "14px",
    marginBottom: "8px"
  },

  resultReason: {
    marginTop: "10px",
    fontSize: "13px",
    color: "#9ca3af"
  },

  errorText: {
    marginTop: "16px",
    color: "#ef4444",
    fontSize: "14px"
  }
};

export default Upload;

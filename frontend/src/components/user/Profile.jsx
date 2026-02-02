import React, { useState, useEffect } from "react";
import axiosInstance from "../../axios/axiosInstance";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [userId, setUserId] = useState(null);

  const [originalData, setOriginalData] = useState({
    name: "",
    email: ""
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [isChanged, setIsChanged] = useState(false);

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

        setOriginalData({
          name: loggedUser.name,
          email: loggedUser.email
        });

        setName(loggedUser.name);
        setEmail(loggedUser.email);
      } catch (error) {
        console.error("Profile fetch error:", error);
        alert("Error loading profile.");
      }
    };

    fetchUser();
  }, [navigate]);

  useEffect(() => {
    if (name !== originalData.name || password !== "") {
      setIsChanged(true);
    } else {
      setIsChanged(false);
    }
  }, [name, password, originalData]);

  const handleSave = async () => {
    if (!isChanged) return;

    try {
      await axiosInstance.put(`/api/users/update/${userId}`, {
        name: name,
        password: password
      });

      alert("Profile updated successfully!");
      setIsEditing(false);
      setPassword("");
      setOriginalData({ name: name, email: email });
    } catch (error) {
      console.error("Update error:", error);
      alert("Failed to update profile.");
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

      {/* PROFILE CARD */}
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>My Profile</h2>
          <p style={styles.sectionText}>
            Manage your account details securely.
          </p>

          <div style={styles.profileBox}>
            <div style={styles.profileField}>
              <label>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ ...styles.input, ...(isEditing ? {} : styles.readonly) }}
                readOnly={!isEditing}
              />
            </div>

            <div style={styles.profileField}>
              <label>Email</label>
              <input
                type="email"
                value={email}
                style={{ ...styles.input, ...styles.readonly }}
                readOnly
              />
            </div>

            <div style={styles.profileField}>
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ ...styles.input, ...(isEditing ? {} : styles.readonly) }}
                readOnly={!isEditing}
              />
            </div>

            <div style={styles.actionRow}>
              <button
                style={styles.editBtn}
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </button>

              <button
                style={styles.saveBtn}
                onClick={handleSave}
                disabled={!isChanged || !isEditing}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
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

  container: {
  maxWidth: "900px",
  margin: "20px auto",
  padding: "0 24px",
  display: "flex",
  justifyContent: "center"
},


 card: {
  background: "linear-gradient(145deg, #0f172a, #020617)",
  padding: "40px",
  borderRadius: "18px",
  border: "1px solid #1f2937",
  width: "100%",
  maxWidth: "700px",
  boxShadow: "0 20px 60px rgba(124,58,237,0.15)"
},


  sectionTitle: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#7c3aed",
    marginBottom: "10px"
  },

  sectionText: {
    fontSize: "14px",
    color: "#9ca3af",
    marginBottom: "28px"
  },

  profileBox: {
    display: "flex",
    flexDirection: "column",
    gap: "18px"
  },

  profileField: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    fontSize: "13px"
  },

  input: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #1f2937",
    background: "#020617",
    color: "#e5e7eb",
    outline: "none"
  },

  readonly: {
    background: "#020617",
    color: "#9ca3af",
    cursor: "not-allowed"
  },

  actionRow: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "12px"
  },

  editBtn: {
    background: "transparent",
    border: "1px solid #7c3aed",
    padding: "10px 18px",
    borderRadius: "8px",
    color: "#7c3aed",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer"
  },

  saveBtn: {
    background: "#7c3aed",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer"
  }
};

export default Profile;

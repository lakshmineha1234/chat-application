import React from "react";
import { useNavigate } from "react-router-dom";

function StudentDashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("role");
        alert("Logged out successfully!");
        navigate("/");
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.dashboardCard}>
                <h1 style={styles.title}>Welcome Student 👋</h1>
                <p style={styles.subtitle}>Explore, Learn, Connect & Grow.</p>

                <div style={styles.buttonGrid}>
                    <button style={styles.actionBtn}>My Profile</button>
                    <button style={styles.actionBtn}>My Mentors</button>

                    {/* ✅ CHAT FEATURE */}
                    <button
                        style={styles.actionBtn}
                        onClick={() => navigate("/chat")}
                    >
                        Messages 💬
                    </button>

                    {/* ✅ Learning Resources placeholder */}
                    <button style={styles.actionBtn}>Learning Resources 📘</button>

                    {/* ✅ About Page */}
                    <button
                        style={styles.actionBtn}
                        onClick={() => navigate("/about")}
                    >
                        About Us ℹ️
                    </button>

                    {/* ✅ Contact Page */}
                    <button
                        style={styles.actionBtn}
                        onClick={() => navigate("/contact")}
                    >
                        Contact Us 📞
                    </button>
                </div>

                <button style={styles.logoutBtn} onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </div>
    );
}

const styles = {
    pageContainer: {
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg, #FBE0C3, #FFBB98)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', sans-serif",
    },
    dashboardCard: {
        background: "rgba(255, 255, 255, 0.6)",
        padding: "2.5rem 3rem",
        borderRadius: "18px",
        width: "480px",
        textAlign: "center",
        boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
    },
    title: {
        fontSize: "2rem",
        marginBottom: "0.5rem",
        color: "#E86A33",
        fontWeight: "700",
    },
    subtitle: {
        fontSize: "1.1rem",
        marginBottom: "2rem",
        color: "#444",
    },
    buttonGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "1rem",
        marginBottom: "2rem",
    },
    actionBtn: {
        background: "#FBE0C3",
        border: "none",
        borderRadius: "10px",
        padding: "0.9rem",
        fontWeight: "bold",
        color: "#333",
        cursor: "pointer",
        transition: "0.3s",
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
    },
    logoutBtn: {
        background: "#E85A4F",
        border: "none",
        borderRadius: "8px",
        padding: "0.8rem 1.6rem",
        fontWeight: "bold",
        color: "#fff",
        cursor: "pointer",
        transition: "0.3s ease",
    },
};

export default StudentDashboard;

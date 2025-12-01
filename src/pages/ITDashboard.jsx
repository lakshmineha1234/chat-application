import React from "react";
import { useNavigate } from "react-router-dom";

function ITDashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("role");
        alert("Logged out successfully!");
        navigate("/");
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.card}>
                <h1 style={styles.title}>IT Professional Dashboard 👨‍💻</h1>
                <p style={styles.subtitle}>
                    Guide Students • Share Knowledge • Support the Community.
                </p>

                <div style={styles.buttonGrid}>
                    <button style={styles.btn}>Student Requests 📩</button>

                    {/* ✅ Open Chat */}
                    <button
                        style={styles.btn}
                        onClick={() => navigate("/chat")}
                    >
                        Messages 💬
                    </button>

                    <button style={styles.btn}>Update Profile ✏️</button>

                    {/* ✅ About Page */}
                    <button
                        style={styles.btn}
                        onClick={() => navigate("/about")}
                    >
                        About Us ℹ️
                    </button>

                    {/* ✅ Contact Page */}
                    <button
                        style={styles.btn}
                        onClick={() => navigate("/contact")}
                    >
                        Contact Us 📞
                    </button>
                </div>

                <button onClick={handleLogout} style={styles.logoutBtn}>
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
    card: {
        background: "rgba(255, 255, 255, 0.65)",
        padding: "2.5rem 3rem",
        borderRadius: "18px",
        width: "480px",
        textAlign: "center",
        boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
    },
    title: {
        fontSize: "2rem",
        marginBottom: "0.5rem",
        color: "#E86A33",
        fontWeight: 700,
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
    btn: {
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

export default ITDashboard;

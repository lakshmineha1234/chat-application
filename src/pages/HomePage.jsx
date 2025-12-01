import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
    const navigate = useNavigate();
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setAnimate(true);
    }, []);

    const handleContact = () => {
        const role = localStorage.getItem("role") || "student";
        navigate(`/contact?role=${role}`);
    };

    // ✅ Updated: Navigate to AboutPage instead of alert
    const handleAbout = () => {
        navigate("/about");
    };

    return (
        <div style={styles.pageContainer}>
            {/* Header */}
            <div style={styles.header}>
                <button style={styles.headerBtn} onClick={() => navigate("/login")}>
                    Login
                </button>
                <button style={styles.headerBtn} onClick={() => navigate("/register")}>
                    Register
                </button>
            </div>

            {/* Center content */}
            <div
                style={{
                    ...styles.centerContent,
                    opacity: animate ? 1 : 0,
                    transform: animate ? "translateY(0)" : "translateY(30px)",
                    transition: "all 0.8s ease",
                }}
            >
                <h1 style={styles.title}>Welcome to TechConnect</h1>
                <p style={styles.subtitle}>
                    Connect with IT professionals, students, and mentors effortlessly!
                </p>

                {/* Buttons under title */}
                <div style={styles.optionButtons}>
                    <button style={styles.optionBtn} onClick={handleContact}>
                        Contact Us
                    </button>
                    <button style={styles.optionBtn} onClick={handleAbout}>
                        About Us
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    pageContainer: {
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg, #FBE0C3, #FFBB98)",
        color: "#333",
        fontFamily: "'Poppins', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },
    header: {
        position: "absolute",
        top: "20px",
        right: "30px",
        display: "flex",
        gap: "1rem",
    },
    headerBtn: {
        padding: "0.6rem 1.2rem",
        borderRadius: "8px",
        border: "none",
        background: "#FFBB98",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: "0 2px 6px rgba(0, 0, 0, 0.15)",
    },
    centerContent: {
        textAlign: "center",
        maxWidth: "600px",
        padding: "1.5rem 2rem",
        background: "rgba(255, 255, 255, 0.35)",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        backdropFilter: "blur(10px)",
    },
    title: {
        fontSize: "3rem",
        marginBottom: "1rem",
        color: "#E86A33",
        fontWeight: "700",
    },
    subtitle: {
        fontSize: "1.2rem",
        color: "#444",
        marginBottom: "2rem",
    },
    optionButtons: {
        display: "flex",
        justifyContent: "center",
        gap: "1rem",
    },
    optionBtn: {
        padding: "0.7rem 1.4rem",
        borderRadius: "8px",
        border: "none",
        background: "#FBE0C3",
        color: "#333",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
    },
};

export default HomePage;

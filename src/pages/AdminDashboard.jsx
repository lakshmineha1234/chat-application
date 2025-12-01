import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ContactPage from "./ContactPage";
import AboutPage from "./AboutPage";

function AdminDashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("welcome");

    const handleLogout = () => {
        localStorage.removeItem("role");
        navigate("/");
    };

    return (
        <div style={styles.pageContainer}>
            {/* SIDEBAR */}
            <div style={styles.sidebar}>
                <h2 style={styles.sidebarTitle}>Admin Panel</h2>

                <button style={styles.tabButton} onClick={() => setActiveTab("welcome")}>
                    Dashboard Home
                </button>

                <button style={styles.tabButton} onClick={() => setActiveTab("profiles")}>
                    View User Profiles
                </button>

                <button style={styles.tabButton} onClick={() => setActiveTab("contacts")}>
                    Manage Contact Info
                </button>

                <button style={styles.tabButton} onClick={() => setActiveTab("about")}>
                    Edit About Us
                </button>

                <button style={styles.tabButton} onClick={() => setActiveTab("users")}>
                    Manage Users
                </button>

                {/* ✅ NEW — Open Chat List */}
                <button
                    style={styles.tabButton}
                    onClick={() => navigate("/chat")}
                >
                    Messages / Chat Support 💬
                </button>

                <button style={styles.tabButton} onClick={() => setActiveTab("reports")}>
                    Reports
                </button>

                <button style={styles.tabButton} onClick={() => setActiveTab("settings")}>
                    Settings
                </button>

                <button style={styles.logoutBtn} onClick={handleLogout}>
                    Logout
                </button>
            </div>

            {/* MAIN CONTENT */}
            <div style={styles.content}>
                {activeTab === "welcome" && (
                    <div style={styles.welcomeBox}>
                        <h1 style={styles.welcomeTitle}>Welcome, Admin 👋</h1>
                        <p style={styles.welcomeText}>
                            You have full control to manage users, update TechConnect details, and maintain the platform.
                        </p>
                    </div>
                )}

                {activeTab === "profiles" && <h2 style={styles.sectionTitle}>View Student & IT Professional Profiles</h2>}

                {activeTab === "contacts" && <ContactPage hideBack={true} />}

                {activeTab === "about" && <AboutPage editable={true} />}

                {activeTab === "users" && <h2 style={styles.sectionTitle}>Manage Registered Users</h2>}

                {activeTab === "reports" && <h2 style={styles.sectionTitle}>Reported Issues / Abuse Reports</h2>}

                {activeTab === "settings" && <h2 style={styles.sectionTitle}>System Settings</h2>}
            </div>
        </div>
    );
}

const styles = {
    pageContainer: {
        width: "100vw",
        height: "100vh",
        display: "flex",
        background: "linear-gradient(135deg, #FBE0C3, #FFBB98)",
        fontFamily: "'Poppins', sans-serif",
        overflow: "hidden",
    },
    sidebar: {
        width: "230px",
        background: "#FFBB98",
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        boxShadow: "2px 0 12px rgba(0,0,0,0.15)",
    },
    sidebarTitle: {
        fontSize: "1.4rem",
        textAlign: "center",
        marginBottom: "1rem",
        color: "#333",
    },
    tabButton: {
        padding: "0.8rem",
        borderRadius: "10px",
        border: "none",
        background: "#FBE0C3",
        color: "#333",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.3s",
    },
    logoutBtn: {
        marginTop: "auto",
        padding: "0.7rem",
        borderRadius: "8px",
        background: "#E85A4F",
        border: "none",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer",
    },
    content: {
        flex: 1,
        padding: "2rem",
        overflowY: "auto",
    },
    welcomeBox: {
        textAlign: "center",
        marginTop: "3rem",
    },
    welcomeTitle: {
        fontSize: "2.2rem",
        color: "#E85A4F",
    },
    welcomeText: {
        marginTop: "0.5rem",
        fontSize: "1.1rem",
        color: "#444",
    },
    sectionTitle: {
        fontSize: "1.6rem",
        color: "#333",
        marginBottom: "1rem",
    }
};

export default AdminDashboard;

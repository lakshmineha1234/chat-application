import React, { useState, useEffect } from "react";

function AboutPage({ editable = false, hideBack = false }) {
    const [aboutText, setAboutText] = useState(
        localStorage.getItem("aboutText") ||
        "TechConnect bridges the gap between students and IT professionals, providing real mentorship, industry insights, and collaboration opportunities."
    );

    const [isEditing, setIsEditing] = useState(false);
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setTimeout(() => setAnimate(true), 200);
    }, []);

    const handleSave = () => {
        localStorage.setItem("aboutText", aboutText);
        setIsEditing(false);
        alert("About page updated successfully ✅");
    };

    return (
        <div style={styles.pageContainer}>

            {/* ✅ Back Button (only if NOT inside Admin Dashboard) */}
            {!hideBack && (
                <button style={styles.backBtn} onClick={() => window.history.back()}>
                    ← Back
                </button>
            )}

            <div
                style={{
                    ...styles.card,
                    opacity: animate ? 1 : 0,
                    transform: animate ? "translateY(0)" : "translateY(30px)",
                    transition: "all 0.9s ease",
                }}
            >
                <div style={styles.heroImage}></div>

                <h1 style={styles.title}>About TechConnect</h1>

                {!isEditing ? (
                    <p style={styles.text}>{aboutText}</p>
                ) : (
                    <textarea
                        style={styles.textarea}
                        value={aboutText}
                        onChange={(e) => setAboutText(e.target.value)}
                    />
                )}

                {editable && (
                    <div style={styles.btnRow}>
                        {!isEditing ? (
                            <button style={styles.editBtn} onClick={() => setIsEditing(true)}>
                                Edit About Info ✏️
                            </button>
                        ) : (
                            <button style={styles.saveBtn} onClick={handleSave}>
                                Save Changes ✅
                            </button>
                        )}
                    </div>
                )}

                <div style={styles.section}>
                    <h3 style={styles.sectionTitle}>🎯 Our Mission</h3>
                    <p style={styles.sectionText}>
                        To create meaningful real-world connections that inspire learning and skill growth.
                    </p>
                </div>

                <div style={styles.section}>
                    <h3 style={styles.sectionTitle}>🌍 Our Vision</h3>
                    <p style={styles.sectionText}>
                        A future where every student has direct access to industry-level mentorship and guidance.
                    </p>
                </div>

                <div style={styles.section}>
                    <h3 style={styles.sectionTitle}>💡 Our Values</h3>
                    <ul style={styles.list}>
                        <li>Supportive Learning</li>
                        <li>Open Collaboration</li>
                        <li>Growth & Innovation</li>
                        <li>Respect for Every Individual</li>
                    </ul>
                </div>

                <div style={styles.section}>
                    <h3 style={styles.sectionTitle}>👥 Team</h3>
                    <p style={styles.sectionText}>
                        TechConnect is built and maintained by passionate students and software professionals.
                    </p>
                </div>
            </div>
        </div>
    );
}

const styles = {
    pageContainer: {
        width: "100vw",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #FBE0C3, #FFBB98)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', sans-serif",
        padding: "2rem",
        position: "relative",
    },
    backBtn: {
        position: "absolute",
        top: "25px",
        left: "25px",
        padding: "0.5rem 1rem",
        borderRadius: "8px",
        border: "none",
        background: "#E85A4F",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.3s ease",
    },
    card: {
        background: "rgba(255, 255, 255, 0.65)",
        backdropFilter: "blur(12px)",
        borderRadius: "22px",
        padding: "2.5rem 3rem",
        maxWidth: "800px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        textAlign: "center",
    },
    heroImage: {
        width: "120px",
        height: "120px",
        margin: "0 auto 1.5rem auto",
        background: "#FFBB98",
        borderRadius: "50%",
        boxShadow: "0 6px 14px rgba(0,0,0,0.2)",
    },
    title: {
        fontSize: "2.2rem",
        color: "#E86A33",
        fontWeight: "700",
        marginBottom: "1rem",
    },
    text: {
        fontSize: "1.15rem",
        color: "#444",
        lineHeight: "1.7",
        marginBottom: "1.5rem",
    },
    textarea: {
        width: "100%",
        height: "160px",
        padding: "1rem",
        borderRadius: "10px",
        border: "1px solid #ccc",
        fontSize: "1rem",
        outline: "none",
        resize: "none",
    },
    btnRow: { marginBottom: "1.5rem" },
    editBtn: {
        padding: "0.7rem 1.4rem",
        background: "#FFBB98",
        border: "none",
        borderRadius: "10px",
        color: "#333",
        fontWeight: "bold",
        cursor: "pointer",
    },
    saveBtn: {
        padding: "0.7rem 1.4rem",
        background: "#E85A4F",
        border: "none",
        borderRadius: "10px",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer",
    },
    section: { marginTop: "2rem" },
    sectionTitle: {
        fontSize: "1.5rem",
        color: "#E86A33",
        marginBottom: "0.5rem",
    },
    sectionText: { fontSize: "1.05rem", color: "#444" },
    list: {
        textAlign: "left",
        margin: "0 auto",
        maxWidth: "400px",
        fontSize: "1.05rem",
        color: "#444",
    },
};

export default AboutPage;

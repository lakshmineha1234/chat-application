import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewChatPage() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    // Fake user list (Later we replace with real data)
    const users = [
        { id: "1", name: "John Doe", role: "student" },
        { id: "2", name: "Jane Smith", role: "it-professional" },
    ];

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={styles.page}>
            <button style={styles.backBtn} onClick={() => navigate("/admin")}>⬅ Back</button>

            <h2 style={styles.title}>Start New Chat</h2>

            <input
                style={styles.input}
                placeholder="Search user..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div style={styles.list}>
                {filteredUsers.map((user) => (
                    <div
                        key={user.id}
                        style={styles.user}
                        onClick={() => navigate(`/admin/chat/${user.id}`)}
                    >
                        <strong>{user.name}</strong>
                        <p style={styles.role}>{user.role}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    page: {
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg, #FBE0C3, #FFBB98)",
        padding: "2rem",
        fontFamily: "Poppins, sans-serif"
    },
    backBtn: {
        background: "transparent",
        border: "2px solid #FFBB98",
        padding: "0.6rem 1rem",
        borderRadius: "8px",
        cursor: "pointer",
        marginBottom: "1rem"
    },
    title: {
        fontSize: "1.8rem",
        marginBottom: "1rem"
    },
    input: {
        padding: "0.8rem",
        borderRadius: "8px",
        border: "1px solid #ccc",
        width: "100%",
        marginBottom: "1.5rem"
    },
    list: {
        display: "flex",
        flexDirection: "column",
        gap: "1rem"
    },
    user: {
        background: "#FFEFE2",
        padding: "1rem",
        borderRadius: "8px",
        cursor: "pointer",
        boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
    },
    role: { opacity: 0.6 }
};

export default NewChatPage;

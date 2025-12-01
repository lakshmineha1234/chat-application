import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ChatListPage() {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);

    useEffect(() => {
        // temporary sample users
        setUsers([
            { id: 1, name: "John (Student)" },
            { id: 2, name: "Priya (IT Professional)" },
            { id: 3, name: "Admin" },
        ]);
    }, []);

    return (
        <div style={styles.pageContainer}>
            <div style={styles.header}>
                <button style={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>
                <h2 style={styles.title}>Chats</h2>
                <button style={styles.addBtn} onClick={() => navigate("/chat/new")}>+</button>
            </div>

            <div style={styles.list}>
                {users.map((user) => (
                    <div
                        key={user.id}
                        style={styles.chatItem}
                        onClick={() => navigate(`/chat/${user.id}`)}
                    >
                        <div style={styles.avatar}>{user.name[0]}</div>
                        <p style={styles.username}>{user.name}</p>
                    </div>
                ))}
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
        flexDirection: "column",
        fontFamily: "'Poppins', sans-serif",
    },
    header: {
        padding: "1rem 1.5rem",
        background: "rgba(255, 255, 255, 0.3)",
        backdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    },
    backBtn: {
        padding: "0.4rem 1rem",
        borderRadius: "8px",
        border: "none",
        background: "#E85A4F",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer",
    },
    title: {
        fontWeight: "600",
        fontSize: "1.4rem",
        color: "#333",
    },
    addBtn: {
        width: "35px",
        height: "35px",
        borderRadius: "50%",
        border: "none",
        background: "#E85A4F",
        color: "white",
        fontSize: "1.4rem",
        cursor: "pointer",
        fontWeight: "bold",
        boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
    },
    list: {
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.9rem",
    },
    chatItem: {
        display: "flex",
        alignItems: "center",
        background: "rgba(255,255,255,0.75)",
        padding: "0.9rem",
        borderRadius: "12px",
        cursor: "pointer",
        transition: "0.25s",
        boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
    },
    chatItemHover: {
        transform: "scale(1.02)",
    },
    avatar: {
        width: "45px",
        height: "45px",
        background: "#FFBB98",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontWeight: "bold",
        fontSize: "1.1rem",
        marginRight: "1rem",
        color: "#333",
    },
    username: {
        fontSize: "1.15rem",
        fontWeight: "500",
        color: "#333",
    },
};

export default ChatListPage;

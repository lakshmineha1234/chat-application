import React from "react";
import { useNavigate } from "react-router-dom";

function UserChatList() {
    const navigate = useNavigate();
    const role = localStorage.getItem("role");
    const username = role === "student" ? "Student" : "IT Professional";

    const exampleChats = [
        { id: 1, name: "Admin", lastMessage: "We will review your query." },
    ];

    return (
        <div style={styles.page}>
            <h2 style={styles.title}>Chats for {username}</h2>

            <div style={styles.chatList}>
                {exampleChats.map((chat) => (
                    <div
                        key={chat.id}
                        style={styles.chatItem}
                        onClick={() => navigate(`/chat/${chat.id}`)}
                    >
                        <h3>{chat.name}</h3>
                        <p style={styles.lastMessage}>{chat.lastMessage}</p>
                    </div>
                ))}
            </div>

            <button style={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>
        </div>
    );
}

const styles = {
    page: {
        padding: "2rem",
        background: "linear-gradient(135deg, #FBE0C3, #FFBB98)",
        height: "100vh",
        fontFamily: "Poppins,sans-serif",
    },
    title: { color: "#E85A4F", marginBottom: "1rem" },
    chatList: { display: "flex", flexDirection: "column", gap: "1rem" },
    chatItem: {
        background: "#FFEFE2",
        padding: "1rem",
        borderRadius: "10px",
        cursor: "pointer",
        border: "1px solid #FFBB98",
    },
    lastMessage: { opacity: 0.6 },
    backBtn: {
        marginTop: "2rem",
        border: "none",
        background: "#E85A4F",
        color: "#fff",
        padding: "0.7rem",
        borderRadius: "8px",
        cursor: "pointer",
    },
};

export default UserChatList;

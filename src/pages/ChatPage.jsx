import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ChatPage() {
    const { userId } = useParams();
    const navigate = useNavigate();

    // temporary example user names
    const userNames = {
        1: "John (Student)",
        2: "Priya (IT Professional)",
        3: "Admin"
    };

    const chatPartner = userNames[userId] || `User ${userId}`;

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
        { sender: "them", text: "Hey! 👋" },
        { sender: "me", text: "Hello! 😊" },
    ]);

    const sendMessage = () => {
        if (message.trim() === "") return;
        setMessages([...messages, { sender: "me", text: message }]);
        setMessage("");
    };

    return (
        <div style={styles.pageContainer}>

            {/* TOP HEADER */}
            <div style={styles.header}>
                <button style={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>
                <h3 style={styles.headerTitle}>{chatPartner}</h3>
            </div>

            {/* CHAT WINDOW */}
            <div style={styles.chatBox}>
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        style={msg.sender === "me" ? styles.myBubble : styles.theirBubble}
                    >
                        {msg.text}
                    </div>
                ))}
            </div>

            {/* INPUT BAR */}
            <div style={styles.inputArea}>
                <input
                    style={styles.input}
                    placeholder="Type a message…"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button style={styles.sendBtn} onClick={sendMessage}>Send</button>
            </div>

        </div>
    );
}

const styles = {
    pageContainer: {
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(135deg, #FBE0C3, #FFBB98)",
        fontFamily: "'Poppins', sans-serif",
    },
    header: {
        padding: "1rem",
        background: "rgba(255,255,255,0.35)",
        backdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    },
    backBtn: {
        padding: "0.5rem 1rem",
        borderRadius: "8px",
        border: "none",
        background: "#E85A4F",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.3s",
    },
    headerTitle: {
        margin: 0,
        fontSize: "1.3rem",
        color: "#333",
        fontWeight: "600",
    },
    chatBox: {
        flex: 1,
        padding: "1rem",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: "0.7rem",
    },
    myBubble: {
        alignSelf: "flex-end",
        background: "#FFBB98",
        color: "black",
        padding: "0.75rem 1rem",
        borderRadius: "16px 16px 0 16px",
        maxWidth: "75%",
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
    },
    theirBubble: {
        alignSelf: "flex-start",
        background: "#FFF",
        padding: "0.75rem 1rem",
        borderRadius: "16px 16px 16px 0",
        maxWidth: "75%",
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
    },
    inputArea: {
        padding: "1rem",
        display: "flex",
        gap: "0.6rem",
        background: "rgba(255,255,255,0.9)",
        borderTop: "1px solid #ddd",
    },
    input: {
        flex: 1,
        padding: "0.65rem",
        borderRadius: "10px",
        border: "1px solid #ccc",
        outline: "none",
        fontSize: "1rem",
    },
    sendBtn: {
        padding: "0.7rem 1.4rem",
        background: "#E85A4F",
        borderRadius: "10px",
        border: "none",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer",
    },
};

export default ChatPage;

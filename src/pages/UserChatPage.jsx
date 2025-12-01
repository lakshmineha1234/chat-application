import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserChatPage() {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([
        { sender: "admin", text: "Hello, how can I help you today?" },
    ]);
    const [input, setInput] = useState("");

    const sendMessage = () => {
        if (!input.trim()) return;
        setMessages([...messages, { sender: "me", text: input }]);
        setInput("");
    };

    return (
        <div style={styles.page}>
            <h2 style={styles.title}>Chat with Admin</h2>

            <div style={styles.chatBox}>
                {messages.map((msg, index) => (
                    <p
                        key={index}
                        style={msg.sender === "me" ? styles.myMsg : styles.adminMsg}
                    >
                        {msg.text}
                    </p>
                ))}
            </div>

            <div style={styles.inputRow}>
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    style={styles.input}
                />
                <button style={styles.sendBtn} onClick={sendMessage}>Send</button>
            </div>

            <button style={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>
        </div>
    );
}

const styles = {
    page: {
        padding: "1.5rem",
        background: "linear-gradient(135deg, #FBE0C3, #FFBB98)",
        height: "100vh",
        fontFamily: "Poppins,sans-serif",
    },
    title: { color: "#E85A4F", marginBottom: "1rem" },
    chatBox: {
        background: "#FFEFE2",
        borderRadius: "10px",
        padding: "1rem",
        height: "60vh",
        overflowY: "auto",
        marginBottom: "1rem",
    },
    adminMsg: { textAlign: "left", color: "#333", margin: "0.5rem 0" },
    myMsg: { textAlign: "right", color: "#E85A4F", margin: "0.5rem 0" },
    inputRow: { display: "flex", gap: "0.5rem" },
    input: { flex: 1, borderRadius: "8px", padding: "0.6rem", border: "1px solid #ccc" },
    sendBtn: {
        background: "#E85A4F", color: "#fff", border: "none",
        padding: "0.7rem 1rem", borderRadius: "8px", cursor: "pointer",
    },
    backBtn: {
        marginTop: "1rem", background: "#333", color: "#fff",
        border: "none", borderRadius: "8px", padding: "0.6rem",
        cursor: "pointer",
    },
};

export default UserChatPage;

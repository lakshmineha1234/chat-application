import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import ITDashboard from "./pages/ITDashboard";

// ✅ Shared Chat Pages
import ChatListPage from "./pages/ChatListPage";
import ChatPage from "./pages/ChatPage";
import NewChatPage from "./pages/NewChatPage";

// ✅ User-Specific Chat Pages
import UserChatList from "./pages/UserChatList";
import UserChatPage from "./pages/UserChatPage";

// ✅ Protect any route requiring login
function ProtectedUser({ children }) {
  const role = localStorage.getItem("role");
  if (!role) {
    alert("Please log in first.");
    return <Navigate to="/login" replace />;
  }
  return children;
}

// ✅ Role-Specific Protection
function ProtectedAdmin({ children }) {
  return localStorage.getItem("role") === "admin" ? children : <Navigate to="/" replace />;
}
function ProtectedStudent({ children }) {
  return localStorage.getItem("role") === "student" ? children : <Navigate to="/" replace />;
}
function ProtectedIT({ children }) {
  return localStorage.getItem("role") === "it-professional" ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <Router>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />

        {/* Dashboards */}
        <Route path="/admin" element={<ProtectedAdmin><AdminDashboard /></ProtectedAdmin>} />
        <Route path="/student" element={<ProtectedStudent><StudentDashboard /></ProtectedStudent>} />
        <Route path="/it" element={<ProtectedIT><ITDashboard /></ProtectedIT>} />

        {/* Global Chat (Across all users) */}
        <Route path="/chat" element={<ProtectedUser><ChatListPage /></ProtectedUser>} />
        <Route path="/chat/new" element={<ProtectedUser><NewChatPage /></ProtectedUser>} />
        <Route path="/chat/:userId" element={<ProtectedUser><ChatPage /></ProtectedUser>} />

        {/* ✅ User-Specific Chat Routes */}
        <Route path="/user-chats" element={<ProtectedUser><UserChatList /></ProtectedUser>} />
        <Route path="/user-chats/:chatId" element={<ProtectedUser><UserChatPage /></ProtectedUser>} />

      </Routes>
    </Router>
  );
}

export default App;

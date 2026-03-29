import { useState, useEffect, useRef } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export default function Chat({ supabase, user }) {
  const [chats,        setChats]        = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages,     setMessages]     = useState([]);
  const [input,        setInput]        = useState("");
  const [loading,      setLoading]      = useState(false);
  const bottomRef = useRef(null);

  const firstName = user.user_metadata?.first_name || "Student";
  const lastName  = user.user_metadata?.last_name  || "";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => { loadChats(); }, []);

  async function loadChats() {
    const res = await axios.get(`${API}/chats/${user.id}`);
    setChats(res.data.chats);
  }

  // ── Generate a smart title from the first message ─────────
  function generateTitle(message) {
    const words = message.trim().split(/\s+/);
    const title = words.slice(0, 5).join(" ");
    return title.length < message.length ? `${title}...` : title;
  }

  async function startNewChat() {
    const res = await axios.post(`${API}/chats/new`, { userId: user.id });
    const newChatId = res.data.chatId;
    setActiveChatId(newChatId);
    setMessages([]);
    loadChats();
  }

  async function openChat(chatId) {
    setActiveChatId(chatId);
    const res = await axios.get(`${API}/messages/${chatId}`);
    setMessages(res.data.messages);
  }

  async function deleteChat(chatId, e) {
    e.stopPropagation();
    await axios.delete(`${API}/chats/${chatId}`);
    if (activeChatId === chatId) {
      setActiveChatId(null);
      setMessages([]);
    }
    loadChats();
  }

  async function sendMessage() {
    if (!input.trim())  { alert("Please type a message."); return; }
    if (!activeChatId)  { alert("Please start a new chat first."); return; }

    const userMsg = { role: "user", content: input };
    const currentInput = input;
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(`${API}/chat`, {
        userId:  user.id,
        chatId:  activeChatId,
        message: currentInput
      });

      setMessages(prev => [...prev, { role: "assistant", content: res.data.reply }]);

      // ── Auto-title: update title on first message only ────
      const currentChat = chats.find(c => c.chat_id === activeChatId);
      if (currentChat && currentChat.title === "New Chat") {
        const newTitle = generateTitle(currentInput);
        await axios.patch(`${API}/chats/${activeChatId}/title`, { title: newTitle });
        loadChats(); // refresh sidebar to show new title
      }

    } catch (err) {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "❌ Something went wrong. Please try again."
      }]);
    }

    setLoading(false);
  }

  // ── Styles ─────────────────────────────────────────────────
  const sidebarStyle = {
    width: "260px", background: "#1e1e2e", color: "white",
    display: "flex", flexDirection: "column", padding: "1rem",
    gap: "0.5rem", height: "100vh", boxSizing: "border-box"
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "sans-serif" }}>

      {/* ── Sidebar ── */}
      <div style={sidebarStyle}>
        <h3 style={{ margin: 0 }}>📚 History Chatbot</h3>
        <p style={{ margin: 0, fontSize: "0.85rem", color: "#aaa" }}>
          Hello, {firstName} {lastName}! 👋
        </p>

        <button
          onClick={startNewChat}
          style={{
            padding: "0.6rem", background: "#0070f3", color: "white",
            border: "none", borderRadius: "8px", cursor: "pointer",
            marginTop: "0.5rem"
          }}>
          + New Chat
        </button>

        <hr style={{ borderColor: "#333", margin: "0.5rem 0" }} />

        {/* Chat list */}
        <div style={{ overflowY: "auto", flex: 1 }}>
          {chats.length === 0 && (
            <p style={{ color: "#aaa", fontSize: "0.85rem" }}>
              No chats yet. Click "+ New Chat" to start!
            </p>
          )}
          {chats.map(chat => (
            <div
              key={chat.chat_id}
              onClick={() => openChat(chat.chat_id)}
              style={{
                padding: "0.6rem 0.8rem", borderRadius: "8px", cursor: "pointer",
                background: activeChatId === chat.chat_id ? "#0070f3" : "transparent",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                marginBottom: "0.3rem"
              }}>
              <span style={{
                fontSize: "0.85rem", overflow: "hidden",
                textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "180px"
              }}>
                💬 {chat.title}
              </span>
              <span
                onClick={(e) => deleteChat(chat.chat_id, e)}
                style={{ color: "#ff6b6b", cursor: "pointer", fontSize: "0.8rem", flexShrink: 0 }}>
                🗑
              </span>
            </div>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={() => supabase.auth.signOut()}
          style={{
            padding: "0.6rem", background: "transparent", color: "#ff6b6b",
            border: "1px solid #ff6b6b", borderRadius: "8px", cursor: "pointer"
          }}>
          Logout
        </button>
      </div>

      {/* ── Main Area ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", height: "100vh" }}>

        {/* ── No Chat Selected — Welcome Screen ── */}
        {!activeChatId ? (
          <div style={{
            flex: 1, display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", gap: "1.5rem",
            background: "#f9f9f9", padding: "2rem", textAlign: "center"
          }}>
            <div style={{ fontSize: "3rem" }}>📚</div>
            <h2 style={{ margin: 0, color: "#333" }}>
              Welcome, {firstName}!
            </h2>
            <p style={{ margin: 0, color: "#666", maxWidth: "400px" }}>
              Ask questions about your history textbook. Start a new chat or select an existing one from the sidebar.
            </p>
            <button
              onClick={startNewChat}
              style={{
                padding: "0.8rem 2rem", background: "#0070f3", color: "white",
                border: "none", borderRadius: "8px", cursor: "pointer",
                fontSize: "1rem"
              }}>
              + Start New Chat
            </button>
          </div>

        ) : (

          /* ── Active Chat ── */
          <>
            {/* Header */}
            <div style={{ padding: "1rem 1.5rem", borderBottom: "1px solid #eee", background: "white" }}>
              <h3 style={{ margin: 0, color: "#333" }}>
                {chats.find(c => c.chat_id === activeChatId)?.title || "New Chat"}
              </h3>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", background: "#f9f9f9" }}>
              {messages.length === 0 && (
                <p style={{ color: "#aaa", textAlign: "center", marginTop: "2rem" }}>
                  Ask your first history question below! 👇
                </p>
              )}
              {messages.map((msg, i) => (
                <div key={i} style={{
                  display: "flex",
                  justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  marginBottom: "1rem"
                }}>
                  <div style={{
                    maxWidth: "70%", padding: "0.8rem 1rem", borderRadius: "16px",
                    background: msg.role === "user" ? "#0070f3" : "white",
                    color: msg.role === "user" ? "white" : "black",
                    lineHeight: "1.5",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
                  }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: "1rem" }}>
                  <div style={{
                    padding: "0.8rem 1rem", borderRadius: "16px",
                    background: "white", color: "#aaa",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
                  }}>
                    🤔 Thinking...
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* ── Input Bar — only shown when chat is active ── */}
            <div style={{
              padding: "1rem 1.5rem", borderTop: "1px solid #eee",
              display: "flex", gap: "0.5rem", background: "white"
            }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !loading && sendMessage()}
                placeholder="Ask a history question..."
                disabled={loading}
                style={{
                  flex: 1, padding: "0.7rem 1rem", borderRadius: "8px",
                  border: "1px solid #ccc", fontSize: "1rem", outline: "none"
                }}
              />
              <button
                onClick={sendMessage}
                disabled={loading}
                style={{
                  padding: "0.7rem 1.5rem", background: "#0070f3", color: "white",
                  border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "1rem"
                }}>
                {loading ? "..." : "Send"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
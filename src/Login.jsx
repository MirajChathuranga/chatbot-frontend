import { useState } from "react";

export default function Login({ supabase, onSwitchToSignup }) {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  async function handleLogin() {
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields."); return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setLoading(false);
    // No need to redirect — App.jsx listens for session change automatically
  }

  async function handleForgotPassword() {
    if (!email) { setError("Please enter your email first."); return; }
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) setError(error.message);
    else alert("✅ Password reset email sent! Check your inbox.");
  }

  const inputStyle = {
    width: "100%", padding: "0.6rem", marginBottom: "1rem",
    borderRadius: "8px", border: "1px solid #ccc",
    fontSize: "1rem", boxSizing: "border-box"
  };

  return (
    <div style={{ maxWidth: "400px", margin: "100px auto", padding: "2rem" }}>
      <h2 style={{ textAlign: "center" }}>📚 History Chatbot</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={inputStyle}
        type="email"
      />
      <input
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        onKeyDown={e => e.key === "Enter" && handleLogin()}
        style={inputStyle}
        type="password"
      />

      {error && <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>}

      <button
        onClick={handleLogin}
        disabled={loading}
        style={{
          width: "100%", padding: "0.7rem", background: "#0070f3",
          color: "white", border: "none", borderRadius: "8px",
          fontSize: "1rem", cursor: "pointer", marginBottom: "0.5rem"
        }}>
        {loading ? "Logging in..." : "Log In"}
      </button>

      <p style={{ textAlign: "center", marginBottom: "0.5rem" }}>
        <span
          onClick={handleForgotPassword}
          style={{ color: "#aaa", cursor: "pointer", fontSize: "0.9rem" }}>
          Forgot password?
        </span>
      </p>

      <p style={{ textAlign: "center" }}>
        Don't have an account?{" "}
        <span
          onClick={onSwitchToSignup}
          style={{ color: "#0070f3", cursor: "pointer" }}>
          Sign up here
        </span>
      </p>
    </div>
  );
}
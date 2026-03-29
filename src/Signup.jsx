import { useState } from "react";

export default function Signup({ supabase, onSwitchToLogin }) {
  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [error,     setError]     = useState("");
  const [loading,   setLoading]   = useState(false);
  const [success,   setSuccess]   = useState(false);

  async function handleSignup() {
    setError("");

    if (!firstName || !lastName || !email || !password) {
      setError("Please fill in all fields."); return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters."); return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { first_name: firstName, last_name: lastName }
      }
    });

    if (error) setError(error.message);
    else setSuccess(true);
    setLoading(false);
  }

  const inputStyle = {
    width: "100%", padding: "0.6rem", marginBottom: "1rem",
    borderRadius: "8px", border: "1px solid #ccc",
    fontSize: "1rem", boxSizing: "border-box"
  };

  if (success) {
    return (
      <div style={{ maxWidth: "400px", margin: "100px auto", padding: "2rem", textAlign: "center" }}>
        <h2>Grade 10 - History Chatbot</h2>
        <p style={{ color: "green" }}>
          Account created! Please check your email to confirm your account, then log in.
        </p>
        <span
          onClick={onSwitchToLogin}
          style={{ color: "#0070f3", cursor: "pointer" }}>
          Go to Login
        </span>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "400px", margin: "100px auto", padding: "2rem" }}>
      <h2 style={{ textAlign: "center" }}>Create Account</h2>

      <input placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} style={inputStyle} />
      <input placeholder="Last Name"  value={lastName}  onChange={e => setLastName(e.target.value)}  style={inputStyle} />
      <input placeholder="Email"      value={email}     onChange={e => setEmail(e.target.value)}     style={inputStyle} type="email" />
      <input placeholder="Password"   value={password}  onChange={e => setPassword(e.target.value)}  style={inputStyle} type="password" />

      {error && <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>}

      <button
        onClick={handleSignup}
        disabled={loading}
        style={{
          width: "100%", padding: "0.7rem", background: "#0070f3",
          color: "white", border: "none", borderRadius: "8px",
          fontSize: "1rem", cursor: "pointer"
        }}>
        {loading ? "Creating account..." : "Sign Up"}
      </button>

      <p style={{ textAlign: "center", marginTop: "1rem" }}>
        Already have an account?{" "}
        <span
          onClick={onSwitchToLogin}
          style={{ color: "#0070f3", cursor: "pointer" }}>
          Log in here
        </span>
      </p>
    </div>
  );
}
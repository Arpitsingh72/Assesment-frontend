// src/pages/Login.jsx
import { useState } from "react";
import { loginUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {

    const data = await loginUser(email, password);

    if (data.error) {
      alert(data.error); // or toast
      return;
    }
  
    if (!data.token) {
      alert("Invalid login response");
      return;
    }
    login(data);
  };

  return (
    <div
  style={{
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Inter, system-ui, sans-serif"
  }}
>
  <div
    style={{
      width: "100%",
      maxWidth: "380px",
      padding: "32px",
      borderRadius: "14px",
      background: "#ffffff",
      boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    }}
  >
    <h2
      style={{
        textAlign: "center",
        marginBottom: "10px",
        fontSize: "24px",
        color: "#333"
      }}
    >
      Welcome Back
    </h2>

    <input
      type="email"
      placeholder="Email"
      onChange={e => setEmail(e.target.value)}
      style={{
        padding: "12px 14px",
        fontSize: "15px",
        borderRadius: "8px",
        border: "1px solid #ddd",
        outline: "none"
      }}
    />

    <input
      type="password"
      placeholder="Password"
      onChange={e => setPassword(e.target.value)}
      style={{
        padding: "12px 14px",
        fontSize: "15px",
        borderRadius: "8px",
        border: "1px solid #ddd",
        outline: "none"
      }}
    />

    <button
      onClick={submit}
      style={{
        marginTop: "10px",
        padding: "12px",
        fontSize: "16px",
        fontWeight: "600",
        color: "#fff",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
      }}
    >
      Login
    </button>
    <p>
  New company? <Link to="/signup">Create account</Link>
</p>
  </div>
</div>

  );
}

export default Login;

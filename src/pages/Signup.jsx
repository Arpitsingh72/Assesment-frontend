import { useState } from "react";
import { signupUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";

function Signup() {
  const { login } = useAuth();

  const [orgName, setOrgName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);

    const data = await signupUser({
      orgName,
      name,
      email,
      password
    });

    login(data);
    setLoading(false);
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
          maxWidth: 420,
          padding: 32,
          borderRadius: 14,
          background: "#fff",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
          gap: 14
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: 10,
            color: "#333"
          }}
        >
          Create Organization
        </h2>

        <input
          placeholder="Organization Name"
          value={orgName}
          onChange={e => setOrgName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Your Name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={submit}
          disabled={loading}
          style={{
            marginTop: 10,
            padding: 12,
            fontSize: 16,
            fontWeight: 600,
            color: "#fff",
            background: loading
              ? "#aaa"
              : "linear-gradient(135deg, #667eea, #764ba2)",
            border: "none",
            borderRadius: 8,
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Creating..." : "Sign Up"}
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px 14px",
  fontSize: 15,
  borderRadius: 8,
  border: "1px solid #ddd",
  outline: "none"
};

export default Signup;

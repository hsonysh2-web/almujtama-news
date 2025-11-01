import React, { useState } from "react";
import { api } from "./api";

export default function Login({ onLogin }: any) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/api/login", { username, password });
      if (res.data.success) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        onLogin(res.data.user);
      } else {
        setError("فشل تسجيل الدخول");
      }
    } catch {
      setError("❌ اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        background: "linear-gradient(180deg,#004D45,#002E2A)",
        fontFamily: "Cairo, sans-serif",
      }}
    >
      <div
        style={{
          background: "#F4F1EB",
          borderRadius: 12,
          padding: "40px 50px",
          width: "340px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#004D45", marginBottom: 20 }}>تسجيل الدخول</h2>
        <input
          placeholder="اسم المستخدم"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
            marginBottom: 12,
            width: "100%",
            textAlign: "center",
          }}
        />
        <input
          type="password"
          placeholder="كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
            marginBottom: 20,
            width: "100%",
            textAlign: "center",
          }}
        />
        <button
          onClick={handleLogin}
          style={{
            background: "#C69C59",
            color: "#004D45",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: 600,
            padding: "10px 25px",
            width: "100%",
          }}
        >
          دخول
        </button>
        {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
      </div>
    </div>
  );
}

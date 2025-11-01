import React, { useState } from "react";
import { api } from "./api";

export default function LoginModal({ onClose, onLogin }: any) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    try {
      const endpoint = isRegister ? "/api/register" : "/api/login";
      const res = await api.post(endpoint, { username, password });
      if (res.data.success) {
        localStorage.setItem("user", JSON.stringify(res.data.user || { username, role: "viewer" }));
        onLogin(res.data.user || { username, role: "viewer" });
        onClose();
      } else {
        setError("حدث خطأ في العملية");
      }
    } catch {
      setError(isRegister ? "اسم المستخدم مستخدم سابقاً" : "اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        fontFamily: "Cairo, sans-serif",
      }}
    >
      <div
        style={{
          background: "#F4F1EB",
          borderRadius: 12,
          padding: "30px 40px",
          width: 340,
          boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#004D45", marginBottom: 20 }}>
          {isRegister ? "إنشاء حساب" : "تسجيل الدخول"}
        </h2>

        <input
          placeholder="اسم المستخدم"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
            marginBottom: 10,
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
          onClick={handleSubmit}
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
          {isRegister ? "إنشاء حساب" : "دخول"}
        </button>

        {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}

        <p
          style={{
            marginTop: 15,
            color: "#004D45",
            cursor: "pointer",
            fontSize: 14,
            textDecoration: "underline",
          }}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? "لديك حساب؟ تسجيل الدخول" : "ليس لديك حساب؟ أنشئ الآن"}
        </p>

        <button
          onClick={onClose}
          style={{
            marginTop: 10,
            background: "none",
            color: "#444",
            border: "none",
            cursor: "pointer",
          }}
        >
          إغلاق
        </button>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Header({ user, onLoginClick, onLogout }: any) {
  const { i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  // 🔁 تبديل اللغة
  const toggleLang = () => {
    const newLang = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(newLang);
    document.body.dir = newLang === "ar" ? "rtl" : "ltr";
  };

  return (
    <header
      style={{
        background: "#004D45",
        color: "#F4F1EB",
        padding: "10px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily: "Cairo, sans-serif",
        position: "relative",
        zIndex: 1000, // ✅ حتى تكون فوق التيكر
      }}
    >
      {/* 🔹 الشعار */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          cursor: "pointer",
        }}
        onClick={() => navigate("/")}
      >
        <div style={{ textAlign: "right" }}>
          <h1
            style={{
              margin: 0,
              fontSize: 26,
              color: "#C69C59",
              fontWeight: 700,
            }}
          >
            المجتمع
          </h1>
          <span style={{ fontSize: 14, color: "#F4F1EB" }}>Al-Mujtama</span>
        </div>
      </div>

      {/* 🔸 الأزرار */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* زر الأقسام */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "#C69C59",
              color: "#004D45",
              border: "none",
              borderRadius: 8,
              padding: "6px 12px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            الأقسام
          </button>

          {menuOpen && (
            <div
              style={{
                position: "absolute",
                top: "120%",
                right: 0,
                background: "#004D45",
                borderRadius: 10,
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
                zIndex: 9999, // ✅ فوق التيكر
                minWidth: 200,
              }}
            >
              {[
                { key: "top", name: "أبرز الأخبار" },
                { key: "politics", name: "السياسة" },
                { key: "economy", name: "اقتصاد وتنمية" },
                { key: "tech", name: "التكنولوجيا" },
                { key: "society", name: "مشاكل المجتمع" },
                { key: "religion", name: "الدين" },
                { key: "weather", name: "الطقس والطالع" },
              ].map((s) => (
                <Link
                  key={s.key}
                  to={`/section/${s.key}`}
                  style={{
                    display: "block",
                    padding: "10px 14px",
                    color: "#F4F1EB",
                    textDecoration: "none",
                    transition: "0.2s",
                    background: "#004D45",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = "#C69C59")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background = "#004D45")
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {s.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* زر اللغة */}
        <button
          onClick={toggleLang}
          style={{
            background: "#C69C59",
            color: "#004D45",
            border: "none",
            borderRadius: 8,
            padding: "6px 12px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          {i18n.language === "ar" ? "EN" : "AR"}
        </button>

        {/* لوحة التحكم / تسجيل الدخول / خروج */}
        {user ? (
          <>
            {user.role === "admin" && (
              <button
                onClick={() => navigate("/dashboard")}
                style={{
                  background: "#C69C59",
                  color: "#004D45",
                  border: "none",
                  borderRadius: 8,
                  padding: "6px 12px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                لوحة التحكم
              </button>
            )}
            <button
              onClick={onLogout}
              style={{
                background: "none",
                border: "1px solid #C69C59",
                color: "#C69C59",
                borderRadius: 8,
                padding: "6px 12px",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              تسجيل الخروج
            </button>
          </>
        ) : (
          <button
            onClick={onLoginClick}
            style={{
              background: "#C69C59",
              color: "#004D45",
              border: "none",
              borderRadius: 8,
              padding: "6px 12px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            تسجيل الدخول
          </button>
        )}
      </div>
    </header>
  );
}

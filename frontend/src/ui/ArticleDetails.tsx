import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "./api";
import { useTranslation } from "react-i18next";

export default function ArticleDetails() {
  const { id } = useParams();
  const [article, setArticle] = useState<any>(null);
  const { t } = useTranslation();

  useEffect(() => {
    api.get(`/api/news/${id}`).then((r) => setArticle(r.data));
  }, [id]);

  if (!article) {
    return (
      <div style={{ textAlign: "center", padding: 40 }}>
        <h2 style={{ color: "#00473E" }}>جارِ تحميل الخبر...</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#FAF9F7",
        borderRadius: 14,
        padding: "30px 40px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h1
        style={{
          color: "#00473E",
          fontSize: 36,
          marginBottom: 10,
          textAlign: "center",
        }}
      >
        {article.title}
      </h1>

      <div
        style={{
          textAlign: "center",
          color: "#888",
          marginBottom: 20,
          fontSize: 14,
        }}
      >
        ✍️ {article.author_id} | 🕓 {article.created_at}
      </div>

      {article.image_url && (
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <img
            src={article.image_url}
            alt={article.title}
            style={{
              maxWidth: "100%",
              borderRadius: 12,
              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
            }}
          />
        </div>
      )}

      <p
        style={{
          fontSize: 18,
          lineHeight: 1.8,
          color: "#1F1F1F",
          textAlign: "justify",
        }}
      >
        {article.content}
      </p>

      <div style={{ marginTop: 30, textAlign: "center" }}>
        <Link
          to="/"
          style={{
            background: "#00473E",
            color: "#F4F1EB",
            textDecoration: "none",
            padding: "10px 18px",
            borderRadius: 6,
            fontWeight: 600,
            transition: "0.3s",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.background = "#01604E")
          }
          onMouseOut={(e) => (e.currentTarget.style.background = "#00473E")}
        >
          ← العودة إلى الرئيسية
        </Link>
      </div>
    </div>
  );
}

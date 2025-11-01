import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "./api";
import { useTranslation } from "react-i18next";

export default function SectionPage() {
  const { key } = useParams();
  const [articles, setArticles] = useState<any[]>([]);
  const { t } = useTranslation();

  useEffect(() => {
    api.get("/api/news").then((r) => {
      const all = r.data || [];
      const filtered = all.filter((a: any) => a.section === key);
      setArticles(filtered);
    });
  }, [key]);

  return (
    <div
      style={{
        background: "#FAF9F7",
        borderRadius: 14,
        padding: 24,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ color: "#00473E", marginBottom: 20, textAlign: "center" }}>
        {t("section")} : {key}
      </h1>

      {articles.length === 0 ? (
        <p style={{ textAlign: "center", color: "#6B6B6B" }}>
          لا توجد أخبار حالياً في هذا القسم.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gap: 16,
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          {articles.map((a) => (
            <Link
              key={a.id}
              to={`/article/${a.id}`}
              style={{
                background: "#FFFFFF",
                border: "1px solid #DDD5C9",
                borderRadius: 10,
                padding: 16,
                textDecoration: "none",
                color: "#1F1F1F",
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                transition: "0.3s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#E8E5DF")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.background = "#FFFFFF")
              }
            >
              <h3 style={{ color: "#00473E" }}>{a.title}</h3>
              <p style={{ fontSize: 14, color: "#5F5F5F" }}>
                {(a.content || "").slice(0, 150)}...
              </p>
              <span
                style={{
                  fontSize: 13,
                  color: "#888",
                  display: "block",
                  marginTop: 10,
                }}
              >
                🕓 {a.created_at}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

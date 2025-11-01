import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "./api";
import { useTranslation } from "react-i18next";

export default function Home() {
  const [articles, setArticles] = useState<any[]>([]);
  const { t } = useTranslation();

  useEffect(() => {
    api.get("/api/news").then(r => setArticles(r.data || []));
  }, []);

  const hero = articles[0];
  const rest = articles.slice(1, 7);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 16 }}>
      <div className="card pad">
        <h2 style={{ marginTop: 0 }}>{t("headlines")}</h2>
        <div style={{ display: "grid", gap: 10 }}>
          {rest.map(a => (
            <Link
              key={a.id}
              to={`/article/${a.id}`}
              className="card pad"
              style={{
                border: "1px solid #D9CBA3",
                background: "#FDFBF5",
                color: "#002B23",
                textDecoration: "none",
                padding: 10,
                borderRadius: 6,
              }}
            >
              {a.title}
            </Link>
          ))}
        </div>
      </div>

      <div
        className="card grad pad"
        style={{
          background: "linear-gradient(135deg, #00473E, #002B23)",
          color: "#F4F1EB",
          padding: 24,
          borderRadius: 12,
        }}
      >
        {hero ? (
          <div>
            <h1 style={{ fontSize: 42 }}>{hero.title}</h1>
            <p style={{ color: "#E0D8C3" }}>
              {(hero.content || "").slice(0, 140)}...
            </p>
            <Link
              to={`/article/${hero.id}`}
              style={{
                background: "#D9CBA3",
                color: "#002B23",
                textDecoration: "none",
                padding: "8px 14px",
                borderRadius: 6,
                fontWeight: "bold",
              }}
            >
              {t("readMore")}
            </Link>
          </div>
        ) : (
          <div style={{ height: 260 }} />
        )}
      </div>
    </div>
  );
}

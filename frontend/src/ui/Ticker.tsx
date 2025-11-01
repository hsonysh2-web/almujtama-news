import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "./api";

const Ticker: React.FC<{ singleLine?: boolean }> = () => {
  const [urgent, setUrgent] = useState<any[]>([]);
  const [pos, setPos] = useState(0);

  useEffect(() => {
    api.get("/api/news").then((r) => {
      const list = (r.data || []).filter((a: any) => a.is_urgent);
      setUrgent(list);
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setPos((p) => (p - 1) % 3000), 25);
    return () => clearInterval(interval);
  }, []);

  const items =
    urgent.length > 0
      ? urgent.map((a) => (
          <Link
            key={a.id}
            to={`/article/${a.id}`}
            style={{
              marginRight: 60,
              color: "#F4F1EB",
              fontWeight: 600,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            🟡 {a.title}
          </Link>
        ))
      : [
          <span key="none" style={{ color: "#F4F1EB" }}>
            لا توجد أخبار عاجلة حالياً
          </span>,
        ];

  return (
    <div
      style={{
        background: "#01594B",
        color: "#F4F1EB",
        overflow: "hidden",
        borderTop: "2px solid #d6cfc4",
        borderBottom: "2px solid #d6cfc4",
        height: 38,
        display: "flex",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 10, // ✅ أقل من الهيدر والقائمة
        fontFamily: "Cairo, sans-serif",
      }}
    >
      <div
        style={{
          background: "#00473E",
          color: "#F4F1EB",
          padding: "4px 10px",
          borderRadius: "6px",
          marginLeft: 10,
          fontWeight: "bold",
        }}
      >
        عاجل
      </div>

      <div
        style={{
          transform: `translateX(${pos}px)`,
          display: "inline-flex",
          marginLeft: 40,
          whiteSpace: "nowrap",
          willChange: "transform",
        }}
      >
        {items}
      </div>
    </div>
  );
};

export default Ticker;

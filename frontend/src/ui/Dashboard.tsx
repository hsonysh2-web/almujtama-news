import React, { useEffect, useState } from "react";
import { api } from "./api";

export default function Dashboard() {
  const [articles, setArticles] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const art = await api.get("/api/news");
      setArticles(art.data || []);
      const usr = await api.get("/api/users");
      setUsers(usr.data || []);
    } catch (e) {
      setError("حدث خطأ أثناء تحميل البيانات");
    }
  };

  const deleteArticle = async (id: number) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا المقال؟")) return;
    await api.delete(`/api/news/${id}`);
    loadData();
  };

  const toggleUrgent = async (id: number, current: number) => {
    await api.put(`/api/news/${id}`, { is_urgent: current ? 0 : 1 });
    loadData();
  };

  return (
    <div style={{ padding: 20, fontFamily: "Cairo, sans-serif" }}>
      <h2 style={{ color: "#004D45" }}>👑 لوحة التحكم الإدارية</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h3 style={{ color: "#C69C59" }}>📰 المقالات</h3>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#F4F1EB",
        }}
      >
        <thead>
          <tr style={{ background: "#004D45", color: "#F4F1EB" }}>
            <th>العنوان</th>
            <th>القسم</th>
            <th>عاجل</th>
            <th>خيارات</th>
          </tr>
        </thead>
        <tbody>
          {articles.map((a) => (
            <tr key={a.id}>
              <td style={{ borderBottom: "1px solid #ddd", padding: 8 }}>
                {a.title}
              </td>
              <td style={{ borderBottom: "1px solid #ddd", padding: 8 }}>
                {a.section}
              </td>
              <td style={{ borderBottom: "1px solid #ddd", padding: 8 }}>
                {a.is_urgent ? "✅ نعم" : "❌ لا"}
              </td>
              <td style={{ borderBottom: "1px solid #ddd", padding: 8 }}>
                <button
                  onClick={() => toggleUrgent(a.id, a.is_urgent)}
                  style={{
                    background: "#C69C59",
                    border: "none",
                    borderRadius: 6,
                    padding: "4px 8px",
                    marginRight: 5,
                    cursor: "pointer",
                  }}
                >
                  تبديل عاجل
                </button>
                <button
                  onClick={() => deleteArticle(a.id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    borderRadius: 6,
                    padding: "4px 8px",
                    cursor: "pointer",
                  }}
                >
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ color: "#C69C59", marginTop: 40 }}>👥 المستخدمون</h3>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.username} — <b>{u.role}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

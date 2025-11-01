// backend/server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const sqlite3 = require("sqlite3");
const fs = require("fs");
const multer = require("multer");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// ====== إعدادات عامة ======
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "HS12"; // توكن إداري بسيط للهيدر x-admin-token
const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// ====== قاعدة البيانات ======
const dbPath = process.env.DB_PATH || path.join(dataDir, "news.db");
const sqlite = sqlite3.verbose();
const db = new sqlite.Database(dbPath);

// إنشاء الجداول + تهيئة البيانات
db.serialize(() => {
    // أقسام
    db.run(`CREATE TABLE IF NOT EXISTS sections (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL
  )`);

    // مقالات
    db.run(`CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    section TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT,
    image_url TEXT,
    author_id TEXT DEFAULT 'هيئة التحرير',
    is_urgent INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);

    // مستخدمون
    db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'viewer',
    created_at TEXT DEFAULT (datetime('now'))
  )`);

    // تهيئة الأقسام إن كانت فارغة
    db.get("SELECT COUNT(*) AS c FROM sections", (err, row) => {
        if (!err && row && row.c === 0) {
            const sections = [
                ["home", "الصفحة الرئيسية"],
                ["top", "أبرز الأخبار"],
                ["politics", "السياسة"],
                ["economy", "اقتصاد وتنمية"],
                ["tech", "التكنولوجيا"],
                ["society", "مشاكل المجتمع"],
                ["religion", "الدين"],
                ["weather", "الطقس والطالع"],
            ];
            const stmt = db.prepare("INSERT INTO sections (key, name) VALUES (?, ?)");
            sections.forEach(([k, n]) => stmt.run(k, n));
            stmt.finalize();
        }
    });

    // تهيئة حساب الأدمن (مرة واحدة)
    db.run(
        `INSERT OR IGNORE INTO users (username, password, role) VALUES ('hsony', '12345', 'admin')`
    );
});

// ====== رفع الصور (multer) ======
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const sanitized = file.originalname
            .replace(/\s+/g, "_")
            .replace(/[^\w\.-]/g, "");
        cb(null, Date.now() + "-" + sanitized);
    },
});
const upload = multer({ storage });

app.use("/uploads", express.static(uploadDir));

app.post("/api/upload", upload.single("image"), (req, res) => {
    if (!req.file)
        return res.status(400).json({ success: false, error: "لم يتم استلام ملف" });
    const rel = `/uploads/${req.file.filename}`;
    const abs = `${req.protocol}://${req.get("host")}${rel}`;
    res.json({ success: true, url: abs, path: rel });
});

// ====== دوال مساعدة ======
function isAdmin(req) {
    return req.header("x-admin-token") === ADMIN_TOKEN;
}

// ====== Auth ======
// تسجيل الدخول
app.post("/api/login", (req, res) => {
    const { username, password } = req.body || {};
    db.get(
        "SELECT * FROM users WHERE username = ? AND password = ?", [username, password],
        (err, row) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!row)
                return res
                    .status(401)
                    .json({ error: "اسم المستخدم أو كلمة المرور غير صحيحة" });
            res.json({
                success: true,
                user: { id: row.id, username: row.username, role: row.role },
            });
        }
    );
});

// إنشاء مستخدم جديد (مسموح فقط للتست أو عبر الأدمن توكن)
app.post("/api/register", (req, res) => {
    if (!isAdmin(req))
        return res.status(403).json({ error: "صلاحيات غير كافية" });
    const { username, password, role } = req.body || {};
    const stmt = db.prepare(
        "INSERT INTO users (username, password, role) VALUES (?, ?, ?)"
    );
    stmt.run(username, password, role || "viewer", function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, id: this.lastID });
    });
    stmt.finalize();
});

// عرض المستخدمين (أدمن)
app.get("/api/users", (req, res) => {
    if (!isAdmin(req))
        return res.status(403).json({ error: "صلاحيات غير كافية" });
    db.all(
        "SELECT id, username, role, created_at FROM users ORDER BY id DESC",
        (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows || []);
        }
    );
});

// تغيير رتبة المستخدم (أدمن)
app.patch("/api/users/:id/role", (req, res) => {
    if (!isAdmin(req))
        return res.status(403).json({ error: "صلاحيات غير كافية" });
    const { role } = req.body || {};
    db.run(
        "UPDATE users SET role = ? WHERE id = ?", [role, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: this.changes > 0 });
        }
    );
});

// ====== Sections ======
app.get("/api/sections", (req, res) => {
    db.all("SELECT * FROM sections ORDER BY id ASC", (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows || []);
    });
});

// ====== News API ======
app.get("/api/news", (req, res) => {
    db.all("SELECT * FROM articles ORDER BY id DESC", (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows || []);
    });
});

app.get("/api/news/:id", (req, res) => {
    db.get("SELECT * FROM articles WHERE id = ?", [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: "Not found" });
        res.json(row);
    });
});

// إضافة خبر (نقيده بتوكن الأدمن حالياً لتبسيط التجربة)
app.post("/api/news", (req, res) => {
    if (!isAdmin(req))
        return res.status(403).json({ error: "صلاحيات غير كافية" });

    const {
        section = "top",
            title = "",
            content = "",
            image_url = "",
            author_id = "هيئة التحرير",
            is_urgent = 0,
    } = req.body || {};
    if (!title) return res.status(400).json({ error: "title required" });

    const stmt = db.prepare(
        "INSERT INTO articles (section, title, content, image_url, author_id, is_urgent) VALUES (?, ?, ?, ?, ?, ?)"
    );
    stmt.run(
        section,
        title,
        content,
        image_url,
        author_id,
        Number(Boolean(is_urgent)),
        function(err) {
            // 👈 إصلاح مكان الـ callback
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, id: this.lastID });
        }
    );
    stmt.finalize();
});

// تعديل خبر
app.put("/api/news/:id", (req, res) => {
    if (!isAdmin(req))
        return res.status(403).json({ error: "صلاحيات غير كافية" });
    const { section, title, content, image_url, author_id, is_urgent } =
    req.body || {};
    const q = `UPDATE articles SET
      section=COALESCE(?, section),
      title=COALESCE(?, title),
      content=COALESCE(?, content),
      image_url=COALESCE(?, image_url),
      author_id=COALESCE(?, author_id),
      is_urgent=COALESCE(?, is_urgent)
     WHERE id = ?`;
    db.run(
        q, [
            section,
            title,
            content,
            image_url,
            author_id,
            is_urgent === undefined ? null : Number(Boolean(is_urgent)),
            req.params.id,
        ],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: this.changes > 0 });
        }
    );
});

// حذف خبر
app.delete("/api/news/:id", (req, res) => {
    if (!isAdmin(req))
        return res.status(403).json({ error: "صلاحيات غير كافية" });
    db.run("DELETE FROM articles WHERE id = ?", [req.params.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: this.changes > 0 });
    });
});

// ====== تشغيل السيرفر ======
const PORT = process.env.PORT || 4100;
app.listen(PORT, () =>
    console.log(`✅ Backend running on http://localhost:${PORT} — DB at ${dbPath}`)
);
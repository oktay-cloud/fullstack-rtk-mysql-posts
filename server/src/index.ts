import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool, initDatabase } from "./db";
import { ResultSetHeader, RowDataPacket } from "mysql2";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 1. Bütün postları gətir (GET /api/posts)
app.get("/api/posts", async (_req, res) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, userId, title, body, created_at FROM posts ORDER BY id DESC"
    );
    res.json(rows);
  } catch (error) {
    console.error("GET xətası:", error);
    res.status(500).json({ message: "Postlar yüklənərkən xəta baş verdi" });
  }
});

// 2. Yeni post yarat (POST /api/posts)
app.post("/api/posts", async (req, res) => {
  try {
    const { title, body, userId = 1 } = req.body;

    if (!title?.trim() || !body?.trim()) {
      return res.status(400).json({ message: "Başlıq və mətn boş ola bilməz" });
    }

    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO posts (userId, title, body) VALUES (?, ?, ?)",
      [userId, title.trim(), body.trim()]
    );

    const [newPost] = await pool.query<RowDataPacket[]>(
      "SELECT id, userId, title, body, created_at FROM posts WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json(newPost[0]);
  } catch (error) {
    console.error("POST xətası:", error);
    res.status(500).json({ message: "Post əlavə edilərkən xəta baş verdi" });
  }
});

// 3. Postu yenilə (PUT /api/posts/:id)
app.put("/api/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, body } = req.body;

    if (!title?.trim() || !body?.trim()) {
      return res.status(400).json({ message: "Başlıq və mətn boş ola bilməz" });
    }

    await pool.query(
      "UPDATE posts SET title = ?, body = ? WHERE id = ?",
      [title.trim(), body.trim(), id]
    );

    const [updatedPost] = await pool.query<RowDataPacket[]>(
      "SELECT id, userId, title, body, created_at FROM posts WHERE id = ?",
      [id]
    );

    res.json(updatedPost[0]);
  } catch (error) {
    console.error("PUT xətası:", error);
    res.status(500).json({ message: "Post yenilənərkən xəta baş verdi" });
  }
});

// 4. Postu sil (DELETE /api/posts/:id)
app.delete("/api/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM posts WHERE id = ?", [id]);
    res.json({ id: Number(id), message: "Post silindi" });
  } catch (error) {
    console.error("DELETE xətası:", error);
    res.status(500).json({ message: "Post silinərkən xəta baş verdi" });
  }
});

// Serveri başlat
initDatabase()
  .then(() => {
    app.listen(Number(PORT), "0.0.0.0", () => {
      console.log(`🚀 Server işləyir: http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MySQL bağlantı xətası:", err.message);
  });
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
};

const DB_NAME = process.env.DB_NAME || "rtk_posts_db";

export const pool = mysql.createPool({
  ...dbConfig,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

// Server işə düşəndə bazanı və cədvəli avtomatik yaradır
export async function initDatabase() {
  const connection = await mysql.createConnection(dbConfig);

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );
  await connection.query(`USE \`${DB_NAME}\``);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS posts (
      id INT AUTO_INCREMENT PRIMARY KEY,
      userId INT NOT NULL DEFAULT 1,
      title VARCHAR(255) NOT NULL,
      body TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Əgər cədvəl tam boşdursa, başlanğıc üçün 3 nümunə post əlavə et
  const [rows] = await connection.query<mysql.RowDataPacket[]>(
    "SELECT COUNT(*) as count FROM posts"
  );

  if (rows[0].count === 0) {
    await connection.query(
      `INSERT INTO posts (userId, title, body) VALUES
      (1, 'RTK Query və MySQL İnteqrasiyası', 'Bu post birbaşa lokal MySQL verilənlər bazasından gəlir.'),
      (1, 'providesTags və invalidatesTags', 'Real backend olduqda RTK Query keşi avtomatik özü yeniləyir.'),
      (2, 'Full-Stack React + TypeScript', 'Məlumatlar artıq səhifə yenilənəndə silinmir və bazada qalır.')`
    );
  }

  await connection.end();
  console.log("✅ MySQL bazası və posts cədvəli hazırdır!");
}
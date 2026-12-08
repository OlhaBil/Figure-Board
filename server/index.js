import express from "express";
import cors from "cors";
import { pool } from "./db.js";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get("/api/figures", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        id,
        title,
        author,
        manufacturer,
        img,
        release_year AS "releaseYear",
        date_obtained AS "dateObtained"
      FROM figures
      ORDER BY id;
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Failed to fetch figures:", error);
    res.status(500).json({ error: "Failed to fetch figures" });
  }
});

app.post("/api/figures", async (req, res) => {
  try {
    const { title, author, manufacturer, img, releaseYear, dateObtained } =
      req.body;

    const result = await pool.query(
      `INSERT INTO figures
        (title, author, manufacturer, img, release_year, date_obtained)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING
        id,
        title,
        author,
        manufacturer,
        img,
        release_year AS "releaseYear",
        date_obtained AS "dateObtained"`,
      [
        title,
        author ?? null,
        manufacturer ?? null,
        img ?? null,
        releaseYear ?? null,
        dateObtained ?? null,
      ],
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Failed to add figure:", error);
    res.status(500).json({ error: "Failed to add figure" });
  }
});

app.listen(3000, () => {
  console.log("server is running");
});

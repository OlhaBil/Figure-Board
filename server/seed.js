import { pool } from "./db.js";
import { figures } from "./initial-figures.js";

try {
  const result = await pool.query("SELECT COUNT(*) FROM figures");

  if (Number(result.rows[0].count) > 0) {
    console.log("Database already contains figures. Skipping seed.");
  } else {
    for (const figure of figures) {
      await pool.query(
        `INSERT INTO figures
          (title, author, manufacturer, img, release_year, date_obtained)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          figure.title,
          figure.author ?? null,
          figure.manufacturer ?? null,
          figure.img ?? null,
          figure.releaseYear ?? null,
          figure.dateObtained ?? null,
        ],
      );
    }

    console.log(`${figures.length} figures added to database.`);
  }
} catch (error) {
  console.error("Seeding failed:", error);
} finally {
  await pool.end();
}

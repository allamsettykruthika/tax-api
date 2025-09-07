const db = require("./src/db");

(async () => {
  try {
    const res = await db.query("SELECT NOW()");
    console.log("✅ Database connected:", res.rows[0]);
  } catch (err) {
    console.error("❌ Database connection error:", err);
  } finally {
    db.pool.end();
  }
})();

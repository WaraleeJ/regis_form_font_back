const express = require("express");
const db_assy = require("../db_connect/db");
const router = express.Router();

// yy
router.post("/data", async (req, res) => {
  try {
    const result = await db_assy.query(
      `
      
      `
    );
    res.json({ data: result });
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
    res.json({ data: err.messages });
  }
});

module.exports = router;

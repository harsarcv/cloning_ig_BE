const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const dbPath = path.join(__dirname, "db.json");

// GET semua postingan
router.get("/", (req, res) => {
  fs.readFile(dbPath, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({
        message: "Gagal membaca database",
      });
    }

    const database = JSON.parse(data);

    res.status(200).json({
      message: "Berhasil mengambil semua postingan",
      data: database.posts,
    });
  });
});

module.exports = router;

const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const dbPath = path.join(__dirname, "db.json");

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

router.post("/", (req, res) => {
  fs.readFile(dbPath, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({
        message: "Gagal membaca database",
      });
    }

    const database = JSON.parse(data);

    const newPost = {
      id: Date.now(),
      userId: req.body.userId,
      caption: req.body.caption,
      photos: req.body.photos || [],
      createdAt: new Date().toISOString(),
    };

    database.posts.push(newPost);

    fs.writeFile(dbPath, JSON.stringify(database, null, 2), (err) => {
      if (err) {
        return res.status(500).json({
          message: "Gagal menyimpan postingan",
        });
      }

      res.status(201).json({
        message: "Postingan berhasil dibuat",
        data: newPost,
      });
    });
  });
});

module.exports = router;

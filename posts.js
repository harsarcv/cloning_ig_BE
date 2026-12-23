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

router.get("/:id", (req, res) => {
  fs.readFile(dbPath, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({
        message: "Gagal membaca database",
      });
    }

    const database = JSON.parse(data);

    const post = database.posts.find(
      (item) => item.id === Number(req.params.id),
    );

    if (!post) {
      return res.status(404).json({
        message: "Postingan tidak ditemukan",
      });
    }

    res.status(200).json({
      message: "Berhasil mengambil detail postingan",
      data: post,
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
      id:
        database.posts.length > 0
          ? Math.max(...database.posts.map((post) => post.id)) + 1
          : 1,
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

router.put("/:id", (req, res) => {
  fs.readFile(dbPath, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({
        message: "Gagal membaca database",
      });
    }

    const database = JSON.parse(data);

    const post = database.posts.find(
      (item) => item.id === Number(req.params.id),
    );

    if (!post) {
      return res.status(404).json({
        message: "Postingan tidak ditemukan",
      });
    }

    const { caption, photos } = req.body;

    if (caption !== undefined) {
      if (typeof caption !== "string" || !caption.trim()) {
        return res.status(400).json({
          message: "Caption tidak boleh kosong",
        });
      }

      post.caption = caption.trim();
    }

    if (photos !== undefined) {
      if (!Array.isArray(photos)) {
        return res.status(400).json({
          message: "Photos harus berupa array",
        });
      }

      post.photos = photos;
    }

    if (caption === undefined && photos === undefined) {
      return res.status(400).json({
        message: "Tidak ada data yang diperbarui",
      });
    }

    post.updatedAt = new Date().toISOString();

    fs.writeFile(dbPath, JSON.stringify(database, null, 2), (err) => {
      if (err) {
        return res.status(500).json({
          message: "Gagal memperbarui postingan",
        });
      }

      res.status(200).json({
        message: "Postingan berhasil diperbarui",
        data: post,
      });
    });
  });
});

router.delete("/:id", (req, res) => {
  fs.readFile(dbPath, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({
        message: "Gagal membaca database",
      });
    }

    const database = JSON.parse(data);

    const postIndex = database.posts.findIndex(
      (item) => item.id === Number(req.params.id),
    );

    if (postIndex === -1) {
      return res.status(404).json({
        message: "Postingan tidak ditemukan",
      });
    }

    const deletedPost = database.posts.splice(postIndex, 1)[0];

    fs.writeFile(dbPath, JSON.stringify(database, null, 2), (err) => {
      if (err) {
        return res.status(500).json({
          message: "Gagal menghapus postingan",
        });
      }

      res.status(200).json({
        message: "Postingan berhasil dihapus",
        data: deletedPost,
      });
    });
  });
});

module.exports = router;

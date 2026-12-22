const express = require("express");
const postRoutes = require("./posts");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/posts", postRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

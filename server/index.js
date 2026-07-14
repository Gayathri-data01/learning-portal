const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const FILE = "bookmarks.json";

if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, "[]");
}

app.get("/bookmarks", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));
  res.json(data);
});

app.post("/bookmarks", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));

  data.push(req.body);

  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

  res.json({ message: "Bookmark saved" });
});

app.delete("/bookmarks/:id", (req, res) => {
  const id = Number(req.params.id);

  const data = JSON.parse(fs.readFileSync(FILE));

  const updated = data.filter((b) => b.id !== id);

  fs.writeFileSync(FILE, JSON.stringify(updated, null, 2));

  res.json(updated);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
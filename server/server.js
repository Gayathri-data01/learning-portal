const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const videos = [
  {
    id: 1,
    title: "React Basics",
    url: "/videos/react.mp4"
  }
];

app.get("/videos", (req, res) => {
  res.json(videos);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
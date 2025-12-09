const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// serve static files
app.use(express.static("public"));

// test route
app.get("/api", (req, res) => {
  res.json({ message: "API is working 🚀" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

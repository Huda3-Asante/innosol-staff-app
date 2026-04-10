const express = require("express");
const path = require("path");
const cors = require("cors");
require("dotenv").config();

const staffRoutes = require("./routes/staffRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api", staffRoutes);

// Load homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API documentation page
app.get("/api-docs", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "api.html"));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
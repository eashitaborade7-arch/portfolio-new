require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "eashita_portfolio",
  waitForConnections: true,
  connectionLimit: 10
});

// Public API: portfolio projects
app.get("/api/projects", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, description, tech_stack, project_link, image_path FROM projects ORDER BY id ASC"
    );
    res.json(rows);
  } catch (error) {
    console.error("Project API error:", error.message);
    res.status(500).json({ message: "Could not load projects. Please try again later." });
  }
});

// Public API: save a visitor's contact message
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: "Please complete all fields." });
  }
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanMessage = String(message).trim();

  if (cleanName.length > 100 || cleanEmail.length > 150 || cleanMessage.length > 2000) {
    return res.status(400).json({ message: "Please keep your details within the allowed length." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ message: "Please enter a valid email address." });
  }

  try {
    await pool.execute(
      "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)",
      [cleanName, cleanEmail, cleanMessage]
    );
    res.status(201).json({ message: "Thanks for reaching out! Your message has been saved." });
  } catch (error) {
    console.error("Contact API error:", error.message);
    res.status(500).json({ message: "Your message could not be saved. Please try again later." });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Portfolio running at http://localhost:${port}`));

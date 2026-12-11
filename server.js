require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data", "messages.json");

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many messages. Please try again later." }
});

function readMessages() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch {
    return [];
  }
}

function saveMessages(messages) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(messages, null, 2));
}

app.get("/api/config", (_req, res) => {
  res.json({ mapDestination: process.env.MAP_DESTINATION || "Add your location in .env" });
});

app.post("/api/contact", contactLimiter, (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (![name, email, message].every(v => typeof v === "string" && v.trim())) {
    return res.status(400).json({ error: "Please complete your name, email, and message." });
  }
  if (name.length > 80 || email.length > 160 || (subject || "").length > 120 || message.length > 3000) {
    return res.status(400).json({ error: "One or more fields are too long." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  const messages = readMessages();
  messages.unshift({
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim(),
    subject: String(subject || "").trim(),
    message: message.trim(),
    createdAt: new Date().toISOString()
  });
  saveMessages(messages);
  res.status(201).json({ success: true, message: "Thanks! Your message has been sent." });
});

// Simple password-protected admin API. Set a strong ADMIN_PASSWORD in .env.
function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_PASSWORD;
  const supplied = req.get("x-admin-password");
  if (!expected || expected === "change-this-password" || supplied !== expected) {
    return res.status(401).json({ error: "Unauthorized. Set a private ADMIN_PASSWORD in .env." });
  }
  next();
}

app.get("/api/admin/messages", requireAdmin, (_req, res) => {
  res.json(readMessages());
});

app.delete("/api/admin/messages/:id", requireAdmin, (req, res) => {
  const messages = readMessages();
  const updated = messages.filter(item => item.id !== req.params.id);
  saveMessages(updated);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Portfolio running at http://localhost:${PORT}`);
});
import "dotenv/config";
import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const TOKEN = process.env.BOT_TOKEN; // store token safely in env variable
const CHAT_ID = process.env.CHAT_ID; // your test chat id

// Test route
app.get("/", (req, res) => {
  res.send("Bot server is running ✅");
});

// Send message endpoint
app.get("/send", async (req, res) => {
  try {
    const text = req.query.text || "Hello from Node.js 🚀";

    const response = await fetch(
      `https://api.telegram.org/bot${TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text,
        }),
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).send(err.toString());
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Bot running on port ${PORT}`));

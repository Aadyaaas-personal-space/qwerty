const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    // Replace this with your real AI API call
    // Demo intelligent fallback
    const reply = `You asked: "${userMessage}".
This is where your real AI response will come from.
Connect this backend with an AI model API to answer anything.`;

    res.json({ reply });
  } catch (error) {
    res.status(500).json({ reply: "Server error occurred." });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
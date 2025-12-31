const express = require("express");
const cors = require("cors");
const connectToMongo = require("./db");

const app = express();
const PORT = process.env.PORT || 8181;

// Middleware
app.use(express.json());
app.use(cors({ origin: "*", credentials: true }));

// Connect DB
connectToMongo();

// Routes
app.use("/api/auth", require("./routes/auth"));

// Health check
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

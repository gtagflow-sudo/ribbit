import express from "express";
import bodyParser from "body-parser";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Stores registered servers
let servers = [];

// Root route for testing in browser
app.get("/", (req, res) => {
  res.send("✅ Matchmaking server is running!");
});

// Host registers itself
app.post("/register", (req, res) => {
  const { ip, port } = req.body;
  if (!ip || !port) return res.status(400).send("Missing IP or port");

  // Remove old entry if already exists
  servers = servers.filter(s => s.ip !== ip || s.port !== port);

  servers.push({ ip, port, time: Date.now() });
  res.send("Server registered");
  console.log(`✅ Server registered: ${ip}:${port}`);
});

// Clients request list of servers
app.get("/list", (req, res) => {
  // Remove servers older than 60 seconds
  servers = servers.filter(s => Date.now() - s.time < 60000);
  res.json(servers);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Matchmaking server running on port ${PORT}`);
});

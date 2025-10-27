const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Enable CORS so clients can reach this from anywhere
app.use(cors());
app.use(bodyParser.json());

// In-memory host list (IP + port)
let hosts = [];

// GET /gethosts -> return list of available hosts
app.get('/gethosts', (req, res) => {
    res.json(hosts);
});

// POST /register -> add yourself as a host
app.post('/register', (req, res) => {
    const host = req.body; // { ip: "x.x.x.x", port: 7777 }
    const exists = hosts.find(h => h.ip === host.ip && h.port === host.port);

    if (!exists)
        hosts.push(host);

    console.log("Registered host:", host);
    res.json({ status: "ok" });
});

// POST /unregister -> remove yourself
app.post('/unregister', (req, res) => {
    const host = req.body;
    hosts = hosts.filter(h => !(h.ip === host.ip && h.port === host.port));
    console.log("Unregistered host:", host);
    res.json({ status: "ok" });
});

// Auto-remove inactive hosts every 60 seconds (optional)
setInterval(() => {
    // For now, we keep it simple; could add timestamps for cleanup
}, 60000);

app.listen(PORT, () => {
    console.log(`Matchmaking server running on port ${PORT}`);
});
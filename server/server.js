const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let queue = [
  { id: 1, name: "Ali", phone: "+998901111111" },
  { id: 2, name: "Vali", phone: "+998902222222" },
];

let current = null;

app.get("/api/queue", (req, res) => {
  res.json({ queue, current });
});

app.post("/api/next", (req, res) => {
  if (queue.length === 0) return res.send("empty");

  current = queue.shift();
  res.send("ok");
});

app.post("/api/finish", (req, res) => {
  if (queue.length > 0) {
    const next = queue[0];
    console.log("SMS yuborildi:", next.phone);
  }

  current = null;
  res.send("done");
});

app.listen(5000, () => console.log("Server ishlayapti 🚀"));
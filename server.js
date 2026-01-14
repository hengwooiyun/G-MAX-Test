const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];

// READ
app.get("/users", (req, res) => {
  res.json(users);
});

// CREATE
app.post("/users", (req, res) => {
  const user = { id: Date.now(), name: req.body.name };
  users.push(user);
  res.json(user);
});

// UPDATE
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  users = users.map(u =>
    u.id === id ? { ...u, name: req.body.name } : u
  );
  res.json({ message: "Updated" });
});

// DELETE
app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  users = users.filter(u => u.id !== id);
  res.json({ message: "Deleted" });
});

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});

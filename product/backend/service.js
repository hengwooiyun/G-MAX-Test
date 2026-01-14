const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let products = [];

// READ
app.get("/products", (req, res) => {
  res.json(products);
});

// CREATE
app.post("/products", (req, res) => {
  const product = {
    id: Date.now(),
    name: req.body.name,
    price: req.body.price
  };
  products.push(product);
  res.json(product);
});

// UPDATE
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  products = products.map(p =>
    p.id === id ? { ...p, ...req.body } : p
  );
  res.json({ message: "Updated" });
});

// DELETE
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  products = products.filter(p => p.id !== id);
  res.json({ message: "Deleted" });
});

app.listen(6000, () => {
  console.log("Product backend running at http://localhost:6000");
});

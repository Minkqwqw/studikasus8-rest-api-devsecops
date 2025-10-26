const express = require("express");
const app = express();

app.use(express.json());

let books = [];

// GET semua buku
app.get("/books", (req, res) => {
  res.json(books);
});

// POST tambah buku baru
app.post("/books", (req, res) => {
  books.push(req.body);
  res.status(201).send("Book added.");
});

app.listen(3000, () => {
  console.log("API aktif di http://localhost:3000");
});

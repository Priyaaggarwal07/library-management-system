const express = require("express");
const router = express.Router();

const {
  addBook,
  getBooks,
  deleteBook
} = require("../controllers/bookController");

// Admin
router.post("/", addBook);
router.delete("/:id", deleteBook);

// Both
router.get("/", getBooks);

module.exports = router;
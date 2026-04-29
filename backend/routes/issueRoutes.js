const express = require("express");
const router = express.Router();

const {
  issueBook,
  getUserIssues,
  getAllIssues,
  returnBook
} = require("../controllers/issueController");

// Student
router.post("/", issueBook);
router.get("/:userId", getUserIssues);

// Admin
router.get("/", getAllIssues);
router.delete("/:id", returnBook);

module.exports = router;
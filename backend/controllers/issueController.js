const Issue = require("../models/issue");
const Book = require("../models/Book");

exports.issueBook = async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    const book = await Book.findById(bookId);

    if (!book || book.quantity <= 0) {
      return res.status(400).json({ msg: "Book not available" });
    }

    const issue = new Issue({ userId, bookId });
    await issue.save();

    book.quantity -= 1;
    await book.save();

    res.json(issue);

  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getUserIssues = async (req, res) => {
  const data = await Issue.find({ userId: req.params.userId })
    .populate("bookId");
  res.json(data);
};

exports.getAllIssues = async (req, res) => {
  const data = await Issue.find()
    .populate("userId")
    .populate("bookId");
  res.json(data);
};

exports.returnBook = async (req, res) => {
  const issue = await Issue.findById(req.params.id);

  const book = await Book.findById(issue.bookId);
  book.quantity += 1;
  await book.save();

  await Issue.findByIdAndDelete(req.params.id);

  res.json({ msg: "Returned" });
};
const Book = require("../models/Book");

exports.getRecommendations = async (req, res) => {
  const books = await Book.find().limit(5);
  res.json(books);
};
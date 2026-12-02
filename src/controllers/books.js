const { Book } = require("../models");

const getBooks = async (request, response) => {
  const books = await Book.find();
  response.json(books);
};

const getBook = async (request, response) => {
  const book = await Book.findById(request.params.book_id);
  if (!book) {
    response.status(404).json({ message: "Book not found" });
    return;
  }

  response.json(book);
};

const createBook = async (request, response) => {
  const book = await Book.create(request.body);
  response.status(201).json(book);
};

const updateBook = async (request, response) => {
  const book = await Book.findByIdAndUpdate(
    request.params.book_id,
    request.body,
    { new: true, runValidators: true },
  );
  if (!book) {
    response.status(404).json({ message: "Book not found" });
    return;
  }

  response.json(book);
};

const deleteBook = async (request, response) => {
  const book = await Book.findByIdAndDelete(request.params.book_id);
  if (!book) {
    response.status(404).json({ message: "Book not found" });
    return;
  }

  response.json(book);
};

module.exports = {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
};

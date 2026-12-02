const { User, Book } = require("../models");

const getUsers = async (request, response) => {
  const users = await User.find();
  response.json(users);
};

const getUser = async (request, response) => {
  const user = await User.findById(request.params.user_id);
  if (!user) {
    response.status(404).json({ message: "User not found" });
    return;
  }

  response.json(user);
};

const createUser = async (request, response) => {
  const user = await User.create(request.body);
  response.status(201).json(user);
};

const updateUser = async (request, response) => {
  const user = await User.findByIdAndUpdate(
    request.params.user_id,
    request.body,
    { new: true, runValidators: true },
  );
  if (!user) {
    response.status(404).json({ message: "User not found" });
    return;
  }

  response.json(user);
};

const deleteUser = async (request, response) => {
  const user = await User.findByIdAndDelete(request.params.user_id);
  if (!user) {
    response.status(404).json({ message: "User not found" });
    return;
  }

  response.json(user);
};

const getUserBooks = async (request, response) => {
  const user = await User.findById(request.params.user_id).populate("books");
  if (!user) {
    response.status(404).json({ message: "User not found" });
    return;
  }

  response.json(user.books);
};

const addBookToUser = async (request, response) => {
  const user = await User.findById(request.params.user_id);
  if (!user) {
    response.status(404).json({ message: "User not found" });
    return;
  }

  const book = await Book.findById(request.params.book_id);
  if (!book) {
    response.status(404).json({ message: "Book not found" });
    return;
  }

  user.books.addToSet(book._id);
  await user.save();
  await user.populate("books");

  response.status(201).json(user);
};

const deleteBookFromUser = async (request, response) => {
  const user = await User.findById(request.params.user_id);
  if (!user) {
    response.status(404).json({ message: "User not found" });
    return;
  }

  const bookIndex = user.books.findIndex(
    (bookId) => bookId.toString() === request.params.book_id,
  );
  if (bookIndex === -1) {
    response.status(404).json({ message: "Book not found for user" });
    return;
  }

  user.books.splice(bookIndex, 1);
  await user.save();
  await user.populate("books");

  response.json(user);
};

module.exports = {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  getUserBooks,
  addBookToUser,
  deleteBookFromUser,
};

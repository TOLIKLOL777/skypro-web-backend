const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    trim: true,
  },
  username: {
    type: String,
    required: true,
    minlength: 2,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    minlength: 5,
    trim: true,
  },
  books: [{ type: mongoose.Schema.Types.ObjectId, ref: "Book" }],
});

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 2,
    trim: true,
  },
  author: {
    type: String,
    required: true,
    minlength: 2,
    trim: true,
  },
  year: {
    type: Number,
    required: true,
  },
});

module.exports = {
  User: mongoose.models.User || mongoose.model("User", userSchema),
  Book: mongoose.models.Book || mongoose.model("Book", bookSchema),
};

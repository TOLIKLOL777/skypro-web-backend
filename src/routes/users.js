const router = require("express").Router();
const {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  getUserBooks,
  addBookToUser,
  deleteBookFromUser,
} = require("../controllers/users");

router.get("/users", getUsers);
router.get("/users/:user_id", getUser);
router.get("/users/:user_id/books", getUserBooks);
router.post("/users", createUser);
router.post("/users/:user_id/books/:book_id", addBookToUser);
router.patch("/users/:user_id", updateUser);
router.delete("/users/:user_id/books/:book_id", deleteBookFromUser);
router.delete("/users/:user_id", deleteUser);

module.exports = router;
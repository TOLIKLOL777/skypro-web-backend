const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");
const usersRouter = require("./routes/users");
const booksRouter = require("./routes/books");

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3005;
const DATABASE_URL =
  process.env.DATABASE_URL ||
  "mongodb+srv://admin:admin@application.nt8uqst.mongodb.net/";

app.use(cors());
app.use(bodyParser.json());
app.use(usersRouter);
app.use(booksRouter);

app.use((request, response) => {
  response.status(404).json({ message: "Route not found" });
});

app.use((error, request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof mongoose.Error.ValidationError) {
    response.status(400).json({ message: error.message });
    return;
  }

  if (error instanceof mongoose.Error.CastError && error.path === "_id") {
    response.status(404).json({ message: "Entity not found" });
    return;
  }

  if (
    error instanceof mongoose.Error.CastError ||
    (error.status === 400 && error.type === "entity.parse.failed")
  ) {
    response.status(400).json({ message: error.message });
    return;
  }

  console.error(error);
  response.status(500).json({ message: "Internal server error" });
});

mongoose
  .connect(DATABASE_URL)
  .then(() => {
    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Сервер запущен по адресу http://127.0.0.1:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Не удалось подключиться к MongoDB:", error);
    process.exitCode = 1;
  });

const { User } = require("../models");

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

module.exports = {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
};

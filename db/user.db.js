const { User } = require('../models');

//Create a new user
async function createUser(userData) {
  return User.create(userData);
}

// Find a new user using the id
async function getUserById(id) {
  return User.findByPk(id);
}

//Find a new user using their email
async function getUserByEmail(email) {
  return User.findOne({ where: { email } });
}

//Get all the user
async function getAllUsers() {
  return User.findAll();
}

//Update a specific user, using their id and update the data
async function updateUser(id, data) {
  const user = await User.findByPk(id);
  if (!user) return null;
  return user.update(data);
}

// Delete a user using their unique id.
async function deleteUser(id) {
  const user = await User.findByPk(id);
  if (!user) return null;
  await user.destroy(); //Fetches data first using the pk before finally deleting it
  return true;
}

module.exports = {
  createUser,
  getUserById,
  getUserByEmail,
  getAllUsers,
  updateUser,
  deleteUser
};

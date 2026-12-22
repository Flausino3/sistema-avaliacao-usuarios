const User = require("../models/user");

// criar usuario



const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// listar usuarios

const getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// listar usuario por id

const getUsersById = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" });

  res.json(user);
};

// atualizar usuário

const updateUser = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" });

  try {
    await user.update(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
};

// deletar usuário

const deleteUser = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" });

  await user.destroy();
  res.json({ message: "usuário deletado" });
};

module.exports = {
  createUser,
  getUsers,
  getUsersById,
  updateUser,
  deleteUser
};
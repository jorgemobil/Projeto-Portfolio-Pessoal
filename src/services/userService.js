const { db } = require('../models/db');

function listarTodos() {
  return db.usuarios;
}

function findByEmail(email) {
  return db.usuarios.find(u => u.email === email);
}

function findById(id) {
  return db.usuarios.find(u => u.id === Number(id));
}

function createUser({ name, email, password, role }) {
  const existing = findByEmail(email);
  if (existing) throw new Error('Usuário com este email já existe');
  const usuario = { id: db.nextUsuarioId++, name, email, password, role };
  db.usuarios.push(usuario);
  return usuario;
}

function updateUser(id, { name, email, password, role }) {
  const usuario = findById(id);
  if (!usuario) return null;
  if (email && email !== usuario.email) {
    const exists = findByEmail(email);
    if (exists) throw new Error('Email já em uso');
    usuario.email = email;
  }
  if (name) usuario.name = name;
  if (password) usuario.password = password;
  if (role) usuario.role = role;
  return usuario;
}

function deleteUser(id) {
  const idx = db.usuarios.findIndex(u => u.id === Number(id));
  if (idx === -1) return false;
  db.usuarios.splice(idx, 1);
  return true;
}

module.exports = { listarTodos, findByEmail, findById, createUser, updateUser, deleteUser };

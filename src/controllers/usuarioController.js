const userService = require('../services/userService');

function listar(req, res) {
  res.json(userService.listarTodos());
}

function obterPorId(req, res) {
  const usuario = userService.findById(req.params.id);
  if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' });
  res.json(usuario);
}

function criar(req, res) {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role) return res.status(400).json({ error: 'Campos obrigatórios: name, email, password, role' });
  try {
    const usuario = userService.createUser({ name, email, password, role });
    res.status(201).json(usuario);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

function atualizar(req, res) {
  try {
    const usuario = userService.updateUser(req.params.id, req.body);
    if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.json(usuario);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

function remover(req, res) {
  const ok = userService.deleteUser(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Usuário não encontrado' });
  res.status(204).send();
}

module.exports = { listar, obterPorId, criar, atualizar, remover };

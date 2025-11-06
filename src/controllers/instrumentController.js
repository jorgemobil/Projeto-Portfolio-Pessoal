const instrumentService = require('../services/instrumentService');

function listar(req, res) {
  const items = instrumentService.listAll();
  res.json(items);
}

function obterPorId(req, res) {
  const inst = instrumentService.findById(req.params.id);
  if (!inst) return res.status(404).json({ error: 'Instrumento não encontrado' });
  res.json(inst);
}

function criar(req, res) {
  const { name, color, quantity } = req.body;
  if (!name || quantity === undefined) return res.status(400).json({ error: 'name e quantity são obrigatórios' });
  const inst = instrumentService.createInstrument({ name, color, quantity });
  res.status(201).json(inst);
}

function atualizar(req, res) {
  const inst = instrumentService.updateInstrument(req.params.id, req.body);
  if (!inst) return res.status(404).json({ error: 'Instrumento não encontrado' });
  res.json(inst);
}

function remover(req, res) {
  const ok = instrumentService.deleteInstrument(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Instrumento não encontrado' });
  res.status(204).send();
}

module.exports = { listar, obterPorId, criar, atualizar, remover };

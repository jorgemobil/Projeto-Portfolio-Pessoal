const { db } = require('../models/db');

function listAll() {
  return db.instrumentos;
}

function findById(id) {
  return db.instrumentos.find(i => i.id === Number(id));
}

function createInstrument({ name, color, quantity }) {
  const instrumento = { id: db.nextInstrumentoId++, name, color, quantity: Number(quantity) };
  db.instrumentos.push(instrumento);
  return instrumento;
}

function updateInstrument(id, { name, color, quantity }) {
  const inst = findById(id);
  if (!inst) return null;
  if (name) inst.name = name;
  if (color) inst.color = color;
  if (quantity !== undefined) inst.quantity = Number(quantity);
  return inst;
}

function deleteInstrument(id) {
  const idx = db.instrumentos.findIndex(i => i.id === Number(id));
  if (idx === -1) return false;
  db.instrumentos.splice(idx, 1);
  return true;
}

module.exports = { listAll, findById, createInstrument, updateInstrument, deleteInstrument };

const jwt = require('jsonwebtoken');
const { findByEmail } = require('../services/userService');

const JWT_SECRET = process.env.JWT_SECRET || 'mudar_esta_chave_em_producao';
const JWT_EXPIRES_IN = '8h';

function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'email e password são necessários' });

  const user = findByEmail(email);
  if (!user || user.password !== password) return res.status(401).json({ error: 'Credenciais inválidas' });

  const payload = { id: user.id, role: user.role, name: user.name };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}

module.exports = { login };

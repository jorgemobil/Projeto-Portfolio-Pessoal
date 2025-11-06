const express = require('express');
const router = express.Router();
const controller = require('../controllers/usuarioController');
const { authenticate, authorizeRoles } = require('../middleware/auth');

// Listar todos (público)
router.get('/', controller.listar);
// Obter por id (público)
router.get('/:id', controller.obterPorId);

// Criar usuário (apenas Encarregado Regional pode criar ambos)
router.post('/', authenticate, authorizeRoles('encarregado_regional'), controller.criar);
// Atualizar usuário (apenas Encarregado Regional pode editar ambos)
router.put('/:id', authenticate, authorizeRoles('encarregado_regional'), controller.atualizar);
// Excluir usuário (apenas Encarregado Regional pode excluir ambos)
router.delete('/:id', authenticate, authorizeRoles('encarregado_regional'), controller.remover);

module.exports = router;

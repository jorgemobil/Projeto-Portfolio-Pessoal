const express = require('express');
const router = express.Router();
const controller = require('../controllers/instrumentController');
const { authenticate, authorizeRoles } = require('../middleware/auth');

// Listar e obter (público)
router.get('/', controller.listar);
router.get('/:id', controller.obterPorId);

// Criar, editar, excluir (protegido)
router.post('/', authenticate, authorizeRoles('encarregado_regional', 'secretario_musica'), controller.criar);
router.put('/:id', authenticate, authorizeRoles('encarregado_regional', 'secretario_musica'), controller.atualizar);
router.delete('/:id', authenticate, authorizeRoles('encarregado_regional', 'secretario_musica'), controller.remover);

module.exports = router;

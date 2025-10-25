// routes/cuentas.routes.js

const express = require('express');
const router = express.Router();
const cuentasController = require('../controllers/cuentas.controller');

// Ruta para consulta con filtros (queryParam, isActive, etc.)
router.get('/', cuentasController.getCuentaByQuery);

// Ruta para obtener por ID específico
router.get('/:id', cuentasController.getCuentaById);

// Ruta opcional para balance
router.get('/extra/balance', cuentasController.getCuentasBalance);

module.exports = router;

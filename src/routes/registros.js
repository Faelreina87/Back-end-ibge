const express = require('express');
const Registro = require('../models/Registro');

const router = express.Router();

// POST /registros -> salva a localização do usuário + dados do IBGE
router.post('/', async (req, res) => {
  try {
    const registro = await Registro.create(req.body); // o Mongoose valida antes de salvar
    res.status(201).json(registro);
  } catch (err) {
    // Erro de validação do schema (campo faltando, latitude fora da faixa, etc.)
    if (err.name === 'ValidationError') {
      const detalhes = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ erro: 'Dados inválidos', detalhes });
    }
    console.error(err);
    res.status(500).json({ erro: 'Erro ao salvar o registro' });
  }
});

// GET /registros -> lista o histórico (mais recentes primeiro)
router.get('/', async (req, res) => {
  try {
    const registros = await Registro.find().sort({ createdAt: -1 });
    res.json(registros);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao buscar os registros' });
  }
});

module.exports = router;

require('dotenv').config(); // carrega as variáveis do arquivo .env
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const registrosRoutes = require('./routes/registros');

const app = express();

app.use(cors());         // permite que o app mobile acesse a API
app.use(express.json()); // lê o corpo das requisições em JSON

// Rota de teste: confirma que a API está no ar
app.get('/', (req, res) => res.json({ status: 'ok', rotas: ['POST /registros', 'GET /registros'] }));

app.use('/registros', registrosRoutes);

const PORT = process.env.PORT || 3000;

// Conecta ao MongoDB e só então sobe o servidor
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB conectado');
    app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
  })
  .catch((err) => {
    console.error('Falha ao conectar no MongoDB:', err.message);
    process.exit(1);
  });

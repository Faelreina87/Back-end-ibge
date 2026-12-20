const mongoose = require('mongoose');

// Schema: define a "forma" do documento salvo no MongoDB.
// A validação (campos obrigatórios, faixas de valores) é feita pelo próprio Mongoose.
const registroSchema = new mongoose.Schema(
  {
    // Coordenadas capturadas pelo GPS do aparelho
    localizacao: {
      latitude: { type: Number, required: [true, 'latitude é obrigatória'], min: -90, max: 90 },
      longitude: { type: Number, required: [true, 'longitude é obrigatória'], min: -180, max: 180 },
    },

    // Dados da API de localidades do IBGE
    ibge: {
      estadoId: { type: Number, required: [true, 'estadoId é obrigatório'] },
      estadoSigla: { type: String, required: [true, 'estadoSigla é obrigatória'], trim: true },
      estadoNome: { type: String, required: [true, 'estadoNome é obrigatório'], trim: true },
      municipioId: { type: Number, required: [true, 'municipioId é obrigatório'] },
      municipioNome: { type: String, required: [true, 'municipioNome é obrigatório'], trim: true },
    },
  },
  // timestamps: true cria os campos createdAt e updatedAt automaticamente
  { timestamps: true }
);

module.exports = mongoose.model('Registro', registroSchema);

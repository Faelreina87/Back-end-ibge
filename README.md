# ibge-geo-backend

API REST em **Node.js + Express + MongoDB (Mongoose)** que salva a localização do usuário (GPS) junto com os dados de estado/município obtidos na API de Localidades do IBGE. Consumida pelo app mobile `ibge-geo-app` (React Native).

## Estrutura

```
src/
├── models/Registro.js     # schema do Mongoose (com validação)
├── routes/registros.js    # rotas POST e GET
└── server.js              # Express + conexão com o MongoDB
```

## Como rodar

1. Crie um cluster gratuito no **MongoDB Atlas**:
   - *Database Access*: crie um usuário com senha só de letras e números.
   - *Network Access*: libere o IP `0.0.0.0/0`.
   - *Connect → Drivers*: copie a string `mongodb+srv://...`.
2. Instale e configure:

```bash
npm install
cp .env.example .env   # edite MONGODB_URI com usuário, senha e host
npm run dev
```

O terminal deve mostrar `MongoDB conectado`.

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| POST | `/registros` | Salva localização + dados do IBGE (201, ou 400 se inválido) |
| GET | `/registros` | Lista o histórico, do mais recente ao mais antigo |

### Exemplo de POST

```bash
curl -X POST http://localhost:3000/registros -H "Content-Type: application/json" -d '{
  "localizacao": { "latitude": -8.0476, "longitude": -34.877 },
  "ibge": {
    "estadoId": 26, "estadoSigla": "PE", "estadoNome": "Pernambuco",
    "municipioId": 2611606, "municipioNome": "Recife"
  }
}'
curl http://localhost:3000/registros
```

## Problemas comuns

| Erro | Solução |
|---|---|
| `bad auth` | Usuário ou senha errados na `MONGODB_URI` |
| `Server selection timed out` | Libere o IP no *Network Access* do Atlas |
| `querySrv ECONNREFUSED` | Use a *Standard connection string* do Atlas |
| App não acessa no Codespaces | Aba *Ports* → porta 3000 → *Public* |

## Licença
MIT

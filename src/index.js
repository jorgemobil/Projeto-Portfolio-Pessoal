const express = require('express');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../resources/swagger.json');

const authRoutes = require('./routes/auth');
const instrumentRoutes = require('./routes/instruments');
const usuarioRoutes = require('./routes/usuarios');

const { seedData } = require('./models/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Seed inicial
seedData();

// Rotas públicas e protegidas
app.use('/auth', authRoutes);
app.use('/instruments', instrumentRoutes);
app.use('/usuarios', usuarioRoutes);

// Swagger UI
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => {
  res.json({ mensagem: 'Instrument Inventory API - veja /docs para documentação Swagger' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Erro interno do servidor' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Swagger disponível em http://localhost:${PORT}/docs`);
});

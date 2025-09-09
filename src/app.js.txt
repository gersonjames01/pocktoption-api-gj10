const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rotas
const authRoutes = require('./routes/auth');
const tradingRoutes = require('./routes/trading');

app.use('/api/auth', authRoutes);
app.use('/api/trading', tradingRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
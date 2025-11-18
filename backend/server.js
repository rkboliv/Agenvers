const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/authRoutes'); // Importando as rotas de autenticação

// Configuração de variáveis de ambiente
dotenv.config();

const app = express();

// Middleware
app.use(cors());  // Para permitir requisições de outros domínios (CORS)
app.use(bodyParser.json());  // Para ler dados JSON no corpo das requisições

// Configuração das rotas
app.use('/api/auth', authRoutes); // Rota de autenticação

// Configuração da porta do servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

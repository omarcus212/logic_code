import express from 'express';
import cors from 'cors';
import desafiosRoutes from './routes/desafiosRoutes.js';
import execucaoRoutes from './routes/execucaoRoutes.js';

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors()); // Permite que o React acesse o backend
app.use(express.json()); // Permite receber JSON no body das requisições

// Rotas
app.use('/api/desafios', desafiosRoutes);
app.use('/api/executar', execucaoRoutes);

// Rota de teste
app.get('/', (req, res) => {
  res.json({ message: 'Servidor rodando! 🚀' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
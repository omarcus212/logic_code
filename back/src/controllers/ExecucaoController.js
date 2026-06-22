import { ExecutionService } from '../services/ExecutionService.js';

export const ExecucaoController = {
  async executar(req, res) {
    const { idDesafio, codigo, linguagem } = req.body;

    if (!idDesafio || !codigo || !linguagem) {
      return res.status(400).json({ erro: 'Campos obrigatórios: idDesafio, codigo, linguagem' });
    }

    if (!['js', 'javascript', 'php'].includes(linguagem)) {
      return res.status(400).json({ erro: 'Linguagem não suportada. Use: js ou php' });
    }

    const resultado = await ExecutionService.testarCodigo(idDesafio, codigo, linguagem);
    res.json(resultado);
  }
};
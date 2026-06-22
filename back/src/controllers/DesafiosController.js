import { JsonService } from '../services/JsonService.js';

export const DesafiosController = {
  listar(req, res) {
    const desafios = JsonService.listarTodos();
    res.json(desafios);
  },

  buscarPorId(req, res) {
    const desafio = JsonService.buscarPorId(req.params.id);
    
    if (!desafio) {
      return res.status(404).json({ erro: 'Desafio não encontrado' });
    }
    
    res.json(desafio);
  },

  criar(req, res) {
    const novoDesafio = JsonService.adicionar(req.body);
    res.status(201).json(novoDesafio);
  }
};
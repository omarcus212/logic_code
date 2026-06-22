import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

export const desafiosService = {
  listar: () => api.get('/desafios'),
  buscarPorId: (id) => api.get(`/desafios/${id}`),
  criar: (desafio) => api.post('/desafios', desafio)
};

export const execucaoService = {
  executar: (idDesafio, codigo, linguagem) => 
    api.post('/executar', { idDesafio, codigo, linguagem })
};
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const caminhoJson = join(__dirname, '../data/desafios.json');

// Carrega os desafios na memória ao iniciar
let desafios = JSON.parse(readFileSync(caminhoJson, 'utf-8'));

export const JsonService = {
  listarTodos() {
    return desafios;
  },

  buscarPorId(id) {
    return desafios.find(d => d.id === parseInt(id));
  },

  adicionar(novoDesafio) {
    const id = desafios.length > 0 ? Math.max(...desafios.map(d => d.id)) + 1 : 1;
    const desafioComId = { ...novoDesafio, id };
    desafios.push(desafioComId);
    this.salvar();
    return desafioComId;
  },

  salvar() {
    writeFileSync(caminhoJson, JSON.stringify(desafios, null, 2));
  }
};
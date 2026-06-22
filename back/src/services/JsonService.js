import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const caminhoJson = join(__dirname, '../data/desafios.json');

// Carrega os desafios na memória ao iniciar
let challenges = JSON.parse(readFileSync(caminhoJson, 'utf-8'));

export const JsonService = {
  listAll() {
    return challenges;
  },

  getById(id) {
    return challenges.find(d => d.id === parseInt(id));
  },

  add(newChallenge) {
    const id = challenges.length > 0 ? Math.max(...challenges.map(d => d.id)) + 1 : 1;
    const challengeWithId = { ...newChallenge, id };
    challenges.push(challengeWithId);
    this.save();
    return challengeWithId;
  },

  save() {
    writeFileSync(caminhoJson, JSON.stringify(challenges, null, 2));
  }
};

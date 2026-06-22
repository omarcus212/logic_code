import { ExecutionService } from '../services/ExecutionService.js';

export const ExecutionController = {
  async execute(req, res) {
    // Backward compatibility: accept old PT-BR payload keys
    const challengeId = req.body.challengeId ?? req.body.idDesafio;
    const code = req.body.code ?? req.body.codigo;
    const language = req.body.language ?? req.body.linguagem;

    if (!challengeId || !code || !language) {
      return res.status(400).json({ error: 'Required fields: challengeId, code, language' });
    }

    if (!['js', 'javascript', 'php'].includes(language)) {
      return res.status(400).json({ error: 'Unsupported language. Use: js or php' });
    }

    const result = await ExecutionService.runChallengeTests(challengeId, code, language);
    return res.json(result);
  }
};


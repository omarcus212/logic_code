import { JsonService } from '../services/JsonService.js';

export const ChallengesController = {
  list(req, res) {
    const challenges = JsonService.listAll();
    res.json(challenges);
  },

  getById(req, res) {
    const challenge = JsonService.getById(req.params.id);

    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }

    res.json(challenge);
  },

  create(req, res) {
    const newChallenge = JsonService.add(req.body);
    res.status(201).json(newChallenge);
  }
};


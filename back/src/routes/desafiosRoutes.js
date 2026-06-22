import { Router } from 'express';
import { ChallengesController } from '../controllers/DesafiosController.js';

const router = Router();

router.get('/', ChallengesController.list);
router.get('/:id', ChallengesController.getById);
router.post('/', ChallengesController.create);

export default router;



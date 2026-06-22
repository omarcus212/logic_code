import { Router } from 'express';
import { ExecutionController } from '../controllers/ExecucaoController.js';

const router = Router();

router.post('/', ExecutionController.execute);

export default router;



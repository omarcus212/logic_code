import { Router } from 'express';
import { ExecucaoController } from '../controllers/ExecucaoController.js';

const router = Router();

router.post('/', ExecucaoController.executar);

export default router;
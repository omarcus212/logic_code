import { Router } from 'express';
import { DesafiosController } from '../controllers/DesafiosController.js';

const router = Router();

router.get('/', DesafiosController.listar);
router.get('/:id', DesafiosController.buscarPorId);
router.post('/', DesafiosController.criar);

export default router;
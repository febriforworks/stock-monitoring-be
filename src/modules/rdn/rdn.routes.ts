import { Router } from 'express';
import { RdnController } from './rdn.controller';

const router = Router();
const controller = new RdnController();

router.get('/', controller.getAllRdns);
router.post('/', controller.createRdn);
router.put('/:id', controller.updateRdn);
router.delete('/:id', controller.deleteRdn);

export default router;

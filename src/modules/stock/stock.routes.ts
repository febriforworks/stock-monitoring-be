import { Router } from 'express';
import { StockController } from './stock.controller';

const router = Router();
const controller = new StockController();

router.get('/', controller.getAllStocks);
router.post('/', controller.createStock);
router.put('/:id', controller.updateStock);
router.delete('/:id', controller.deleteStock);

export default router;

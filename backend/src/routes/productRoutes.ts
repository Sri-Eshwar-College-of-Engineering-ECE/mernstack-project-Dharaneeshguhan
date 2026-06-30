import { Router } from 'express';
import { createProduct, getProducts, getProductById } from '../controllers/productController';
import { protect, restrictTo } from '../middlewares/auth';

const router = Router();

// Protect all routes
router.use(protect);

router.post('/', restrictTo('Manufacturer'), createProduct);
router.get('/', getProducts);
router.get('/:id', getProductById);

export default router;

import { Router } from 'express';
import { getDashboardStats, getSustainabilityMetrics } from '../controllers/analyticsController';
import { protect } from '../middlewares/auth';

const router = Router();

// Protect all routes
router.use(protect);

router.get('/dashboard', getDashboardStats);
router.get('/sustainability', getSustainabilityMetrics);

export default router;

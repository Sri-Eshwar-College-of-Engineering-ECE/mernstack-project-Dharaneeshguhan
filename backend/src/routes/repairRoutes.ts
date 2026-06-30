import { Router } from 'express';
import {
  createRepairRequest,
  getRepairs,
  updateRepairTicket,
  submitRepairFeedback,
} from '../controllers/repairController';
import { protect, restrictTo } from '../middlewares/auth';

const router = Router();

// Protect all routes
router.use(protect);

router.post('/', restrictTo('Customer', 'Retailer'), createRepairRequest);
router.get('/', getRepairs);
router.put('/:id/status', restrictTo('Repair Center', 'Manufacturer'), updateRepairTicket);
router.put('/:id/feedback', restrictTo('Customer'), submitRepairFeedback);

export default router;

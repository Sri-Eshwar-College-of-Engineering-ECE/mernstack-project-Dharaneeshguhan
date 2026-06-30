import { Router } from 'express';
import {
  createPassports,
  getPassports,
  getPassportById,
  verifyPassportPublic,
  addTimelineEvent,
  initiateOwnershipTransfer,
  confirmOwnershipTransfer,
} from '../controllers/passportController';
import { protect, restrictTo } from '../middlewares/auth';

const router = Router();

// Public route - Bypass authorization for QR verification page
router.get('/verify/:serialNumber', verifyPassportPublic);

// Protected routes
router.use(protect);

router.post('/', restrictTo('Manufacturer'), createPassports);
router.get('/', getPassports);
router.get('/:id', getPassportById);
router.post('/:passportId/timeline', addTimelineEvent);
router.post('/transfer-ownership', initiateOwnershipTransfer);
router.post('/confirm-transfer', confirmOwnershipTransfer);

export default router;

import { Router } from 'express';
import { getMyCompany, updateMyCompany, addCompanyCertificate } from '../controllers/companyController';
import { protect, restrictTo } from '../middlewares/auth';

const router = Router();

// Protect all routes
router.use(protect);

router.get('/my-company', getMyCompany);
router.put('/my-company', restrictTo('Manufacturer', 'Supplier', 'Logistics', 'Retailer', 'Service Center'), updateMyCompany);
router.post('/certificates', restrictTo('Manufacturer', 'Supplier', 'Logistics', 'Retailer', 'Service Center'), addCompanyCertificate);

export default router;

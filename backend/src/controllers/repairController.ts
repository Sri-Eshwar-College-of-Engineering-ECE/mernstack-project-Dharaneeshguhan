import { Response, NextFunction } from 'express';
import Repair from '../models/Repair';
import ProductPassport from '../models/ProductPassport';
import ManufacturingEvent from '../models/ManufacturingEvent';
import { AuthRequest } from '../middlewares/auth';
import { logAudit } from '../utils/audit';

export const createRepairRequest = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized.' });
      return;
    }

    const { passportId, description, repairCenterId } = req.body;

    const passport = await ProductPassport.findById(passportId);
    if (!passport) {
      res.status(404).json({ success: false, message: 'Product passport not found.' });
      return;
    }

    const newRepair = await Repair.create({
      passport: passportId,
      customer: req.user._id,
      repairCenter: repairCenterId,
      description,
      status: 'Pending',
      cost: 0,
      partsReplaced: [],
    });

    passport.status = 'Under Repair';
    await passport.save();

    await logAudit(
      req.user._id.toString(),
      'REPAIR_REQUEST_CREATE',
      'Repair',
      newRepair._id.toString(),
      { passportId },
      req.ip,
      req.headers['user-agent']
    );

    res.status(201).json({
      success: true,
      message: 'Repair ticket generated successfully.',
      data: newRepair,
    });
  } catch (error) {
    next(error);
  }
};

export const getRepairs = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized.' });
      return;
    }

    const query: any = {};

    if (req.user.role === 'Customer') {
      query.customer = req.user._id;
    } else if (req.user.role === 'Repair Center' && req.user.company) {
      query.repairCenter = req.user.company;
    } else if (req.user.company) {
      // Manufacturers or other entities see repairs related to their company
      query.repairCenter = req.user.company;
    }

    const repairs = await Repair.find(query)
      .populate({
        path: 'passport',
        populate: { path: 'product', select: 'name modelNumber' }
      })
      .populate('customer', 'name email')
      .populate('repairCenter', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: repairs,
    });
  } catch (error) {
    next(error);
  }
};

export const updateRepairTicket = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user || !req.user.company) {
      res.status(400).json({ success: false, message: 'User must represent a service company.' });
      return;
    }

    const { id } = req.params;
    const { status, technicianReport, partsReplaced, cost, images } = req.body;

    const repair = await Repair.findById(id);
    if (!repair) {
      res.status(404).json({ success: false, message: 'Repair ticket not found.' });
      return;
    }

    if (repair.repairCenter.toString() !== req.user.company.toString()) {
      res.status(403).json({ success: false, message: 'You cannot manage this ticket.' });
      return;
    }

    if (status) repair.status = status;
    if (technicianReport) repair.technicianReport = technicianReport;
    if (partsReplaced) repair.partsReplaced = partsReplaced;
    if (cost !== undefined) repair.cost = cost;
    if (images) repair.images = images;

    await repair.save();

    // If repair is completed, update Passport status and timeline
    if (status === 'Completed') {
      const passport = await ProductPassport.findById(repair.passport);
      if (passport) {
        passport.status = 'Active';
        await passport.save();

        await ManufacturingEvent.create({
          passport: passport._id,
          eventType: 'Repaired',
          company: req.user.company,
          location: 'Service Center',
          recordedBy: req.user._id,
          description: `Product repair resolved: ${technicianReport || 'No issues found'}`,
          details: { partsReplaced, cost },
        });
      }
    }

    await logAudit(
      req.user._id.toString(),
      'REPAIR_UPDATE',
      'Repair',
      repair._id.toString(),
      { status },
      req.ip,
      req.headers['user-agent']
    );

    res.json({
      success: true,
      message: 'Repair ticket updated successfully.',
      data: repair,
    });
  } catch (error) {
    next(error);
  }
};

export const submitRepairFeedback = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized.' });
      return;
    }

    const { id } = req.params;
    const { rating, comment } = req.body;

    const repair = await Repair.findById(id);
    if (!repair || repair.customer.toString() !== req.user._id.toString()) {
      res.status(404).json({ success: false, message: 'Repair record not found for this customer.' });
      return;
    }

    repair.feedback = { rating, comment };
    await repair.save();

    res.json({
      success: true,
      message: 'Feedback submitted successfully.',
      data: repair,
    });
  } catch (error) {
    next(error);
  }
};

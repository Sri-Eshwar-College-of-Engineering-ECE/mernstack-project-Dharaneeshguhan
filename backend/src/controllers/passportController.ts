import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import ProductPassport from '../models/ProductPassport';
import Product from '../models/Product';
import ManufacturingEvent from '../models/ManufacturingEvent';
import OwnershipTransfer from '../models/OwnershipTransfer';
import User from '../models/User';
import Repair from '../models/Repair';
import Certificate from '../models/Certificate';
import { AuthRequest } from '../middlewares/auth';
import { logAudit } from '../utils/audit';
import { logger } from '../utils/logger';

export const createPassports = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user || !req.user.company) {
      res.status(400).json({ success: false, message: 'User must be associated with a manufacturing company.' });
      return;
    }

    const { productId, batchNumber, serialNumbers, manufacturingFacility, manufacturingDate } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404).json({ success: false, message: 'Product catalog template not found.' });
      return;
    }

    if (!Array.isArray(serialNumbers) || serialNumbers.length === 0) {
      res.status(400).json({ success: false, message: 'Provide an array of unique serial numbers.' });
      return;
    }

    // Check for existing serial numbers
    const existing = await ProductPassport.findOne({ serialNumber: { $in: serialNumbers } });
    if (existing) {
      res.status(400).json({
        success: false,
        message: `Serial number ${existing.serialNumber} is already registered in the ledger.`,
      });
      return;
    }

    const passports = [];
    for (const serial of serialNumbers) {
      // Mock QR URL pointing to verify route on client
      const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
        `${process.env.FRONTEND_URL || 'http://localhost:5173'}/verify/${serial}`
      )}`;

      const passport = await ProductPassport.create({
        product: productId,
        serialNumber: serial,
        batchNumber,
        manufacturingFacility,
        manufacturingDate: manufacturingDate || new Date(),
        qrCodeUrl,
        status: 'In Production',
        currentCompanyOwner: req.user.company,
        sustainabilityScore: Math.floor(Math.random() * 20) + 80, // High starting ESG rating 80-100
      });

      // Log initial manufacturing timeline node
      await ManufacturingEvent.create({
        passport: passport._id,
        eventType: 'Manufactured',
        company: req.user.company,
        location: manufacturingFacility,
        recordedBy: req.user._id,
        description: `Product manufactured at facility. Serial: ${serial}. Batch: ${batchNumber}`,
      });

      passports.push(passport);
    }

    await logAudit(
      req.user._id.toString(),
      'BATCH_MANUFACTURE',
      'ProductPassport',
      undefined,
      { productId, count: serialNumbers.length, batchNumber },
      req.ip,
      req.headers['user-agent']
    );

    res.status(201).json({
      success: true,
      message: `Successfully generated ${serialNumbers.length} Product Passports.`,
      data: passports,
    });
  } catch (error) {
    next(error);
  }
};

export const getPassports = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { search, status, batchNumber, page = 1, limit = 10 } = req.query;

    const query: any = {};

    // Filter by role parameters
    if (req.user) {
      if (req.user.role === 'Manufacturer' && req.user.company) {
        // Query products manufactured by user's company
        const products = await Product.find({ manufacturer: req.user.company }).select('_id');
        const productIds = products.map(p => p._id);
        query.product = { $in: productIds };
      } else if (req.user.role === 'Customer') {
        // Customer sees passports they own
        query.currentOwner = req.user._id;
      } else if (['Supplier', 'Warehouse Manager', 'Distributor', 'Retailer'].includes(req.user.role) && req.user.company) {
        // Supply chain partners see products physically under their company control
        query.currentCompanyOwner = req.user.company;
      }
    }

    if (status) query.status = status;
    if (batchNumber) query.batchNumber = batchNumber;
    if (search) {
      query.$or = [
        { serialNumber: { $regex: search, $options: 'i' } },
        { batchNumber: { $regex: search, $options: 'i' } },
      ];
    }

    const p = parseInt(page as string);
    const l = parseInt(limit as string);

    const passports = await ProductPassport.find(query)
      .populate({
        path: 'product',
        populate: { path: 'manufacturer', select: 'name logo type' }
      })
      .populate('currentOwner', 'name email')
      .populate('currentCompanyOwner', 'name type')
      .skip((p - 1) * l)
      .limit(l)
      .sort({ createdAt: -1 });

    const total = await ProductPassport.countDocuments(query);

    res.json({
      success: true,
      data: passports,
      pagination: {
        total,
        page: p,
        limit: l,
        pages: Math.ceil(total / l),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getPassportById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const passport = await ProductPassport.findById(req.params.id)
      .populate({
        path: 'product',
        populate: { path: 'manufacturer', select: 'name logo type website phone address' }
      })
      .populate('currentOwner', 'name email')
      .populate('currentCompanyOwner', 'name type address');

    if (!passport) {
      res.status(404).json({ success: false, message: 'Passport not found.' });
      return;
    }

    // Populate timeline and services
    const timeline = await ManufacturingEvent.find({ passport: passport._id })
      .populate('company', 'name logo type')
      .populate('recordedBy', 'name role')
      .sort({ timestamp: 1 });

    const repairs = await Repair.find({ passport: passport._id })
      .populate('repairCenter', 'name address')
      .populate('customer', 'name email');

    const certificates = await Certificate.find({
      $or: [
        { passport: passport._id },
        { company: passport.product ? (passport.product as any).manufacturer : null }
      ]
    });

    res.json({
      success: true,
      data: {
        passport,
        timeline,
        repairs,
        certificates,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const verifyPassportPublic = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { serialNumber } = req.params;

    const passport = await ProductPassport.findOne({ serialNumber })
      .populate({
        path: 'product',
        populate: { path: 'manufacturer', select: 'name logo type website address' }
      })
      .populate('currentCompanyOwner', 'name type');

    if (!passport) {
      res.status(404).json({ success: false, message: 'Invalid Passport serial number. Authenticity cannot be confirmed.' });
      return;
    }

    const timeline = await ManufacturingEvent.find({ passport: passport._id })
      .populate('company', 'name logo type')
      .sort({ timestamp: 1 });

    const certificates = await Certificate.find({
      $or: [
        { passport: passport._id },
        { company: passport.product ? (passport.product as any).manufacturer : null }
      ]
    });

    res.json({
      success: true,
      data: {
        passport,
        timeline,
        certificates,
        authenticityStatus: 'Verified Genuine',
      },
    });
  } catch (error) {
    next(error);
  }
};

export const addTimelineEvent = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user || !req.user.company) {
      res.status(400).json({ success: false, message: 'User must belong to a registered company.' });
      return;
    }

    const { passportId } = req.params;
    const { eventType, location, description, details } = req.body;

    const passport = await ProductPassport.findById(passportId);
    if (!passport) {
      res.status(404).json({ success: false, message: 'Passport not found.' });
      return;
    }

    const newEvent = await ManufacturingEvent.create({
      passport: passportId,
      eventType,
      company: req.user.company,
      location,
      recordedBy: req.user._id,
      description,
      details,
    });

    // Update passport status & location
    if (eventType === 'Shipped') {
      passport.status = 'In Transit';
    } else if (eventType === 'Received') {
      passport.status = 'In Warehouse';
      passport.currentCompanyOwner = req.user.company;
    } else if (eventType === 'Inspected') {
      // Inspector verifies
      passport.status = 'In Warehouse';
    } else if (eventType === 'Recycled') {
      passport.status = 'Recycled';
    }

    await passport.save();

    await logAudit(
      req.user._id.toString(),
      'TIMELINE_EVENT_ADD',
      'ManufacturingEvent',
      newEvent._id.toString(),
      { passportId, eventType },
      req.ip,
      req.headers['user-agent']
    );

    res.status(201).json({
      success: true,
      message: 'Timeline event recorded successfully.',
      data: newEvent,
    });
  } catch (error) {
    next(error);
  }
};

export const initiateOwnershipTransfer = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized.' });
      return;
    }

    const { passportId, receiverEmail } = req.body;

    const passport = await ProductPassport.findById(passportId);
    if (!passport) {
      res.status(404).json({ success: false, message: 'Passport not found.' });
      return;
    }

    // Verify sender actually owns it or is the current retail company
    const isOwner = passport.currentOwner && passport.currentOwner.toString() === req.user._id.toString();
    const isCompanyOwner = passport.currentCompanyOwner && req.user.company && passport.currentCompanyOwner.toString() === req.user.company.toString();

    if (!isOwner && !isCompanyOwner) {
      res.status(403).json({ success: false, message: 'You do not own this product passport to initiate a transfer.' });
      return;
    }

    const receiver = await User.findOne({ email: receiverEmail });
    if (!receiver) {
      res.status(404).json({ success: false, message: 'Recipient email is not registered in the system.' });
      return;
    }

    // Cancel existing pending transfers
    await OwnershipTransfer.deleteMany({ passport: passportId, status: 'Pending' });

    const digitalSignature = jwt.sign(
      { passportId, senderId: req.user._id, receiverId: receiver._id },
      process.env.JWT_SECRET || 'bharat_ledger_super_secure_jwt_secret_key_2026',
      { expiresIn: '3d' }
    );

    const transfer = await OwnershipTransfer.create({
      passport: passportId,
      sender: req.user._id,
      receiver: receiver._id,
      digitalSignature,
      status: 'Pending',
    });

    res.status(201).json({
      success: true,
      message: 'Transfer handshake request initiated. Awaiting recipient confirmation.',
      data: transfer,
    });
  } catch (error) {
    next(error);
  }
};

export const confirmOwnershipTransfer = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized.' });
      return;
    }

    const { transferId, confirm } = req.body; // confirm = 'accept' | 'reject'

    const transfer = await OwnershipTransfer.findById(transferId);
    if (!transfer || transfer.status !== 'Pending') {
      res.status(404).json({ success: false, message: 'Pending transfer handshake not found.' });
      return;
    }

    if (transfer.receiver.toString() !== req.user._id.toString()) {
      res.status(403).json({ success: false, message: 'You are not the designated recipient of this transfer.' });
      return;
    }

    if (confirm === 'reject') {
      transfer.status = 'Rejected';
      await transfer.save();
      res.json({ success: true, message: 'Ownership transfer request rejected.' });
      return;
    }

    // Accept transfer
    transfer.status = 'Completed';
    transfer.completedAt = new Date();
    await transfer.save();

    const passport = await ProductPassport.findById(transfer.passport);
    if (passport) {
      const prevOwnerName = req.user.name;
      
      // Update passport ownership
      passport.currentOwner = req.user._id as any;
      passport.currentCompanyOwner = null; // Shifted from supply chain to retail customer
      passport.status = 'Active';

      // Auto-activate warranty on first customer transfer
      if (passport.warranty.status === 'Inactive') {
        passport.warranty.startDate = new Date();
        const durationYears = 2; // default 2 years warranty
        passport.warranty.endDate = new Date(Date.now() + durationYears * 365 * 24 * 60 * 60 * 1000);
        passport.warranty.status = 'Active';
      }

      await passport.save();

      // Log timeline event
      await ManufacturingEvent.create({
        passport: passport._id,
        eventType: 'Ownership Transferred',
        company: req.user.company || passport.product as any, // fallback
        location: 'Digital Transfer',
        recordedBy: req.user._id,
        description: `Ownership successfully transferred to customer: ${req.user.name}`,
      });
    }

    await logAudit(
      req.user._id.toString(),
      'OWNERSHIP_TRANSFER_CONFIRM',
      'OwnershipTransfer',
      transfer._id.toString(),
      { passportId: transfer.passport },
      req.ip,
      req.headers['user-agent']
    );

    res.json({
      success: true,
      message: 'Ownership transfer complete. Warranty activated.',
      data: passport,
    });
  } catch (error) {
    next(error);
  }
};

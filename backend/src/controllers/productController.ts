import { Response, NextFunction } from 'express';
import Product from '../models/Product';
import { AuthRequest } from '../middlewares/auth';
import { logAudit } from '../utils/audit';

export const createProduct = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user || !req.user.company) {
      res.status(400).json({ success: false, message: 'User must be associated with a manufacturer company.' });
      return;
    }

    const { name, modelNumber, category, description, specifications, manualUrl, images, materials, carbonFootprint } = req.body;

    const existingProduct = await Product.findOne({ modelNumber });
    if (existingProduct) {
      res.status(400).json({ success: false, message: 'Product model number already registered.' });
      return;
    }

    const newProduct = await Product.create({
      name,
      modelNumber,
      category,
      description,
      manufacturer: req.user.company,
      specifications: specifications || [],
      manualUrl,
      images: images || [],
      materials: materials || [],
      carbonFootprint: carbonFootprint || { co2eKg: 0, waterLiters: 0, energyKwh: 0 },
    });

    await logAudit(
      req.user._id.toString(),
      'PRODUCT_TEMPLATE_CREATE',
      'Product',
      newProduct._id.toString(),
      { modelNumber, name },
      req.ip,
      req.headers['user-agent']
    );

    res.status(201).json({
      success: true,
      message: 'Product catalog template created successfully.',
      data: newProduct,
    });
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { category, search, page = 1, limit = 10 } = req.query;

    const query: any = {};
    
    // Manufacturers see their own catalog templates, others see everything
    if (req.user && req.user.role === 'Manufacturer' && req.user.company) {
      query.manufacturer = req.user.company;
    }

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { modelNumber: { $regex: search, $options: 'i' } },
      ];
    }

    const p = parseInt(page as string);
    const l = parseInt(limit as string);

    const products = await Product.find(query)
      .populate('manufacturer', 'name type logo')
      .skip((p - 1) * l)
      .limit(l)
      .sort({ createdAt: -1 });

    const total = await Product.countDocuments(query);

    res.json({
      success: true,
      data: products,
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

export const getProductById = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id).populate('manufacturer', 'name type website logo phone');
    
    if (!product) {
      res.status(404).json({ success: false, message: 'Product model not found.' });
      return;
    }

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

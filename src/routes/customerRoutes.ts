import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { Customer } from '../models/Customer';
import { parseCSV, validateCustomerData } from '../utils/csvParser';
import { ApiError } from '../middleware/errorHandler';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/customers/upload - Upload customers from CSV
router.post('/upload', upload.single('file'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.file) {
      throw new ApiError(400, 'No file provided');
    }

    if (!req.file.mimetype.includes('csv') && !req.file.originalname.endsWith('.csv')) {
      throw new ApiError(400, 'File must be a CSV file');
    }

    // Parse and validate CSV
    const rawData = await parseCSV(req.file.buffer);
    if (rawData.length === 0) {
      throw new ApiError(400, 'CSV file is empty');
    }

    const validatedData = validateCustomerData(rawData);

    // Check for duplicate IDs in database
    const existingIds = await Customer.find({
      customerId: { $in: validatedData.map((c) => c.customerId) },
    });

    const duplicateIds = existingIds.map((c) => c.customerId);

    // Insert only non-duplicate customers
    const newCustomers = validatedData.filter((c) => !duplicateIds.includes(c.customerId));

    if (newCustomers.length === 0) {
      throw new ApiError(400, 'All customers already exist in database');
    }

    const inserted = await Customer.insertMany(newCustomers);

    res.status(201).json({
      success: true,
      message: `${inserted.length} customers imported successfully`,
      data: {
        imported: inserted.length,
        skipped: validatedData.length - inserted.length,
        duplicates: duplicateIds,
        records: inserted,
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/customers - Get all customers
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;
    const sortBy = (req.query.sortBy as string) || 'createdAt';
    const sortOrder = (req.query.sortOrder as string) === 'asc' ? 1 : -1;

    const total = await Customer.countDocuments();
    const customers = await Customer.find()
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: customers,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/customers/:customerId - Get customer by ID
router.get('/:customerId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { customerId } = req.params;

    const customer = await Customer.findOne({ customerId });

    if (!customer) {
      throw new ApiError(404, `Customer with ID ${customerId} not found`);
    }

    res.status(200).json({
      success: true,
      data: customer,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/customers/:customerId/orders - Get customer with their orders
router.get('/:customerId/orders', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { customerId } = req.params;

    const customer = await Customer.findOne({ customerId });

    if (!customer) {
      throw new ApiError(404, `Customer with ID ${customerId} not found`);
    }

    // Import Order model here to avoid circular dependency
    const { Order } = await import('../models/Order');
    const orders = await Order.find({ customerId });

    res.status(200).json({
      success: true,
      data: {
        customer,
        orders,
        orderCount: orders.length,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;

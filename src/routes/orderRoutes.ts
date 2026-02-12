import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { Order } from '../models/Order';
import { parseCSV, validateOrderData } from '../utils/csvParser';
import { ApiError } from '../middleware/errorHandler';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/orders/upload - Upload orders from CSV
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

    const validatedData = validateOrderData(rawData);

    // Check for duplicate order IDs
    const existingIds = await Order.find({
      orderId: { $in: validatedData.map((o) => o.orderId) },
    });

    const duplicateIds = existingIds.map((o) => o.orderId);

    // Insert only non-duplicate orders
    const newOrders = validatedData.filter((o) => !duplicateIds.includes(o.orderId));

    if (newOrders.length === 0) {
      throw new ApiError(400, 'All orders already exist in database');
    }

    const inserted = await Order.insertMany(newOrders);

    res.status(201).json({
      success: true,
      message: `${inserted.length} orders imported successfully`,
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

// GET /api/orders - Get all orders
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;
    const sortBy = (req.query.sortBy as string) || 'createdAt';
    const sortOrder = (req.query.sortOrder as string) === 'asc' ? 1 : -1;
    const status = req.query.status as string;

    const query = status ? { status } : {};

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: orders,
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

// GET /api/orders/:orderId - Get order by ID
router.get('/:orderId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ orderId });

    if (!order) {
      throw new ApiError(404, `Order with ID ${orderId} not found`);
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/orders/customer/:customerId - Get all orders for a customer
router.get('/customer/:customerId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { customerId } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const total = await Order.countDocuments({ customerId });
    const orders = await Order.find({ customerId })
      .sort({ orderDate: -1 })
      .skip(skip)
      .limit(limit);

    const totalAmount = orders.reduce((sum, order) => sum + order.totalAmount, 0);

    res.status(200).json({
      success: true,
      data: orders,
      summary: {
        customerId,
        orderCount: orders.length,
        totalAmount,
      },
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

export default router;

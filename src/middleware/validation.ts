import { Request, Response, NextFunction } from 'express';
import { ZodSchema, z } from 'zod';
import { ApiError } from './errorHandler';

export const validateQueryParams = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validated = schema.parse(req.query);
      req.query = validated as any;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const message = error.issues.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ');
        next(new ApiError(400, 'Invalid query parameters', { errors: error.issues }));
      } else {
        next(error);
      }
    }
  };
};

export const validateBodyParams = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validated = schema.parse(req.body);
      req.body = validated;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        next(new ApiError(400, 'Invalid request body', { errors: error.issues }));
      } else {
        next(error);
      }
    }
  };
};

// Query validation schemas
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(10).optional(),
  sortBy: z.string().default('createdAt').optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc').optional(),
});

export const orderFilterSchema = paginationSchema.extend({
  status: z.enum(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']).optional(),
});

import csv from 'csv-parser';
import { Readable } from 'stream';

export interface ParsedCustomer {
  customerId: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

export interface ParsedOrder {
  orderId: string;
  customerId: string;
  orderDate: string;
  totalAmount: number;
  status?: string;
  items?: Array<{
    productName: string;
    quantity: number;
    unitPrice: number;
  }>;
}

export const parseCSV = (fileBuffer: Buffer): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const results: any[] = [];
    const stream = Readable.from([fileBuffer]);

    stream
      .pipe(csv())
      .on('data', (row) => {
        results.push(row);
      })
      .on('end', () => {
        resolve(results);
      })
      .on('error', (error) => {
        reject(error);
      });
  });
};

export const validateCustomerData = (data: any[]): ParsedCustomer[] => {
  const validated: ParsedCustomer[] = [];
  const errors: string[] = [];

  data.forEach((row, index) => {
    try {
      if (!row.customerId || !row.name || !row.email) {
        throw new Error('Missing required fields: customerId, name, email');
      }

      // Basic email validation
      if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(row.email)) {
        throw new Error(`Invalid email format: ${row.email}`);
      }

      validated.push({
        customerId: row.customerId.trim(),
        name: row.name.trim(),
        email: row.email.trim(),
        phone: row.phone?.trim() || '',
        address: row.address?.trim() || '',
      });
    } catch (error) {
      errors.push(`Row ${index + 1}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  });

  if (errors.length > 0) {
    throw new Error(`CSV Validation errors:\n${errors.join('\n')}`);
  }

  return validated;
};

export const validateOrderData = (data: any[]): ParsedOrder[] => {
  const validated: ParsedOrder[] = [];
  const errors: string[] = [];

  data.forEach((row, index) => {
    try {
      if (!row.orderId || !row.customerId || !row.orderDate || row.totalAmount === undefined) {
        throw new Error('Missing required fields: orderId, customerId, orderDate, totalAmount');
      }

      const totalAmount = parseFloat(row.totalAmount);
      if (isNaN(totalAmount) || totalAmount < 0) {
        throw new Error(`Invalid totalAmount: ${row.totalAmount}`);
      }

      const orderDate = new Date(row.orderDate);
      if (isNaN(orderDate.getTime())) {
        throw new Error(`Invalid orderDate format: ${row.orderDate}`);
      }

      // Parse items if provided as JSON string
      let items = [];
      if (row.items) {
        try {
          items = typeof row.items === 'string' ? JSON.parse(row.items) : row.items;
        } catch (e) {
          items = [];
        }
      }

      validated.push({
        orderId: row.orderId.trim(),
        customerId: row.customerId.trim(),
        orderDate: row.orderDate,
        totalAmount,
        status: row.status?.trim() || 'pending',
        items: items || [],
      });
    } catch (error) {
      errors.push(`Row ${index + 1}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  });

  if (errors.length > 0) {
    throw new Error(`CSV Validation errors:\n${errors.join('\n')}`);
  }

  return validated;
};

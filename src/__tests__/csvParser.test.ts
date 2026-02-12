import { validateCustomerData, validateOrderData } from "../utils/csvParser";


describe('CSV Parser', () => {
  describe('validateCustomerData', () => {
    it('should validate correct customer data', () => {
      const data = [
        {
          customerId: 'CUST001',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '555-0001',
          address: '123 Main St',
        },
      ];

      const result = validateCustomerData(data);
      expect(result).toHaveLength(1);
      expect(result[0].customerId).toBe('CUST001');
      expect(result[0].email).toBe('john@example.com');
    });

    it('should throw error for missing required fields', () => {
      const data = [
        {
          customerId: 'CUST001',
          name: 'John Doe',
          // missing email
        },
      ];

      expect(() => validateCustomerData(data)).toThrow('Missing required fields');
    });

    it('should throw error for invalid email format', () => {
      const data = [
        {
          customerId: 'CUST001',
          name: 'John Doe',
          email: 'invalid-email',
        },
      ];

      expect(() => validateCustomerData(data)).toThrow('Invalid email format');
    });

    it('should trim whitespace from data', () => {
      const data = [
        {
          customerId: '  CUST001  ',
          name: '  John Doe  ',
          email: '  john@example.com  ',
        },
      ];

      const result = validateCustomerData(data);
      expect(result[0].customerId).toBe('CUST001');
      expect(result[0].name).toBe('John Doe');
      expect(result[0].email).toBe('john@example.com');
    });
  });

  describe('validateOrderData', () => {
    it('should validate correct order data', () => {
      const data = [
        {
          orderId: 'ORD001',
          customerId: 'CUST001',
          orderDate: '2024-01-15',
          totalAmount: '150.50',
          status: 'delivered',
          items: '[]',
        },
      ];

      const result = validateOrderData(data);
      expect(result).toHaveLength(1);
      expect(result[0].orderId).toBe('ORD001');
      expect(result[0].totalAmount).toBe(150.5);
    });

    it('should throw error for missing required fields', () => {
      const data = [
        {
          orderId: 'ORD001',
          customerId: 'CUST001',
          orderDate: '2024-01-15',
          // missing totalAmount
        },
      ];

      expect(() => validateOrderData(data)).toThrow('Missing required fields');
    });

    it('should throw error for invalid totalAmount', () => {
      const data = [
        {
          orderId: 'ORD001',
          customerId: 'CUST001',
          orderDate: '2024-01-15',
          totalAmount: 'invalid',
        },
      ];

      expect(() => validateOrderData(data)).toThrow('Invalid totalAmount');
    });

    it('should throw error for negative totalAmount', () => {
      const data = [
        {
          orderId: 'ORD001',
          customerId: 'CUST001',
          orderDate: '2024-01-15',
          totalAmount: '-100',
        },
      ];

      expect(() => validateOrderData(data)).toThrow('Invalid totalAmount');
    });

    it('should throw error for invalid orderDate format', () => {
      const data = [
        {
          orderId: 'ORD001',
          customerId: 'CUST001',
          orderDate: 'invalid-date',
          totalAmount: '150.50',
        },
      ];

      expect(() => validateOrderData(data)).toThrow('Invalid orderDate format');
    });

    it('should set default status to pending', () => {
      const data = [
        {
          orderId: 'ORD001',
          customerId: 'CUST001',
          orderDate: '2024-01-15',
          totalAmount: '150.50',
          // no status provided
        },
      ];

      const result = validateOrderData(data);
      expect(result[0].status).toBe('pending');
    });

    it('should parse items JSON string', () => {
      const data = [
        {
          orderId: 'ORD001',
          customerId: 'CUST001',
          orderDate: '2024-01-15',
          totalAmount: '150.50',
          items: '[{"productName":"Widget","quantity":2,"unitPrice":75}]',
        },
      ];

      const result = validateOrderData(data);
      expect(result[0].items).toBeDefined();
      expect(result[0].items).toHaveLength(1);
      expect(result[0].items![0].productName).toBe('Widget');
    });
  });
});

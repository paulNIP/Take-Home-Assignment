/**
 * @swagger
 * openapi: 3.0.0
 * info:
 *   title: CSV Importer API
 *   description: Node.js API for importing and managing customer and order data from CSV files
 *   version: 1.0.0
 *   contact:
 *     name: API Support
 * servers:
 *   - url: http://localhost:5000
 *     description: Development server
 *   - url: http://api.example.com
 *     description: Production server
 * 
 * paths:
 *   /api/health:
 *     get:
 *       summary: Health check
 *       description: Returns the health status of the API
 *       tags:
 *         - Health
 *       responses:
 *         200:
 *           description: Service is healthy
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   message:
 *                     type: string
 *                   timestamp:
 *                     type: string
 *                     format: date-time
 *                   uptime:
 *                     type: number
 * 
 *   /api/customers/upload:
 *     post:
 *       summary: Upload customers from CSV
 *       description: Upload a CSV file to import customers into the database
 *       tags:
 *         - Customers
 *       requestBody:
 *         required: true
 *         content:
 *           multipart/form-data:
 *             schema:
 *               type: object
 *               properties:
 *                 file:
 *                   type: string
 *                   format: binary
 *       responses:
 *         201:
 *           description: Customers imported successfully
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   message:
 *                     type: string
 *                   data:
 *                     type: object
 *                     properties:
 *                       imported:
 *                         type: number
 *                       skipped:
 *                         type: number
 *                       duplicates:
 *                         type: array
 *                         items:
 *                           type: string
 *                       records:
 *                         type: array
 *         400:
 *           description: Bad request - invalid file or data
 * 
 *   /api/customers:
 *     get:
 *       summary: Get all customers
 *       description: Retrieve all customers with pagination and sorting
 *       tags:
 *         - Customers
 *       parameters:
 *         - name: page
 *           in: query
 *           schema:
 *             type: integer
 *             default: 1
 *           description: Page number
 *         - name: limit
 *           in: query
 *           schema:
 *             type: integer
 *             default: 10
 *           description: Records per page
 *         - name: sortBy
 *           in: query
 *           schema:
 *             type: string
 *             default: createdAt
 *           description: Field to sort by
 *         - name: sortOrder
 *           in: query
 *           schema:
 *             type: string
 *             enum: [asc, desc]
 *             default: desc
 *           description: Sort order
 *       responses:
 *         200:
 *           description: List of customers
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   data:
 *                     type: array
 *                     items:
 *                       $ref: '#/components/schemas/Customer'
 *                   pagination:
 *                     $ref: '#/components/schemas/Pagination'
 * 
 *   /api/customers/{customerId}:
 *     get:
 *       summary: Get customer by ID
 *       description: Retrieve a specific customer by their ID
 *       tags:
 *         - Customers
 *       parameters:
 *         - name: customerId
 *           in: path
 *           required: true
 *           schema:
 *             type: string
 *           description: Customer ID
 *       responses:
 *         200:
 *           description: Customer details
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   data:
 *                     $ref: '#/components/schemas/Customer'
 *         404:
 *           description: Customer not found
 * 
 *   /api/customers/{customerId}/orders:
 *     get:
 *       summary: Get customer with their orders
 *       description: Retrieve a customer and all their associated orders
 *       tags:
 *         - Customers
 *       parameters:
 *         - name: customerId
 *           in: path
 *           required: true
 *           schema:
 *             type: string
 *       responses:
 *         200:
 *           description: Customer with orders
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   data:
 *                     type: object
 *                     properties:
 *                       customer:
 *                         $ref: '#/components/schemas/Customer'
 *                       orders:
 *                         type: array
 *                         items:
 *                           $ref: '#/components/schemas/Order'
 *                       orderCount:
 *                         type: number
 *         404:
 *           description: Customer not found
 * 
 *   /api/orders/upload:
 *     post:
 *       summary: Upload orders from CSV
 *       description: Upload a CSV file to import orders into the database
 *       tags:
 *         - Orders
 *       requestBody:
 *         required: true
 *         content:
 *           multipart/form-data:
 *             schema:
 *               type: object
 *               properties:
 *                 file:
 *                   type: string
 *                   format: binary
 *       responses:
 *         201:
 *           description: Orders imported successfully
 *         400:
 *           description: Bad request - invalid file or data
 * 
 *   /api/orders:
 *     get:
 *       summary: Get all orders
 *       description: Retrieve all orders with pagination, sorting, and filtering
 *       tags:
 *         - Orders
 *       parameters:
 *         - name: page
 *           in: query
 *           schema:
 *             type: integer
 *             default: 1
 *         - name: limit
 *           in: query
 *           schema:
 *             type: integer
 *             default: 10
 *         - name: status
 *           in: query
 *           schema:
 *             type: string
 *             enum: [pending, confirmed, shipped, delivered, cancelled]
 *         - name: sortBy
 *           in: query
 *           schema:
 *             type: string
 *             default: createdAt
 *         - name: sortOrder
 *           in: query
 *           schema:
 *             type: string
 *             enum: [asc, desc]
 *             default: desc
 *       responses:
 *         200:
 *           description: List of orders
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   data:
 *                     type: array
 *                     items:
 *                       $ref: '#/components/schemas/Order'
 *                   pagination:
 *                     $ref: '#/components/schemas/Pagination'
 * 
 *   /api/orders/{orderId}:
 *     get:
 *       summary: Get order by ID
 *       description: Retrieve a specific order by its ID
 *       tags:
 *         - Orders
 *       parameters:
 *         - name: orderId
 *           in: path
 *           required: true
 *           schema:
 *             type: string
 *       responses:
 *         200:
 *           description: Order details
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   data:
 *                     $ref: '#/components/schemas/Order'
 *         404:
 *           description: Order not found
 * 
 *   /api/orders/customer/{customerId}:
 *     get:
 *       summary: Get orders by customer
 *       description: Retrieve all orders for a specific customer
 *       tags:
 *         - Orders
 *       parameters:
 *         - name: customerId
 *           in: path
 *           required: true
 *           schema:
 *             type: string
 *         - name: page
 *           in: query
 *           schema:
 *             type: integer
 *             default: 1
 *         - name: limit
 *           in: query
 *           schema:
 *             type: integer
 *             default: 10
 *       responses:
 *         200:
 *           description: Orders for customer
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   data:
 *                     type: array
 *                     items:
 *                       $ref: '#/components/schemas/Order'
 *                   summary:
 *                     type: object
 *                   pagination:
 *                     $ref: '#/components/schemas/Pagination'
 * 
 * components:
 *   schemas:
 *     Customer:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         customerId:
 *           type: string
 *         name:
 *           type: string
 *         email:
 *           type: string
 *           format: email
 *         phone:
 *           type: string
 *         address:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *       required:
 *         - customerId
 *         - name
 *         - email
 * 
 *     Order:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         orderId:
 *           type: string
 *         customerId:
 *           type: string
 *         orderDate:
 *           type: string
 *           format: date-time
 *         totalAmount:
 *           type: number
 *         status:
 *           type: string
 *           enum: [pending, confirmed, shipped, delivered, cancelled]
 *         items:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               productName:
 *                 type: string
 *               quantity:
 *                 type: number
 *               unitPrice:
 *                 type: number
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *       required:
 *         - orderId
 *         - customerId
 *         - orderDate
 *         - totalAmount
 * 
 *     Pagination:
 *       type: object
 *       properties:
 *         total:
 *           type: number
 *         page:
 *           type: number
 *         limit:
 *           type: number
 *         pages:
 *           type: number
 */

export {};

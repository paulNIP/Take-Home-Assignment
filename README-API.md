# CSV Importer API

A robust Node.js API for importing and managing customer and order data from CSV files, built with Express, TypeScript, and MongoDB.

## Features

### Core Features 
- ✅ **CSV Import**: Upload and parse CSV files for customers and orders
- ✅ **Data Validation**: Comprehensive validation for all imported data
- ✅ **MongoDB Integration**: Persistent data storage with Mongoose ODM
- ✅ **RESTful API**: Complete REST API with pagination and filtering
- ✅ **Error Handling**: Centralized error handling with meaningful error messages
- ✅ **TypeScript**: Fully typed codebase with strict mode enabled
- ✅ **Health Check**: Service health endpoint for monitoring

### Docker Support 
- ✅ **Docker Containerization**: Complete Docker setup for consistent development
- ✅ **Docker Compose**: Multi-container orchestration with MongoDB
- ✅ **Volume Mounting**: Hot reload during development

### 1. Clone Repository

```bash
git clone <repo-url>
cd project

## Project Structure

```
.
├── src/
│   ├── models/              # Mongoose schemas
│   │   ├── Customer.ts
│   │   └── Order.ts
│   ├── routes/              # API routes
│   │   ├── customerRoutes.ts
│   │   ├── orderRoutes.ts
│   │   └── healthRoutes.ts
│   ├── middleware/          # Express middleware
│   │   └── errorHandler.ts
│   └── utils/               # Utility functions
│       └── csvParser.ts
├── sample-data/             # Sample CSV files
│   ├── customers.csv
│   └── orders.csv
├── server.ts                # Main Express server
├── Dockerfile               # Docker configuration
├── docker-compose.yml       # Docker Compose configuration
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript configuration
├── postman-collection.json  # Postman API collection
└── README.md                # This file
```

## Prerequisites

### Docker Development
- Docker
- Docker Compose

## Installation

### Docker Development

1. Build and start containers:
```bash
docker-compose up --build
```

2. MongoDB will be automatically started with credentials:
   - Username: `admin`
   - Password: `password`

3. The API will be available at `http://localhost:5300`

To stop the containers:
```bash
docker-compose down
```

To view logs:
```bash
docker-compose logs -f api
```

## API Endpoints

### Health Check
```
GET /api/health
```
Returns service health status.

### Customers

#### Upload Customers CSV
```
POST /api/customers/upload
Content-Type: multipart/form-data

Body: file (CSV)
```

CSV Format:
```csv
customerId,name,email,phone,address
CUST001,John Doe,john@example.com,555-0001,123 Main St
```

Response:
```json
{
  "success": true,
  "message": "5 customers imported successfully",
  "data": {
    "imported": 5,
    "skipped": 0,
    "duplicates": [],
    "records": [...]
  }
}
```

#### Get All Customers
```
GET /api/customers?page=1&limit=10&sortBy=createdAt&sortOrder=desc
```

Query Parameters:
- `page` (default: 1) - Page number for pagination
- `limit` (default: 10) - Records per page
- `sortBy` (default: createdAt) - Field to sort by
- `sortOrder` (default: desc) - Sort order (asc/desc)

#### Get Customer by ID
```
GET /api/customers/:customerId
```

#### Get Customer with Orders
```
GET /api/customers/:customerId/orders
```

### Orders

#### Upload Orders CSV
```
POST /api/orders/upload
Content-Type: multipart/form-data

Body: file (CSV)
```

CSV Format:
```csv
orderId,customerId,orderDate,totalAmount,status,items
ORD001,CUST001,2024-01-15,150.50,delivered,"[{""productName"":""Widget A"",""quantity"":2,""unitPrice"":75.25}]"
```

#### Get All Orders
```
GET /api/orders?page=1&limit=10&status=delivered
```

Query Parameters:
- `page` (default: 1) - Page number
- `limit` (default: 10) - Records per page
- `status` - Filter by order status (pending, confirmed, shipped, delivered, cancelled)
- `sortBy` (default: createdAt) - Field to sort by
- `sortOrder` (default: desc) - Sort order

#### Get Order by ID
```
GET /api/orders/:orderId
```

#### Get Orders by Customer
```
GET /api/orders/customer/:customerId?page=1&limit=10
```

## Testing with Postman

1. Import `postman-collection.json` into Postman
2. Set the environment variable `base_url` to `http://localhost:5000`
3. Use the provided requests to test all endpoints

Or manually import:
- Open Postman
- Click "Import"
- Select `postman-collection.json`
- Run requests

### Sample Data

Sample CSV files are included in `sample-data/` directory:
- `customers.csv` - 5 sample customers
- `orders.csv` - 5 sample orders

To test, upload these files via the API endpoints.

## Data Models

### Customer
```typescript
{
  customerId: string (unique, required)
  name: string (required)
  email: string (required, validated)
  phone: string (optional)
  address: string (optional)
  createdAt: Date
  updatedAt: Date
}
```

### Order
```typescript
{
  orderId: string (unique, required)
  customerId: string (required)
  orderDate: Date (required)
  totalAmount: number (required, min: 0)
  status: enum ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']
  items: Array<{
    productName: string
    quantity: number (min: 1)
    unitPrice: number (min: 0)
  }>
  createdAt: Date
  updatedAt: Date
}
```

## Validation Rules

### Customer Validation
- ✓ customerId: Required, unique, trimmed
- ✓ name: Required, trimmed
- ✓ email: Required, valid email format
- ✓ phone: Optional, trimmed
- ✓ address: Optional, trimmed

### Order Validation
- ✓ orderId: Required, unique, trimmed
- ✓ customerId: Required, must exist
- ✓ orderDate: Required, valid date
- ✓ totalAmount: Required, number, non-negative
- ✓ status: Enum validation
- ✓ items: Array validation for products

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "details": {},
  "path": "/api/customers",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

Common Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## Database Indexing

The following indexes are created automatically:
- `Customer.customerId` - Single field index
- `Customer.email` - Single field index
- `Order.orderId` - Single field index
- `Order.customerId` - Single field index

## Environment Variables

Create a `.env` file:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/csv-importer
NODE_ENV=development
```

For Docker:
```
MONGODB_URI=mongodb://admin:password@mongodb:27017/csv-importer?authSource=admin
```

## Development Commands

```bash
# Install dependencies
pnpm install

# Development server with hot reload
pnpm run dev

# Build TypeScript
pnpm run build

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Start production server
pnpm start
```

## Docker Commands

```bash
# Build and start services
docker-compose up --build

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f api

# Rebuild images
docker-compose build --no-cache

# Remove volumes
docker-compose down -v
```

## Troubleshooting

### MongoDB Connection Error
**Error**: `MongoServerError: connect ECONNREFUSED`
- **Solution**: Ensure MongoDB is running on port 27017 or update `MONGODB_URI`

### Port Already in Use
**Error**: `Error: listen EADDRINUSE: address already in use :::5000`
- **Solution**: Change the PORT in `.env` or kill the process using port 5000

### CSV Validation Error
**Error**: `CSV Validation errors: Row 1: Missing required fields`
- **Solution**: Ensure your CSV has all required columns (customerId, name, email for customers)

### Docker Permission Error
**Error**: `permission denied while trying to connect to Docker daemon`
- **Solution**: Add your user to docker group: `sudo usermod -aG docker $USER`

### Volume Mount Issues
**Error**: `error: EACCES: permission denied`
- **Solution**: Ensure proper permissions: `chmod 755 .`

## Performance Considerations

- Database indexes created for faster queries
- Pagination implemented to handle large datasets
- CSV parsing optimized for memory efficiency
- Error handling prevents server crashes

## Security Best Practices

- Input validation on all endpoints
- Email format validation
- Unique constraint on IDs
- Error messages don't expose sensitive data
- CORS headers configured

## Next Steps & Nice to Have Features

1. **Unit Tests** - Add Jest tests for data transformation logic
2. **Request Validation** - Add Zod middleware for query parameter validation
3. **Structured Logging** - Implement Pino for better log management
4. **API Documentation** - Generate Swagger docs
5. **Transaction Support** - Add transaction handling for data consistency

## Support & Troubleshooting

For issues:
1. Check the logs: `docker-compose logs api`
2. Verify MongoDB connection: `docker-compose logs mongodb`
3. Test health endpoint: `curl http://localhost:5000/api/health`
4. Review error response details for specific validation errors

## License

MIT

## Contributing

Feel free to submit issues and pull requests.

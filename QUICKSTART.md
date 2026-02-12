# Quick Start Guide

## What's Included

Your Node.js API project is now fully set up with all Must Have features and Nice to Have enhancements. Here's what's been created:

### Core API ✅
- Complete Express.js REST API with TypeScript
- MongoDB models (Customer & Order) with Mongoose
- CSV parsing and validation utilities
- Endpoints for data import and retrieval
- Comprehensive error handling
- Health check endpoint
- Sample CSV data files
- Postman collection for testing

### Docker & Documentation ✅
- Dockerfile 
- Docker Compose with MongoDB


### Phase 3: Enhancements (Nice to Have) ✅
- Jest unit tests for data transformation
- Zod validation middleware
- Pino structured logging
- Swagger/OpenAPI documentation
- Database indexing


### Docker Development (5 minutes)

```bash
# 1. Start with Docker Compose
docker-compose up --build

# 2. Test the API
curl http://localhost:5000/api/health

# 3. Stop when done
docker-compose down
```

## Testing the API

### Using Postman

1. Import `postman-collection.json` into Postman
2. Set environment variable: `base_url` = `http://localhost:5000`
3. Run the requests in this order:
   - GET `/api/health` - Verify service is running
   - POST `/api/customers/upload` - Upload sample customers
   - POST `/api/orders/upload` - Upload sample orders
   - GET `/api/customers` - List all customers
   - GET `/api/orders` - List all orders

### Using curl

# Health check
curl http://localhost:5000/api/health

# Get all customers
curl http://localhost:5000/api/customers

# Get all orders
curl http://localhost:5000/api/orders
```

## Key Files

```
src/
├── models/           # MongoDB schemas
├── routes/          # API endpoints
├── middleware/      # Error handling & validation
├── utils/          # CSV parsing & logging
└── __tests__/       # Unit tests

server.ts           # Express server entry point
Dockerfile          # Container configuration
docker-compose.yml  # Multi-container setup
postman-collection.json  # API testing
README-API.md       # Full documentation
```

## Next Steps

1. **Update MongoDB**: Change credentials in docker-compose.yml for production
2. **Configure Logging**: Set LOG_LEVEL in .env (debug, info, warn, error)
3. **Add Authentication**: Implement JWT or session-based auth

## Useful Commands


## API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Service health check |
| POST | `/api/customers/upload` | Upload customers CSV |
| GET | `/api/customers` | List all customers |
| GET | `/api/customers/:id` | Get customer details |
| GET | `/api/customers/:id/orders` | Get customer's orders |
| POST | `/api/orders/upload` | Upload orders CSV |
| GET | `/api/orders` | List all orders |
| GET | `/api/orders/:id` | Get order details |
| GET | `/api/orders/customer/:customerId` | Get customer's orders |

## Troubleshooting

**Port 5000 in use?**
```bash
# Change PORT in .env file or kill the process
lsof -i :5000
kill -9 <PID>
```

**MongoDB connection error?**
```bash
# Check MongoDB is running
docker-compose logs mongodb

# Or verify local MongoDB on port 27017
mongosh mongodb://localhost:27017
```

**CSV upload not working?**
```bash
# Ensure CSV has required columns:
# Customers: customerId, name, email
# Orders: orderId, customerId, orderDate, totalAmount
```

## Support
See `README-API.md` for complete documentation including:
- Detailed endpoint descriptions
- Data validation rules
- Error codes and messages
- Performance considerations
- Security best practices



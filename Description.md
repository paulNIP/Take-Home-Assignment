# E-commerce Data Integration API

A Node.js + TypeScript API service that imports customer and order CSV datasets into MongoDB, transforms the data, and exposes aggregated REST endpoints.

---

## 🚀 Tech Stack

- Node.js
- TypeScript
- Express
- MongoDB (Mongoose)
- Zod (Validation)
- Swagger (API Docs)
- Jest (Unit Testing)
- Docker

---

## 📦 Features

- CSV file upload for Customers and Orders
- Data validation before insertion
- MongoDB transactions for atomic imports
- Aggregated customer order summary using MongoDB pipeline
- Sort customers by total spent
- Swagger API documentation
- Request validation middleware
- Error handling middleware
- Docker support


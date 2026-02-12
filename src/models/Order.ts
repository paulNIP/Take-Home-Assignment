import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
  orderId: string;
  customerId: string;
  orderDate: Date;
  totalAmount: number;
  status: string;
  items: Array<{
    productName: string;
    quantity: number;
    unitPrice: number;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    orderId: {
      type: String,
      required: [true, 'Order ID is required'],
      unique: true,
      trim: true,
    },
    customerId: {
      type: String,
      required: [true, 'Customer ID is required'],
      trim: true,
    },
    orderDate: {
      type: Date,
      required: [true, 'Order date is required'],
    },
    totalAmount: {
      type: Number,
      required: [true, 'Total amount is required'],
      min: [0, 'Total amount cannot be negative'],
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
    },
    items: [
      {
        productName: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: [1, 'Quantity must be at least 1'],
        },
        unitPrice: {
          type: Number,
          required: true,
          min: [0, 'Unit price cannot be negative'],
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Index for frequently queried fields
OrderSchema.index({ orderId: 1 });
OrderSchema.index({ customerId: 1 });

export const Order = mongoose.model<IOrder>('Order', OrderSchema);

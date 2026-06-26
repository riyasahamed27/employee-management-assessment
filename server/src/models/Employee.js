import mongoose from 'mongoose';

export const DEPARTMENTS = [
  'Engineering',
  'Product',
  'Design',
  'Marketing',
  'Sales',
  'Human Resources',
  'Finance',
  'Support',
];

export const STATUSES = ['Active', 'Inactive', 'On Leave'];

const employeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    department: { type: String, required: true, enum: DEPARTMENTS },
    designation: { type: String, required: true, trim: true },
    status: { type: String, enum: STATUSES, default: 'Active' },
    joiningDate: { type: Date, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Employee', employeeSchema);

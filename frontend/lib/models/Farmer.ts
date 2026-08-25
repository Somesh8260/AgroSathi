import mongoose, { Schema, Document, Model } from 'mongoose';
import { IFarm, FarmSchema } from './Farm';

export interface IFarmer extends Document {
  fullName: string;
  email: string;
  phone?: string;
  passwordHash: string;
  role: 'farmer' | 'admin' | 'officer' | 'researcher';
  preferredLanguage: string;
  state: string;
  district: string;
  village?: string;
  kisanId?: string;
  farms: IFarm[];
  activeFarmId?: string;
  isVerified?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const FarmerSchema = new Schema<IFarmer>(
  {
    fullName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    phone: { type: String, trim: true, index: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['farmer', 'admin', 'officer', 'researcher'],
      default: 'farmer',
    },
    preferredLanguage: { type: String, default: 'en' },
    state: { type: String, required: true, default: 'Odisha' },
    district: { type: String, required: true, default: 'Cuttack' },
    village: { type: String, default: '' },
    kisanId: { type: String, default: '' },
    farms: { type: [FarmSchema], default: [] },
    activeFarmId: { type: String },
    isVerified: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Prevent re-compilation of model in Next.js development hot-reload
export const Farmer: Model<IFarmer> =
  mongoose.models.Farmer || mongoose.model<IFarmer>('Farmer', FarmerSchema);

export default Farmer;

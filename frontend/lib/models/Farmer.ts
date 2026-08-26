import mongoose, { Schema, Document, Model } from 'mongoose';
import { IFarm, FarmSchema } from './Farm';

export interface IOfficerDetails {
  officerId: string; // e.g. "KVK-ODI-2026-042"
  designation: string; // e.g. "Block Agriculture Officer", "Plant Protection Specialist"
  department: string; // e.g. "Department of Agriculture & Farmers' Empowerment"
  assignedState: string; // e.g. "Odisha"
  assignedDistrict: string; // e.g. "Cuttack"
  assignedBlocks: string[]; // e.g. ["Banki", "Salepur", "Athagarh"]
  officeAddress?: string;
  isVerifiedOfficer?: boolean;
}

export interface IFarmer extends Document {
  fullName: string;
  email: string;
  phone?: string;
  passwordHash: string;
  role: 'farmer' | 'officer' | 'admin' | 'researcher';
  preferredLanguage: string;
  state: string;
  district: string;
  village?: string;
  
  // Farmer Specific Fields
  kisanId?: string;
  farms: IFarm[];
  activeFarmId?: string;

  // Officer Specific Fields
  officerDetails?: IOfficerDetails;

  isVerified?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const OfficerDetailsSchema = new Schema<IOfficerDetails>(
  {
    officerId: { type: String, default: '' },
    designation: { type: String, default: 'Block Agriculture Officer' },
    department: { type: String, default: "Department of Agriculture & Farmers' Empowerment" },
    assignedState: { type: String, default: 'Odisha' },
    assignedDistrict: { type: String, default: 'Cuttack' },
    assignedBlocks: { type: [String], default: ['Central Block'] },
    officeAddress: { type: String, default: 'District Agriculture Office' },
    isVerifiedOfficer: { type: Boolean, default: true },
  },
  { _id: false }
);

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
      enum: ['farmer', 'officer', 'admin', 'researcher'],
      default: 'farmer',
      index: true,
    },
    preferredLanguage: { type: String, default: 'en' },
    state: { type: String, required: true, default: 'Odisha' },
    district: { type: String, required: true, default: 'Cuttack', index: true },
    village: { type: String, default: '' },
    
    // Farmer fields
    kisanId: { type: String, default: '' },
    farms: { type: [FarmSchema], default: [] },
    activeFarmId: { type: String },

    // Officer fields
    officerDetails: { type: OfficerDetailsSchema },

    isVerified: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Farmer: Model<IFarmer> =
  mongoose.models.Farmer || mongoose.model<IFarmer>('Farmer', FarmerSchema);

export default Farmer;

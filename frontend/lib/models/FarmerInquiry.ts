import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFarmerInquiry extends Document {
  farmerId: string;
  farmerName: string;
  farmerEmail: string;
  farmerPhone?: string;
  state: string;
  district: string;
  block?: string;
  village?: string;
  cropName: string;
  subject: string;
  description: string;
  imageUrl?: string;
  status: 'pending' | 'reviewed' | 'resolved';
  officerResponse?: string;
  respondedByOfficerId?: string;
  respondedByOfficerName?: string;
  respondedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const FarmerInquirySchema = new Schema<IFarmerInquiry>(
  {
    farmerId: { type: String, required: true, index: true },
    farmerName: { type: String, required: true },
    farmerEmail: { type: String, required: true },
    farmerPhone: { type: String, default: '' },
    state: { type: String, required: true, default: 'Odisha' },
    district: { type: String, required: true, default: 'Cuttack', index: true },
    block: { type: String, default: '' },
    village: { type: String, default: '' },
    cropName: { type: String, required: true, default: 'Rice' },
    subject: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'resolved'],
      default: 'pending',
      index: true,
    },
    officerResponse: { type: String, default: '' },
    respondedByOfficerId: { type: String, default: '' },
    respondedByOfficerName: { type: String, default: '' },
    respondedAt: { type: Date },
  },
  { timestamps: true }
);

export const FarmerInquiry: Model<IFarmerInquiry> =
  mongoose.models.FarmerInquiry || mongoose.model<IFarmerInquiry>('FarmerInquiry', FarmerInquirySchema);

export default FarmerInquiry;

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOfficerAlert extends Document {
  title: string;
  message: string;
  category: 'weather_alert' | 'disease_outbreak' | 'fertilizer_guideline' | 'general_advisory';
  state: string;
  district: string;
  targetBlocks: string[];
  channels: string[];
  officerEmail: string;
  officerName: string;
  recipientCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

export const OfficerAlertSchema = new Schema<IOfficerAlert>(
  {
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true },
    category: {
      type: String,
      enum: ['weather_alert', 'disease_outbreak', 'fertilizer_guideline', 'general_advisory'],
      default: 'weather_alert',
      index: true,
    },
    state: { type: String, required: true, default: 'Odisha' },
    district: { type: String, required: true, default: 'Cuttack', index: true },
    targetBlocks: { type: [String], default: ['All Blocks'] },
    channels: { type: [String], default: ['SMS', 'WhatsApp', 'Voice'] },
    officerEmail: { type: String, required: true },
    officerName: { type: String, required: true },
    recipientCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const OfficerAlert: Model<IOfficerAlert> =
  mongoose.models.OfficerAlert || mongoose.model<IOfficerAlert>('OfficerAlert', OfficerAlertSchema);

export default OfficerAlert;

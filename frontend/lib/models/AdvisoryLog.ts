import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAdvisoryLog extends Document {
  farmerId?: mongoose.Types.ObjectId;
  query: string;
  detectedLanguage?: string;
  response: string;
  actionRecommendations?: Array<{
    title: string;
    actionType: string;
    urgency: string;
    description: string;
  }>;
  source: 'gemini_assistant' | 'fastapi_ml' | 'offline_rule_engine';
  createdAt: Date;
}

export const AdvisoryLogSchema = new Schema<IAdvisoryLog>(
  {
    farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', index: true },
    query: { type: String, required: true },
    detectedLanguage: { type: String, default: 'en' },
    response: { type: String, required: true },
    actionRecommendations: { type: [Schema.Types.Mixed], default: [] },
    source: { type: String, default: 'gemini_assistant' },
  },
  { timestamps: true }
);

export const AdvisoryLog: Model<IAdvisoryLog> =
  mongoose.models.AdvisoryLog ||
  mongoose.model<IAdvisoryLog>('AdvisoryLog', AdvisoryLogSchema);

export default AdvisoryLog;

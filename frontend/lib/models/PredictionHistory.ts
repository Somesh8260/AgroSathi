import mongoose, { Schema, Document, Model } from 'mongoose';

export type PredictionCategory =
  | 'crop_recommendation'
  | 'disease_detection'
  | 'soil_health'
  | 'irrigation'
  | 'crop_stress'
  | 'yield_prediction'
  | 'weather_advisory';

export interface IPredictionHistory extends Document {
  farmerId: mongoose.Types.ObjectId;
  farmId?: string;
  predictionType: PredictionCategory;
  title: string;
  summary: string;
  inputParameters: Record<string, any>;
  resultData: Record<string, any>;
  confidenceScore?: number;
  tags?: string[];
  createdAt: Date;
}

export const PredictionHistorySchema = new Schema<IPredictionHistory>(
  {
    farmerId: {
      type: Schema.Types.ObjectId,
      ref: 'Farmer',
      required: true,
      index: true,
    },
    farmId: { type: String, index: true },
    predictionType: {
      type: String,
      required: true,
      enum: [
        'crop_recommendation',
        'disease_detection',
        'soil_health',
        'irrigation',
        'crop_stress',
        'yield_prediction',
        'weather_advisory',
      ],
      index: true,
    },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    inputParameters: { type: Schema.Types.Mixed, default: {} },
    resultData: { type: Schema.Types.Mixed, default: {} },
    confidenceScore: { type: Number },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const PredictionHistory: Model<IPredictionHistory> =
  mongoose.models.PredictionHistory ||
  mongoose.model<IPredictionHistory>('PredictionHistory', PredictionHistorySchema);

export default PredictionHistory;

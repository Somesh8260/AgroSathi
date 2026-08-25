import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFarm {
  _id?: string;
  farmName: string;
  areaAcres: number;
  location: {
    state: string;
    district: string;
    village?: string;
    lat: number;
    lng: number;
    geoJsonPolygon?: number[][]; // Array of [lat, lng] points for field boundary
  };
  primaryCrop: string;
  currentSeason: 'Kharif' | 'Rabi' | 'Zaid';
  cropStage?: 'Sowing' | 'Vegetative' | 'Flowering' | 'Maturity' | 'Harvesting';
  soilType: string;
  irrigationType: string;
  farmingPractice: 'Conventional' | 'Regenerative / Natural' | 'Organic' | 'Integrated';
  soilHealth?: {
    ph?: number;
    nitrogenKgPerHa?: number;
    phosphorusKgPerHa?: number;
    potassiumKgPerHa?: number;
    organicCarbonPercent?: number;
    moisturePercent?: number;
    healthScore?: number;
    lastTestedDate?: string;
    reportPdfUrl?: string;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

export const FarmSchema = new Schema<IFarm>(
  {
    farmName: { type: String, required: true, default: 'Primary Farm Plot' },
    areaAcres: { type: Number, required: true, default: 2.5, min: 0.1 },
    location: {
      state: { type: String, required: true, default: 'Odisha' },
      district: { type: String, required: true, default: 'Cuttack' },
      village: { type: String, default: '' },
      lat: { type: Number, default: 20.4625 },
      lng: { type: Number, default: 85.883 },
      geoJsonPolygon: { type: [[Number]], default: [] },
    },
    primaryCrop: { type: String, required: true, default: 'Rice' },
    currentSeason: {
      type: String,
      enum: ['Kharif', 'Rabi', 'Zaid'],
      default: 'Kharif',
    },
    cropStage: {
      type: String,
      enum: ['Sowing', 'Vegetative', 'Flowering', 'Maturity', 'Harvesting'],
      default: 'Vegetative',
    },
    soilType: { type: String, default: 'Alluvial Clay Loam' },
    irrigationType: { type: String, default: 'Canal Gravity Flow' },
    farmingPractice: {
      type: String,
      enum: ['Conventional', 'Regenerative / Natural', 'Organic', 'Integrated'],
      default: 'Regenerative / Natural',
    },
    soilHealth: {
      ph: { type: Number, default: 6.5 },
      nitrogenKgPerHa: { type: Number, default: 310 },
      phosphorusKgPerHa: { type: Number, default: 22 },
      potassiumKgPerHa: { type: Number, default: 180 },
      organicCarbonPercent: { type: Number, default: 0.62 },
      moisturePercent: { type: Number, default: 28 },
      healthScore: { type: Number, default: 78 },
      lastTestedDate: { type: String },
      reportPdfUrl: { type: String },
    },
  },
  { timestamps: true }
);

export default mongoose.models.Farm || mongoose.model<IFarm>('Farm', FarmSchema);

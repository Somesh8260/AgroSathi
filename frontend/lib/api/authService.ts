/**
 * AgroSathi Farmer Authentication & Profile Client API
 * Connects frontend views to Next.js MongoDB Backend and FastAPI AI Microservices.
 */

export interface IFarmPlot {
  _id?: string;
  farmName: string;
  areaAcres: number;
  location: {
    state: string;
    district: string;
    village?: string;
    lat: number;
    lng: number;
    geoJsonPolygon?: number[][];
  };
  primaryCrop: string;
  currentSeason: 'Kharif' | 'Rabi' | 'Zaid';
  cropStage?: string;
  soilType: string;
  irrigationType: string;
  farmingPractice: string;
}

export interface FarmerProfileData {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  state: string;
  district: string;
  village?: string;
  primary_crop: string;
  farm_size_acres: number;
  soil_type?: string;
  irrigation_type?: string;
  farming_practice?: string;
  kisan_id?: string;
  preferred_language: string;
  farms?: IFarmPlot[];
  active_farm_id?: string;
  created_at?: string;
}

export interface RegisterPayload {
  full_name: string;
  email: string;
  password: string;
  phone?: string;
  state: string;
  district: string;
  village?: string;
  primary_crop: string;
  farm_size_acres: number;
  soil_type?: string;
  irrigation_type?: string;
  farming_practice?: string;
  kisan_id?: string;
  preferred_language?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResult {
  success: boolean;
  message: string;
  token?: string;
  farmer?: FarmerProfileData;
  suggestRegister?: boolean;
}

export interface PredictionHistoryItem {
  _id: string;
  farmerId: string;
  farmId?: string;
  predictionType: string;
  title: string;
  summary: string;
  inputParameters: Record<string, any>;
  resultData: Record<string, any>;
  confidenceScore?: number;
  tags?: string[];
  createdAt: string;
}

export const authService = {
  /**
   * Register a new farmer profile in MongoDB Atlas
   */
  async register(payload: RegisterPayload): Promise<AuthResult> {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        return {
          success: true,
          message: data.message,
          token: data.token,
          farmer: data.farmer,
        };
      }

      return {
        success: false,
        message: data.message || 'Registration failed. Please verify your details.',
      };
    } catch (err: any) {
      console.error('[AgroSathi Auth] Registration network error:', err);
      return {
        success: false,
        message: 'Could not connect to the registration service. Please try again.',
      };
    }
  },

  /**
   * Login farmer with email/phone and password via MongoDB Atlas
   */
  async login(payload: LoginPayload): Promise<AuthResult> {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        return {
          success: true,
          message: data.message,
          token: data.token,
          farmer: data.farmer,
        };
      }

      if (response.status === 404 || data.suggestRegister) {
        return {
          success: false,
          message: data.message || `No account found for '${payload.email}'.`,
          suggestRegister: true,
        };
      }

      return {
        success: false,
        message: data.message || 'Incorrect email or password.',
        suggestRegister: false,
      };
    } catch (err: any) {
      console.error('[AgroSathi Auth] Login network error:', err);
      return {
        success: false,
        message: 'Network error contacting login server. Please try again.',
      };
    }
  },

  /**
   * Fetch current authenticated farmer profile from MongoDB
   */
  async getProfile(token: string): Promise<FarmerProfileData | null> {
    try {
      const response = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        return data.farmer;
      }
      return null;
    } catch {
      return null;
    }
  },

  /**
   * Add a new farm plot to the farmer's MongoDB profile
   */
  async addFarm(token: string, farmData: Partial<IFarmPlot>): Promise<{ success: boolean; farms?: IFarmPlot[]; message: string }> {
    try {
      const response = await fetch('/api/farmer/farms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(farmData),
      });
      return await response.json();
    } catch (err: any) {
      return { success: false, message: err.message };
    }
  },

  /**
   * Save a prediction result to MongoDB history
   */
  async savePrediction(
    token: string,
    payload: {
      predictionType: string;
      title: string;
      summary: string;
      inputParameters?: Record<string, any>;
      resultData?: Record<string, any>;
      confidenceScore?: number;
      farmId?: string;
    }
  ): Promise<boolean> {
    try {
      const response = await fetch('/api/farmer/predictions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      return response.ok;
    } catch {
      return false;
    }
  },

  /**
   * Fetch farmer's prediction history from MongoDB
   */
  async getPredictionHistory(token: string, type?: string): Promise<PredictionHistoryItem[]> {
    try {
      const url = type ? `/api/farmer/predictions?type=${encodeURIComponent(type)}` : '/api/farmer/predictions';
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        return data.history || [];
      }
      return [];
    } catch {
      return [];
    }
  },
};

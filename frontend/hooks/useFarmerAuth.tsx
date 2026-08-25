'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  FarmerProfileData,
  RegisterPayload,
  LoginPayload,
  AuthResult,
  IFarmPlot,
  PredictionHistoryItem,
  authService,
} from '@/lib/api/authService';

interface FarmerAuthContextType {
  farmer: FarmerProfileData | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  authModalTab: 'login' | 'register';
  prefilledEmail: string;
  isHistoryModalOpen: boolean;
  activeFarm: IFarmPlot | null;
  farms: IFarmPlot[];
  predictionHistory: PredictionHistoryItem[];
  openAuthModal: (tab?: 'login' | 'register', prefilledEmail?: string) => void;
  closeAuthModal: () => void;
  openHistoryModal: () => void;
  closeHistoryModal: () => void;
  login: (payload: LoginPayload) => Promise<AuthResult>;
  register: (payload: RegisterPayload) => Promise<AuthResult>;
  logout: () => void;
  updateFarmer: (updated: Partial<FarmerProfileData>) => void;
  addFarm: (farmData: Partial<IFarmPlot>) => Promise<boolean>;
  switchActiveFarm: (farmId: string) => void;
  logPrediction: (payload: {
    predictionType: string;
    title: string;
    summary: string;
    inputParameters?: Record<string, any>;
    resultData?: Record<string, any>;
    confidenceScore?: number;
  }) => Promise<void>;
  refreshHistory: () => Promise<void>;
}

const FarmerAuthContext = createContext<FarmerAuthContextType | undefined>(undefined);

const AUTH_SESSION_KEY = 'agrosathi_farmer_session';

export const FarmerAuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [farmer, setFarmer] = useState<FarmerProfileData | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');
  const [prefilledEmail, setPrefilledEmail] = useState<string>('');
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState<boolean>(false);
  const [predictionHistory, setPredictionHistory] = useState<PredictionHistoryItem[]>([]);

  // Hydrate session from localStorage and refresh from MongoDB
  useEffect(() => {
    async function initSession() {
      try {
        const stored = localStorage.getItem(AUTH_SESSION_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.token) {
            setToken(parsed.token);
            if (parsed.farmer) setFarmer(parsed.farmer);

            // Fetch live profile and prediction history from MongoDB
            const liveProfile = await authService.getProfile(parsed.token);
            if (liveProfile) {
              setFarmer(liveProfile);
              localStorage.setItem(
                AUTH_SESSION_KEY,
                JSON.stringify({ farmer: liveProfile, token: parsed.token })
              );
            }

            const history = await authService.getPredictionHistory(parsed.token);
            setPredictionHistory(history);
          }
        }
      } catch (err) {
        console.warn('[AgroSathi Auth] Session restore notice:', err);
      } finally {
        setIsLoading(false);
      }
    }
    initSession();
  }, []);

  const farms = farmer?.farms || [];
  const activeFarm =
    farms.find((f) => f._id === farmer?.active_farm_id) || (farms.length > 0 ? farms[0] : null);

  const openAuthModal = (tab: 'login' | 'register' = 'login', email: string = '') => {
    setAuthModalTab(tab);
    setPrefilledEmail(email);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const openHistoryModal = () => {
    setIsHistoryModalOpen(true);
    refreshHistory();
  };

  const closeHistoryModal = () => {
    setIsHistoryModalOpen(false);
  };

  const saveSession = (f: FarmerProfileData, t: string) => {
    setFarmer(f);
    setToken(t);
    try {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ farmer: f, token: t }));
    } catch (err) {
      console.warn('[AgroSathi Auth] Could not save to localStorage:', err);
    }
    refreshHistory(t);
  };

  const login = async (payload: LoginPayload): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const result = await authService.login(payload);
      if (result.success && result.farmer && result.token) {
        saveSession(result.farmer, result.token);
        setIsAuthModalOpen(false);
      }
      return result;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload: RegisterPayload): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const result = await authService.register(payload);
      if (result.success && result.farmer && result.token) {
        saveSession(result.farmer, result.token);
        setIsAuthModalOpen(false);
      }
      return result;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setFarmer(null);
    setToken(null);
    setPredictionHistory([]);
    try {
      localStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const updateFarmer = (updated: Partial<FarmerProfileData>) => {
    if (!farmer) return;
    const next = { ...farmer, ...updated };
    setFarmer(next);
    if (token) {
      try {
        localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ farmer: next, token }));
      } catch {
        // ignore
      }
    }
  };

  const addFarm = async (farmData: Partial<IFarmPlot>): Promise<boolean> => {
    if (!token) return false;
    const res = await authService.addFarm(token, farmData);
    if (res.success && res.farms && farmer) {
      const updated = { ...farmer, farms: res.farms };
      setFarmer(updated);
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ farmer: updated, token }));
      return true;
    }
    return false;
  };

  const switchActiveFarm = (farmId: string) => {
    if (!farmer) return;
    const updated = { ...farmer, active_farm_id: farmId };
    setFarmer(updated);
    if (token) {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ farmer: updated, token }));
    }
  };

  const logPrediction = async (payload: {
    predictionType: string;
    title: string;
    summary: string;
    inputParameters?: Record<string, any>;
    resultData?: Record<string, any>;
    confidenceScore?: number;
  }) => {
    if (!token) return;
    await authService.savePrediction(token, {
      ...payload,
      farmId: activeFarm?._id,
    });
    refreshHistory();
  };

  const refreshHistory = async (overrideToken?: string) => {
    const t = overrideToken || token;
    if (!t) return;
    const items = await authService.getPredictionHistory(t);
    setPredictionHistory(items);
  };

  return (
    <FarmerAuthContext.Provider
      value={{
        farmer,
        token,
        isAuthenticated: !!farmer,
        isLoading,
        isAuthModalOpen,
        authModalTab,
        prefilledEmail,
        isHistoryModalOpen,
        activeFarm,
        farms,
        predictionHistory,
        openAuthModal,
        closeAuthModal,
        openHistoryModal,
        closeHistoryModal,
        login,
        register,
        logout,
        updateFarmer,
        addFarm,
        switchActiveFarm,
        logPrediction,
        refreshHistory,
      }}
    >
      {children}
    </FarmerAuthContext.Provider>
  );
};

export const useFarmerAuth = () => {
  const ctx = useContext(FarmerAuthContext);
  if (!ctx) {
    throw new Error('useFarmerAuth must be used within a FarmerAuthProvider');
  }
  return ctx;
};

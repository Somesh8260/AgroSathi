import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from '@/lib/db/mongodb';
import { Farmer, IOfficerDetails } from '@/lib/models/Farmer';

const JWT_SECRET = process.env.JWT_SECRET || 'agrosathi_super_secret_jwt_key_2026_india';

export interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
  role?: 'farmer' | 'officer' | 'admin' | 'researcher';
  state?: string;
  district?: string;
  village?: string;
  preferredLanguage?: string;
  
  // Farmer fields
  kisanId?: string;
  primaryCrop?: string;
  farmSizeAcres?: number;
  soilType?: string;
  irrigationType?: string;
  farmingPractice?: string;

  // Officer fields
  officerId?: string;
  designation?: string;
  department?: string;
  assignedState?: string;
  assignedDistrict?: string;
  assignedBlocks?: string[];
  officeAddress?: string;
}

export async function registerUser(input: RegisterInput) {
  const mail = input.email.trim().toLowerCase();
  const name = input.fullName.trim();
  const userRole = input.role || 'farmer';

  if (!name || !mail || !input.password) {
    throw new Error('Please provide full name, email, and password.');
  }

  if (input.password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }

  await connectToDatabase();

  const existing = await Farmer.findOne({ email: mail });
  if (existing) {
    throw new Error('An account with this email already exists.');
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(input.password, salt);

  let officerDetailsData: IOfficerDetails | undefined = undefined;
  let farmsData: any[] = [];

  if (userRole === 'officer') {
    officerDetailsData = {
      officerId: input.officerId || `KVK-${(input.district || 'ODI').slice(0, 3).toUpperCase()}-2026-${Math.floor(100 + Math.random() * 900)}`,
      designation: input.designation || 'Block Agriculture Officer',
      department: input.department || "Department of Agriculture & Farmers' Empowerment",
      assignedState: input.assignedState || input.state || 'Odisha',
      assignedDistrict: input.assignedDistrict || input.district || 'Cuttack',
      assignedBlocks: input.assignedBlocks && input.assignedBlocks.length > 0 ? input.assignedBlocks : ['All Blocks'],
      officeAddress: input.officeAddress || 'District Agriculture Office (DAO)',
      isVerifiedOfficer: true,
    };
  } else {
    farmsData = [
      {
        farmName: `${name.split(' ')[0]}'s Main Plot`,
        areaAcres: input.farmSizeAcres || 2.5,
        location: {
          state: input.state || 'Odisha',
          district: input.district || 'Cuttack',
          village: input.village || '',
          lat: 20.4625,
          lng: 85.883,
        },
        primaryCrop: input.primaryCrop || 'Rice',
        currentSeason: 'Kharif',
        soilType: input.soilType || 'Alluvial Clay Loam',
        irrigationType: input.irrigationType || 'Canal Gravity Flow',
        farmingPractice: input.farmingPractice || 'Regenerative / Natural',
      },
    ];
  }

  const newFarmer = await Farmer.create({
    fullName: name,
    email: mail,
    phone: input.phone || '',
    passwordHash,
    role: userRole,
    preferredLanguage: input.preferredLanguage || 'en',
    state: input.state || 'Odisha',
    district: input.district || 'Cuttack',
    village: input.village || '',
    kisanId: input.kisanId || '',
    farms: farmsData,
    officerDetails: officerDetailsData,
    isVerified: true,
  });

  const token = jwt.sign(
    {
      id: newFarmer._id,
      email: newFarmer.email,
      role: newFarmer.role,
    },
    JWT_SECRET,
    { expiresIn: '30d' }
  );

  return {
    token,
    user: {
      id: newFarmer._id.toString(),
      fullName: newFarmer.fullName,
      email: newFarmer.email,
      phone: newFarmer.phone,
      role: newFarmer.role,
      state: newFarmer.state,
      district: newFarmer.district,
      village: newFarmer.village,
      kisanId: newFarmer.kisanId,
      preferredLanguage: newFarmer.preferredLanguage,
      farms: newFarmer.farms,
      officerDetails: newFarmer.officerDetails,
      createdAt: newFarmer.createdAt.toISOString(),
    },
  };
}

export async function loginUser(email: string, pass: string) {
  const mail = email.trim().toLowerCase();
  await connectToDatabase();

  const user = await Farmer.findOne({ email: mail });
  if (!user) {
    throw new Error('USER_NOT_FOUND');
  }

  const isMatch = await bcrypt.compare(pass, user.passwordHash);
  if (!isMatch) {
    throw new Error('INVALID_CREDENTIALS');
  }

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: '30d' }
  );

  return {
    token,
    user: {
      id: user._id.toString(),
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      state: user.state,
      district: user.district,
      village: user.village,
      kisanId: user.kisanId,
      preferredLanguage: user.preferredLanguage,
      farms: user.farms,
      officerDetails: user.officerDetails,
      createdAt: user.createdAt.toISOString(),
    },
  };
}

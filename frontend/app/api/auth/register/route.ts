import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from '@/lib/db/mongodb';
import { Farmer } from '@/lib/models/Farmer';

const JWT_SECRET = process.env.JWT_SECRET || 'agrosathi_super_secret_jwt_key_2026_india';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      full_name,
      fullName,
      email,
      password,
      phone,
      state = 'Odisha',
      district = 'Cuttack',
      village = '',
      primary_crop,
      primaryCrop = 'Rice',
      farm_size_acres,
      farmSizeAcres = 2.5,
      soil_type,
      soilType = 'Alluvial Clay Loam',
      irrigation_type,
      irrigationType = 'Canal Gravity Flow',
      farming_practice,
      farmingPractice = 'Regenerative / Natural',
      kisan_id,
      kisanId = '',
      preferred_language,
      preferredLanguage = 'en',
    } = body;

    const name = (fullName || full_name || '').trim();
    const mail = (email || '').trim().toLowerCase();
    const crop = primaryCrop || primary_crop || 'Rice';
    const acres = parseFloat(String(farmSizeAcres || farm_size_acres)) || 2.5;
    const soil = soilType || soil_type || 'Alluvial Clay Loam';
    const irrigation = irrigationType || irrigation_type || 'Canal Gravity Flow';
    const practice = farmingPractice || farming_practice || 'Regenerative / Natural';
    const kisan = kisanId || kisan_id || '';
    const lang = preferredLanguage || preferred_language || 'en';

    if (!name || !mail || !password) {
      return NextResponse.json(
        { success: false, message: 'Please provide full name, email, and password.' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, message: 'Password must be at least 6 characters.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Check if farmer email already exists
    const existing = await Farmer.findOne({ email: mail });
    if (existing) {
      return NextResponse.json(
        {
          success: false,
          message: 'An account with this email already exists. Please sign in.',
          suggestRegister: false,
        },
        { status: 400 }
      );
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Initial farm subdocument
    const initialFarm = {
      farmName: `${name.split(' ')[0]}'s Main Plot`,
      areaAcres: acres,
      location: {
        state,
        district,
        village,
        lat: 20.4625,
        lng: 85.883,
      },
      primaryCrop: crop,
      currentSeason: 'Kharif' as const,
      soilType: soil,
      irrigationType: irrigation,
      farmingPractice: practice as any,
    };

    // Create farmer
    const newFarmer = await Farmer.create({
      fullName: name,
      email: mail,
      phone: phone || '',
      passwordHash,
      role: 'farmer',
      preferredLanguage: lang,
      state,
      district,
      village,
      kisanId: kisan,
      farms: [initialFarm],
      isVerified: true,
    });

    // Generate JWT token
    const token = jwt.sign(
      {
        id: newFarmer._id,
        email: newFarmer.email,
        role: newFarmer.role,
      },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    const farmerData = {
      id: newFarmer._id.toString(),
      full_name: newFarmer.fullName,
      email: newFarmer.email,
      phone: newFarmer.phone,
      state: newFarmer.state,
      district: newFarmer.district,
      village: newFarmer.village,
      primary_crop: crop,
      farm_size_acres: acres,
      soil_type: soil,
      irrigation_type: irrigation,
      farming_practice: practice,
      kisan_id: newFarmer.kisanId,
      preferred_language: newFarmer.preferredLanguage,
      farms: newFarmer.farms,
      created_at: newFarmer.createdAt.toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: `Welcome to AgroSathi, ${name}! Your farmer profile and farm plots are registered.`,
      token,
      farmer: farmerData,
    });
  } catch (error: any) {
    console.error('[AgroSathi Register API Error]', error);
    return NextResponse.json(
      { success: false, message: `Registration failed: ${error.message}` },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from '@/lib/db/mongodb';
import { Farmer } from '@/lib/models/Farmer';

const JWT_SECRET = process.env.JWT_SECRET || 'agrosathi_super_secret_jwt_key_2026_india';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    const identifier = (email || '').trim().toLowerCase();

    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, message: 'Please enter both email/phone and password.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Query by email or phone number
    const farmer = await Farmer.findOne({
      $or: [{ email: identifier }, { phone: identifier }],
    });

    if (!farmer) {
      return NextResponse.json(
        {
          success: false,
          message: `No account found for '${identifier}'. Please create your farmer profile first.`,
          suggestRegister: true,
        },
        { status: 404 }
      );
    }

    // Verify bcrypt password
    const isMatch = await bcrypt.compare(password, farmer.passwordHash);
    if (!isMatch) {
      return NextResponse.json(
        {
          success: false,
          message: 'Incorrect password. Please check your credentials and try again.',
          suggestRegister: false,
        },
        { status: 401 }
      );
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: farmer._id,
        email: farmer.email,
        role: farmer.role,
      },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    const primaryFarm = farmer.farms && farmer.farms.length > 0 ? farmer.farms[0] : null;

    const farmerData = {
      id: farmer._id.toString(),
      full_name: farmer.fullName,
      email: farmer.email,
      phone: farmer.phone,
      state: farmer.state,
      district: farmer.district,
      village: farmer.village,
      primary_crop: primaryFarm?.primaryCrop || 'Rice',
      farm_size_acres: primaryFarm?.areaAcres || 2.5,
      soil_type: primaryFarm?.soilType || 'Alluvial Clay Loam',
      irrigation_type: primaryFarm?.irrigationType || 'Canal Gravity Flow',
      farming_practice: primaryFarm?.farmingPractice || 'Regenerative / Natural',
      kisan_id: farmer.kisanId,
      preferred_language: farmer.preferredLanguage,
      farms: farmer.farms,
      active_farm_id: farmer.activeFarmId || (primaryFarm ? primaryFarm._id?.toString() : undefined),
      created_at: farmer.createdAt.toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: `Welcome back, ${farmer.fullName}!`,
      token,
      farmer: farmerData,
    });
  } catch (error: any) {
    console.error('[AgroSathi Login API Error]', error);
    return NextResponse.json(
      { success: false, message: `Login failed: ${error.message}` },
      { status: 500 }
    );
  }
}

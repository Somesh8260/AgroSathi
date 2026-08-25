import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from '@/lib/db/mongodb';
import { Farmer } from '@/lib/models/Farmer';

const JWT_SECRET = process.env.JWT_SECRET || 'agrosathi_super_secret_jwt_key_2026_india';

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : authHeader;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Authentication token required.' },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { id: string };
    if (!decoded || !decoded.id) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired token.' },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const farmer = await Farmer.findById(decoded.id);

    if (!farmer) {
      return NextResponse.json(
        { success: false, message: 'Farmer account not found.' },
        { status: 404 }
      );
    }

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
      farmer: farmerData,
    });
  } catch (error: any) {
    console.error('[AgroSathi Auth Me API Error]', error);
    return NextResponse.json(
      { success: false, message: 'Session expired or invalid. Please sign in again.' },
      { status: 401 }
    );
  }
}

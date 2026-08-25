import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from '@/lib/db/mongodb';
import { Farmer } from '@/lib/models/Farmer';

const JWT_SECRET = process.env.JWT_SECRET || 'agrosathi_super_secret_jwt_key_2026_india';

function getUserIdFromReq(req: NextRequest): string | null {
  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : authHeader;
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string };
    return decoded.id;
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  try {
    const userId = getUserIdFromReq(req);
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();
    const farmer = await Farmer.findById(userId);
    if (!farmer) {
      return NextResponse.json({ success: false, message: 'Farmer not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      farms: farmer.farms || [],
      activeFarmId: farmer.activeFarmId,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = getUserIdFromReq(req);
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const {
      farmName,
      areaAcres = 2.0,
      state = 'Odisha',
      district = 'Cuttack',
      village = '',
      lat = 20.4625,
      lng = 85.883,
      primaryCrop = 'Rice',
      soilType = 'Alluvial Clay Loam',
      irrigationType = 'Canal Gravity Flow',
      farmingPractice = 'Regenerative / Natural',
    } = body;

    await connectToDatabase();
    const farmer = await Farmer.findById(userId);
    if (!farmer) {
      return NextResponse.json({ success: false, message: 'Farmer not found' }, { status: 404 });
    }

    const newFarm = {
      farmName: farmName || `Farm Plot #${(farmer.farms?.length || 0) + 1}`,
      areaAcres: parseFloat(String(areaAcres)) || 2.0,
      location: {
        state,
        district,
        village,
        lat: parseFloat(String(lat)) || 20.4625,
        lng: parseFloat(String(lng)) || 85.883,
      },
      primaryCrop,
      currentSeason: 'Kharif' as const,
      soilType,
      irrigationType,
      farmingPractice,
    };

    farmer.farms.push(newFarm as any);
    await farmer.save();

    return NextResponse.json({
      success: true,
      message: `Farm plot '${newFarm.farmName}' added to your portfolio.`,
      farms: farmer.farms,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

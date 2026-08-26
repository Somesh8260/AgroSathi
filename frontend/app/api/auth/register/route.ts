import { NextRequest, NextResponse } from 'next/server';
import { registerUser } from '@/lib/controllers/authController';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      full_name,
      fullName,
      email,
      password,
      phone,
      role = 'farmer',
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
      
      // Officer specific fields
      officer_id,
      officerId,
      designation,
      department,
      assigned_state,
      assignedState,
      assigned_district,
      assignedDistrict,
      assigned_blocks,
      assignedBlocks,
      office_address,
      officeAddress,
    } = body;

    const result = await registerUser({
      fullName: fullName || full_name || '',
      email,
      password,
      phone,
      role,
      state,
      district,
      village,
      preferredLanguage: preferredLanguage || preferred_language || 'en',
      kisanId: kisanId || kisan_id || '',
      primaryCrop: primaryCrop || primary_crop || 'Rice',
      farmSizeAcres: parseFloat(String(farmSizeAcres || farm_size_acres)) || 2.5,
      soilType: soilType || soil_type || 'Alluvial Clay Loam',
      irrigationType: irrigationType || irrigation_type || 'Canal Gravity Flow',
      farmingPractice: farmingPractice || farming_practice || 'Regenerative / Natural',
      officerId: officerId || officer_id,
      designation,
      department,
      assignedState: assignedState || assigned_state || state,
      assignedDistrict: assignedDistrict || assigned_district || district,
      assignedBlocks: assignedBlocks || assigned_blocks,
      officeAddress: officeAddress || office_address,
    });

    return NextResponse.json({
      success: true,
      message: `Welcome to AgroSathi, ${result.user.fullName}! Your ${role === 'officer' ? 'Agriculture Extension Officer' : 'Farmer'} profile is registered.`,
      token: result.token,
      farmer: result.user,
    });
  } catch (error: any) {
    console.error('[AgroSathi Register API Error]', error);
    return NextResponse.json(
      { success: false, message: `Registration failed: ${error.message}` },
      { status: 400 }
    );
  }
}

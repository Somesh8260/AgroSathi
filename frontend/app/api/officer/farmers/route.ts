import { NextRequest, NextResponse } from 'next/server';
import { getDistrictFarmers } from '@/lib/controllers/officerController';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district') || 'Cuttack';

    const farmers = await getDistrictFarmers(district);

    return NextResponse.json({
      success: true,
      count: farmers.length,
      farmers,
    });
  } catch (error: any) {
    console.error('[Officer Farmers API Error]', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

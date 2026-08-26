import { NextRequest, NextResponse } from 'next/server';
import { getOfficerDistrictStats } from '@/lib/controllers/officerController';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district') || 'Cuttack';

    const stats = await getOfficerDistrictStats(district);

    return NextResponse.json({
      success: true,
      stats,
    });
  } catch (error: any) {
    console.error('[Officer Stats API Error]', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

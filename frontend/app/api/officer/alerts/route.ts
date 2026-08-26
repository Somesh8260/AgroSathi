import { NextRequest, NextResponse } from 'next/server';
import { getOfficerAlerts, createOfficerAlert } from '@/lib/controllers/officerController';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district') || 'Cuttack';

    const alerts = await getOfficerAlerts(district);

    return NextResponse.json({
      success: true,
      alerts,
    });
  } catch (error: any) {
    console.error('[Officer Alerts GET Error]', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      title,
      message,
      category,
      state = 'Odisha',
      district = 'Cuttack',
      targetBlocks,
      channels,
      officerEmail,
      officerName,
    } = body;

    if (!title || !message || !officerEmail) {
      return NextResponse.json(
        { success: false, message: 'Please provide title, message, and officer email.' },
        { status: 400 }
      );
    }

    const alert = await createOfficerAlert({
      title,
      message,
      category,
      state,
      district,
      targetBlocks,
      channels,
      officerEmail,
      officerName: officerName || 'District Agriculture Officer',
    });

    return NextResponse.json({
      success: true,
      message: 'Advisory broadcast created and queued for dispatch.',
      alert,
    });
  } catch (error: any) {
    console.error('[Officer Alerts POST Error]', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

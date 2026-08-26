import { NextRequest, NextResponse } from 'next/server';
import { getDistrictInquiries, resolveInquiry } from '@/lib/controllers/officerController';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district') || 'Cuttack';

    const inquiries = await getDistrictInquiries(district);

    return NextResponse.json({
      success: true,
      inquiries,
    });
  } catch (error: any) {
    console.error('[Officer Inquiries GET Error]', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { inquiryId, officerId, officerName, response } = body;

    if (!inquiryId || !response) {
      return NextResponse.json(
        { success: false, message: 'Please provide inquiryId and response.' },
        { status: 400 }
      );
    }

    const inquiry = await resolveInquiry(
      inquiryId,
      officerId || 'KVK-OFFICER-01',
      officerName || 'District Specialist',
      response
    );

    return NextResponse.json({
      success: true,
      message: 'Inquiry response submitted successfully.',
      inquiry,
    });
  } catch (error: any) {
    console.error('[Officer Inquiries PUT Error]', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

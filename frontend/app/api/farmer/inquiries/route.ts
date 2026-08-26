import { NextRequest, NextResponse } from 'next/server';
import { submitFarmerInquiry, getFarmerInquiries } from '@/lib/controllers/farmerController';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const farmerId = searchParams.get('farmerId');

    if (!farmerId) {
      return NextResponse.json(
        { success: false, message: 'Missing farmerId query parameter.' },
        { status: 400 }
      );
    }

    const inquiries = await getFarmerInquiries(farmerId);

    return NextResponse.json({
      success: true,
      inquiries,
    });
  } catch (error: any) {
    console.error('[Farmer Inquiries GET Error]', error);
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
      farmerId,
      farmerName,
      farmerEmail,
      farmerPhone,
      state = 'Odisha',
      district = 'Cuttack',
      block,
      village,
      cropName = 'Rice',
      subject,
      description,
      imageUrl,
    } = body;

    if (!farmerId || !subject || !description) {
      return NextResponse.json(
        { success: false, message: 'Please provide farmerId, subject, and description.' },
        { status: 400 }
      );
    }

    const inquiry = await submitFarmerInquiry({
      farmerId,
      farmerName: farmerName || 'Farmer User',
      farmerEmail: farmerEmail || 'farmer@agrosathi.in',
      farmerPhone,
      state,
      district,
      block,
      village,
      cropName,
      subject,
      description,
      imageUrl,
    });

    return NextResponse.json({
      success: true,
      message: 'Inquiry submitted to your local Krishi Vigyan Kendra (KVK) officer.',
      inquiry,
    });
  } catch (error: any) {
    console.error('[Farmer Inquiries POST Error]', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

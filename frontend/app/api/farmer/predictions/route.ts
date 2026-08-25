import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from '@/lib/db/mongodb';
import { PredictionHistory } from '@/lib/models/PredictionHistory';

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

    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    await connectToDatabase();

    const filter: Record<string, any> = { farmerId: userId };
    if (type) {
      filter.predictionType = type;
    }

    const records = await PredictionHistory.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return NextResponse.json({
      success: true,
      count: records.length,
      history: records,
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
      farmId,
      predictionType,
      title,
      summary,
      inputParameters = {},
      resultData = {},
      confidenceScore,
      tags = [],
    } = body;

    if (!predictionType || !title || !summary) {
      return NextResponse.json(
        { success: false, message: 'Missing required prediction fields.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const record = await PredictionHistory.create({
      farmerId: userId,
      farmId: farmId || '',
      predictionType,
      title,
      summary,
      inputParameters,
      resultData,
      confidenceScore,
      tags,
    });

    return NextResponse.json({
      success: true,
      message: 'Prediction result saved to your history.',
      recordId: record._id,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { fetchLiveWeatherData } from '@/lib/weather/openMeteoService';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const lat = parseFloat(searchParams.get('lat') || '20.4625');
    const lng = parseFloat(searchParams.get('lng') || '85.8828');

    const weatherData = await fetchLiveWeatherData(lat, lng);
    return NextResponse.json({ success: true, data: weatherData });
  } catch (error: any) {
    console.error('Live Weather API route error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

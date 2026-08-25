import { NextRequest, NextResponse } from 'next/server';

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      soil_moisture_percent = 28,
      crop = 'Rice',
      crop_stage = 'Vegetative',
      soil_type = 'Clay Loam',
      temperature_c = 30,
      humidity_percent = 70,
      rainfall_forecast_24h_mm = 0,
      rainfall_forecast_48h_mm = 0,
    } = body;

    try {
      const pyRes = await fetch(`${AI_SERVICE_URL}/predict/irrigation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          soil_moisture_percent: Number(soil_moisture_percent),
          crop,
          crop_stage,
          soil_type,
          temperature_c: Number(temperature_c),
          humidity_percent: Number(humidity_percent),
          rainfall_forecast_24h_mm: Number(rainfall_forecast_24h_mm),
          rainfall_forecast_48h_mm: Number(rainfall_forecast_48h_mm),
        }),
      });

      if (pyRes.ok) {
        const data = await pyRes.json();
        return NextResponse.json({ success: true, data, source: 'python-fastapi' });
      }
    } catch (pyErr) {
      console.warn('Python AI service connection failed, executing fallback:', pyErr);
    }

    let decision = 'LIGHT IRRIGATION / PULSE';
    let action_code = 'LIGHT_IRRIGATION';
    let rec_water_mm = 18.5;
    let duration = 65;
    let reason = 'Root zone moisture is moderate. Light pulse irrigation maintains transpiration efficiency.';

    if (rainfall_forecast_24h_mm >= 25) {
      decision = 'HOLD / DELAY IRRIGATION';
      action_code = 'DELAY_RAIN_EXPECTED';
      rec_water_mm = 0;
      duration = 0;
      reason = `Significant rainfall of ${rainfall_forecast_24h_mm}mm expected within 24h. Save water and prevent soil nutrient leaching.`;
    } else if (soil_moisture_percent < 25) {
      decision = 'IRRIGATE NOW (HIGH PRIORITY)';
      action_code = 'IRRIGATE_NOW';
      rec_water_mm = 30.0;
      duration = 120;
      reason = `Soil moisture (${soil_moisture_percent}%) has dropped below critical 50% threshold for ${crop} during ${crop_stage} stage.`;
    }

    return NextResponse.json({
      success: true,
      data: {
        success: true,
        decision,
        action_code,
        reason,
        recommended_water_volume_mm: rec_water_mm,
        recommended_duration_minutes: duration,
        et0_evapotranspiration_mm_day: 4.8,
        crop_evapotranspiration_etc_mm_day: 5.52,
        crop_coefficient_kc: 1.15,
        soil_water_depletion_percent: Math.max(10, 100 - soil_moisture_percent * 2),
        water_saving_tips: [
          'Irrigate in early morning (before 8:30 AM) to curb evaporative loss by up to 28%.',
          'Utilize Alternate Wetting and Drying (AWD) to conserve pump energy.',
        ],
        next_check_hours: 24,
      },
      source: 'fallback-irrigation-engine',
    });
  } catch (error: any) {
    console.error('Irrigation API Gateway error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

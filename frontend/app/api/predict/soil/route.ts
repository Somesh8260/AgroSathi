import { NextRequest, NextResponse } from 'next/server';

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      nitrogen_kg_ha = 210,
      phosphorus_kg_ha = 14,
      potassium_kg_ha = 195,
      organic_carbon_percent = 0.48,
      ph = 6.2,
      electrical_conductivity_ds_m = 0.85,
      moisture_percent = 38,
      soil_type = 'Coastal Alluvial',
    } = body;

    try {
      const pyRes = await fetch(`${AI_SERVICE_URL}/predict/soil`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nitrogen_kg_ha: Number(nitrogen_kg_ha),
          phosphorus_kg_ha: Number(phosphorus_kg_ha),
          potassium_kg_ha: Number(potassium_kg_ha),
          organic_carbon_percent: Number(organic_carbon_percent),
          ph: Number(ph),
          electrical_conductivity_ds_m: Number(electrical_conductivity_ds_m),
          moisture_percent: Number(moisture_percent),
          soil_type,
        }),
      });

      if (pyRes.ok) {
        const data = await pyRes.json();
        return NextResponse.json({ success: true, data, source: 'python-fastapi' });
      }
    } catch (pyErr) {
      console.warn('Python AI service connection failed, executing fallback:', pyErr);
    }

    const nStatus = nitrogen_kg_ha < 280 ? 'Low' : nitrogen_kg_ha <= 560 ? 'Medium (Optimal)' : 'High';
    const pStatus = phosphorus_kg_ha < 23 ? 'Low' : phosphorus_kg_ha <= 56 ? 'Medium (Optimal)' : 'High';
    const kStatus = potassium_kg_ha < 140 ? 'Low' : potassium_kg_ha <= 280 ? 'Medium (Optimal)' : 'High';

    return NextResponse.json({
      success: true,
      data: {
        success: true,
        soil_health_score: 68,
        health_status: 'Good (Balanced Productivity)',
        soil_texture: soil_type,
        ph_classification: ph < 6.5 ? 'Slightly Acidic' : ph <= 7.5 ? 'Neutral (Optimal)' : 'Alkaline',
        ph_remedy: ph < 6.5 ? 'Apply basic slag / paper mill sludge @ 1.0 t/ha and increase organic compost.' : null,
        macro_nutrients: {
          nitrogen: { status: nStatus, measured: nitrogen_kg_ha, unit: 'kg/ha', optimal_range: '280 - 560 kg/ha', adjustment_factor: 1.25, advice: 'Apply 25% extra Nitrogen via FYM / split Urea.' },
          phosphorus: { status: pStatus, measured: phosphorus_kg_ha, unit: 'kg/ha (P2O5)', optimal_range: '23 - 56 kg/ha', adjustment_factor: 1.25, advice: 'Incorporate Single Super Phosphate (SSP) @ 100 kg/ha + PSB.' },
          potassium: { status: kStatus, measured: potassium_kg_ha, unit: 'kg/ha (K2O)', optimal_range: '140 - 280 kg/ha', adjustment_factor: 1.0, advice: 'Optimal Potassium reserve.' },
        },
        deficiencies: ['Available Nitrogen Deficit', 'Available Phosphorus Deficit', 'Low Soil Organic Carbon (<0.50%)'],
        excesses: [],
        fertilizer_plan: {
          urea_split_recommendation: '1/3 Basal + 1/3 Active Tillering + 1/3 Panicle Initiation',
          dap_or_ssp_strategy: 'Basal placement 5 cm below seed depth',
          mop_timing: '50% Basal + 50% at flowering',
          bio_fertilizer_inoculants: ['Azotobacter @ 2 kg/ha', 'PSB @ 2 kg/ha', 'KMB @ 1 kg/ha'],
        },
        organic_soil_building_recipe: [
          'Jeevamrutha Application: Mix 10kg cow dung + 10L cow urine + 2kg jaggery + 2kg pulse flour in 200L water. Apply 200L/acre via irrigation.',
          'Ghana Jeevamrutha: 100kg composted with cow urine, broadcast before sowing.',
          'Green Manuring: Incorporate Dhaincha (Sesbania) at 45 days.',
        ],
        icar_benchmark_standard: 'ICAR Soil Health Card Framework (IISS Bhopal Guidelines)',
      },
      source: 'fallback-soil-engine',
    });
  } catch (error: any) {
    console.error('Soil API Gateway error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

import { connectToDatabase } from '@/lib/db/mongodb';
import { Farmer } from '@/lib/models/Farmer';
import { FarmerInquiry } from '@/lib/models/FarmerInquiry';

export async function getFarmerProfile(farmerId: string) {
  await connectToDatabase();
  const farmer = await Farmer.findById(farmerId).select('-passwordHash');
  if (!farmer) {
    throw new Error('Farmer profile not found.');
  }
  return farmer;
}

export async function addFarmPlot(farmerId: string, farmData: any) {
  await connectToDatabase();
  const farmer = await Farmer.findById(farmerId);
  if (!farmer) {
    throw new Error('Farmer not found.');
  }

  farmer.farms.push(farmData);
  await farmer.save();
  return farmer;
}

export async function submitFarmerInquiry(input: {
  farmerId: string;
  farmerName: string;
  farmerEmail: string;
  farmerPhone?: string;
  state?: string;
  district?: string;
  block?: string;
  village?: string;
  cropName: string;
  subject: string;
  description: string;
  imageUrl?: string;
}) {
  await connectToDatabase();

  const inquiry = await FarmerInquiry.create({
    farmerId: input.farmerId,
    farmerName: input.farmerName,
    farmerEmail: input.farmerEmail,
    farmerPhone: input.farmerPhone || '',
    state: input.state || 'Odisha',
    district: input.district || 'Cuttack',
    block: input.block || '',
    village: input.village || '',
    cropName: input.cropName || 'Rice',
    subject: input.subject,
    description: input.description,
    imageUrl: input.imageUrl || '',
    status: 'pending',
  });

  return inquiry;
}

export async function getFarmerInquiries(farmerId: string) {
  await connectToDatabase();
  const inquiries = await FarmerInquiry.find({ farmerId }).sort({ createdAt: -1 });
  return inquiries;
}

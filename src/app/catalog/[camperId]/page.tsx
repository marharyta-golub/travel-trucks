import { Metadata } from 'next';
import CamperDetailsContent from '@/components/CamperDetailsContent/CamperDetailsContent';

interface CamperDetailsProps {
  params: Promise<{
    camperId: string;
  }>;
}

export async function generateMetadata({
  params,
}: CamperDetailsProps): Promise<Metadata> {
  const { camperId } = await params;

  try {
    const response = await fetch(
      `https://campers-api.goit.study/campers/${camperId}`,
    );

    if (!response.ok) {
      return { title: 'Camper Details | TravelTrucks' };
    }

    const camper = await response.json();

    return {
      title: `${camper.name} | TravelTrucks`,
      description: camper.description
        ? camper.description.slice(0, 160)
        : 'View details for this amazing campervan.',
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return { title: 'Camper Details | TravelTrucks' };
  }
}
export default async function CamperDetailsPage({
  params,
}: CamperDetailsProps) {
  const { camperId } = await params;

  return <CamperDetailsContent camperId={camperId} />;
}

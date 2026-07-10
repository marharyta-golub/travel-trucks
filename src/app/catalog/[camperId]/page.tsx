import CamperDetailsContent from '@/components/CamperDetailsContent/CamperDetailsContent';

interface CamperDetailsProps {
  params: Promise<{
    camperId: string;
  }>;
}

// 🌟 Серверний компонент безпечно приймає асинхронні params
export default async function CamperDetailsPage({
  params,
}: CamperDetailsProps) {
  const { camperId } = await params;

  // і передає чистий string вниз у клієнтський компонент
  return <CamperDetailsContent camperId={camperId} />;
}

interface CamperDetailsProps {
  params: Promise<{
    camperId: string;
  }>;
}

export default async function CamperDetailsPage({
  params,
}: CamperDetailsProps) {
  const { camperId } = await params;

  return (
    <main style={{ padding: '40px' }}>
      <h1>Деталі кемпера</h1>
      <p>ID обраного кемпера: {camperId}</p>
    </main>
  );
}

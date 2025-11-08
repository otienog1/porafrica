export default async function TestPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <div>
      <h1>Test Page Working!</h1>
      <p>Locale: {locale}</p>
    </div>
  );
}
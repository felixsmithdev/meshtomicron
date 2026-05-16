import { GeometricConverterPage } from "@/components/content/GeometricConverterPage";
import { metadataFromNamespace } from "@/lib/metadata-i18n";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromNamespace(locale, "/inch-to-micron", "inchToMicron");
}

export default async function InchToMicronPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <GeometricConverterPage
      locale={locale}
      pathname="/inch-to-micron"
      namespace="inchToMicron"
      variant="inch-micron"
    />
  );
}

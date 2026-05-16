import { GeometricConverterPage } from "@/components/content/GeometricConverterPage";
import { metadataFromNamespace } from "@/lib/metadata-i18n";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromNamespace(locale, "/mm-to-micron", "mmToMicron");
}

export default async function MmToMicronPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <GeometricConverterPage
      locale={locale}
      pathname="/mm-to-micron"
      namespace="mmToMicron"
      variant="mm-micron"
    />
  );
}

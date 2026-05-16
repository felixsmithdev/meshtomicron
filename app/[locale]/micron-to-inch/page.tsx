import { GeometricConverterPage } from "@/components/content/GeometricConverterPage";
import { metadataFromNamespace } from "@/lib/metadata-i18n";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromNamespace(locale, "/micron-to-inch", "micronToInch");
}

export default async function MicronToInchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <GeometricConverterPage
      locale={locale}
      pathname="/micron-to-inch"
      namespace="micronToInch"
      variant="micron-inch"
    />
  );
}

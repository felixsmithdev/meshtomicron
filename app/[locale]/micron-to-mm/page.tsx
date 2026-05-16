import { GeometricConverterPage } from "@/components/content/GeometricConverterPage";
import { metadataFromNamespace } from "@/lib/metadata-i18n";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromNamespace(locale, "/micron-to-mm", "micronToMm");
}

export default async function MicronToMmPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <GeometricConverterPage
      locale={locale}
      pathname="/micron-to-mm"
      namespace="micronToMm"
      variant="micron-mm"
    />
  );
}

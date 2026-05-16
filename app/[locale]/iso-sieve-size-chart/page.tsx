import { ReferenceGuidePage } from "@/components/content/ReferenceGuidePage";
import { metadataFromNamespace } from "@/lib/metadata-i18n";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromNamespace(locale, "/iso-sieve-size-chart", "isoSieveChart");
}

export default async function IsoSieveChartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <ReferenceGuidePage
      locale={locale}
      pathname="/iso-sieve-size-chart"
      namespace="isoSieveChart"
    />
  );
}

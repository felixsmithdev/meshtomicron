import { ReferenceGuidePage } from "@/components/content/ReferenceGuidePage";
import { metadataFromNamespace } from "@/lib/metadata-i18n";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromNamespace(locale, "/sieve-size-chart", "sieveSizeChart");
}

export default async function SieveSizeChartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <ReferenceGuidePage locale={locale} pathname="/sieve-size-chart" namespace="sieveSizeChart" />
  );
}

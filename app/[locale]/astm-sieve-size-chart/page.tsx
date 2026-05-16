import { ReferenceGuidePage } from "@/components/content/ReferenceGuidePage";
import { metadataFromNamespace } from "@/lib/metadata-i18n";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromNamespace(locale, "/astm-sieve-size-chart", "astmSieveChart");
}

export default async function AstmSieveChartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <ReferenceGuidePage
      locale={locale}
      pathname="/astm-sieve-size-chart"
      namespace="astmSieveChart"
    />
  );
}

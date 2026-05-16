import { ReferenceGuidePage } from "@/components/content/ReferenceGuidePage";
import { metadataFromNamespace } from "@/lib/metadata-i18n";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromNamespace(locale, "/tyler-mesh-size-chart", "tylerMeshChart");
}

export default async function TylerMeshChartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <ReferenceGuidePage
      locale={locale}
      pathname="/tyler-mesh-size-chart"
      namespace="tylerMeshChart"
    />
  );
}

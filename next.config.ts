import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/mesh-to-micron-table",
        destination: "/mesh-to-micron-chart",
        permanent: true,
      },
      {
        source: "/:locale/mesh-to-micron-table",
        destination: "/:locale/mesh-to-micron-chart",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);

/** Programmatic SEO pages keyed by English slug (localized UI only). */
export type PageEmphasis = "micron" | "mm";

export type ProgrammaticMeshPage = {
  slug: string;
  mesh: number;
  emphasis: PageEmphasis;
};

export const programmaticMeshPages: ProgrammaticMeshPage[] = [
  { slug: "10-mesh-to-micron", mesh: 10, emphasis: "micron" },
  { slug: "12-mesh-to-micron", mesh: 12, emphasis: "micron" },
  { slug: "14-mesh-to-micron", mesh: 14, emphasis: "micron" },
  { slug: "16-mesh-to-micron", mesh: 16, emphasis: "micron" },
  { slug: "18-mesh-to-micron", mesh: 18, emphasis: "micron" },
  { slug: "20-mesh-to-micron", mesh: 20, emphasis: "micron" },
  { slug: "25-mesh-to-micron", mesh: 25, emphasis: "micron" },
  { slug: "30-mesh-to-micron", mesh: 30, emphasis: "micron" },
  { slug: "35-mesh-to-micron", mesh: 35, emphasis: "micron" },
  { slug: "40-mesh-to-micron", mesh: 40, emphasis: "micron" },
  { slug: "45-mesh-to-micron", mesh: 45, emphasis: "micron" },
  { slug: "50-mesh-to-micron", mesh: 50, emphasis: "micron" },
  { slug: "60-mesh-to-micron", mesh: 60, emphasis: "micron" },
  { slug: "70-mesh-to-micron", mesh: 70, emphasis: "micron" },
  { slug: "80-mesh-to-micron", mesh: 80, emphasis: "micron" },
  { slug: "90-mesh-to-micron", mesh: 90, emphasis: "micron" },
  { slug: "100-mesh-to-micron", mesh: 100, emphasis: "micron" },
  { slug: "120-mesh-to-micron", mesh: 120, emphasis: "micron" },
  { slug: "140-mesh-to-micron", mesh: 140, emphasis: "micron" },
  { slug: "150-mesh-to-micron", mesh: 150, emphasis: "micron" },
  { slug: "170-mesh-to-micron", mesh: 170, emphasis: "micron" },
  { slug: "200-mesh-to-micron", mesh: 200, emphasis: "micron" },
  { slug: "230-mesh-to-micron", mesh: 230, emphasis: "micron" },
  { slug: "250-mesh-to-micron", mesh: 250, emphasis: "micron" },
  { slug: "270-mesh-to-micron", mesh: 270, emphasis: "micron" },
  { slug: "300-mesh-to-micron", mesh: 300, emphasis: "micron" },
  { slug: "325-mesh-to-micron", mesh: 325, emphasis: "micron" },
  { slug: "400-mesh-to-micron", mesh: 400, emphasis: "micron" },
  { slug: "500-mesh-to-micron", mesh: 500, emphasis: "micron" },
  { slug: "600-mesh-to-micron", mesh: 600, emphasis: "micron" },
  { slug: "800-mesh-to-micron", mesh: 800, emphasis: "micron" },
  { slug: "1000-mesh-to-micron", mesh: 1000, emphasis: "micron" },
  { slug: "100-mesh-to-mm", mesh: 100, emphasis: "mm" },
  { slug: "200-mesh-to-mm", mesh: 200, emphasis: "mm" },
  { slug: "325-mesh-to-mm", mesh: 325, emphasis: "mm" },
  { slug: "400-mesh-to-mm", mesh: 400, emphasis: "mm" },
];

const slugSet = new Set(programmaticMeshPages.map((p) => p.slug));

export function isProgrammaticSlug(slug: string): slug is ProgrammaticMeshPage["slug"] {
  return slugSet.has(slug);
}

export function getProgrammaticMesh(slug: string): ProgrammaticMeshPage | undefined {
  return programmaticMeshPages.find((p) => p.slug === slug);
}

export function getSlugForMesh(
  mesh: number,
  emphasis: PageEmphasis = "micron",
): string | undefined {
  return programmaticMeshPages.find((p) => p.mesh === mesh && p.emphasis === emphasis)?.slug;
}

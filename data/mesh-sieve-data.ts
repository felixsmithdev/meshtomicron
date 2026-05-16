/**
 * Nominal woven-wire sieve opening sizes used across MeshToMicron.org.
 *
 * Source posture:
 * - Values align with commonly cited US-style sieve charts similar to ASTM E11 nominal openings,
 *   but they are NOT a substitute for a certified test sieve certificate.
 * - ISO 565 / ISO 3310-1 and other regional specifications use slightly different rounding,
 *   wire tolerances, and inspection rules — always cite the supplier's calibration chart on POs.
 * - Mesh count ≠ a deterministic micron formula: opening depends on wire diameter, weave wear,
 *   and measurement method (microscope vs air jet vs sedimentation).
 *
 * Updates here propagate to lib/convert.ts, downloadable CSV, and all static pages.
 */
export type MeshSieveRow = {
  mesh: number;
  micron: number;
  mm: number;
  inch: number;
  label: string;
  commonUse: string;
};

export const meshSieveData: MeshSieveRow[] = [
  {
    mesh: 10,
    micron: 2000,
    mm: 2,
    inch: 0.0787,
    label: "10 mesh",
    commonUse: "Very coarse screening, drainage protection",
  },
  {
    mesh: 12,
    micron: 1680,
    mm: 1.68,
    inch: 0.0661,
    label: "12 mesh",
    commonUse: "Coarse minerals, quarry scalping",
  },
  {
    mesh: 14,
    micron: 1410,
    mm: 1.41,
    inch: 0.0555,
    label: "14 mesh",
    commonUse: "Aggregate splitting, rough powders",
  },
  {
    mesh: 16,
    micron: 1180,
    mm: 1.18,
    inch: 0.0465,
    label: "16 mesh",
    commonUse: "Foundry sands, coarse recycling streams",
  },
  {
    mesh: 18,
    micron: 1000,
    mm: 1,
    inch: 0.0394,
    label: "18 mesh",
    commonUse: "Coarse aggregates, rough powders",
  },
  {
    mesh: 20,
    micron: 850,
    mm: 0.85,
    inch: 0.0335,
    label: "20 mesh",
    commonUse: "Coarse abrasives, drain screens",
  },
  {
    mesh: 25,
    micron: 710,
    mm: 0.71,
    inch: 0.028,
    label: "25 mesh",
    commonUse: "Mineral sizing",
  },
  {
    mesh: 30,
    micron: 600,
    mm: 0.6,
    inch: 0.0236,
    label: "30 mesh",
    commonUse: "Coffee grind rough, coarse filters",
  },
  {
    mesh: 35,
    micron: 500,
    mm: 0.5,
    inch: 0.0197,
    label: "35 mesh",
    commonUse: "General particle splitting",
  },
  {
    mesh: 40,
    micron: 425,
    mm: 0.425,
    inch: 0.0167,
    label: "40 mesh",
    commonUse: "Metal powders, coarse ceramics",
  },
  {
    mesh: 45,
    micron: 355,
    mm: 0.355,
    inch: 0.014,
    label: "45 mesh",
    commonUse: "Intermediate milling",
  },
  {
    mesh: 50,
    micron: 300,
    mm: 0.3,
    inch: 0.0118,
    label: "50 mesh",
    commonUse: "Food powders, pigments",
  },
  {
    mesh: 60,
    micron: 250,
    mm: 0.25,
    inch: 0.0098,
    label: "60 mesh",
    commonUse: "Sugar, granular chemicals",
  },
  {
    mesh: 70,
    micron: 212,
    mm: 0.212,
    inch: 0.0083,
    label: "70 mesh",
    commonUse: "Intermediate filtration media",
  },
  {
    mesh: 80,
    micron: 180,
    mm: 0.18,
    inch: 0.0071,
    label: "80 mesh",
    commonUse: "Polishing powders, paints",
  },
  {
    mesh: 90,
    micron: 177,
    mm: 0.177,
    inch: 0.00697,
    label: "90 mesh",
    commonUse: "Intermediate pigments — nominal opening between 80 and 100 mesh rows",
  },
  {
    mesh: 100,
    micron: 149,
    mm: 0.149,
    inch: 0.0059,
    label: "100 mesh",
    commonUse: "Fine powders, laboratory sieving",
  },
  {
    mesh: 120,
    micron: 125,
    mm: 0.125,
    inch: 0.0049,
    label: "120 mesh",
    commonUse: "Fine ceramics, pharmaceuticals",
  },
  {
    mesh: 140,
    micron: 106,
    mm: 0.106,
    inch: 0.0042,
    label: "140 mesh",
    commonUse: "Toner-style powders",
  },
  {
    mesh: 150,
    micron: 100,
    mm: 0.1,
    inch: 0.0039,
    label: "150 mesh",
    commonUse: "Fine pigments, fillers",
  },
  {
    mesh: 170,
    micron: 90,
    mm: 0.09,
    inch: 0.0035,
    label: "170 mesh",
    commonUse: "Fine abrasives",
  },
  {
    mesh: 200,
    micron: 74,
    mm: 0.074,
    inch: 0.0029,
    label: "200 mesh",
    commonUse: "Powder coatings, metals",
  },
  {
    mesh: 230,
    micron: 63,
    mm: 0.063,
    inch: 0.0025,
    label: "230 mesh",
    commonUse: "Precision powders",
  },
  {
    mesh: 250,
    micron: 61,
    mm: 0.061,
    inch: 0.0024,
    label: "250 mesh",
    commonUse: "Fine filtration cakes",
  },
  {
    mesh: 270,
    micron: 53,
    mm: 0.053,
    inch: 0.0021,
    label: "270 mesh",
    commonUse: "Ultra-fine ceramics",
  },
  {
    mesh: 300,
    micron: 50,
    mm: 0.05,
    inch: 0.002,
    label: "300 mesh",
    commonUse: "Fine toner / pigments",
  },
  {
    mesh: 325,
    micron: 44,
    mm: 0.044,
    inch: 0.0017,
    label: "325 mesh",
    commonUse: "Paint extenders, fillers",
  },
  {
    mesh: 400,
    micron: 37,
    mm: 0.037,
    inch: 0.0015,
    label: "400 mesh",
    commonUse: "Ultra-fine polishing",
  },
  {
    mesh: 500,
    micron: 25,
    mm: 0.025,
    inch: 0.001,
    label: "500 mesh",
    commonUse: "Fine pigments / polishing fines",
  },
  {
    mesh: 600,
    micron: 18,
    mm: 0.018,
    inch: 0.000709,
    label: "600 mesh",
    commonUse:
      "Ultra-fine nylon/stainless specialty cloth — VERY approximate opening; verify with microscopy & supplier docs",
  },
  {
    mesh: 800,
    micron: 13,
    mm: 0.013,
    inch: 0.000512,
    label: "800 mesh",
    commonUse:
      "Laboratory polishing cloth — nominal openings diverge wildly by weave; treat as indicative only",
  },
  {
    mesh: 1000,
    micron: 11,
    mm: 0.011,
    inch: 0.000433,
    label: "1000 mesh",
    commonUse:
      "Near-limit woven cloth — cite ISO 9044-style inspections where mandated; handbook values conflict",
  },
].sort((a, b) => a.mesh - b.mesh);

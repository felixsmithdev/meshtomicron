import { meshSieveData, type MeshSieveRow } from "@/data/mesh-sieve-data";

function sortedRows(): MeshSieveRow[] {
  return [...meshSieveData].sort((a, b) => a.mesh - b.mesh);
}

/** Exact row match by mesh count from the reference table. */
export function getExactMeshRow(mesh: number): MeshSieveRow | undefined {
  return meshSieveData.find((row) => row.mesh === mesh);
}

export type MeshLookupResult = {
  row: MeshSieveRow;
  exact: boolean;
  neighbors: MeshSieveRow[];
  warning?: string;
};

/**
 * Resolve a mesh number to the nearest reference sieve row.
 * Non-standard meshes pick the closest mesh count and attach a warning.
 */
export function getMeshByValue(mesh: number): MeshLookupResult {
  const sorted = sortedRows();
  const exact = getExactMeshRow(mesh);
  if (exact) {
    const idx = sorted.findIndex((r) => r.mesh === mesh);
    const neighbors = [sorted[idx - 1], sorted[idx + 1]].filter(
      Boolean,
    ) as MeshSieveRow[];
    return { row: exact, exact: true, neighbors };
  }

  let nearest = sorted[0];
  let best = Math.abs(sorted[0].mesh - mesh);
  for (const row of sorted) {
    const dist = Math.abs(row.mesh - mesh);
    if (dist < best) {
      nearest = row;
      best = dist;
    }
  }

  const idx = sorted.findIndex((r) => r.mesh === nearest.mesh);
  const neighbors = [sorted[idx - 1], sorted[idx + 1]].filter(
    Boolean,
  ) as MeshSieveRow[];

  return {
    row: nearest,
    exact: false,
    neighbors,
    warning:
      "Non-standard mesh count — showing the nearest common sieve opening from our reference table.",
  };
}

/** Opening sizes for an arbitrary mesh query (nearest standard sieve). */
export function convertMeshToMicron(mesh: number): MeshLookupResult {
  return getMeshByValue(mesh);
}

export type MicronLookupResult = {
  row: MeshSieveRow;
  micronDifference: number;
  neighbors: MeshSieveRow[];
};

/** Pick the sieve whose opening is closest to the supplied micron value. */
export function findNearestMeshByMicron(micron: number): MicronLookupResult {
  const sorted = sortedRows();
  let best = sorted[0];
  let bestDiff = Math.abs(sorted[0].micron - micron);

  for (const row of sorted) {
    const diff = Math.abs(row.micron - micron);
    if (diff < bestDiff) {
      best = row;
      bestDiff = diff;
    }
  }

  const idx = sorted.findIndex((r) => r.mesh === best.mesh);
  const neighbors = [sorted[idx - 1], sorted[idx + 1]].filter(
    Boolean,
  ) as MeshSieveRow[];

  return {
    row: best,
    micronDifference: Math.round((micron - best.micron) * 1000) / 1000,
    neighbors,
  };
}

/** Convenience alias — neighbors around a known mesh number. */
export function getNeighborMeshes(mesh: number): MeshSieveRow[] {
  return getMeshByValue(mesh).neighbors;
}

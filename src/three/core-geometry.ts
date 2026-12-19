export const TORUS_MAJOR_RADIUS = 1.0;
export const TORUS_MINOR_RADIUS = 0.34;

export interface StrandWeaveData {
  familyAPositions: Float32Array;
  familyBPositions: Float32Array;
  familyAEdges: Uint16Array;
  familyBEdges: Uint16Array;
  strandCountPerFamily: number;
  samplesPerStrand: number;
  totalNodes: number;
  totalEdges: number;
  majorRadius: number;
  minorRadius: number;
}

export interface GeometryFingerprint {
  nodeCount: number;
  edgeCount: number;
  edgeChecksum: string;
  majorRadius: number;
  minorRadius: number;
}

export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildClosedStrandEdges(strandCount: number, samples: number): Uint16Array {
  const indices: number[] = [];
  for (let s = 0; s < strandCount; s++) {
    const base = s * samples;
    for (let k = 0; k < samples; k++) {
      indices.push(base + k, base + ((k + 1) % samples));
    }
  }
  return new Uint16Array(indices);
}

/**
 * Counter-wound helical strand lattice on a single torus:
 *   - Family A: clockwise helical strands (+q winding)
 *   - Family B: counter-clockwise helical strands (-q winding)
 * Desktop: 16 strands/family x 44 samples = 1,408 nodes, 1,408 edges
 * Mobile:  10 strands/family x 28 samples =   560 nodes,   560 edges
 */
export function buildStrandWeave(isMobile: boolean): StrandWeaveData {
  const strandCountPerFamily = isMobile ? 10 : 16;
  const samplesPerStrand = isMobile ? 28 : 44;
  const familyNodes = strandCountPerFamily * samplesPerStrand;

  const familyAPositions = new Float32Array(familyNodes * 3);
  const familyBPositions = new Float32Array(familyNodes * 3);
  const familyAEdges = buildClosedStrandEdges(strandCountPerFamily, samplesPerStrand);
  const familyBEdges = buildClosedStrandEdges(strandCountPerFamily, samplesPerStrand);

  const data: StrandWeaveData = {
    familyAPositions,
    familyBPositions,
    familyAEdges,
    familyBEdges,
    strandCountPerFamily,
    samplesPerStrand,
    totalNodes: familyNodes * 2,
    totalEdges: (familyAEdges.length + familyBEdges.length) / 2,
    majorRadius: TORUS_MAJOR_RADIUS,
    minorRadius: TORUS_MINOR_RADIUS,
  };

  // Initialize exact rest state at phase = 0
  updateStrandWeave(data, 0);
  return data;
}

export function computeWeaveFingerprint(data: StrandWeaveData): GeometryFingerprint {
  let hash = 2166136261;
  for (let i = 0; i < data.familyAEdges.length; i++) {
    hash ^= data.familyAEdges[i];
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  for (let i = 0; i < data.familyBEdges.length; i++) {
    hash ^= data.familyBEdges[i] + 131;
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return {
    nodeCount: data.totalNodes,
    edgeCount: data.totalEdges,
    edgeChecksum: hash.toString(16).padStart(8, "0"),
    majorRadius: data.majorRadius,
    minorRadius: data.minorRadius,
  };
}

/**
 * Updates both counter-wound strand families in-place with zero allocations.
 *
 * Each strand travels continuously along its own helical trajectory while
 * alternating radial depth separation creates true over-under crossings
 * where Family A and Family B intersect. Localized inward folding gently
 * pulls sections toward the central opening without collapsing it.
 */
export function updateStrandWeave(
  data: StrandWeaveData,
  phase: number,
  motionScale = 1.0
): void {
  const {
    strandCountPerFamily,
    samplesPerStrand,
    familyAPositions,
    familyBPositions,
    majorRadius: R,
    minorRadius: r,
  } = data;

  const winding = 2; // 2 poloidal twists per toroidal loop

  for (let s = 0; s < strandCountPerFamily; s++) {
    const strandPhase = (s / strandCountPerFamily) * Math.PI * 2;
    const strandParity = s % 2 === 0 ? 1 : -1;
    const base = s * samplesPerStrand;

    for (let k = 0; k < samplesPerStrand; k++) {
      const t = (k / samplesPerStrand) * Math.PI * 2;
      const idx = (base + k) * 3;

      // Family A (+winding clockwise helical flow)
      {
        const u = t + phase * 0.35;
        const v = winding * t + strandPhase + phase;
        // Localized inward folding (keeps central opening clearly open)
        const fold =
          motionScale *
          (0.16 * Math.pow(0.5 + 0.5 * Math.cos(2 * u - phase), 2) +
            0.06 * Math.sin(3 * u + phase));
        // True over-under crossing separation (opposite sign to Family B)
        const crossingSep =
          0.065 *
          motionScale *
          strandParity *
          Math.sin(winding * 2 * t + strandPhase - phase * 0.5);
        const rMajor = R - fold;
        const rMinor = r + crossingSep + 0.03 * motionScale * Math.cos(3 * u - v);
        const ring = rMajor + rMinor * Math.cos(v);
        familyAPositions[idx] = ring * Math.cos(u);
        familyAPositions[idx + 1] =
          rMinor * Math.sin(v) + 0.06 * motionScale * Math.sin(2 * u - phase);
        familyAPositions[idx + 2] = ring * Math.sin(u);
      }

      // Family B (-winding counter-clockwise helical flow)
      {
        const u = t - phase * 0.25;
        const v = -winding * t + strandPhase - phase * 0.8;
        const fold =
          motionScale *
          (0.14 * Math.pow(0.5 + 0.5 * Math.cos(2 * u + phase), 2) +
            0.05 * Math.sin(3 * u - phase));
        // Opposite crossing depth so Family A & B weave over/under without colliding
        const crossingSep =
          -0.065 *
          motionScale *
          strandParity *
          Math.sin(winding * 2 * t + strandPhase - phase * 0.5);
        const rMajor = R - fold;
        const rMinor = r + crossingSep - 0.03 * motionScale * Math.cos(3 * u + v);
        const ring = rMajor + rMinor * Math.cos(v);
        familyBPositions[idx] = ring * Math.cos(u);
        familyBPositions[idx + 1] =
          rMinor * Math.sin(v) - 0.06 * motionScale * Math.sin(2 * u + phase);
        familyBPositions[idx + 2] = ring * Math.sin(u);
      }
    }
  }
}

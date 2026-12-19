import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildStrandWeave,
  computeWeaveFingerprint,
  updateStrandWeave,
} from "../../src/three/core-geometry.ts";

describe("Intelligence Core — Counter-Wound Strand Weave", () => {
  it("preserves exact strand topology and edge checksum across full cycle", () => {
    const desktop = buildStrandWeave(false);
    const fp = computeWeaveFingerprint(desktop);
    assert.equal(fp.nodeCount, 1408);
    assert.equal(fp.edgeCount, 1408);

    const mobile = buildStrandWeave(true);
    assert.equal(mobile.totalNodes, 560);
    assert.equal(mobile.totalEdges, 560);

    const edgesASnap = new Uint16Array(desktop.familyAEdges);
    const edgesBSnap = new Uint16Array(desktop.familyBEdges);
    for (let k = 0; k <= 8; k++) {
      updateStrandWeave(desktop, (k / 8) * Math.PI * 2);
      assert.deepEqual(desktop.familyAEdges, edgesASnap);
      assert.deepEqual(desktop.familyBEdges, edgesBSnap);
    }
    assert.deepEqual(computeWeaveFingerprint(desktop), fp);
    console.log("STRAND WEAVE FINGERPRINT:", JSON.stringify(fp));
  });

  it("moves individual strands continuously while staying finite and bounded", () => {
    const weave = buildStrandWeave(false);
    const p0A = new Float32Array(weave.familyAPositions);
    updateStrandWeave(weave, Math.PI * 0.5);

    let maxDisp = 0;
    for (let i = 0; i < p0A.length; i++) {
      const v = weave.familyAPositions[i];
      assert.ok(Number.isFinite(v) && Math.abs(v) < 2.5);
      maxDisp = Math.max(maxDisp, Math.abs(v - p0A[i]));
    }
    assert.ok(maxDisp > 0.25, `Expected continuous strand flow, got ${maxDisp}`);
  });
});

export function ClearThreadDiagram({ caption }: { caption?: string }) {
  return (
    <figure className="drafting-grid border border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-6">
      <svg
        viewBox="0 0 720 340"
        width={720}
        height={340}
        role="img"
        aria-label="ClearThread hybrid toxicity detection architecture: text normalization, dual TF-IDF and BiLSTM ensemble, threshold router, and human review queue."
        className="h-auto w-full"
      >
        {/* Header tag */}
        <text x="16" y="24" fill="#585D57" fontSize="10" fontFamily="monospace" letterSpacing="0.08em">
          SCHEMATIC / CLEARTHREAD HYBRID ENSEMBLE PIPELINE (v2.0.0)
        </text>

        {/* Stage 1: Input & Normalizer */}
        <rect x="20" y="64" width="144" height="120" fill="#F5F4EF" stroke="#181A18" strokeWidth="1.2" />
        <text x="32" y="88" fill="#A93317" fontSize="10" fontFamily="monospace">01 / INGEST</text>
        <text x="32" y="110" fill="#181A18" fontSize="13" fontWeight="600" fontFamily="sans-serif">Normalizer</text>
        <text x="32" y="132" fill="#585D57" fontSize="11" fontFamily="monospace">• Leetspeak decode</text>
        <text x="32" y="150" fill="#585D57" fontSize="11" fontFamily="monospace">• Slang expansion</text>
        <text x="32" y="168" fill="#585D57" fontSize="11" fontFamily="monospace">• Max 5,000 chars</text>

        {/* Arrow 1 -> 2 */}
        <line x1="164" y1="124" x2="196" y2="124" stroke="#181A18" strokeWidth="1.2" />
        <polygon points="196,120 204,124 196,128" fill="#181A18" />

        {/* Stage 2: Dual Ensemble */}
        <rect x="204" y="48" width="210" height="70" fill="#FFFFFF" stroke="#181A18" strokeWidth="1.2" />
        <text x="216" y="70" fill="#585D57" fontSize="10" fontFamily="monospace">02A / WEIGHT 0.72</text>
        <text x="216" y="90" fill="#181A18" fontSize="13" fontWeight="600" fontFamily="sans-serif">Word + Char TF-IDF</text>
        <text x="216" y="107" fill="#585D57" fontSize="10" fontFamily="monospace">170k features · LogReg (6x)</text>

        <rect x="204" y="132" width="210" height="70" fill="#FFFFFF" stroke="#181A18" strokeWidth="1.2" />
        <text x="216" y="154" fill="#585D57" fontSize="10" fontFamily="monospace">02B / WEIGHT 0.28</text>
        <text x="216" y="174" fill="#181A18" fontSize="13" fontWeight="600" fontFamily="sans-serif">Keras BiLSTM</text>
        <text x="216" y="191" fill="#585D57" fontSize="10" fontFamily="monospace">200k vocab · 1,800 seq len</text>

        {/* Arrow 2 -> 3 */}
        <line x1="414" y1="83" x2="448" y2="114" stroke="#181A18" strokeWidth="1.2" />
        <line x1="414" y1="167" x2="448" y2="134" stroke="#181A18" strokeWidth="1.2" />
        <polygon points="446,119 454,124 446,129" fill="#181A18" />

        {/* Stage 3: Verdict Router */}
        <rect x="454" y="64" width="246" height="120" fill="#F5F4EF" stroke="#181A18" strokeWidth="1.2" />
        <text x="466" y="88" fill="#A93317" fontSize="10" fontFamily="monospace">03 / VERDICT ROUTER</text>
        <text x="466" y="110" fill="#181A18" fontSize="13" fontWeight="600" fontFamily="sans-serif">Human-in-the-Loop</text>
        <text x="466" y="132" fill="#181A18" fontSize="11" fontFamily="monospace">BLOCK  : threat/sev ≥ 0.50</text>
        <text x="466" y="150" fill="#A93317" fontSize="11" fontFamily="monospace">REVIEW : any label ≥ 0.35</text>
        <text x="466" y="168" fill="#585D57" fontSize="11" fontFamily="monospace">ALLOW  : all labels &lt; 0.35</text>

        {/* Bottom benchmark strip */}
        <rect x="20" y="232" width="680" height="82" fill="#FFFFFF" stroke="#DADCD5" strokeWidth="1" />
        <text x="34" y="255" fill="#585D57" fontSize="10" fontFamily="monospace">
          JIGSAW 3,000-COMMENT TEST SLICE (THRESHOLD 0.50) · SEEDED LOCALSTORAGE QUEUE IN DEMO UI
        </text>
        <text x="34" y="284" fill="#181A18" fontSize="13" fontFamily="monospace" fontWeight="600">
          Macro ROC-AUC: 0.9785   |   Binary Acc: 0.9596   |   Toxic Recall: 0.8902   |   Macro F1: 0.5066
        </text>
      </svg>
      {caption ? (
        <figcaption className="mt-3 font-mono text-xs text-[var(--muted)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

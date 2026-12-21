import type { ResearchVisualKind } from '../data/research';

interface ResearchVisualProps {
  kind: ResearchVisualKind;
  caption?: string;
}

export function ResearchVisual({ kind, caption }: ResearchVisualProps) {
  return (
    <figure className="w-full">
      <div className="relative rounded-md border border-[var(--border)] bg-[var(--surface)] overflow-hidden p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--ink-muted)]">
          <span>Conceptual methodology diagram</span>
          <span className="font-mono-tech">Not empirical result figure</span>
        </div>
        <ResearchDiagram kind={kind} />
      </div>
      {caption && (
        <figcaption className="mt-2 text-[12px] text-[var(--ink-muted)]">{caption}</figcaption>
      )}
    </figure>
  );
}

function ResearchDiagram({ kind }: { kind: ResearchVisualKind }) {
  if (kind === 'er-ihc') {
    const steps = [
      { title: '44 Source Groups', sub: '220 image–mask patches' },
      { title: 'Leakage-Safe Splits', sub: 'Nested group-preserving CV' },
      { title: 'ResUNet-DS', sub: '6 imbalance strategies' },
      { title: 'Evaluation', sub: 'Ensembles & paired tests' },
    ];
    return (
      <svg viewBox="0 0 640 130" className="w-full h-auto" role="img" aria-label="Conceptual workflow of source-group-preserving ER-IHC segmentation evaluation">
        {steps.map((s, i) => {
          const x = 10 + i * 160;
          return (
            <g key={s.title}>
              <rect x={x} y="20" width="138" height="78" rx="6" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" strokeWidth="1" />
              <text x={x + 69} y="53" fontSize="11" fontWeight="700" textAnchor="middle" fill="var(--ink)">
                {s.title}
              </text>
              <text x={x + 69} y="73" fontSize="9.5" textAnchor="middle" fill="var(--ink-secondary)">
                {s.sub}
              </text>
              {i < steps.length - 1 && (
                <path d={`M ${x + 140} 59 L ${x + 157} 59`} stroke="var(--accent-teal)" strokeWidth="1.5" />
              )}
            </g>
          );
        })}
        <text x="10" y="118" fontSize="9.5" fill="var(--ink-muted)">
          Diagnostics (MDPI) 2026 · Unweighted baseline mean foreground Dice: 0.7479 (not clinical diagnostic performance).
        </text>
      </svg>
    );
  }

  if (kind === 'respiratory') {
    return (
      <svg viewBox="0 0 640 148" className="w-full h-auto" role="img" aria-label="Conceptual multimodal respiratory audio classification and explainability diagram">
        <rect x="10" y="16" width="150" height="46" rx="5" fill="var(--accent-cobalt-soft)" stroke="var(--accent-primary)" strokeWidth="1" />
        <text x="85" y="43" fontSize="10.5" fontWeight="600" textAnchor="middle" fill="var(--ink)">CNN–BiLSTM–Attention</text>

        <rect x="10" y="76" width="150" height="46" rx="5" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" strokeWidth="1" />
        <text x="85" y="103" fontSize="10.5" fontWeight="600" textAnchor="middle" fill="var(--ink)">Handcrafted Acoustic Features</text>

        <path d="M 162 39 L 210 68" stroke="var(--ink-muted)" strokeWidth="1.2" />
        <path d="M 162 99 L 210 68" stroke="var(--ink-muted)" strokeWidth="1.2" />

        <rect x="212" y="38" width="132" height="62" rx="5" fill="var(--surface-muted)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="278" y="65" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="var(--ink)">Multimodal Fusion</text>
        <text x="278" y="83" fontSize="9.5" textAnchor="middle" fill="var(--ink-secondary)">5-class recording level</text>

        <path d="M 346 68 L 380 68" stroke="var(--ink-muted)" strokeWidth="1.2" />

        <rect x="382" y="16" width="246" height="46" rx="5" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="505" y="43" fontSize="10" fontWeight="600" textAnchor="middle" fill="var(--ink)">Internal & Domain-Shift Evaluation</text>

        <rect x="382" y="76" width="246" height="46" rx="5" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="505" y="103" fontSize="10" fontWeight="600" textAnchor="middle" fill="var(--ink)">Grad-CAM · Integrated Gradients · SHAP</text>

        <text x="10" y="140" fontSize="9.5" fill="var(--ink-muted)">
          Life (MDPI) 2026 · Team study — conceptual architecture only; no unverified accuracy figures displayed.
        </text>
      </svg>
    );
  }

  if (kind === 'social-finance') {
    const boxes = ['Context Features', 'Leakage-Safe Check', 'Funding Risk Signal', 'Human Review'];
    return (
      <svg viewBox="0 0 640 124" className="w-full h-auto" role="img" aria-label="Conceptual responsible AI social finance framework diagram">
        {boxes.map((label, i) => {
          const x = 10 + i * 160;
          return (
            <g key={label}>
              <rect x={x} y="24" width="138" height="62" rx="6" fill={i === 3 ? 'var(--accent-cobalt-soft)' : 'var(--surface-muted)'} stroke={i === 3 ? 'var(--accent-primary)' : 'var(--border-strong)'} strokeWidth="1" />
              <text x={x + 69} y="59" fontSize="10.5" fontWeight="600" textAnchor="middle" fill="var(--ink)">{label}</text>
              {i < boxes.length - 1 && (
                <path d={`M ${x + 140} 55 L ${x + 157} 55`} stroke="var(--accent-primary)" strokeWidth="1.4" />
              )}
            </g>
          );
        })}
        <text x="10" y="112" fontSize="9.5" fill="var(--ink-muted)">
          ISBCE 2026 · Decision-support framing keeping human judgment central to microfinance crowdfunding.
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 124" className="w-full h-auto" role="img" aria-label="Conceptual paddy irrigation decision-support pipeline diagram">
      {['IoT Water Telemetry', 'Missingness & Age', 'Persistence / RF / SVR', 'Calibrated Advisories'].map((label, i) => {
        const x = 10 + i * 160;
        return (
          <g key={label}>
            <rect x={x} y="24" width="138" height="62" rx="6" fill="var(--accent-cobalt-soft)" stroke="var(--accent-primary)" strokeWidth="1" />
            <text x={x + 69} y="59" fontSize="10" fontWeight="600" textAnchor="middle" fill="var(--ink)">{label}</text>
            {i < 3 && (
              <path d={`M ${x + 140} 55 L ${x + 157} 55`} stroke="var(--accent-primary)" strokeWidth="1.4" />
            )}
          </g>
        );
      })}
      <text x="10" y="112" fontSize="9.5" fill="var(--ink-muted)">
        Ongoing manuscript (simulation-only) · Pendang, Kedah application context · No field-measured results claimed.
      </text>
    </svg>
  );
}

import type { ProjectVisualKind } from '../data/projects';

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  caption?: string;
  aspect?: 'wide' | 'card';
  showLabel?: boolean;
}

export function ProjectVisual({
  kind,
  caption,
  aspect = 'card',
  showLabel = true,
}: ProjectVisualProps) {
  const heightClass = aspect === 'wide' ? 'aspect-[16/10] sm:aspect-[16/9]' : 'aspect-[16/10]';

  const getBadgeText = () => {
    if (kind === 'rag' || kind === 'defect') return 'Blueprint preview';
    if (kind === 'demo-agent' || kind === 'demo-retail') return 'Demo preview · fictional';
    if (kind === 'irrigation' || kind === 'knn') return 'Conceptual diagram';
    if (kind === 'moodle' || kind === 'foodorder') return 'Document cover illustration';
    return 'Illustrative preview';
  };

  const getSurfaceClass = () => {
    if (kind === 'pm25' || kind === 'powerbi' || kind === 'knn') {
      return 'bg-[#eef6f6] dark:bg-[#132629] border-[#cde1e1] dark:border-[#244448]';
    }
    if (kind === 'padishield' || kind === 'irrigation') {
      return 'bg-[#eef3fb] dark:bg-[#142038] border-[#cdd9ee] dark:border-[#283c63]';
    }
    if (kind === 'rag' || kind === 'defect' || kind === 'demo-agent' || kind === 'demo-retail') {
      return 'bg-[#f8f2e6] dark:bg-[#292014] border-[#e5d4b6] dark:border-[#4b3a22]';
    }
    return 'bg-[#eff2f7] dark:bg-[#171f2e] border-[#d3dae6] dark:border-[#2b374d]';
  };

  return (
    <figure className="w-full">
      <div
        className={`relative w-full ${heightClass} rounded-md border overflow-hidden select-none ${getSurfaceClass()}`}
      >
        {showLabel && (
          <div className="absolute top-3 left-3 z-10 text-[11px] font-medium text-[var(--ink-secondary)] bg-[var(--surface)]/92 dark:bg-[var(--surface)]/92 border border-[var(--border)] px-2 py-0.5 rounded">
            {getBadgeText()}
          </div>
        )}
        <div className="w-full h-full flex items-center justify-center p-4 sm:p-5">
          <VisualScene kind={kind} />
        </div>
      </div>
      {caption && (
        <figcaption className="mt-2 text-[12px] text-[var(--ink-muted)] leading-snug">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function VisualScene({ kind }: { kind: ProjectVisualKind }) {
  switch (kind) {
    case 'pm25':
      return (
        <svg viewBox="0 0 420 230" className="w-full h-full" role="img" aria-label="Illustrative layout of the six-page PM2.5 air quality and monitoring completeness dashboard">
          {/* App window frame */}
          <rect x="8" y="8" width="404" height="214" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          {/* Sidebar representing 6 pages */}
          <rect x="8" y="8" width="92" height="214" rx="8" fill="var(--surface-muted)" />
          <line x1="100" y1="8" x2="100" y2="222" stroke="var(--border)" strokeWidth="1" />
          <text x="20" y="34" fontSize="9.5" fontWeight="700" fill="var(--ink)">PM2.5 Views</text>
          {['Overview', 'Trends', 'Distribution', 'Missingness', 'Spatial', 'Methods'].map((page, i) => (
            <g key={page}>
              <rect
                x="16"
                y={48 + i * 24}
                width="76"
                height="18"
                rx="3"
                fill={i === 3 ? 'var(--accent-teal-soft)' : 'transparent'}
              />
              <text
                x="22"
                y={60 + i * 24}
                fontSize="8.5"
                fontWeight={i === 3 ? '600' : '400'}
                fill={i === 3 ? 'var(--accent-teal)' : 'var(--ink-muted)'}
              >
                {page}
              </text>
            </g>
          ))}
          {/* Top summary text (documented real figures only) */}
          <text x="116" y="34" fontSize="10" fontWeight="600" fill="var(--ink)">EPA AirData · 2021–2024</text>
          <text x="116" y="48" fontSize="8" fill="var(--ink-muted)">92 sites · 10 US metropolitan areas · 129,372 site-days</text>
          {/* Trend line chart schematic */}
          <rect x="116" y="60" width="280" height="72" rx="4" fill="var(--bg)" stroke="var(--border)" strokeWidth="0.8" />
          <text x="126" y="74" fontSize="7.5" fill="var(--ink-muted)">Seasonal trend comparison (schematic curve)</text>
          {[90, 106, 122].map((y) => (
            <line key={y} x1="126" y1={y} x2="386" y2={y} stroke="var(--border)" strokeWidth="0.6" strokeDasharray="2 3" />
          ))}
          <path
            d="M 126 112 C 154 88, 178 120, 206 96 C 234 72, 260 116, 288 94 C 316 74, 344 108, 384 86"
            fill="none"
            stroke="var(--accent-teal)"
            strokeWidth="2"
          />
          <path
            d="M 126 118 C 154 104, 178 124, 206 112 C 234 98, 260 120, 288 106 C 316 96, 344 114, 384 104"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          {/* Completeness heatmap matrix */}
          <rect x="116" y="142" width="280" height="66" rx="4" fill="var(--bg)" stroke="var(--border)" strokeWidth="0.8" />
          <text x="126" y="156" fontSize="7.5" fill="var(--ink-muted)">Site monitoring completeness grid (illustrative pattern)</text>
          {Array.from({ length: 18 }).map((_, col) =>
            Array.from({ length: 4 }).map((__, row) => {
              const gap = (col === 5 && row === 1) || (col === 11 && row === 2) || (col === 14 && row === 0) || (col === 6 && row === 1);
              return (
                <rect
                  key={`${col}-${row}`}
                  x={126 + col * 14.3}
                  y={165 + row * 9}
                  width="11"
                  height="6"
                  rx="1"
                  fill={gap ? 'var(--accent-amber)' : 'var(--accent-teal)'}
                  opacity={gap ? 0.65 : 0.25 + ((col + row) % 4) * 0.18}
                />
              );
            }),
          )}
        </svg>
      );

    case 'ecomission':
      return (
        <svg viewBox="0 0 420 230" className="w-full h-full" role="img" aria-label="Illustrative schematic of EcoMission 3D marine conservation game levels">
          {/* Sky to ocean to beach strata */}
          <rect x="8" y="8" width="404" height="214" rx="8" fill="#dceaf3" className="dark:fill-[#162838]" stroke="var(--border-strong)" strokeWidth="1" />
          {/* Distant horizon */}
          <rect x="8" y="72" width="404" height="82" fill="#2b6e87" opacity="0.22" />
          <path d="M 8 118 Q 100 106, 200 120 T 412 112 L 412 222 L 8 222 Z" fill="#167d80" opacity="0.28" />
          {/* Sandy beach curve */}
          <path d="M 8 152 Q 120 132, 230 162 T 412 156 L 412 222 L 8 222 Z" fill="#c28b38" opacity="0.26" />
          {/* Sun / light arc */}
          <circle cx="332" cy="54" r="22" fill="#c28b38" opacity="0.24" />
          {/* Sea turtle journey path (6 planned stages) */}
          <path
            d="M 52 178 C 110 160, 150 138, 208 134 C 266 130, 310 112, 368 96"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.6"
          />
          {/* Stage nodes */}
          {[
            { x: 52, y: 178, label: '1. Beach', active: true },
            { x: 118, y: 152, label: '2. Nearshore', active: true },
            { x: 184, y: 136, label: '3. Planned', active: false },
            { x: 248, y: 126, label: '4. Planned', active: false },
            { x: 308, y: 110, label: '5. Planned', active: false },
            { x: 368, y: 96, label: '6. Planned', active: false },
          ].map((node) => (
            <g key={node.label}>
              <circle
                cx={node.x}
                cy={node.y}
                r={node.active ? 7 : 5}
                fill={node.active ? 'var(--accent-primary)' : 'var(--surface)'}
                stroke={node.active ? 'var(--surface)' : 'var(--ink-muted)'}
                strokeWidth="1.5"
              />
              <text
                x={node.x}
                y={node.y + (node.active ? 20 : -12)}
                fontSize="8"
                textAnchor="middle"
                fontWeight={node.active ? '600' : '400'}
                fill="var(--ink)"
              >
                {node.label}
              </text>
            </g>
          ))}
          {/* Stylized turtle silhouette at nearshore */}
          <g transform="translate(116, 146) rotate(-14)">
            <ellipse cx="0" cy="0" rx="11" ry="7.5" fill="var(--accent-teal)" opacity="0.88" />
            <circle cx="13" cy="0" r="3.4" fill="var(--accent-teal)" />
            <path d="M 3 -6 L 8 -13 L 10 -6 Z" fill="var(--accent-teal)" opacity="0.85" />
            <path d="M 3 6 L 8 13 L 10 6 Z" fill="var(--accent-teal)" opacity="0.85" />
          </g>
          {/* Floating info card */}
          <rect x="24" y="42" width="166" height="44" rx="5" fill="var(--surface)" stroke="var(--border)" strokeWidth="0.9" />
          <text x="34" y="60" fontSize="9" fontWeight="600" fill="var(--ink)">Three.js + IndexedDB Persistence</text>
          <text x="34" y="74" fontSize="7.5" fill="var(--ink-muted)">Initial 2 of 6 stages built · Fuze Ecoteer context</text>
        </svg>
      );

    case 'padishield':
      return (
        <svg viewBox="0 0 420 230" className="w-full h-full" role="img" aria-label="Illustrative rice-storage monitoring warehouse schematic for PadiShield AI">
          <rect x="8" y="8" width="404" height="214" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="24" y="34" fontSize="10" fontWeight="600" fill="var(--ink)">Storage Zone Monitoring Concept (Illustrative Readings)</text>
          <text x="24" y="47" fontSize="8" fill="var(--ink-muted)">Proposed hardware sensing · Acoustic exploration & environmental scenarios</text>
          {/* Three storage silos */}
          {[
            { x: 24, name: 'Zone A', state: 'Simulated normal', color: 'var(--accent-teal)', fill: 'var(--accent-teal-soft)' },
            { x: 146, name: 'Zone B', state: 'Risk scenario', color: 'var(--accent-amber)', fill: 'var(--accent-amber-soft)' },
            { x: 268, name: 'Zone C', state: 'Acoustic check', color: 'var(--accent-primary)', fill: 'var(--accent-cobalt-soft)' },
          ].map((zone) => (
            <g key={zone.name}>
              <rect x={zone.x} y="66" width="108" height="96" rx="5" fill={zone.fill} stroke={zone.color} strokeWidth="1" opacity="0.95" />
              <path d={`M ${zone.x} 82 Q ${zone.x + 54} 64, ${zone.x + 108} 82`} fill="none" stroke={zone.color} strokeWidth="1" opacity="0.5" />
              <text x={zone.x + 12} y="98" fontSize="9.5" fontWeight="700" fill="var(--ink)">{zone.name}</text>
              <text x={zone.x + 12} y="112" fontSize="7.5" fill="var(--ink-secondary)">{zone.state}</text>
              {/* Sensor wave */}
              <path
                d={`M ${zone.x + 12} 138 Q ${zone.x + 26} 126, ${zone.x + 40} 138 T ${zone.x + 68} 138 T ${zone.x + 96} 138`}
                fill="none"
                stroke={zone.color}
                strokeWidth="1.5"
              />
              <text x={zone.x + 12} y="153" fontSize="7" fill="var(--ink-muted)">Temp · RH · Acoustic</text>
            </g>
          ))}
          {/* Bottom pipeline note */}
          <rect x="24" y="176" width="352" height="30" rx="4" fill="var(--surface-muted)" />
          <text x="36" y="195" fontSize="8" fill="var(--ink-secondary)">
            Proposed flow: Sensors → Data processing → Acoustic research → Vision grading (future)
          </text>
        </svg>
      );

    case 'alumni':
      return (
        <svg viewBox="0 0 420 230" className="w-full h-full" role="img" aria-label="Illustrative relational database schema diagram for the AIU Alumni Portal">
          <rect x="8" y="8" width="404" height="214" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="24" y="34" fontSize="10" fontWeight="600" fill="var(--ink)">Relational Data Model & Portal Structure</text>
          <text x="24" y="47" fontSize="8" fill="var(--ink-muted)">Four-member team project · SQL design & web interface</text>
          {/* Relationship lines */}
          <path d="M 142 108 L 178 108" stroke="var(--accent-primary)" strokeWidth="1.4" />
          <path d="M 278 108 L 306 108" stroke="var(--accent-primary)" strokeWidth="1.4" />
          <path d="M 228 148 L 228 168 L 274 168" stroke="var(--accent-teal)" strokeWidth="1.2" strokeDasharray="3 2" />
          {/* Table 1 */}
          <g transform="translate(24, 68)">
            <rect width="118" height="80" rx="4" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="1" />
            <rect width="118" height="22" rx="4" fill="var(--accent-cobalt-soft)" />
            <text x="10" y="15" fontSize="8.5" fontWeight="700" fill="var(--accent-primary)">alumni_profile</text>
            <text x="10" y="36" fontSize="7.5" fontFamily="monospace" fill="var(--ink-secondary)">PK alumni_id</text>
            <text x="10" y="49" fontSize="7.5" fontFamily="monospace" fill="var(--ink-muted)">full_name</text>
            <text x="10" y="62" fontSize="7.5" fontFamily="monospace" fill="var(--ink-muted)">FK cohort_id</text>
            <text x="10" y="74" fontSize="7.5" fontFamily="monospace" fill="var(--ink-muted)">contact_email</text>
          </g>
          {/* Table 2 */}
          <g transform="translate(178, 68)">
            <rect width="100" height="80" rx="4" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="1" />
            <rect width="100" height="22" rx="4" fill="var(--surface-muted)" />
            <text x="10" y="15" fontSize="8.5" fontWeight="700" fill="var(--ink)">cohorts</text>
            <text x="10" y="36" fontSize="7.5" fontFamily="monospace" fill="var(--ink-secondary)">PK cohort_id</text>
            <text x="10" y="49" fontSize="7.5" fontFamily="monospace" fill="var(--ink-muted)">faculty</text>
            <text x="10" y="62" fontSize="7.5" fontFamily="monospace" fill="var(--ink-muted)">grad_year</text>
          </g>
          {/* Table 3 */}
          <g transform="translate(306, 68)">
            <rect width="90" height="80" rx="4" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="1" />
            <rect width="90" height="22" rx="4" fill="var(--accent-teal-soft)" />
            <text x="10" y="15" fontSize="8.5" fontWeight="700" fill="var(--accent-teal)">records</text>
            <text x="10" y="36" fontSize="7.5" fontFamily="monospace" fill="var(--ink-secondary)">PK record_id</text>
            <text x="10" y="49" fontSize="7.5" fontFamily="monospace" fill="var(--ink-muted)">role_title</text>
            <text x="10" y="62" fontSize="7.5" fontFamily="monospace" fill="var(--ink-muted)">organization</text>
          </g>
          {/* Web view bar */}
          <rect x="24" y="166" width="180" height="36" rx="4" fill="var(--surface-muted)" />
          <text x="34" y="182" fontSize="8" fontWeight="600" fill="var(--ink)">HTML · CSS · JavaScript Portal</text>
          <text x="34" y="194" fontSize="7.2" fill="var(--ink-muted)">Searchable directory & profile workflows</text>
          <rect x="274" y="166" width="122" height="36" rx="4" fill="var(--surface-muted)" />
          <text x="284" y="182" fontSize="8" fontWeight="600" fill="var(--ink)">Requirements Spec</text>
          <text x="284" y="194" fontSize="7.2" fill="var(--ink-muted)">User stories & constraints</text>
        </svg>
      );

    case 'powerbi':
      return (
        <svg viewBox="0 0 420 230" className="w-full h-full" role="img" aria-label="Illustrative Power BI dashboard layout preview for data jobs salaries">
          <rect x="8" y="8" width="404" height="214" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="24" y="34" fontSize="10" fontWeight="600" fill="var(--ink)">Power BI Report Architecture (Two Iterations)</text>
          <text x="24" y="47" fontSize="8" fill="var(--ink-muted)">Power Query · Star-style modeling · DAX KPIs · Drill-through filters</text>
          {/* Filter ribbon */}
          <rect x="24" y="58" width="372" height="20" rx="3" fill="var(--surface-muted)" />
          {['Role Filter', 'Remote / Onsite', 'Country', 'Experience Tier'].map((label, i) => (
            <text key={label} x={34 + i * 92} y="71" fontSize="7.5" fill="var(--ink-secondary)">{label}</text>
          ))}
          {/* Horizontal bars (schematic, no fake numbers) */}
          <rect x="24" y="88" width="212" height="116" rx="4" fill="var(--bg)" stroke="var(--border)" strokeWidth="0.8" />
          <text x="34" y="104" fontSize="8" fontWeight="600" fill="var(--ink)">Relative salary bands by role</text>
          {[
            { y: 120, w: 158, label: 'Data / ML Eng.' },
            { y: 140, w: 142, label: 'Data Scientist' },
            { y: 160, w: 118, label: 'Analytics Eng.' },
            { y: 180, w: 92, label: 'Data Analyst' },
          ].map((bar) => (
            <g key={bar.label}>
              <text x="34" y={bar.y + 8} fontSize="7.2" fill="var(--ink-muted)">{bar.label}</text>
              <rect x="96" y={bar.y} width={bar.w - 30} height="10" rx="2" fill="var(--accent-teal)" opacity="0.72" />
            </g>
          ))}
          {/* Split panel */}
          <rect x="246" y="88" width="150" height="54" rx="4" fill="var(--bg)" stroke="var(--border)" strokeWidth="0.8" />
          <text x="256" y="104" fontSize="8" fontWeight="600" fill="var(--ink)">Work mode mix</text>
          <rect x="256" y="114" width="68" height="12" rx="2" fill="var(--accent-primary)" opacity="0.8" />
          <rect x="326" y="114" width="38" height="12" rx="2" fill="var(--accent-teal)" opacity="0.7" />
          <rect x="366" y="114" width="20" height="12" rx="2" fill="var(--accent-amber)" opacity="0.7" />
          {/* Geo summary box */}
          <rect x="246" y="150" width="150" height="54" rx="4" fill="var(--bg)" stroke="var(--border)" strokeWidth="0.8" />
          <text x="256" y="166" fontSize="8" fontWeight="600" fill="var(--ink)">Geographic demand</text>
          <circle cx="282" cy="184" r="9" fill="var(--accent-primary)" opacity="0.35" />
          <circle cx="316" cy="182" r="12" fill="var(--accent-teal)" opacity="0.35" />
          <circle cx="352" cy="186" r="6" fill="var(--accent-amber)" opacity="0.45" />
          <text x="368" y="187" fontSize="7" fill="var(--ink-muted)">DAX</text>
        </svg>
      );

    case 'irrigation':
      return (
        <svg viewBox="0 0 420 230" className="w-full h-full" role="img" aria-label="Conceptual forecasting diagram with prediction interval band under transmission gaps">
          <rect x="8" y="8" width="404" height="214" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="24" y="34" fontSize="10" fontWeight="600" fill="var(--ink)">Freshness-Aware 6-Hour Forecasting (Simulation Design)</text>
          <text x="24" y="47" fontSize="8" fill="var(--ink-muted)">Pendang, Kedah context · Persistence · Random Forest · SVR</text>
          {/* Chart region */}
          <rect x="24" y="62" width="372" height="114" rx="4" fill="var(--bg)" stroke="var(--border)" strokeWidth="0.8" />
          {/* Transmission gap shading */}
          <rect x="172" y="62" width="56" height="114" fill="var(--accent-amber-soft)" opacity="0.85" />
          <text x="200" y="76" fontSize="7" textAnchor="middle" fill="var(--accent-amber)" fontWeight="600">Dropout gap</text>
          {/* Uncertainty interval widening during gap */}
          <path
            d="M 38 118 L 172 110 L 228 88 L 378 82 L 378 148 L 228 140 L 172 126 L 38 134 Z"
            fill="var(--accent-primary)"
            opacity="0.14"
          />
          {/* Solid observed line */}
          <path d="M 38 126 L 86 122 L 130 116 L 172 118" fill="none" stroke="var(--accent-teal)" strokeWidth="2" />
          {/* Forecast dashed line */}
          <path d="M 172 118 L 228 114 L 296 110 L 378 115" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeDasharray="4 3" />
          <text x="38" y="166" fontSize="7.2" fill="var(--ink-muted)">Observed telemetry</text>
          <text x="244" y="166" fontSize="7.2" fill="var(--accent-primary)">Calibrated interval (+6h horizon)</text>
          <text x="24" y="198" fontSize="8" fill="var(--ink-secondary)">
            Simulation-only study — evaluates advisory policies under stale or missing readings.
          </text>
        </svg>
      );

    case 'knn':
      return (
        <svg viewBox="0 0 420 230" className="w-full h-full" role="img" aria-label="Conceptual nearest-neighbor classification scatter plot">
          <rect x="8" y="8" width="404" height="214" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="24" y="34" fontSize="10" fontWeight="600" fill="var(--ink)">KNN Classification Learning Exercises</text>
          <circle cx="212" cy="126" r="56" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" strokeDasharray="3 3" strokeWidth="1" />
          {[
            [184, 102], [198, 146], [228, 96], [238, 134], [122, 86], [136, 152],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5.5" fill="var(--accent-teal)" opacity="0.82" />
          ))}
          {[
            [298, 94], [278, 156], [318, 132], [174, 128],
          ].map(([x, y], i) => (
            <rect key={i} x={x - 5} y={y - 5} width="10" height="10" rx="2" fill="var(--accent-primary)" opacity="0.78" />
          ))}
          <circle cx="212" cy="126" r="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
          <text x="24" y="200" fontSize="8" fill="var(--ink-muted)">Learning repository — exploratory notebooks, not a production ML system.</text>
        </svg>
      );

    case 'moodle':
    case 'foodorder':
      return (
        <svg viewBox="0 0 420 230" className="w-full h-full" role="img" aria-label="Illustrative requirements engineering specification cover">
          <rect x="8" y="8" width="404" height="214" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="108" y="26" width="204" height="178" rx="4" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="128" y="54" fontSize="8" fill="var(--accent-primary)" fontWeight="600">Requirements Documentation</text>
          <text x="128" y="76" fontSize="11" fontWeight="700" fill="var(--ink)">
            {kind === 'moodle' ? 'AIU Moodle LMS' : 'Food Ordering System'}
          </text>
          <text x="128" y="92" fontSize="9" fill="var(--ink-secondary)">Specification Artifact</text>
          <line x1="128" y1="108" x2="288" y2="108" stroke="var(--border-strong)" strokeWidth="1" />
          {[126, 142, 158, 174].map((y, i) => (
            <rect key={y} x="128" y={y} width={i === 3 ? 96 : 156} height="6" rx="2" fill="var(--border)" />
          ))}
        </svg>
      );

    case 'rag':
    case 'defect':
    case 'demo-agent':
    case 'demo-retail':
    default: {
      const title =
        kind === 'rag'
          ? 'Planned: RAG + Tool Calling Architecture'
          : kind === 'defect'
            ? 'Planned: Visual Defect Detection Pipeline'
            : kind === 'demo-agent'
              ? 'Demo Project: Agentic Research Workflow'
              : 'Demo Project: Retail Analytics Layout';
      const nodes =
        kind === 'rag'
          ? ['Documents', 'FAISS Index', 'LLM + Tools', 'FastAPI']
          : kind === 'defect'
            ? ['Images', 'OpenCV / PyTorch', 'Evaluation', 'Docker API']
            : kind === 'demo-agent'
              ? ['Query', 'Planner', 'Evidence', 'Summary']
              : ['Orders', 'Cohorts', 'Basket Mix', 'Summary'];

      return (
        <svg viewBox="0 0 420 230" className="w-full h-full" role="img" aria-label={title}>
          <rect
            x="8"
            y="8"
            width="404"
            height="214"
            rx="8"
            fill="var(--surface)"
            stroke="var(--accent-amber)"
            strokeWidth="1"
            strokeDasharray="5 4"
          />
          <text x="24" y="42" fontSize="10" fontWeight="600" fill="var(--ink)">{title}</text>
          <text x="24" y="56" fontSize="8" fill="var(--accent-amber)">
            {kind.startsWith('demo')
              ? 'Fictional UI placeholder — not real work or accomplishments'
              : 'Scheduled roadmap blueprint — not yet implemented'}
          </text>
          {nodes.map((node, i) => {
            const x = 24 + i * 96;
            return (
              <g key={node}>
                <rect x={x} y="92" width="76" height="46" rx="4" fill="var(--accent-amber-soft)" stroke="var(--accent-amber)" strokeWidth="0.9" />
                <text x={x + 38} y="118" fontSize="8.5" fontWeight="600" textAnchor="middle" fill="var(--ink)">
                  {node}
                </text>
                {i < nodes.length - 1 && (
                  <path d={`M ${x + 78} 115 L ${x + 93} 115`} stroke="var(--accent-amber)" strokeWidth="1.2" />
                )}
              </g>
            );
          })}
          <text x="24" y="188" fontSize="8" fill="var(--ink-muted)">
            {kind.startsWith('demo')
              ? 'Excluded from verified project counts and printable CV.'
              : 'No fabricated metrics, benchmarks, or repository links are attached.'}
          </text>
        </svg>
      );
    }
  }
}

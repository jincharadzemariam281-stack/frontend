import './ScientificPlate.css';

function renderMotifSvg(motif) {
  switch (motif) {
    case 'hero':
      return (
        <svg viewBox="0 0 560 440" fill="none" className="plate-svg plate-svg--hero" aria-hidden="true">
          {/* Technical Coordinate Grid */}
          <defs>
            <pattern id="synapseGrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#D8D5CB" strokeWidth="0.6" strokeOpacity="0.55" />
            </pattern>
          </defs>
          <rect x="16" y="16" width="528" height="408" fill="url(#synapseGrid)" />
          <rect x="16" y="16" width="528" height="408" stroke="#D8D5CB" strokeWidth="1" />

          {/* Latent Manifold Contours */}
          <ellipse cx="300" cy="220" rx="190" ry="125" stroke="#73816A" strokeWidth="0.9" strokeDasharray="4 4" strokeOpacity="0.55" />
          <ellipse cx="300" cy="220" rx="135" ry="86" stroke="#73816A" strokeWidth="0.9" strokeOpacity="0.45" />
          <ellipse cx="300" cy="220" rx="75" ry="48" stroke="#25251F" strokeWidth="0.8" strokeOpacity="0.3" />

          {/* Synaptic Connections: Layer 1 -> Layer 2 -> Layer 3 -> Output */}
          <g stroke="#25251F" strokeOpacity="0.22" strokeWidth="1">
            {/* L1 to L2 */}
            <line x1="95" y1="110" x2="215" y2="95" />
            <line x1="95" y1="110" x2="215" y2="178" />
            <line x1="95" y1="110" x2="215" y2="262" />
            <line x1="95" y1="185" x2="215" y2="95" />
            <line x1="95" y1="185" x2="215" y2="178" />
            <line x1="95" y1="185" x2="215" y2="262" />
            <line x1="95" y1="185" x2="215" y2="345" />
            <line x1="95" y1="260" x2="215" y2="178" />
            <line x1="95" y1="260" x2="215" y2="262" />
            <line x1="95" y1="260" x2="215" y2="345" />
            <line x1="95" y1="335" x2="215" y2="262" />
            <line x1="95" y1="335" x2="215" y2="345" />

            {/* L2 to L3 */}
            <line x1="215" y1="95" x2="345" y2="135" />
            <line x1="215" y1="95" x2="345" y2="220" />
            <line x1="215" y1="178" x2="345" y2="135" />
            <line x1="215" y1="178" x2="345" y2="220" />
            <line x1="215" y1="178" x2="345" y2="305" />
            <line x1="215" y1="262" x2="345" y2="135" />
            <line x1="215" y1="262" x2="345" y2="220" />
            <line x1="215" y1="262" x2="345" y2="305" />
            <line x1="215" y1="345" x2="345" y2="220" />
            <line x1="215" y1="345" x2="345" y2="305" />

            {/* L3 to Output */}
            <line x1="345" y1="135" x2="465" y2="180" />
            <line x1="345" y1="135" x2="465" y2="260" />
            <line x1="345" y1="220" x2="465" y2="180" />
            <line x1="345" y1="220" x2="465" y2="260" />
            <line x1="345" y1="305" x2="465" y2="180" />
            <line x1="345" y1="305" x2="465" y2="260" />
          </g>

          {/* Highlighted Active Signal Pathway */}
          <path
            d="M 95 185 L 215 178 L 345 220 L 465 180"
            stroke="#73816A"
            strokeWidth="2.2"
            className="plate-signal-path"
          />
          <path
            d="M 95 260 L 215 262 L 345 135 L 465 180"
            stroke="#25251F"
            strokeWidth="1.6"
            strokeOpacity="0.7"
          />

          {/* Nodes Layer 1 */}
          {[110, 185, 260, 335].map((y, idx) => (
            <g key={`l1-${y}`}>
              <circle cx="95" cy={y} r="7" fill="#F2EFE8" stroke="#25251F" strokeWidth="1.4" />
              {idx === 1 && <circle cx="95" cy={y} r="3" fill="#73816A" />}
            </g>
          ))}

          {/* Nodes Layer 2 */}
          {[95, 178, 262, 345].map((y, idx) => (
            <g key={`l2-${y}`}>
              <circle cx="215" cy={y} r="8" fill="#E8E5DC" stroke="#25251F" strokeWidth="1.4" />
              {(idx === 1 || idx === 2) && <circle cx="215" cy={y} r="3.5" fill="#73816A" />}
            </g>
          ))}

          {/* Nodes Layer 3 */}
          {[135, 220, 305].map((y, idx) => (
            <g key={`l3-${y}`}>
              <circle cx="345" cy={y} r="9" fill="#F2EFE8" stroke="#25251F" strokeWidth="1.5" />
              {idx <= 1 && <circle cx="345" cy={y} r="4" fill="#73816A" />}
            </g>
          ))}

          {/* Output Nodes */}
          <circle cx="465" cy="180" r="11" fill="#73816A" stroke="#25251F" strokeWidth="1.5" />
          <circle cx="465" cy="180" r="4" fill="#F2EFE8" />
          <circle cx="465" cy="260" r="10" fill="#F2EFE8" stroke="#25251F" strokeWidth="1.4" />

          {/* Calibration Labels */}
          <text x="34" y="42" fill="#77766E" fontSize="10" fontFamily="Inter, sans-serif" letterSpacing="1.6">
            FIG. 01 — COMPUTATIONAL TOPOLOGY
          </text>
          <text x="80" y="388" fill="#77766E" fontSize="9.5" fontFamily="Inter, sans-serif">
            x₁..xₙ
          </text>
          <text x="200" y="388" fill="#77766E" fontSize="9.5" fontFamily="Inter, sans-serif">
            h⁽¹⁾
          </text>
          <text x="332" y="388" fill="#77766E" fontSize="9.5" fontFamily="Inter, sans-serif">
            h⁽²⁾
          </text>
          <text x="454" y="388" fill="#73816A" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600">
            ŷ
          </text>
        </svg>
      );

    case 'pattern-plate':
    case 'patterns':
      return (
        <svg viewBox="0 0 520 340" fill="none" className="plate-svg" aria-hidden="true">
          <rect x="8" y="8" width="504" height="324" fill="#E8E5DC" stroke="#D8D5CB" strokeWidth="1" />
          {/* Left Panel: Non-linear Entangled Input */}
          <rect x="28" y="46" width="204" height="236" fill="#F2EFE8" stroke="#D8D5CB" strokeWidth="1" />
          <path d="M55 235 C 90 120, 165 245, 205 95" stroke="#73816A" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="80" cy="145" r="4.5" fill="#25251F" />
          <circle cx="102" cy="168" r="4.5" fill="#25251F" />
          <circle cx="122" cy="128" r="4.5" fill="#25251F" />
          <circle cx="145" cy="155" r="4.5" fill="#25251F" />
          <circle cx="94" cy="210" r="4.5" fill="none" stroke="#73816A" strokeWidth="1.6" />
          <circle cx="152" cy="202" r="4.5" fill="none" stroke="#73816A" strokeWidth="1.6" />
          <circle cx="176" cy="140" r="4.5" fill="none" stroke="#73816A" strokeWidth="1.6" />
          <circle cx="124" cy="186" r="4.5" fill="none" stroke="#73816A" strokeWidth="1.6" />
          <text x="38" y="66" fill="#77766E" fontSize="9.5" fontFamily="Inter, sans-serif" letterSpacing="1.2">
            INPUT SPACE ℝⁿ
          </text>

          {/* Transformation Arrow */}
          <path d="M242 164 H278" stroke="#25251F" strokeWidth="1.4" />
          <path d="M272 158 L278 164 L272 170" stroke="#25251F" strokeWidth="1.4" />
          <text x="242" y="150" fill="#73816A" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600">
            Φ(x)
          </text>

          {/* Right Panel: Linearly Separable Latent Space */}
          <rect x="288" y="46" width="204" height="236" fill="#F2EFE8" stroke="#D8D5CB" strokeWidth="1" />
          <line x1="305" y1="240" x2="475" y2="88" stroke="#25251F" strokeWidth="1.6" />
          <circle cx="332" cy="112" r="5" fill="#25251F" />
          <circle cx="358" cy="134" r="5" fill="#25251F" />
          <circle cx="328" cy="152" r="5" fill="#25251F" />
          <circle cx="378" cy="105" r="5" fill="#25251F" />
          <circle cx="422" cy="218" r="5" fill="#73816A" />
          <circle cx="445" cy="186" r="5" fill="#73816A" />
          <circle cx="395" cy="236" r="5" fill="#73816A" />
          <circle cx="452" cy="232" r="5" fill="#73816A" />
          <text x="298" y="66" fill="#77766E" fontSize="9.5" fontFamily="Inter, sans-serif" letterSpacing="1.2">
            REPRESENTATION SPACE
          </text>

          <text x="28" y="310" fill="#77766E" fontSize="9.5" fontFamily="Inter, sans-serif" letterSpacing="1.2">
            FIG. 02 — NONLINEAR MANIFOLD SEPARATION ACROSS LEARNED LAYERS
          </text>
        </svg>
      );

    case 'manifold':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          <path d="M16 78 Q 58 18, 92 54 T 164 22" stroke="#25251F" strokeWidth="1.5" />
          <path d="M16 82 L 164 18" stroke="#73816A" strokeWidth="1" strokeDasharray="3 3" />
          {[
            [32, 62],
            [52, 42],
            [74, 46],
            [106, 52],
            [128, 40],
            [148, 26]
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill="#73816A" />
          ))}
        </svg>
      );

    case 'layers':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={22 + i * 32}
              y={18 + i * 4}
              width="24"
              height={64 - i * 8}
              fill={i === 3 ? '#73816A' : 'none'}
              fillOpacity={i === 3 ? 0.2 : 0}
              stroke={i === 3 ? '#73816A' : '#25251F'}
              strokeWidth="1.25"
            />
          ))}
          <path d="M46 50 H54 M78 50 H86 M110 50 H118" stroke="#73816A" strokeWidth="1.25" />
        </svg>
      );

    case 'network':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          <g stroke="#25251F" strokeOpacity="0.3" strokeWidth="1">
            <line x1="34" y1="26" x2="90" y2="26" />
            <line x1="34" y1="26" x2="90" y2="50" />
            <line x1="34" y1="50" x2="90" y2="26" />
            <line x1="34" y1="50" x2="90" y2="74" />
            <line x1="34" y1="74" x2="90" y2="50" />
            <line x1="34" y1="74" x2="90" y2="74" />
            <line x1="90" y1="26" x2="146" y2="50" />
            <line x1="90" y1="50" x2="146" y2="50" />
            <line x1="90" y1="74" x2="146" y2="50" />
          </g>
          {[26, 50, 74].map((y) => (
            <circle key={`a-${y}`} cx="34" cy={y} r="4.5" fill="#F2EFE8" stroke="#25251F" strokeWidth="1.2" />
          ))}
          {[26, 50, 74].map((y) => (
            <circle key={`b-${y}`} cx="90" cy={y} r="4.5" fill="#F2EFE8" stroke="#25251F" strokeWidth="1.2" />
          ))}
          <circle cx="146" cy="50" r="6" fill="#73816A" />
        </svg>
      );

    case 'syntax':
    case 'attention':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          {[26, 68, 110, 152].map((x, idx) => (
            <rect
              key={x}
              x={x - 12}
              y="66"
              width="24"
              height="14"
              rx="2"
              fill={idx === 2 ? '#73816A' : '#E8E5DC'}
              stroke="#25251F"
              strokeWidth="1"
            />
          ))}
          <path d="M26 66 C 26 24, 110 24, 110 66" stroke="#73816A" strokeWidth="1.5" />
          <path d="M68 66 C 68 38, 110 38, 110 66" stroke="#25251F" strokeWidth="1" strokeOpacity="0.45" />
          <path d="M110 66 C 110 36, 152 36, 152 66" stroke="#73816A" strokeWidth="1.2" strokeOpacity="0.7" />
        </svg>
      );

    case 'optics':
    case 'grid':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          <rect x="28" y="16" width="68" height="68" stroke="#25251F" strokeWidth="1.2" />
          <path d="M50 16 V84 M72 16 V84 M28 38 H96 M28 60 H96" stroke="#D8D5CB" strokeWidth="1" />
          <rect x="50" y="38" width="22" height="22" fill="#73816A" fillOpacity="0.28" stroke="#73816A" strokeWidth="1.5" />
          <path d="M72 49 L124 49" stroke="#25251F" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="124" y="33" width="32" height="32" stroke="#25251F" strokeWidth="1.2" />
          <circle cx="140" cy="49" r="5" fill="#73816A" />
        </svg>
      );

    case 'diffusion':
    case 'quantization':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          <circle cx="38" cy="50" r="20" stroke="#77766E" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="34" cy="42" r="2" fill="#77766E" />
          <circle cx="44" cy="58" r="2" fill="#77766E" />
          <circle cx="42" cy="44" r="2" fill="#77766E" />
          <circle cx="31" cy="55" r="2" fill="#77766E" />
          <path d="M68 50 H108" stroke="#25251F" strokeWidth="1.2" />
          <path d="M103 45 L108 50 L103 55" stroke="#25251F" strokeWidth="1.2" />
          <circle cx="140" cy="50" r="20" stroke="#25251F" strokeWidth="1.4" />
          <circle cx="140" cy="50" r="9" fill="#73816A" fillOpacity="0.35" stroke="#73816A" strokeWidth="1.4" />
        </svg>
      );

    case 'biology':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          <path
            d="M24 62 C 44 20, 68 80, 90 36 C 110 10, 134 78, 156 34"
            stroke="#25251F"
            strokeWidth="1.6"
          />
          <circle cx="52" cy="46" r="4" fill="#73816A" />
          <circle cx="90" cy="36" r="4.5" fill="#F2EFE8" stroke="#25251F" strokeWidth="1.3" />
          <circle cx="128" cy="54" r="4" fill="#73816A" />
        </svg>
      );

    case 'circuits':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          <rect x="26" y="24" width="128" height="52" stroke="#D8D5CB" strokeWidth="1" />
          <path d="M40 50 H72 L86 34 H114 L128 50 H144" stroke="#73816A" strokeWidth="1.6" />
          <path d="M40 64 H92 L106 50" stroke="#25251F" strokeWidth="1.2" strokeOpacity="0.55" />
          <circle cx="72" cy="50" r="3.5" fill="#25251F" />
          <circle cx="114" cy="34" r="3.5" fill="#73816A" />
          <circle cx="128" cy="50" r="3.5" fill="#25251F" />
        </svg>
      );

    case 'atmosphere':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          <circle cx="90" cy="50" r="30" stroke="#25251F" strokeWidth="1.2" />
          <ellipse cx="90" cy="50" rx="30" ry="12" stroke="#73816A" strokeWidth="1.2" />
          <ellipse cx="90" cy="50" rx="14" ry="30" stroke="#25251F" strokeWidth="1" strokeOpacity="0.45" />
        </svg>
      );

    case 'clusters':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          <circle cx="52" cy="40" r="18" stroke="#73816A" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="46" cy="36" r="3" fill="#25251F" />
          <circle cx="56" cy="44" r="3" fill="#25251F" />
          <circle cx="58" cy="33" r="3" fill="#25251F" />
          <circle cx="126" cy="60" r="20" stroke="#25251F" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="120" cy="56" r="3" fill="#73816A" />
          <circle cx="132" cy="64" r="3" fill="#73816A" />
          <circle cx="128" cy="50" r="3" fill="#73816A" />
        </svg>
      );

    case 'trajectory':
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          <path d="M26 74 L60 58 L92 64 L124 34 L154 24" stroke="#73816A" strokeWidth="1.6" />
          <circle cx="26" cy="74" r="3.5" fill="#25251F" />
          <circle cx="60" cy="58" r="3.5" fill="#25251F" />
          <circle cx="92" cy="64" r="3.5" fill="#25251F" />
          <circle cx="124" cy="34" r="3.5" fill="#25251F" />
          <circle cx="154" cy="24" r="5" fill="#73816A" />
        </svg>
      );

    case 'boundary':
    case 'taxonomy':
    default:
      return (
        <svg viewBox="0 0 180 100" fill="none" className="plate-svg plate-svg--motif" aria-hidden="true">
          <circle cx="90" cy="50" r="34" stroke="#25251F" strokeWidth="1.1" />
          <circle cx="90" cy="50" r="22" stroke="#73816A" strokeWidth="1.2" />
          <circle cx="90" cy="50" r="10" fill="#73816A" fillOpacity="0.28" stroke="#25251F" strokeWidth="1.1" />
        </svg>
      );
  }
}

export default function ScientificPlate({ motif = 'taxonomy', variant = 'motif', className = '' }) {
  return (
    <div className={`scientific-plate scientific-plate--${variant} ${className}`.trim()}>
      {renderMotifSvg(motif)}
    </div>
  );
}

import React from 'react';

export const SceneCanvas: React.FC<{
  skyTop?: string;
  skyBottom?: string;
  children: React.ReactNode;
}> = ({ skyTop = '#bae6fd', skyBottom = '#eff6ff', children }) => (
  <svg
    viewBox="0 0 480 300"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 12 }}
    role="img"
  >
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={skyTop} />
        <stop offset="100%" stopColor={skyBottom} />
      </linearGradient>
      <linearGradient id="asphaltGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#64748b" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
    </defs>
    <rect width="480" height="165" fill="url(#skyGrad)" />
    {/* Soft clouds */}
    <g fill="#ffffff" opacity="0.65">
      <ellipse cx="95" cy="42" rx="34" ry="11" />
      <ellipse cx="115" cy="37" rx="22" ry="9" />
      <ellipse cx="375" cy="48" rx="38" ry="11" />
      <ellipse cx="352" cy="43" rx="22" ry="9" />
    </g>
    {children}
  </svg>
);

export const CityHorizon: React.FC<{ y?: number; snow?: boolean }> = ({ y = 148, snow = false }) => (
  <g>
    {/* Distant skyline */}
    <rect x="0" y={y - 54} width="54" height="58" fill="#cbd5e1" />
    <rect x="46" y={y - 72} width="48" height="76" fill="#94a3b8" />
    <rect x="92" y={y - 42} width="40" height="46" fill="#cbd5e1" />
    <rect x="348" y={y - 48} width="44" height="52" fill="#cbd5e1" />
    <rect x="386" y={y - 78} width="52" height="82" fill="#94a3b8" />
    <rect x="434" y={y - 56} width="46" height="60" fill="#cbd5e1" />
    {/* Windows */}
    <g fill="#e2e8f0" opacity="0.75">
      {[0, 1, 2].map((r) => (
        <React.Fragment key={r}>
          <rect x="54" y={y - 62 + r * 16} width="10" height="8" rx="1" />
          <rect x="72" y={y - 62 + r * 16} width="10" height="8" rx="1" />
          <rect x="396" y={y - 68 + r * 16} width="10" height="8" rx="1" />
          <rect x="414" y={y - 68 + r * 16} width="10" height="8" rx="1" />
        </React.Fragment>
      ))}
    </g>
    {/* Sidewalks / grass */}
    <rect x="0" y={y} width="480" height={300 - y} fill={snow ? '#e2e8f0' : '#cbd5e1'} />
  </g>
);

export const RoadTrapezoid: React.FC<{
  topLeft?: number;
  topRight?: number;
  bottomLeft?: number;
  bottomRight?: number;
  horizonY?: number;
  snow?: boolean;
}> = ({ topLeft = 175, topRight = 305, bottomLeft = 20, bottomRight = 460, horizonY = 148, snow = false }) => (
  <polygon
    points={`${topLeft},${horizonY} ${topRight},${horizonY} ${bottomRight},300 ${bottomLeft},300`}
    fill={snow ? '#94a3b8' : 'url(#asphaltGrad)'}
  />
);

export const CrosswalkStripes: React.FC<{
  y?: number;
  height?: number;
  left?: number;
  right?: number;
  count?: number;
}> = ({ y = 228, height = 26, left = 72, right = 408, count = 8 }) => {
  const step = (right - left) / count;
  return (
    <g fill="#f8fafc" opacity="0.92">
      {Array.from({ length: count }).map((_, i) => (
        <rect key={i} x={left + i * step + 4} y={y} width={step * 0.56} height={height} rx="2" />
      ))}
    </g>
  );
};

export const TrafficSignal: React.FC<{
  x: number;
  y: number;
  lights: Array<'red' | 'yellow' | 'left' | 'green' | 'right' | 'off' | 'red-blink' | 'yellow-blink'>;
  scale?: number;
  label?: string;
}> = ({ x, y, lights, scale = 1, label }) => {
  const w = lights.length * 22 + 12;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x={-w / 2} y={-14} width={w} height={28} rx={7} fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
      {lights.map((st, i) => {
        const cx = -w / 2 + 17 + i * 22;
        const fill =
          st === 'red' || st === 'red-blink'
            ? '#ef4444'
            : st === 'yellow' || st === 'yellow-blink'
              ? '#facc15'
              : st === 'green' || st === 'left' || st === 'right'
                ? '#22c55e'
                : '#334155';
        return (
          <g key={i}>
            {st !== 'off' && <circle cx={cx} cy={0} r={10.5} fill={fill} opacity="0.28" />}
            <circle cx={cx} cy={0} r={7.5} fill={st === 'left' || st === 'right' ? '#0f172a' : fill} />
            {st === 'left' && (
              <path d={`M${cx + 4} 0 L${cx - 4} 0 M${cx - 1} -3.5 L${cx - 4.5} 0 L${cx - 1} 3.5`} stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            )}
            {st === 'right' && (
              <path d={`M${cx - 4} 0 L${cx + 4} 0 M${cx + 1} -3.5 L${cx + 4.5} 0 L${cx + 1} 3.5`} stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            )}
            {(st === 'red-blink' || st === 'yellow-blink') && (
              <g stroke={fill} strokeWidth="1.6" strokeLinecap="round">
                <line x1={cx} y1={-12} x2={cx} y2={-16} />
                <line x1={cx - 9} y1={-9} x2={cx - 12} y2={-12} />
                <line x1={cx + 9} y1={-9} x2={cx + 12} y2={-12} />
              </g>
            )}
          </g>
        );
      })}
      {label && (
        <g transform="translate(0, 22)">
          <rect x={-38} y={-8} width={76} height={16} rx={8} fill="#0f172a" opacity="0.82" />
          <text x={0} y={3.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">
            {label}
          </text>
        </g>
      )}
    </g>
  );
};

export const CarRear: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color?: string;
  brake?: boolean;
  label?: string;
}> = ({ x, y, scale = 1, color = '#e2e8f0', brake = false, label }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Shadow */}
    <ellipse cx="0" cy="24" rx="34" ry="7" fill="#0f172a" opacity="0.32" />
    {/* Wheels */}
    <rect x="-27" y="13" width="11" height="12" rx="3" fill="#0f172a" />
    <rect x="16" y="13" width="11" height="12" rx="3" fill="#0f172a" />
    {/* Body */}
    <rect x="-32" y="-4" width="64" height="22" rx="6" fill={color} stroke="#334155" strokeWidth="1.5" />
    {/* Cabin */}
    <path d="M-24 -4 L-17 -20 L17 -20 L24 -4 Z" fill={color} stroke="#334155" strokeWidth="1.5" />
    {/* Rear glass */}
    <path d="M-19 -5 L-14 -17 L14 -17 L19 -5 Z" fill="#334155" />
    {/* Tail lights */}
    <rect x="-29" y="0" width="12" height="6" rx="2" fill={brake ? '#ff2a2a' : '#dc2626'} />
    <rect x="17" y="0" width="12" height="6" rx="2" fill={brake ? '#ff2a2a' : '#dc2626'} />
    {brake && (
      <>
        <circle cx="-23" cy="3" r="9" fill="#ef4444" opacity="0.35" />
        <circle cx="23" cy="3" r="9" fill="#ef4444" opacity="0.35" />
      </>
    )}
    {/* Plate */}
    <rect x="-10" y="6" width="20" height="7" rx="1.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="0.8" />
    {label && (
      <g transform="translate(0, -30)">
        <rect x="-24" y="-8" width="48" height="16" rx="8" fill="#1e293b" />
        <text x="0" y="3.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">
          {label}
        </text>
      </g>
    )}
  </g>
);

export const SchoolBusRear: React.FC<{ x: number; y: number; scale?: number; waving?: boolean; lightsOn?: boolean }> = ({
  x,
  y,
  scale = 1,
  waving = false,
  lightsOn = true,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="38" rx="46" ry="9" fill="#0f172a" opacity="0.3" />
    <rect x="-36" y="24" width="13" height="14" rx="3" fill="#0f172a" />
    <rect x="23" y="24" width="13" height="14" rx="3" fill="#0f172a" />
    <rect x="-42" y="-36" width="84" height="64" rx="9" fill="#facc15" stroke="#a16207" strokeWidth="2" />
    <rect x="-34" y="-26" width="68" height="26" rx="4" fill="#334155" />
    {/* Flashing amber roof lights */}
    <circle cx="-28" cy="-31" r="4.5" fill={lightsOn ? '#f97316' : '#ca8a04'} />
    <circle cx="28" cy="-31" r="4.5" fill={lightsOn ? '#f97316' : '#ca8a04'} />
    {lightsOn && (
      <>
        <circle cx="-28" cy="-31" r="9" fill="#fb923c" opacity="0.4" />
        <circle cx="28" cy="-31" r="9" fill="#fb923c" opacity="0.4" />
      </>
    )}
    <rect x="-28" y="4" width="56" height="14" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
    <text x="0" y="14.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#854d0e">어린이보호차</text>
    {/* Brake lights */}
    <rect x="-38" y="14" width="10" height="8" rx="2" fill="#ef4444" />
    <rect x="28" y="14" width="10" height="8" rx="2" fill="#ef4444" />
    {waving && (
      <g transform="translate(-44, -10)">
        <path d="M2 0 L-16 -10" stroke="#fed7aa" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="-18" cy="-12" r="4" fill="#fed7aa" />
        <rect x="-66" y="-28" width="52" height="17" rx="8" fill="#1e293b" />
        <text x="-40" y="-16" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fde047">손짓 신호</text>
      </g>
    )}
  </g>
);

export const PedestrianIcon: React.FC<{
  x: number;
  y: number;
  scale?: number;
  shirt?: string;
  label?: string;
}> = ({ x, y, scale = 1, shirt = '#2563eb', label }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="24" rx="9" ry="3" fill="#0f172a" opacity="0.25" />
    <circle cx="0" cy="-14" r="6" fill="#fed7aa" stroke="#1e293b" strokeWidth="1.2" />
    <rect x="-6" y="-7" width="12" height="16" rx="4" fill={shirt} />
    <path d="M-3 9 L-6 23 M3 9 L7 23" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
    {label && (
      <g transform="translate(0, -32)">
        <circle cx="0" cy="0" r="11" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
        <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffffff">
          {label}
        </text>
      </g>
    )}
  </g>
);

export const CyclistIcon: React.FC<{ x: number; y: number; scale?: number; withDog?: boolean }> = ({
  x,
  y,
  scale = 1,
  withDog = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <circle cx="-12" cy="14" r="9" fill="none" stroke="#1e293b" strokeWidth="2.8" />
    <circle cx="12" cy="14" r="9" fill="none" stroke="#1e293b" strokeWidth="2.8" />
    <path d="M-12 14 L0 2 L12 14 M0 2 L-3 -6" stroke="#3b82f6" strokeWidth="2.8" fill="none" />
    <circle cx="-2" cy="-14" r="5.5" fill="#fed7aa" stroke="#1e293b" strokeWidth="1.2" />
    <path d="M-2 -8 L0 3 L8 11" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round" fill="none" />
    {withDog && (
      <g transform="translate(-34, 14)">
        <line x1="22" y1="-16" x2="6" y2="-2" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="3 2" />
        <ellipse cx="0" cy="2" rx="9" ry="5" fill="#b45309" />
        <circle cx="-8" cy="-2" r="4" fill="#b45309" />
        <path d="M-5 6 L-6 12 M4 6 L5 12" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    )}
  </g>
);

export const InfoBanner: React.FC<{ text: string; tone?: 'dark' | 'red' | 'blue' | 'amber' }> = ({
  text,
  tone = 'dark',
}) => {
  const bg =
    tone === 'red' ? '#dc2626' : tone === 'blue' ? '#1d4ed8' : tone === 'amber' ? '#d97706' : '#0f172a';
  return (
    <g transform="translate(12, 12)">
      <rect x="0" y="0" width={Math.min(456, text.length * 9.5 + 22)} height="24" rx="12" fill={bg} opacity="0.88" />
      <text x="11" y="15.5" fontSize="11.5" fontWeight="800" fill="#ffffff">
        {text}
      </text>
    </g>
  );
};

export const MirrorInset: React.FC<{
  x?: number;
  y?: number;
  title: string;
  children: React.ReactNode;
}> = ({ x = 352, y = 198, title, children }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x="0" y="0" width="116" height="88" rx="14" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3.5" />
    <clipPath id={`clip-${x}-${y}`}>
      <rect x="3" y="3" width="110" height="82" rx="11" />
    </clipPath>
    <g clipPath={`url(#clip-${x}-${y})`}>{children}</g>
    <rect x="6" y="6" width="104" height="17" rx="8" fill="#0f172a" opacity="0.82" />
    <text x="58" y="17.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde047">
      {title}
    </text>
  </g>
);

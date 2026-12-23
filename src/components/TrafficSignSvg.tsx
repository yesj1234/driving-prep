import React from 'react';

interface Props {
  id: string;
  size?: number;
}

const RED = '#DC2626';
const YELLOW = '#FACC15';
const BLUE = '#005BAC';
const DARK = '#111827';
const ROAD = '#4B5563';

// Standard Korean Warning Triangle wrapper
const WarnTri: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <path
      d="M50 8 L93 84 Q96 89 90 89 L10 89 Q4 89 7 84 Z"
      fill={YELLOW}
      stroke={RED}
      strokeWidth="8"
      strokeLinejoin="round"
    />
    {children}
  </>
);

// Standard Korean Regulatory Circle wrapper
const RegCircle: React.FC<{ fill?: string; children: React.ReactNode }> = ({ fill = '#FFFFFF', children }) => (
  <>
    <circle cx="50" cy="50" r="42" fill={fill} stroke={RED} strokeWidth="9" />
    {children}
  </>
);

// Standard Korean Mandatory Blue Circle
const BlueCircle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <circle cx="50" cy="50" r="44" fill={BLUE} />
    <circle cx="50" cy="50" r="40" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.3" />
    {children}
  </>
);

// Standard Korean Mandatory Blue Square
const BlueSquare: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <rect x="8" y="8" width="84" height="84" rx="12" fill={BLUE} />
    <rect x="12" y="12" width="76" height="76" rx="9" fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.45" />
    {children}
  </>
);

// Road Pavement Marking dark asphalt tile
const RoadTile: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <rect x="8" y="8" width="84" height="84" rx="14" fill={ROAD} />
    {children}
  </>
);

export const TrafficSignSvg: React.FC<Props> = ({ id, size = 76 }) => {
  const renderInner = () => {
    switch (id) {
      // ==================== WARNING ====================
      case 'railroad':
        return (
          <WarnTri>
            <g stroke={DARK} strokeWidth="4" strokeLinecap="round">
              <line x1="28" y1="62" x2="72" y2="62" />
              <line x1="28" y1="73" x2="72" y2="73" />
              <line x1="34" y1="54" x2="34" y2="80" />
              <line x1="44" y1="54" x2="44" y2="80" />
              <line x1="56" y1="54" x2="56" y2="80" />
              <line x1="66" y1="54" x2="66" y2="80" />
            </g>
          </WarnTri>
        );
      case 'uphill':
        return (
          <WarnTri>
            <polygon points="22,80 78,80 78,52" fill={DARK} />
            <text x="48" y="54" textAnchor="middle" fontSize="14" fontWeight="900" fill={DARK} transform="rotate(-24 48 54)">
              10%
            </text>
          </WarnTri>
        );
      case 'downhill':
        return (
          <WarnTri>
            <polygon points="22,80 78,80 22,52" fill={DARK} />
            <text x="53" y="54" textAnchor="middle" fontSize="14" fontWeight="900" fill={DARK} transform="rotate(24 53 54)">
              10%
            </text>
          </WarnTri>
        );
      case 'two-way-warn':
        return (
          <WarnTri>
            <g fill={DARK}>
              {/* Up arrow left */}
              <rect x="37" y="50" width="6" height="26" rx="1.5" />
              <polygon points="40,38 30,52 50,52" />
              {/* Down arrow right */}
              <rect x="57" y="42" width="6" height="26" rx="1.5" />
              <polygon points="60,80 50,66 70,66" />
            </g>
          </WarnTri>
        );
      case 'falling-rocks':
        return (
          <WarnTri>
            <polygon points="56,34 78,80 56,80" fill={DARK} />
            <circle cx="48" cy="52" r="4" fill={DARK} />
            <circle cx="42" cy="64" r="5" fill={DARK} />
            <circle cx="49" cy="74" r="4.5" fill={DARK} />
            <circle cx="33" cy="76" r="3.5" fill={DARK} />
          </WarnTri>
        );
      case 'riverbank':
        return (
          <WarnTri>
            {/* Quay wall */}
            <polygon points="22,68 48,68 48,80 22,80" fill={DARK} />
            {/* Falling car */}
            <g transform="translate(52,55) rotate(24)">
              <rect x="-13" y="-6" width="26" height="10" rx="3" fill={DARK} />
              <polygon points="-8,-6 -4,-13 7,-13 10,-6" fill={DARK} />
              <circle cx="-7" cy="5" r="3.5" fill={DARK} />
              <circle cx="7" cy="5" r="3.5" fill={DARK} />
            </g>
            {/* Water waves */}
            <path d="M46 77 Q52 72 58 77 T70 77 T80 77" fill="none" stroke={DARK} strokeWidth="3.5" strokeLinecap="round" />
          </WarnTri>
        );
      case 'crosswind':
        return (
          <WarnTri>
            <line x1="34" y1="36" x2="34" y2="80" stroke={DARK} strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="36,42 74,48 72,58 36,56" fill={RED} stroke={DARK} strokeWidth="2.5" />
            <line x1="48" y1="44" x2="47" y2="57" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="60" y1="46" x2="59" y2="57" stroke="#FFFFFF" strokeWidth="4" />
          </WarnTri>
        );
      case 'slippery':
        return (
          <WarnTri>
            <rect x="37" y="40" width="26" height="14" rx="4" fill={DARK} />
            <circle cx="42" cy="55" r="3.5" fill={DARK} />
            <circle cx="58" cy="55" r="3.5" fill={DARK} />
            <path d="M40 60 C34 66, 48 70, 40 80" fill="none" stroke={DARK} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M60 60 C54 66, 68 70, 60 80" fill="none" stroke={DARK} strokeWidth="3.5" strokeLinecap="round" />
          </WarnTri>
        );
      case 'roundabout-warn':
        return (
          <WarnTri>
            <circle cx="50" cy="61" r="15" fill="none" stroke={DARK} strokeWidth="4.5" strokeDasharray="18 11" />
            <polygon points="50,41 44,50 56,50" fill={DARK} transform="rotate(-70 50 46)" />
            <polygon points="65,67 59,75 71,75" fill={DARK} transform="rotate(40 65 71)" />
            <polygon points="35,67 29,75 41,75" fill={DARK} transform="rotate(165 35 71)" />
          </WarnTri>
        );
      case 'narrow':
        return (
          <WarnTri>
            <path d="M36 80 L36 62 L43 52 L43 38" fill="none" stroke={DARK} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M64 80 L64 62 L57 52 L57 38" fill="none" stroke={DARK} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          </WarnTri>
        );
      case 'children-warn':
        return (
          <WarnTri>
            <circle cx="42" cy="48" r="5" fill={DARK} />
            <path d="M42 54 L42 68 M35 60 L50 59 M42 68 L36 79 M42 68 L48 79" stroke={DARK} strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="59" cy="52" r="4.5" fill={DARK} />
            <path d="M59 57 L59 69 M50 59 L66 62 M59 69 L54 79 M59 69 L65 79" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
          </WarnTri>
        );
      case 'crossroad':
        return (
          <WarnTri>
            <rect x="45.5" y="40" width="9" height="38" rx="2" fill={DARK} />
            <rect x="31" y="54.5" width="38" height="9" rx="2" fill={DARK} />
          </WarnTri>
        );
      case 'right-curve':
        return (
          <WarnTri>
            <path d="M42 79 L42 58 Q42 48 54 48 L62 48" fill="none" stroke={DARK} strokeWidth="7" strokeLinecap="round" />
            <polygon points="71,48 58,39 58,57" fill={DARK} />
          </WarnTri>
        );
      case 'construction':
        return (
          <WarnTri>
            <circle cx="52" cy="44" r="5" fill={DARK} />
            <path d="M51 50 L45 64 L54 78 M45 64 L39 78 M50 55 L63 66" stroke={DARK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <polygon points="56,79 74,79 65,67" fill={DARK} />
          </WarnTri>
        );

      // ==================== REGULATORY ====================
      case 'no-entry':
        return (
          <>
            <circle cx="50" cy="50" r="44" fill={RED} />
            <rect x="18" y="41" width="64" height="18" rx="4" fill="#FFFFFF" />
          </>
        );
      case 'no-passage':
        return <RegCircle>{null}</RegCircle>;
      case 'no-stopping':
        return (
          <RegCircle fill={BLUE}>
            <line x1="21" y1="21" x2="79" y2="79" stroke={RED} strokeWidth="9" />
            <line x1="79" y1="21" x2="21" y2="79" stroke={RED} strokeWidth="9" />
          </RegCircle>
        );
      case 'no-parking':
        return (
          <RegCircle fill={BLUE}>
            <line x1="21" y1="21" x2="79" y2="79" stroke={RED} strokeWidth="9" />
          </RegCircle>
        );
      case 'stop':
        return (
          <>
            <polygon
              points="31,8 69,8 92,31 92,69 69,92 31,92 8,69 8,31"
              fill={RED}
              stroke="#FFFFFF"
              strokeWidth="4"
            />
            <polygon
              points="32,12 68,12 88,32 88,68 68,88 32,88 12,68 12,32"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <text x="50" y="47" textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">정지</text>
            <text x="50" y="70" textAnchor="middle" fontSize="17" fontWeight="900" fill="#FFFFFF" letterSpacing="1">STOP</text>
          </>
        );
      case 'yield':
        return (
          <>
            <path
              d="M10 14 L90 14 Q95 14 92 20 L53 89 Q50 94 47 89 L8 20 Q5 14 10 14 Z"
              fill="#FFFFFF"
              stroke={RED}
              strokeWidth="9"
              strokeLinejoin="round"
            />
            <text x="50" y="42" textAnchor="middle" fontSize="18" fontWeight="900" fill={DARK}>양보</text>
            <text x="50" y="59" textAnchor="middle" fontSize="12" fontWeight="800" fill={DARK}>YIELD</text>
          </>
        );
      case 'slow':
        return (
          <>
            <path
              d="M10 14 L90 14 Q95 14 92 20 L53 89 Q50 94 47 89 L8 20 Q5 14 10 14 Z"
              fill="#FFFFFF"
              stroke={RED}
              strokeWidth="9"
              strokeLinejoin="round"
            />
            <text x="50" y="41" textAnchor="middle" fontSize="15" fontWeight="900" fill={RED}>천천히</text>
            <text x="50" y="58" textAnchor="middle" fontSize="12" fontWeight="900" fill={RED}>SLOW</text>
          </>
        );
      case 'speed-max':
        return (
          <RegCircle>
            <text x="50" y="63" textAnchor="middle" fontSize="38" fontWeight="900" fill={DARK}>50</text>
          </RegCircle>
        );
      case 'speed-min':
        return (
          <RegCircle>
            <text x="50" y="61" textAnchor="middle" fontSize="36" fontWeight="900" fill={BLUE}>30</text>
            <line x1="28" y1="70" x2="72" y2="70" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />
          </RegCircle>
        );
      case 'no-overtaking':
        return (
          <RegCircle>
            {/* Red car left */}
            <rect x="22" y="44" width="22" height="16" rx="4" fill={RED} />
            <rect x="25" y="37" width="16" height="9" rx="3" fill={RED} />
            {/* Black car right */}
            <rect x="54" y="44" width="22" height="16" rx="4" fill={DARK} />
            <rect x="57" y="37" width="16" height="9" rx="3" fill={DARK} />
            <line x1="22" y1="22" x2="78" y2="78" stroke={RED} strokeWidth="7.5" />
          </RegCircle>
        );
      case 'no-uturn':
        return (
          <RegCircle>
            <path d="M62 72 L62 42 A12 12 0 0 0 38 42 L38 58" fill="none" stroke={DARK} strokeWidth="7" strokeLinecap="round" />
            <polygon points="38,70 29,56 47,56" fill={DARK} />
            <line x1="22" y1="22" x2="78" y2="78" stroke={RED} strokeWidth="7.5" />
          </RegCircle>
        );
      case 'no-right-turn':
        return (
          <RegCircle>
            <path d="M38 72 L38 44 Q38 36 48 36 L60 36" fill="none" stroke={DARK} strokeWidth="7" strokeLinecap="round" />
            <polygon points="72,36 57,27 57,45" fill={DARK} />
            <line x1="22" y1="22" x2="78" y2="78" stroke={RED} strokeWidth="7.5" />
          </RegCircle>
        );
      case 'weight-limit':
        return (
          <RegCircle>
            <text x="46" y="62" textAnchor="middle" fontSize="29" fontWeight="900" fill={DARK}>5.5</text>
            <text x="74" y="48" textAnchor="middle" fontSize="15" fontWeight="900" fill={DARK}>t</text>
          </RegCircle>
        );
      case 'height-limit':
        return (
          <RegCircle>
            <polygon points="50,24 41,14 59,14" fill={DARK} />
            <polygon points="50,76 41,86 59,86" fill={DARK} />
            <text x="50" y="59" textAnchor="middle" fontSize="24" fontWeight="900" fill={DARK}>3.5m</text>
          </RegCircle>
        );

      // ==================== MANDATORY ====================
      case 'priority-road':
        return (
          <>
            <polygon points="50,6 94,50 50,94 6,50" fill="#FFFFFF" stroke={DARK} strokeWidth="3.5" />
            <polygon points="50,16 84,50 50,84 16,50" fill="#92400E" />
            <text x="50" y="47" textAnchor="middle" fontSize="18" fontWeight="900" fill="#FFFFFF">우</text>
            <text x="50" y="69" textAnchor="middle" fontSize="18" fontWeight="900" fill="#FFFFFF">선</text>
          </>
        );
      case 'one-way':
        return (
          <BlueSquare>
            <rect x="44" y="42" width="12" height="36" rx="2" fill="#FFFFFF" />
            <polygon points="50,20 30,45 70,45" fill="#FFFFFF" />
          </BlueSquare>
        );
      case 'unprotected-left':
        return (
          <BlueSquare>
            <path d="M62 60 L62 40 Q62 32 52 32 L38 32" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
            <polygon points="24,32 40,22 40,42" fill="#FFFFFF" />
            <text x="50" y="81" textAnchor="middle" fontSize="17" fontWeight="900" fill="#FFFFFF">비보호</text>
          </BlueSquare>
        );
      case 'roundabout-dir':
        return (
          <BlueCircle>
            <circle cx="50" cy="50" r="22" fill="none" stroke="#FFFFFF" strokeWidth="6.5" strokeDasharray="28 16" />
            <polygon points="50,21 41,34 59,34" fill="#FFFFFF" transform="rotate(-78 50 28)" />
            <polygon points="73,61 64,74 82,74" fill="#FFFFFF" transform="rotate(42 73 67)" />
            <polygon points="27,61 18,74 36,74" fill="#FFFFFF" transform="rotate(162 27 67)" />
          </BlueCircle>
        );
      case 'crosswalk-dir':
        return (
          <BlueSquare>
            <polygon points="50,19 81,76 19,76" fill="#FFFFFF" />
            <circle cx="50" cy="40" r="5" fill={DARK} />
            <path d="M50 46 L50 59 M43 52 L57 52 M50 59 L44 69 M50 59 L56 69" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
            <line x1="28" y1="72" x2="72" y2="72" stroke={DARK} strokeWidth="3.5" strokeDasharray="6 4" />
          </BlueSquare>
        );
      case 'bus-lane':
        return (
          <BlueSquare>
            <rect x="27" y="20" width="46" height="36" rx="6" fill="#FFFFFF" />
            <rect x="32" y="25" width="36" height="16" rx="2" fill={BLUE} />
            <circle cx="35" cy="49" r="3.5" fill={BLUE} />
            <circle cx="65" cy="49" r="3.5" fill={BLUE} />
            <text x="50" y="79" textAnchor="middle" fontSize="18" fontWeight="900" fill="#FFFFFF">전용</text>
          </BlueSquare>
        );
      case 'bike-only':
        return (
          <BlueCircle>
            <circle cx="32" cy="58" r="11" fill="none" stroke="#FFFFFF" strokeWidth="4.5" />
            <circle cx="68" cy="58" r="11" fill="none" stroke="#FFFFFF" strokeWidth="4.5" />
            <path d="M32 58 L46 42 L61 42 L68 58 M46 42 L50 58 L68 58 M42 36 L50 36 M59 35 L65 35" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </BlueCircle>
        );
      case 'uturn-allowed':
        return (
          <BlueSquare>
            <path d="M62 74 L62 40 A12 12 0 0 0 38 40 L38 56" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
            <polygon points="38,71 27,54 49,54" fill="#FFFFFF" />
          </BlueSquare>
        );
      case 'school-zone-dir':
        return (
          <BlueSquare>
            <circle cx="41" cy="33" r="5.5" fill="#FFFFFF" />
            <path d="M41 40 L41 55 M33 46 L50 45 M41 55 L35 66 M41 55 L47 66" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="59" cy="37" r="5" fill="#FFFFFF" />
            <path d="M59 43 L59 56 M50 45 L67 48 M59 56 L54 66 M59 56 L65 66" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            <text x="50" y="83" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#FFFFFF">어린이보호</text>
          </BlueSquare>
        );
      case 'straight-only':
        return (
          <BlueCircle>
            <rect x="44" y="42" width="12" height="36" rx="2" fill="#FFFFFF" />
            <polygon points="50,18 30,45 70,45" fill="#FFFFFF" />
          </BlueCircle>
        );

      // ==================== PAVEMENT & AUX ====================
      case 'pavement-crosswalk-ahead':
        return (
          <RoadTile>
            <polygon points="50,18 68,50 50,82 32,50" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinejoin="round" />
            <line x1="20" y1="14" x2="20" y2="86" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.4" />
            <line x1="80" y1="14" x2="80" y2="86" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.4" />
          </RoadTile>
        );
      case 'pavement-safety-zone':
        return (
          <RoadTile>
            <polygon points="50,15 74,82 26,82" fill="none" stroke={YELLOW} strokeWidth="5" strokeLinejoin="round" />
            <line x1="42" y1="40" x2="58" y2="40" stroke={YELLOW} strokeWidth="4.5" />
            <line x1="36" y1="54" x2="64" y2="54" stroke={YELLOW} strokeWidth="4.5" />
            <line x1="31" y1="68" x2="69" y2="68" stroke={YELLOW} strokeWidth="4.5" />
          </RoadTile>
        );
      case 'pavement-no-stop-box':
        return (
          <RoadTile>
            <rect x="20" y="20" width="60" height="60" fill="none" stroke="#FFFFFF" strokeWidth="4.5" />
            <line x1="20" y1="20" x2="80" y2="80" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="80" y1="20" x2="20" y2="80" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="50" y1="20" x2="20" y2="50" stroke="#FFFFFF" strokeWidth="3.5" />
            <line x1="80" y1="50" x2="50" y2="80" stroke="#FFFFFF" strokeWidth="3.5" />
          </RoadTile>
        );
      case 'pavement-curb-yellow':
        return (
          <RoadTile>
            {/* Dashed yellow left */}
            <line x1="32" y1="16" x2="32" y2="84" stroke={YELLOW} strokeWidth="6" strokeDasharray="12 8" />
            {/* Double solid yellow right */}
            <line x1="62" y1="16" x2="62" y2="84" stroke={YELLOW} strokeWidth="5" />
            <line x1="72" y1="16" x2="72" y2="84" stroke={YELLOW} strokeWidth="5" />
          </RoadTile>
        );
      case 'pavement-raised-crosswalk':
        return (
          <RoadTile>
            <rect x="18" y="34" width="64" height="32" fill="none" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="24" y="38" width="9" height="24" fill="#FFFFFF" />
            <rect x="39" y="38" width="9" height="24" fill="#FFFFFF" />
            <rect x="54" y="38" width="9" height="24" fill="#FFFFFF" />
            <rect x="69" y="38" width="9" height="24" fill="#FFFFFF" />
            <polygon points="34,26 42,20 42,30" fill={YELLOW} transform="rotate(90 38 25)" />
            <polygon points="62,26 70,20 70,30" fill={YELLOW} transform="rotate(90 66 25)" />
          </RoadTile>
        );
      case 'tow-zone':
        return (
          <>
            <rect x="10" y="16" width="80" height="68" rx="10" fill="#FFFFFF" stroke={DARK} strokeWidth="4" />
            <text x="50" y="38" textAnchor="middle" fontSize="16" fontWeight="900" fill={DARK}>견인지역</text>
            {/* Tow truck */}
            <rect x="24" y="54" width="22" height="14" rx="3" fill={DARK} />
            <path d="M46 62 L58 48 L66 56" fill="none" stroke={RED} strokeWidth="3.5" strokeLinecap="round" />
            <rect x="56" y="56" width="20" height="11" rx="2.5" fill={DARK} transform="rotate(-14 66 61)" />
            <circle cx="30" cy="71" r="4" fill={DARK} />
            <circle cx="42" cy="71" r="4" fill={DARK} />
            <circle cx="71" cy="71" r="4" fill={DARK} />
          </>
        );
      default:
        return <BlueCircle>{null}</BlueCircle>;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={id}
      style={{ display: 'block', flexShrink: 0 }}
    >
      {renderInner()}
    </svg>
  );
};

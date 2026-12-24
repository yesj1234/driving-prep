import React from 'react';

const RED = '#DC2626';
const YELLOW = '#FACC15';
const DARK = '#111827';
const NAVY = '#1E3A5F';

const WarnTri: React.FC<{ tx?: number; ty?: number; scale?: number; children: React.ReactNode }> = ({
  tx = 0,
  ty = 0,
  scale = 1,
  children,
}) => (
  <g transform={`translate(${tx}, ${ty}) scale(${scale})`}>
    <path
      d="M50 8 L93 84 Q96 89 90 89 L10 89 Q4 89 7 84 Z"
      fill={YELLOW}
      stroke={RED}
      strokeWidth="8"
      strokeLinejoin="round"
    />
    {children}
  </g>
);

export const QUESTION_SIGN_KEYS = new Set([
  'test1:36',
  'test1:37',
  'test1:38',
  'test1:39',
  'test2:36',
  'test2:37',
  'test2:38',
  'test2:39',
  'test3:35',
  'test3:36',
  'test3:37',
  'test3:38',
  'test3:39',
  'test4:36',
  'test4:37',
  'test4:38',
  'test4:39',
]);

export const QuestionSignSvg: React.FC<{ qKey: string }> = ({ qKey }) => {
  switch (qKey) {
    // test1 Q36: 횡단보도 주의표지
    case 'test1:36':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="횡단보도 주의표지">
          <WarnTri tx={10} ty={6}>
            <circle cx="51" cy="39" r="5" fill={DARK} />
            <path
              d="M50 45 L47 59 M40 52 L57 49 M47 59 L40 71 M47 59 L55 71"
              stroke={DARK}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <line x1="25" y1="78" x2="75" y2="78" stroke={DARK} strokeWidth="5" strokeDasharray="8 5" />
          </WarnTri>
        </svg>
      );

    // test1 Q37: 어린이보호 주의표지
    case 'test1:37':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="어린이보호 주의표지">
          <WarnTri tx={10} ty={6}>
            <circle cx="42" cy="46" r="5.2" fill={DARK} />
            <path d="M42 52 L42 68 M34 59 L50 58 M42 68 L36 80 M42 68 L48 80" stroke={DARK} strokeWidth="4.6" strokeLinecap="round" />
            <circle cx="59" cy="51" r="4.6" fill={DARK} />
            <path d="M59 56 L59 69 M50 58 L67 61 M59 69 L54 80 M59 69 L65 80" stroke={DARK} strokeWidth="4.2" strokeLinecap="round" />
          </WarnTri>
        </svg>
      );

    // test1 Q38: 과속방지턱 주의표지
    case 'test1:38':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="과속방지턱 주의표지">
          <WarnTri tx={10} ty={6}>
            <path d="M22 78 L34 78 Q50 46 66 78 L78 78 Z" fill={DARK} />
          </WarnTri>
        </svg>
      );

    // test1 Q39: 우측방향통행 주의표지
    case 'test1:39':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="우측방향통행 주의표지">
          <WarnTri tx={10} ty={6}>
            {/* Obstacle on upper-left */}
            <path d="M36 45 L46 45 L46 54 Q46 61 41 61 Q36 61 36 54 Z" fill={DARK} />
            {/* Curving right-up arrow */}
            <path d="M47 79 Q47 68 54 62 Q58 58 58 51" fill="none" stroke={DARK} strokeWidth="7" strokeLinecap="round" />
            <polygon points="58,39 48,54 68,54" fill={DARK} />
          </WarnTri>
        </svg>
      );

    // test2 Q36: 좌합류 도로 주의표지
    case 'test2:36':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="좌합류 도로 주의표지">
          <WarnTri tx={10} ty={6}>
            <rect x="52" y="37" width="8.5" height="43" rx="2" fill={DARK} />
            <path d="M36 77 L54 54" stroke={DARK} strokeWidth="7.5" strokeLinecap="round" />
          </WarnTri>
        </svg>
      );

    // test2 Q37: 횡풍 + 야생동물보호 주의표지 2개
    case 'test2:37':
      return (
        <svg viewBox="0 0 230 112" width="240" height="118" role="img" aria-label="횡풍 및 야생동물보호 주의표지">
          <WarnTri tx={8} ty={6}>
            <line x1="33" y1="45" x2="33" y2="79" stroke={DARK} strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="35,48 73,53 71,62 35,61" fill={DARK} />
            <line x1="46" y1="49" x2="45" y2="61" stroke={YELLOW} strokeWidth="3.5" />
            <line x1="57" y1="51" x2="56" y2="61.5" stroke={YELLOW} strokeWidth="3.5" />
          </WarnTri>
          <WarnTri tx={122} ty={6}>
            {/* Leaping deer silhouette */}
            <path
              d="M32 62 C36 56 44 55 56 58 L66 58 L71 73 L66 74 L61 65 L47 65 L39 75 L35 73 L41 64 Z"
              fill={DARK}
            />
            <circle cx="38" cy="54" r="4.5" fill={DARK} />
            <path d="M37 50 L33 43 M39 50 L41 44" stroke={DARK} strokeWidth="2.5" strokeLinecap="round" />
          </WarnTri>
        </svg>
      );

    // test2 Q38: 낙석도로 + '100m 앞 부터' 보조표지
    case 'test2:38':
      return (
        <svg viewBox="0 0 140 156" width="175" height="195" role="img" aria-label="낙석도로 100m 앞 부터">
          <WarnTri tx={20} ty={4}>
            <polygon points="56,34 78,80 56,80" fill={DARK} />
            <circle cx="48" cy="51" r="4.2" fill={DARK} />
            <circle cx="42" cy="63" r="4.8" fill={DARK} />
            <circle cx="48" cy="74" r="4.5" fill={DARK} />
            <circle cx="33" cy="76" r="3.6" fill={DARK} />
          </WarnTri>
          <rect x="16" y="106" width="108" height="40" rx="6" fill="#FFFFFF" stroke={DARK} strokeWidth="3.5" />
          <text x="70" y="132" textAnchor="middle" fontSize="15" fontWeight="900" fill={DARK}>
            100m 앞 부터
          </text>
        </svg>
      );

    // test2 Q39: 중앙분리대 시작 + '속도를줄이시오' 보조표지
    case 'test2:39':
      return (
        <svg viewBox="0 0 140 156" width="175" height="195" role="img" aria-label="중앙분리대 시작 속도를줄이시오">
          <WarnTri tx={20} ty={4}>
            {/* Left up arrow */}
            <path d="M38 78 L38 56 Q38 48 45 45" fill="none" stroke={DARK} strokeWidth="5.5" strokeLinecap="round" />
            <polygon points="48,38 38,47 50,51" fill={DARK} />
            {/* Right down arrow */}
            <path d="M62 46 L62 68" stroke={DARK} strokeWidth="5.5" strokeLinecap="round" />
            <polygon points="62,79 54,66 70,66" fill={DARK} />
            {/* Median island at bottom */}
            <path d="M46 80 L46 66 Q50 58 54 66 L54 80 Z" fill={DARK} />
          </WarnTri>
          <rect x="16" y="106" width="108" height="40" rx="6" fill="#FFFFFF" stroke={DARK} strokeWidth="3.5" />
          <text x="70" y="132" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={DARK}>
            속도를줄이시오
          </text>
        </svg>
      );

    // test3 Q35: 우측차로 없어짐
    case 'test3:35':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="우측차로 없어짐 주의표지">
          <WarnTri tx={10} ty={6}>
            <line x1="41" y1="38" x2="41" y2="80" stroke={DARK} strokeWidth="6" strokeLinecap="round" />
            <path d="M63 80 L63 63 L54 53 L54 38" fill="none" stroke={DARK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </WarnTri>
        </svg>
      );

    // test3 Q36: 중앙분리대 시작
    case 'test3:36':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="중앙분리대 시작 주의표지">
          <WarnTri tx={10} ty={6}>
            <path d="M38 78 L38 56 Q38 48 45 45" fill="none" stroke={DARK} strokeWidth="5.5" strokeLinecap="round" />
            <polygon points="48,38 38,47 50,51" fill={DARK} />
            <path d="M62 46 L62 68" stroke={DARK} strokeWidth="5.5" strokeLinecap="round" />
            <polygon points="62,79 54,66 70,66" fill={DARK} />
            <path d="M46 80 L46 66 Q50 58 54 66 L54 80 Z" fill={DARK} />
          </WarnTri>
        </svg>
      );

    // test3 Q37: 노면이 고르지 못함
    case 'test3:37':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="노면이 고르지 못함 주의표지">
          <WarnTri tx={10} ty={6}>
            <path d="M22 79 L28 79 Q38 53 48 74 Q50 77 52 74 Q62 53 72 79 L78 79 Z" fill={DARK} />
          </WarnTri>
        </svg>
      );

    // test3 Q38: 자전거 주의표지
    case 'test3:38':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="자전거 주의표지">
          <WarnTri tx={10} ty={6}>
            <circle cx="35" cy="70" r="9.5" fill="none" stroke={DARK} strokeWidth="4" />
            <circle cx="65" cy="70" r="9.5" fill="none" stroke={DARK} strokeWidth="4" />
            <path
              d="M35 70 L46 56 L58 56 L65 70 M46 56 L50 70 L65 70 M42 51 L49 51 M56 50 L62 50"
              fill="none"
              stroke={DARK}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </WarnTri>
        </svg>
      );

    // test3 Q39: 도로명판 (강남대로 1→699)
    case 'test3:39':
      return (
        <svg viewBox="0 0 320 100" width="290" height="92" role="img" aria-label="강남대로 1→699 도로명판">
          <path d="M12 12 L272 12 L308 50 L272 88 L12 88 Q6 88 6 82 L6 18 Q6 12 12 12 Z" fill={NAVY} stroke="#FFFFFF" strokeWidth="3" />
          <path d="M16 18 L269 18 L300 50 L269 82 L16 82 Z" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.85" />
          <text x="28" y="51" fontSize="29" fontWeight="900" fill="#FFFFFF" letterSpacing="1">
            강남대로
          </text>
          <text x="29" y="73" fontSize="15" fontWeight="700" fill="#E2E8F0">
            Gangnam-daero
          </text>
          <text x="225" y="59" textAnchor="middle" fontSize="23" fontWeight="900" fill="#FFFFFF">
            1→699
          </text>
        </svg>
      );

    // test4 Q36: 오르막 경사 10%
    case 'test4:36':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="오르막 경사 10% 주의표지">
          <WarnTri tx={10} ty={6}>
            <polygon points="22,80 78,80 78,52" fill={DARK} />
            <text x="48" y="54" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={DARK} transform="rotate(-24 48 54)">
              10%
            </text>
          </WarnTri>
        </svg>
      );

    // test4 Q37: 철길건널목
    case 'test4:37':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="철길건널목 주의표지">
          <WarnTri tx={10} ty={6}>
            <g stroke={DARK} strokeWidth="4.2" strokeLinecap="round">
              <line x1="27" y1="61" x2="73" y2="61" />
              <line x1="27" y1="73" x2="73" y2="73" />
              <line x1="34" y1="53" x2="34" y2="80" />
              <line x1="44" y1="53" x2="44" y2="80" />
              <line x1="56" y1="53" x2="56" y2="80" />
              <line x1="66" y1="53" x2="66" y2="80" />
            </g>
          </WarnTri>
        </svg>
      );

    // test4 Q38: 우선도로 주의표지
    case 'test4:38':
      return (
        <svg viewBox="0 0 120 110" width="170" height="156" role="img" aria-label="우선도로 주의표지">
          <WarnTri tx={10} ty={6}>
            <path d="M50 32 L58 42 L58 80 L42 80 L42 42 Z" fill={DARK} />
            <rect x="33" y="54" width="34" height="11" rx="1.5" fill={DARK} />
            <text x="50" y="53" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#FFFFFF">우</text>
            <text x="50" y="76" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#FFFFFF">선</text>
          </WarnTri>
        </svg>
      );

    // test4 Q39: A(낙석도로) & B(비행기) 비교
    case 'test4:39':
      return (
        <svg viewBox="0 0 240 132" width="260" height="143" role="img" aria-label="A 낙석도로 표지와 B 비행기 표지">
          <WarnTri tx={10} ty={4}>
            <polygon points="56,34 78,80 56,80" fill={DARK} />
            <circle cx="48" cy="51" r="4.2" fill={DARK} />
            <circle cx="42" cy="63" r="4.8" fill={DARK} />
            <circle cx="48" cy="74" r="4.5" fill={DARK} />
            <circle cx="33" cy="76" r="3.6" fill={DARK} />
          </WarnTri>
          <text x="60" y="122" textAnchor="middle" fontSize="18" fontWeight="900" fill={DARK}>A</text>

          <WarnTri tx={130} ty={4}>
            {/* Airplane silhouette */}
            <path
              d="M27 63 L42 60 L53 45 L59 45 L54 60 L68 59 L73 53 L77 53 L74 62 L77 71 L73 71 L68 65 L54 64 L59 77 L53 77 L42 65 Z"
              fill={DARK}
            />
          </WarnTri>
          <text x="180" y="122" textAnchor="middle" fontSize="18" fontWeight="900" fill={DARK}>B</text>
        </svg>
      );

    default:
      return null;
  }
};

import React from 'react';

export interface CourseStage {
  num: number;
  label: string;
  penalty: string;
  tip: string;
}

export const COURSE_STAGES: CourseStage[] = [
  {
    num: 1,
    label: '운전장치 조작 & 출발',
    penalty: '각 -5점',
    tip: '엔진 시동 후 지시에 따라 기어·전조등(상향/하향)·방향지시등·와이퍼 중 2개 조작! 출발 시 좌측 방향지시등 필수.',
  },
  {
    num: 2,
    label: '돌발상황 급정지 (전구간)',
    penalty: '-10점',
    tip: '어느 구간에서든 "돌발!" 신호와 동시에 2초 내 정지 → 3초 내 비상등 점등 → 출발 시 비상등 소등!',
  },
  {
    num: 3,
    label: '경사로 정지 및 출발',
    penalty: '-10점',
    tip: '정지구역 내 3초 이상 완전 정지 후 출발! 뒤로 50cm 이상 밀리면 감점, 1m 이상 밀리면 실격.',
  },
  {
    num: 4,
    label: '신호교차로 통과',
    penalty: '-5점 / 신호위반 실격',
    tip: '정지선 침범·적색신호 진입은 즉시 실격! 교차로 내 20초 이상 정차 시 -5점.',
  },
  {
    num: 5,
    label: '직각주차 (T자 코스)',
    penalty: '-10점 (2분 초과/검지선)',
    tip: '확인선 접촉 후 주차브레이크(사이드) 꼭 채우기! 검지선 밟을 때마다 -10점, 2분 초과 시마다 -10점.',
  },
  {
    num: 6,
    label: '좌회전 교차로',
    penalty: '-5점 / 차로이탈 -15점',
    tip: '좌회전 전 좌측 방향지시등 점등! 바퀴가 중앙선·차선에 닿으면 -15점.',
  },
  {
    num: 7,
    label: '가속구간 (20km/h 이상)',
    penalty: '-10점',
    tip: '표지판(20) 통과 후 시속 20km 이상 가속했다가 끝 지점 전 다시 20km 이하로 감속! 도착 시 우측 방향지시등.',
  },
];

interface Props {
  selectedStage: number;
  onSelectStage: (num: number) => void;
}

export const FunctionalCourseSvg: React.FC<Props> = ({ selectedStage, onSelectStage }) => {
  const isSel = (n: number) => selectedStage === n;

  return (
    <svg
      viewBox="0 0 420 340"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 14, background: '#eef4ea' }}
      role="img"
      aria-label="장내 기능시험 코스 배치도"
    >
      {/* Grass / Field Background */}
      <rect width="420" height="340" rx="14" fill="#d9ead3" />

      {/* Road Base Network */}
      {/* Top Acceleration Road */}
      <rect x="30" y="24" width="360" height="34" rx="8" fill="#64748b" />
      {/* Bottom Start + Hill Road */}
      <rect x="30" y="276" width="360" height="36" rx="8" fill="#64748b" />
      {/* Left vertical road (Arrival) */}
      <rect x="30" y="24" width="36" height="288" rx="8" fill="#64748b" />
      {/* Right vertical road */}
      <rect x="354" y="24" width="36" height="288" rx="8" fill="#64748b" />
      {/* Middle horizontal intersection road */}
      <rect x="30" y="182" width="360" height="34" fill="#64748b" />
      {/* Center vertical spine */}
      <rect x="206" y="24" width="34" height="288" fill="#64748b" />

      {/* T-Parking Pocket (Stage 5) */}
      <rect x="104" y="88" width="108" height="30" rx="4" fill="#64748b" />
      <rect x="132" y="114" width="32" height="72" rx="4" fill="#64748b" />
      <rect x="104" y="88" width="28" height="30" rx="4" fill="#475569" stroke="#facc15" strokeWidth="2" strokeDasharray="4 3" />

      {/* Lane center markings */}
      <line x1="66" y1="41" x2="354" y2="41" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.7" />
      <line x1="66" y1="199" x2="354" y2="199" stroke="#facc15" strokeWidth="1.8" opacity="0.85" />
      <line x1="223" y1="58" x2="223" y2="276" stroke="#facc15" strokeWidth="1.8" opacity="0.85" />

      {/* Direction Arrows (Red flow) */}
      <g fill="none" stroke="#f87171" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Start -> Hill -> Right up */}
        <path d="M125 294 L372 294 L372 206" />
        {/* Middle right -> left */}
        <path d="M362 199 L230 199" />
        {/* Center up -> T-parking */}
        <path d="M223 190 L223 103 L148 103 L148 156" />
        {/* Top acceleration right -> left -> Arrival down */}
        <path d="M362 41 L48 41 L48 215" />
      </g>

      {/* Start / Finish Badges */}
      <rect x="74" y="254" width="44" height="18" rx="5" fill="#1e293b" />
      <text x="96" y="266.5" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">출발</text>

      <rect x="16" y="220" width="44" height="18" rx="5" fill="#dc2626" />
      <text x="38" y="232.5" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">도착</text>

      {/* Speed 20 signs for Acceleration Zone */}
      <g>
        <circle cx="130" cy="18" r="11" fill="#ffffff" stroke="#dc2626" strokeWidth="3" />
        <text x="130" y="21.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#111827">20</text>
        <circle cx="306" cy="18" r="11" fill="#ffffff" stroke="#dc2626" strokeWidth="3" />
        <text x="306" y="21.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#111827">20</text>
      </g>

      {/* Traffic light indicator at center intersection */}
      <rect x="248" y="168" width="32" height="11" rx="5" fill="#1e293b" />
      <circle cx="256" cy="173.5" r="3" fill="#ef4444" />
      <circle cx="264" cy="173.5" r="3" fill="#facc15" />
      <circle cx="272" cy="173.5" r="3" fill="#22c55e" />

      {/* Interactive Stage Buttons (1 to 7) */}
      {[
        { num: 1, x: 145, y: 294, text: '① 운전장치 조작', w: 96 },
        { num: 2, x: 300, y: 120, text: '② 돌발(전구간)', w: 92 },
        { num: 3, x: 282, y: 294, text: '③ 경사로', w: 66 },
        { num: 4, x: 223, y: 150, text: '④ 교차로', w: 62 },
        { num: 5, x: 145, y: 74, text: '⑤ 직각주차(T)', w: 86 },
        { num: 6, x: 223, y: 230, text: '⑥ 좌회전', w: 62 },
        { num: 7, x: 218, y: 41, text: '⑦ 가속구간', w: 76 },
      ].map((pt) => {
        const active = isSel(pt.num);
        return (
          <g
            key={pt.num}
            onClick={() => onSelectStage(pt.num)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x={pt.x - pt.w / 2}
              y={pt.y - 13}
              width={pt.w}
              height="26"
              rx="13"
              fill={active ? '#3182f6' : '#0f172a'}
              stroke={active ? '#ffffff' : 'rgba(255,255,255,0.45)'}
              strokeWidth={active ? '2.5' : '1.2'}
            />
            <text
              x={pt.x}
              y={pt.y + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#ffffff"
            >
              {pt.text}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

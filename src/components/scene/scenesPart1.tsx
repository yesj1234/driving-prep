import React from 'react';
import {
  CarRear,
  CityHorizon,
  CrosswalkStripes,
  InfoBanner,
  PedestrianIcon,
  RoadTrapezoid,
  SceneCanvas,
  SchoolBusRear,
  TrafficSignal,
} from './scenePrimitives';

export function renderScenePart1(qKey: string): React.ReactNode | null {
  switch (qKey) {
    // test1 Q28: 가변차로 가로형 이색등(적색 X / 녹색 ↓) + 중앙 황색 점선 + 횡단보도 + 우측 주차 + 차도 보행자
    case 'test1:28':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={155} topRight={325} bottomLeft={18} bottomRight={462} />
          {/* Overhead gantry */}
          <line x1="65" y1="86" x2="415" y2="86" stroke="#475569" strokeWidth="5" />
          <line x1="65" y1="86" x2="65" y2="160" stroke="#475569" strokeWidth="5" />
          <line x1="415" y1="86" x2="415" y2="160" stroke="#475569" strokeWidth="5" />
          {/* Reversible lane 2-lamp boxes */}
          {[
            { x: 175, kind: 'x' },
            { x: 245, kind: 'down' },
            { x: 315, kind: 'down' },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x}, 86)`}>
              <rect x="-24" y="-13" width="48" height="26" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
              {b.kind === 'x' ? (
                <text x="-10" y="6" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ef4444">✕</text>
              ) : (
                <text x="10" y="6" textAnchor="middle" fontSize="18" fontWeight="900" fill="#22c55e">↓</text>
              )}
              <circle cx={b.kind === 'x' ? 11 : -11} cy="0" r="6" fill="#334155" />
            </g>
          ))}
          {/* Center YELLOW DASHED line */}
          <line x1="205" y1="148" x2="145" y2="300" stroke="#facc15" strokeWidth="5" strokeDasharray="14 10" />
          {/* Lane line */}
          <line x1="275" y1="148" x2="330" y2="300" stroke="#ffffff" strokeWidth="3" strokeDasharray="12 10" />
          <CrosswalkStripes y={232} height={26} left={65} right={405} count={8} />
          {/* Parked cars on right */}
          <CarRear x={378} y={196} scale={0.62} color="#94a3b8" label="주차차량" />
          <CarRear x={410} y={248} scale={0.78} color="#cbd5e1" />
          {/* Pedestrian on roadway edge */}
          <PedestrianIcon x={346} y={222} scale={0.95} shirt="#ef4444" />
          <InfoBanner text="가변차로(적색X·녹색↓) · 중앙 황색 점선 · 우측 주차" tone="blue" />
        </SceneCanvas>
      );

    // test1 Q29: 편도 5차로 도로, 1·2차로 좌회전, 우측 보도
    case 'test1:29':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={120} topRight={340} bottomLeft={10} bottomRight={420} />
          {/* Right sidewalk */}
          <polygon points="340,148 480,148 480,300 420,300" fill="#e2e8f0" />
          <line x1="340" y1="148" x2="420" y2="300" stroke="#facc15" strokeWidth="4" />
          {/* 5 lane dividers */}
          {[
            [164, 92],
            [208, 174],
            [252, 256],
            [296, 338],
          ].map(([tx, bx], i) => (
            <line key={i} x1={tx} y1="148" x2={bx} y2="300" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="12 9" />
          ))}
          {/* Overhead green+left signal */}
          <line x1="80" y1="84" x2="360" y2="84" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={180} y={84} lights={['off', 'off', 'left', 'green']} />
          <TrafficSignal x={295} y={84} lights={['off', 'off', 'off', 'green']} />
          {/* Lane labels & arrows */}
          {[
            { x: 66, t: '1차로 ↰' },
            { x: 145, t: '2차로 ↰' },
            { x: 224, t: '3차로 ↑' },
            { x: 304, t: '4차로 ↑' },
            { x: 378, t: '5차로 ↑↱' },
          ].map((l, i) => (
            <g key={i} transform={`translate(${l.x}, 272)`}>
              <rect x="-32" y="-12" width="64" height="22" rx="6" fill="#0f172a" opacity="0.78" />
              <text x="0" y="3" textAnchor="middle" fontSize="11" fontWeight="800" fill={i < 2 ? '#fde047' : '#ffffff'}>
                {l.t}
              </text>
            </g>
          ))}
          <PedestrianIcon x={448} y={228} scale={0.95} shirt="#0ea5e9" />
          <InfoBanner text="편도 5차로 (1·2차로 좌회전) · 우측 보도" />
        </SceneCanvas>
      );

    // test1 Q30: 시내 편도 1차로 사거리, 전방 10m 좌/우 상가 지하주차장 입구
    case 'test1:30':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={180} topRight={300} bottomLeft={72} bottomRight={408} />
          {/* Left & Right Underground Parking Entrances */}
          <g>
            <polygon points="24,185 112,185 92,248 10,248" fill="#1e293b" stroke="#facc15" strokeWidth="2.5" />
            <text x="58" y="218" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fde047">좌측 P 입구</text>
            <polygon points="368,185 456,185 470,248 388,248" fill="#1e293b" stroke="#facc15" strokeWidth="2.5" />
            <text x="422" y="218" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fde047">우측 P 입구</text>
          </g>
          {/* Yellow center line */}
          <line x1="240" y1="148" x2="240" y2="300" stroke="#facc15" strokeWidth="4.5" />
          {/* Speed 30 sign */}
          <g transform="translate(362, 128)">
            <line x1="0" y1="16" x2="0" y2="54" stroke="#475569" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="18" fill="#ffffff" stroke="#dc2626" strokeWidth="4.5" />
            <text x="0" y="6" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111827">30</text>
          </g>
          <CrosswalkStripes y={168} height={16} left={168} right={312} count={6} />
          <InfoBanner text="편도 1차로 시내도로 · 전방 10m 좌/우 지하주차장 입구" tone="blue" />
        </SceneCanvas>
      );

    // test1 Q31: 교차로 모퉁이 정차 중인 어린이통학버스(운전자 손짓) + 반대편 화물차
    case 'test1:31':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={160} topRight={320} bottomLeft={30} bottomRight={450} />
          <line x1="240" y1="148" x2="240" y2="300" stroke="#facc15" strokeWidth="4" />
          <CrosswalkStripes y={232} height={24} left={78} right={402} count={8} />
          {/* Opposite truck */}
          <g transform="translate(178, 178)">
            <rect x="-24" y="-26" width="48" height="38" rx="4" fill="#f1f5f9" stroke="#475569" strokeWidth="2" />
            <rect x="-20" y="4" width="40" height="12" rx="2" fill="#334155" />
            <text x="0" y="-8" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#334155">반대편 화물차</text>
          </g>
          {/* Pedestrian peeking behind truck */}
          <PedestrianIcon x={144} y={182} scale={0.75} shirt="#ef4444" />
          {/* Children's school bus stopped at corner with driver waving */}
          <SchoolBusRear x={312} y={194} scale={0.95} waving={true} lightsOn={true} />
          <InfoBanner text="교차로 모퉁이 어린이통학버스 정차 · 운전자 손짓" tone="amber" />
        </SceneCanvas>
      );

    // test2 Q26: 사거리 적색 점멸 신호 + 어린이보호/최고속도30/횡단보도 표지 + 우측 주차차량
    case 'test2:26':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={168} topRight={312} bottomLeft={35} bottomRight={445} />
          <line x1="240" y1="148" x2="240" y2="300" stroke="#facc15" strokeWidth="4" />
          <CrosswalkStripes y={225} height={22} left={90} right={390} count={7} />
          {/* Flashing Red Signal */}
          <line x1="160" y1="84" x2="360" y2="84" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={252} y={84} lights={['red-blink', 'off', 'off']} label="적색 점멸" />
          {/* Signs on right pole: 30 limit + children warning + crosswalk */}
          <g transform="translate(388, 102)">
            <line x1="0" y1="0" x2="0" y2="95" stroke="#475569" strokeWidth="4" />
            <circle cx="0" cy="-4" r="16" fill="#ffffff" stroke="#dc2626" strokeWidth="4" />
            <text x="0" y="1" textAnchor="middle" fontSize="13" fontWeight="900" fill="#111827">30</text>
            <polygon points="0,18 18,46 -18,46" fill="#facc15" stroke="#dc2626" strokeWidth="3.5" />
            <text x="0" y="42" textAnchor="middle" fontSize="9" fontWeight="900" fill="#111827">어린이</text>
          </g>
          {/* Parked cars on right */}
          <CarRear x={365} y={248} scale={0.82} color="#cbd5e1" label="주차차량" />
          <InfoBanner text="사거리 적색 점멸(일시정지!) · 30km 제한 · 우측 주차" tone="red" />
        </SceneCanvas>
      );

    // test2 Q27: 도로 좌측 적색 신호등 + 정지선 + 횡단보도 보행자 통행 중
    case 'test2:27':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={160} topRight={320} bottomLeft={28} bottomRight={452} />
          <line x1="240" y1="148" x2="240" y2="300" stroke="#ffffff" strokeWidth="3" strokeDasharray="12 10" />
          {/* Stop line */}
          <line x1="65" y1="264" x2="415" y2="264" stroke="#ffffff" strokeWidth="7" />
          <CrosswalkStripes y={214} height={32} left={78} right={402} count={8} />
          {/* Left-mounted red traffic light */}
          <line x1="64" y1="78" x2="178" y2="78" stroke="#475569" strokeWidth="5" />
          <line x1="64" y1="78" x2="64" y2="195" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={135} y={78} lights={['red', 'off', 'off']} label="좌측 적색신호" />
          {/* Pedestrians crossing */}
          <PedestrianIcon x={182} y={214} scale={1.0} shirt="#10b981" />
          <PedestrianIcon x={265} y={216} scale={1.0} shirt="#f59e0b" />
          <InfoBanner text="도로 좌측 적색신호 · 횡단보도 보행자 통행 중 · 정지선 준수" tone="red" />
        </SceneCanvas>
      );

    // test2 Q28: 교차로 전방 적색신호 + 보행신호 녹색 + 횡단보도 보행자
    case 'test2:28':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={155} topRight={325} bottomLeft={25} bottomRight={455} />
          <line x1="72" y1="266" x2="408" y2="266" stroke="#ffffff" strokeWidth="7" />
          <CrosswalkStripes y={216} height={32} left={76} right={404} count={8} />
          {/* Red vehicle signal */}
          <line x1="120" y1="78" x2="380" y2="78" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={240} y={78} lights={['red', 'off', 'off', 'off']} label="차량 적색" />
          {/* Green pedestrian signal on right */}
          <g transform="translate(410, 140)">
            <line x1="0" y1="18" x2="0" y2="78" stroke="#475569" strokeWidth="4" />
            <rect x="-12" y="-18" width="24" height="40" rx="5" fill="#1e293b" />
            <circle cx="0" cy="-6" r="6" fill="#334155" />
            <circle cx="0" cy="11" r="7" fill="#22c55e" />
            <text x="0" y="34" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803d">보행 녹색</text>
          </g>
          <PedestrianIcon x={210} y={216} scale={1.0} shirt="#3b82f6" />
          <PedestrianIcon x={295} y={218} scale={0.95} shirt="#ec4899" />
          <InfoBanner text="차량 적색신호 · 보행자 녹색신호(횡단 중) · 일시정지 후 우회전" tone="red" />
        </SceneCanvas>
      );

    // test2 Q29: 주택가 이면도로 보행자 + 양쪽 주정차 차량
    case 'test2:29':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={175} topRight={305} bottomLeft={40} bottomRight={440} />
          {/* Parked cars left and right */}
          <CarRear x={120} y={216} scale={0.78} color="#94a3b8" label="주차차량" />
          <CarRear x={360} y={232} scale={0.86} color="#cbd5e1" label="주차차량" />
          {/* Pedestrians walking in alley */}
          <PedestrianIcon x={225} y={208} scale={0.95} shirt="#f97316" />
          <PedestrianIcon x={286} y={222} scale={1.0} shirt="#2563eb" />
          <InfoBanner text="주택가 이면도로 · 주정차 차량 사이 보행자 주의" tone="amber" />
        </SceneCanvas>
      );

    // test2 Q30: 편도 4차로, 전방 녹색+좌회전, 우회전 전용차로(백색실선), 우회전 삼색등 적색!
    case 'test2:30':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={140} topRight={340} bottomLeft={15} bottomRight={465} />
          {/* Solid white lane line before right-turn lane */}
          <line x1="288" y1="148" x2="345" y2="300" stroke="#ffffff" strokeWidth="5" />
          <line x1="215" y1="148" x2="180" y2="300" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="12 8" />
          <CrosswalkStripes y={230} height={24} left={65} right={420} count={8} />
          {/* Main signal: green + left */}
          <line x1="80" y1="78" x2="410" y2="78" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={205} y={78} lights={['off', 'off', 'left', 'green']} label="전방 직진·좌회전" />
          {/* Right-turn 3-light signal: RED! */}
          <TrafficSignal x={372} y={118} lights={['red', 'off', 'off']} label="우회전 삼색등 적색!" />
          {/* Right-turn arrow on lane 4 */}
          <g transform="translate(396, 274)">
            <rect x="-42" y="-12" width="84" height="22" rx="6" fill="#0f172a" opacity="0.82" />
            <text x="0" y="3" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde047">4차로 우회전 ↱</text>
          </g>
          <InfoBanner text="우회전 삼색등 적색 → 정지 필수! (백색실선 차로변경 금지)" tone="red" />
        </SceneCanvas>
      );

    // test2 Q34: 아파트(APT) 단지 주차장 입구 접근 중 + 보행자 B 횡단 중
    case 'test2:34':
      return (
        <SceneCanvas>
          <CityHorizon />
          {/* APT Gate arch */}
          <rect x="130" y="88" width="220" height="28" rx="6" fill="#1e3a8a" />
          <text x="240" y="107" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">APT 주차장 입구</text>
          <rect x="138" y="116" width="14" height="58" fill="#475569" />
          <rect x="328" y="116" width="14" height="58" fill="#475569" />
          <RoadTrapezoid topLeft={152} topRight={328} bottomLeft={55} bottomRight={425} horizonY={164} />
          <CrosswalkStripes y={222} height={24} left={95} right={385} count={7} />
          {/* Pedestrian B crossing */}
          <PedestrianIcon x={270} y={214} scale={1.15} shirt="#2563eb" label="B" />
          {/* Arrow showing B walking left across path */}
          <path d="M250 220 L205 220" stroke="#ef4444" strokeWidth="3.5" strokeDasharray="6 4" />
          <polygon points="196,220 208,214 208,226" fill="#ef4444" />
          <InfoBanner text="아파트(APT) 단지 주차장 입구 · 보행자 B 횡단 중" tone="amber" />
        </SceneCanvas>
      );

    // test2 Q35: ㅓ 교차로, 1차로 유턴/좌회전 대기, 좌회전 신호로 변경 + 흰색 점선 유턴구역
    case 'test2:35':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={155} topRight={325} bottomLeft={20} bottomRight={460} />
          {/* Yellow center line turning into WHITE DASHED U-turn zone */}
          <line x1="210" y1="148" x2="180" y2="210" stroke="#facc15" strokeWidth="4.5" />
          <line x1="180" y1="210" x2="145" y2="295" stroke="#ffffff" strokeWidth="5.5" strokeDasharray="10 8" />
          {/* U-turn arrow arc */}
          <path d="M196 274 L196 244 A22 14 0 0 0 152 244 L152 262" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="152,272 144,258 160,258" fill="#38bdf8" />
          {/* Overhead left-turn signal */}
          <line x1="100" y1="78" x2="380" y2="78" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={240} y={78} lights={['red', 'off', 'left', 'off']} label="좌회전 신호" />
          {/* U-turn sign */}
          <g transform="translate(132, 92)">
            <rect x="-24" y="-14" width="48" height="32" rx="5" fill="#005bac" />
            <text x="0" y="6" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">유턴(좌회전시)</text>
          </g>
          {/* Opposing car */}
          <CarRear x={135} y={175} scale={0.55} color="#ef4444" label="반대편 차" />
          <InfoBanner text="1차로 유턴 대기 · 흰색 점선 유턴구역 · 좌회전 신호" tone="blue" />
        </SceneCanvas>
      );

    // test3 Q26: 우측 자동차전용도로 파랑 지시표지 + 편도 4차로 + 녹색신호 + 우측 황색복선
    case 'test3:26':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={140} topRight={340} bottomLeft={18} bottomRight={462} />
          {/* Double solid yellow curb on right */}
          <line x1="336" y1="148" x2="452" y2="300" stroke="#facc15" strokeWidth="3.5" />
          <line x1="342" y1="148" x2="460" y2="300" stroke="#facc15" strokeWidth="3.5" />
          <line x1="210" y1="148" x2="165" y2="300" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="12 9" />
          <line x1="275" y1="148" x2="310" y2="300" stroke="#ffffff" strokeWidth="3.5" />
          {/* Green overhead signal */}
          <line x1="80" y1="78" x2="380" y2="78" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={225} y={78} lights={['off', 'off', 'off', 'green']} label="녹색 등화" />
          {/* Blue Motorway (자동차전용도로) sign on right */}
          <g transform="translate(388, 118)">
            <line x1="0" y1="22" x2="0" y2="72" stroke="#475569" strokeWidth="4" />
            <circle cx="0" cy="0" r="24" fill="#005bac" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="-12" y="-5" width="24" height="10" rx="3" fill="#ffffff" />
            <rect x="-8" y="-12" width="16" height="8" rx="2" fill="#ffffff" />
            <text x="0" y="34" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#005bac">자동차전용도로</text>
          </g>
          <InfoBanner text="우측 자동차전용도로(지시표지) · 녹색신호 · 황색복선(주정차금지)" tone="blue" />
        </SceneCanvas>
      );

    // test3 Q27: 편도 1차로 좌로 굽은 내리막 + 우측 아파트 진출입로 + 신호없는 삼거리
    case 'test3:27':
      return (
        <SceneCanvas>
          <CityHorizon />
          {/* Curved road bending left downhill */}
          <path d="M55 300 Q120 205 150 148 L275 148 Q275 205 425 300 Z" fill="url(#asphaltGrad)" />
          <path d="M240 300 Q218 215 212 148" fill="none" stroke="#facc15" strokeWidth="4.5" />
          {/* Right apartment entrance */}
          <polygon points="325,198 468,198 468,254 378,254" fill="#475569" />
          <rect x="372" y="156" width="96" height="36" rx="6" fill="#64748b" />
          <text x="420" y="178" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff">우측 아파트 입구</text>
          <CarRear x={392} y={222} scale={0.62} color="#fde047" label="진출 차량?" />
          <InfoBanner text="좌로 굽은 내리막 · 우측 아파트 진출입로 · 신호없는 삼거리" tone="amber" />
        </SceneCanvas>
      );

    // test3 Q28: 중앙선 없는 우로 굽은 오르막 + 좌측 골목길 + 도로반사경
    case 'test3:28':
      return (
        <SceneCanvas>
          <CityHorizon />
          {/* Narrow uphill road curving right (NO center line) */}
          <path d="M75 300 Q175 210 235 148 L350 148 Q330 215 415 300 Z" fill="url(#asphaltGrad)" />
          {/* Left alley */}
          <polygon points="10,206 146,206 112,256 10,256" fill="#475569" />
          <CarRear x={76} y={226} scale={0.65} color="#ef4444" label="골목 차량" />
          {/* Convex Road Mirror (도로반사경) */}
          <g transform="translate(362, 134)">
            <line x1="0" y1="22" x2="0" y2="85" stroke="#475569" strokeWidth="4" />
            <circle cx="0" cy="0" r="22" fill="#e0f2fe" stroke="#f97316" strokeWidth="5" />
            <path d="M-9 -6 Q0 -14 10 -4" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <rect x="-34" y="25" width="68" height="16" rx="8" fill="#0f172a" />
            <text x="0" y="36" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde047">도로반사경</text>
          </g>
          <PedestrianIcon x={398} y={248} scale={0.9} shirt="#2563eb" />
          <InfoBanner text="중앙선 없는 우로 굽은 오르막 · 좌측 골목길 · 도로반사경" tone="amber" />
        </SceneCanvas>
      );

    default:
      return null;
  }
}

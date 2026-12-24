import React from 'react';
import {
  CarRear,
  CityHorizon,
  CrosswalkStripes,
  CyclistIcon,
  InfoBanner,
  MirrorInset,
  PedestrianIcon,
  RoadTrapezoid,
  SceneCanvas,
  SchoolBusRear,
  TrafficSignal,
} from './scenePrimitives';

export function renderScenePart2(qKey: string): React.ReactNode | null {
  switch (qKey) {
    // test3 Q29: 전방 적색등화 + 좌측 어린이보호구역 해제 표지 + 1차로 유턴/좌회전 + 3차로 직진/우회전 + 우측 황색실선
    case 'test3:29':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={150} topRight={330} bottomLeft={22} bottomRight={458} />
          <line x1="212" y1="148" x2="165" y2="300" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="12 9" />
          <line x1="272" y1="148" x2="315" y2="300" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="12 9" />
          {/* Yellow solid right curb */}
          <line x1="330" y1="148" x2="458" y2="300" stroke="#facc15" strokeWidth="5" />
          <line x1="60" y1="258" x2="420" y2="258" stroke="#ffffff" strokeWidth="6" />
          {/* Overhead red signal */}
          <line x1="90" y1="78" x2="390" y2="78" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={240} y={78} lights={['red', 'off', 'off', 'off']} label="적색 등화" />
          {/* Left School Zone END sign */}
          <g transform="translate(88, 130)">
            <line x1="0" y1="24" x2="0" y2="72" stroke="#475569" strokeWidth="3.5" />
            <rect x="-26" y="-22" width="52" height="44" rx="5" fill="#facc15" stroke="#1e293b" strokeWidth="2" />
            <text x="0" y="-4" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#111827">어린이보호</text>
            <text x="0" y="13" textAnchor="middle" fontSize="10" fontWeight="900" fill="#dc2626">해 제</text>
          </g>
          <CarRear x={358} y={224} scale={0.78} color="#cbd5e1" label="3차로 대기" />
          <InfoBanner text="전방 적색신호 · 좌측 어린이보호구역 해제 · 우측 황색실선" tone="red" />
        </SceneCanvas>
      );

    // test3 Q30: 전방 황색점멸 + 우측 지하차도 + 농기계 + 보행자
    case 'test3:30':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={155} topRight={310} bottomLeft={25} bottomRight={425} />
          <line x1="232" y1="148" x2="225" y2="300" stroke="#facc15" strokeWidth="4" />
          {/* Right underpass entrance */}
          <polygon points="325,180 468,180 468,265 375,265" fill="#1e293b" stroke="#94a3b8" strokeWidth="3" />
          <text x="415" y="218" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#fde047">우측 지하차도</text>
          <text x="415" y="236" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">진입차량 주의!</text>
          {/* Flashing yellow signal */}
          <line x1="110" y1="78" x2="360" y2="78" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={235} y={78} lights={['off', 'yellow-blink', 'off']} label="황색 점멸" />
          {/* Farm tractor ahead */}
          <g transform="translate(274, 210)">
            <rect x="-18" y="-14" width="36" height="22" rx="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
            <circle cx="-12" cy="12" r="8" fill="#1e293b" />
            <circle cx="12" cy="12" r="8" fill="#1e293b" />
            <text x="0" y="-20" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">농기계</text>
          </g>
          <PedestrianIcon x={112} y={232} scale={0.9} shirt="#10b981" />
          <InfoBanner text="황색점멸 신호 · 우측 지하차도 진입차량 · 보행자 주의" tone="amber" />
        </SceneCanvas>
      );

    // test3 Q32: +형 교차로 5차로(우회전), 우회전 삼색등 적색! + 오른쪽 횡단보도 보행자
    case 'test3:32':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={120} topRight={340} bottomLeft={10} bottomRight={425} />
          <polygon points="340,148 480,148 480,300 425,300" fill="#e2e8f0" />
          <line x1="280" y1="148" x2="320" y2="300" stroke="#ffffff" strokeWidth="4" />
          <CrosswalkStripes y={226} height={24} left={55} right={405} count={8} />
          {/* Right-turn 3-light signal RED */}
          <line x1="150" y1="80" x2="415" y2="80" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={215} y={80} lights={['off', 'off', 'off', 'green']} label="직진 신호" />
          <TrafficSignal x={375} y={115} lights={['red', 'off', 'off']} label="우회전 삼색등 적색!" />
          {/* Right corner crosswalk pedestrian */}
          <PedestrianIcon x={445} y={218} scale={1.0} shirt="#ef4444" />
          <g transform="translate(370, 274)">
            <rect x="-46" y="-12" width="92" height="22" rx="6" fill="#0f172a" opacity="0.82" />
            <text x="0" y="3" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde047">5차로 우회전 ↱</text>
          </g>
          <InfoBanner text="우회전 삼색신호 적색 → 보행자 없어도 무조건 정지!" tone="red" />
        </SceneCanvas>
      );

    // test3 Q33: 2차로 어린이통학버스(35km/h, 황색점멸등+제동등 켜짐, 방향지시등 꺼짐) + 3차로 전동킥보드
    case 'test3:33':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={140} topRight={340} bottomLeft={15} bottomRight={465} />
          <line x1="205" y1="148" x2="155" y2="300" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="12 8" />
          <line x1="275" y1="148" x2="325" y2="300" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="12 8" />
          {/* Yellow Korean children's school bus in lane 2 */}
          <SchoolBusRear x={240} y={200} scale={1.1} lightsOn={true} />
          {/* E-scooter in lane 3 */}
          <g transform="translate(385, 224)">
            <circle cx="-10" cy="18" r="5" fill="#1e293b" />
            <circle cx="10" cy="18" r="5" fill="#1e293b" />
            <line x1="-10" y1="18" x2="10" y2="18" stroke="#0f172a" strokeWidth="3.5" />
            <line x1="8" y1="18" x2="6" y2="-10" stroke="#0f172a" strokeWidth="3" />
            <circle cx="-2" cy="-16" r="5.5" fill="#fed7aa" stroke="#1e293b" strokeWidth="1.2" />
            <path d="M-2 -10 L-2 6 L-6 17 M-2 -4 L6 -6" stroke="#0ea5e9" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <rect x="-32" y="-34" width="64" height="16" rx="8" fill="#1e293b" />
            <text x="0" y="-23" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#38bdf8">전동킥보드</text>
          </g>
          <InfoBanner text="어린이통학버스 황색점멸등·제동등 켜짐 · 3차로 전동킥보드" tone="amber" />
        </SceneCanvas>
      );

    // test3 Q34: 비보호 좌회전(녹색신호), 반대편 1차로 화물차 시야 가림 + 반대편 2차로 빠른 직진차 + 좌측 보행자
    case 'test3:34':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={150} topRight={330} bottomLeft={20} bottomRight={460} />
          <line x1="240" y1="148" x2="240" y2="300" stroke="#facc15" strokeWidth="4.5" />
          <CrosswalkStripes y={232} height={24} left={65} right={415} count={8} />
          {/* 3-light GREEN + blue 비보호 sign */}
          <line x1="120" y1="78" x2="360" y2="78" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={210} y={78} lights={['off', 'off', 'green']} label="녹색 등화" />
          <g transform="translate(290, 78)">
            <rect x="-22" y="-18" width="44" height="36" rx="5" fill="#005bac" stroke="#fff" strokeWidth="2" />
            <text x="0" y="6" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#ffffff">비보호</text>
          </g>
          {/* Opposing lane 1 truck blocking sight */}
          <g transform="translate(198, 178)">
            <rect x="-26" y="-26" width="52" height="38" rx="4" fill="#f1f5f9" stroke="#334155" strokeWidth="2" />
            <text x="0" y="-4" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#334155">반대 1차로 화물차</text>
          </g>
          {/* Fast opposing lane 2 oncoming car */}
          <CarRear x={125} y={188} scale={0.68} color="#ef4444" label="직진차!" />
          {/* Pedestrian on left crosswalk */}
          <PedestrianIcon x={58} y={220} scale={0.95} shirt="#2563eb" />
          {/* Unprotected left arrow */}
          <path d="M292 276 Q282 226 175 216" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="8 6" />
          <InfoBanner text="비보호 좌회전(녹색) · 화물차 사각지대 직진차 & 좌측 보행자!" tone="blue" />
        </SceneCanvas>
      );

    // test4 Q26: 편도 2차로 도로, 가로형 삼색 적색등화 + 횡단보도 + 자전거
    case 'test4:26':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={160} topRight={320} bottomLeft={30} bottomRight={450} />
          <line x1="205" y1="148" x2="155" y2="300" stroke="#facc15" strokeWidth="4.5" />
          <line x1="265" y1="148" x2="310" y2="300" stroke="#ffffff" strokeWidth="3" strokeDasharray="12 9" />
          <line x1="150" y1="264" x2="435" y2="264" stroke="#ffffff" strokeWidth="7" />
          <CrosswalkStripes y={218} height={28} left={80} right={415} count={8} />
          {/* Horizontal 3-light RED */}
          <line x1="120" y1="78" x2="380" y2="78" stroke="#475569" strokeWidth="5" />
          <TrafficSignal x={260} y={78} lights={['red', 'off', 'off']} label="삼색등 적색" />
          <CyclistIcon x={392} y={222} scale={0.85} />
          <InfoBanner text="편도 2차로 · 삼색등 적색 · 2차로 유턴 및 횡단보도 앞 정차 금지" tone="red" />
        </SceneCanvas>
      );

    // test4 Q28: 자율주행 미장착 차량 실내 — 운전 중 휴대전화 금지 / 정차 중 허용 / 안전띠 필수
    case 'test4:28':
      return (
        <SceneCanvas skyTop="#dbeafe" skyBottom="#f8fafc">
          <CityHorizon y={138} />
          <RoadTrapezoid topLeft={175} topRight={305} bottomLeft={60} bottomRight={420} horizonY={138} />
          {/* Car Dashboard Interior Frame */}
          <path d="M0 198 Q240 174 480 198 L480 300 L0 300 Z" fill="#1e293b" />
          {/* Steering wheel */}
          <circle cx="145" cy="246" r="46" fill="none" stroke="#0f172a" strokeWidth="11" />
          <circle cx="145" cy="246" r="14" fill="#334155" />
          <line x1="103" y1="246" x2="187" y2="246" stroke="#0f172a" strokeWidth="7" />
          <line x1="145" y1="258" x2="145" y2="290" stroke="#0f172a" strokeWidth="7" />
          {/* Center navigation screen */}
          <rect x="230" y="205" width="90" height="54" rx="8" fill="#0ea5e9" stroke="#475569" strokeWidth="3" />
          <text x="275" y="236" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff">영상표시장치</text>
          {/* Smartphone icon with prohibition note */}
          <g transform="translate(378, 228)">
            <rect x="-18" y="-30" width="36" height="60" rx="6" fill="#f8fafc" stroke="#475569" strokeWidth="3" />
            <rect x="-13" y="-22" width="26" height="40" rx="2" fill="#38bdf8" />
            <circle cx="0" cy="24" r="3" fill="#64748b" />
            <circle cx="0" cy="-2" r="18" fill="none" stroke="#ef4444" strokeWidth="4" />
            <line x1="-12" y1="-14" x2="12" y2="10" stroke="#ef4444" strokeWidth="4" />
          </g>
          <InfoBanner text="자율주행 미장착 차량 · 정차 중 휴대폰 OK / 전 좌석 안전띠 필수" tone="blue" />
        </SceneCanvas>
      );

    // test4 Q29: 정체 도로 + 중앙버스전용차로(파랑 차선) + 버스/승용차/이륜차/자전거/킥보드
    case 'test4:29':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={125} topRight={355} bottomLeft={12} bottomRight={468} />
          {/* Blue central bus lane */}
          <polygon points="150,148 210,148 160,300 58,300" fill="#1d4ed8" opacity="0.52" />
          <line x1="150" y1="148" x2="58" y2="300" stroke="#38bdf8" strokeWidth="4.5" />
          <line x1="210" y1="148" x2="160" y2="300" stroke="#38bdf8" strokeWidth="4.5" />
          {/* City Bus in central bus lane */}
          <g transform="translate(135, 206)">
            <rect x="-32" y="-34" width="64" height="58" rx="7" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
            <rect x="-25" y="-25" width="50" height="22" rx="3" fill="#bfdbfe" />
            <text x="0" y="10" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#ffffff">중앙버스전용</text>
          </g>
          {/* Congested cars in lanes 2-3 */}
          <CarRear x={245} y={196} scale={0.72} color="#e2e8f0" brake={true} />
          <CarRear x={265} y={248} scale={0.86} color="#94a3b8" brake={true} label="정체차량" />
          <CarRear x={360} y={222} scale={0.78} color="#f8fafc" brake={true} />
          {/* Cyclist on rightmost edge */}
          <CyclistIcon x={430} y={246} scale={0.85} />
          <InfoBanner text="정체 도로 · 중앙버스전용차로(이륜차 진입금지 · 킥보드 1인 탑승)" tone="blue" />
        </SceneCanvas>
      );

    // test4 Q30: 눈 쌓인 주택가 오르막 골목길 + 주차 차량 + 우측 보행자
    case 'test4:30':
      return (
        <SceneCanvas skyTop="#cbd5e1" skyBottom="#f1f5f9">
          <CityHorizon snow={true} />
          <RoadTrapezoid topLeft={175} topRight={305} bottomLeft={40} bottomRight={440} snow={true} />
          {/* Snow patches on road */}
          <g fill="#ffffff" opacity="0.65">
            <ellipse cx="180" cy="240" rx="68" ry="18" />
            <ellipse cx="305" cy="268" rx="82" ry="20" />
            <ellipse cx="235" cy="188" rx="45" ry="12" />
          </g>
          {/* Snowflakes */}
          <g fill="#ffffff" opacity="0.88">
            {[45, 95, 148, 210, 268, 325, 385, 438].map((x, i) => (
              <React.Fragment key={i}>
                <circle cx={x} cy={35 + (i % 3) * 28} r="3" />
                <circle cx={x - 18} cy={88 + (i % 2) * 34} r="2.5" />
              </React.Fragment>
            ))}
          </g>
          {/* Parked car on left */}
          <CarRear x={135} y={214} scale={0.8} color="#94a3b8" label="주차차량" />
          {/* Pedestrian walking on right */}
          <PedestrianIcon x={346} y={224} scale={1.05} shirt="#ef4444" />
          <InfoBanner text="눈 쌓인 주택가 오르막 골목길 · 우측 보행자 & 주차차량 뒤 주의" tone="blue" />
        </SceneCanvas>
      );

    // test4 Q31: 어린이보호구역 'ㅏ'자형 신호 없는 교차로 + 보행자 없는 횡단보도 (무조건 일시정지!)
    case 'test4:31':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={165} topRight={315} bottomLeft={45} bottomRight={435} />
          {/* Right branch of ㅏ-intersection */}
          <polygon points="310,188 475,188 475,248 370,248" fill="#475569" />
          {/* Red school zone pavement tint */}
          <polygon points="155,165 325,165 385,295 95,295" fill="#dc2626" opacity="0.22" />
          <CrosswalkStripes y={225} height={26} left={105} right={375} count={7} />
          {/* School Zone 30 sign */}
          <g transform="translate(86, 134)">
            <line x1="0" y1="24" x2="0" y2="75" stroke="#475569" strokeWidth="4" />
            <rect x="-28" y="-22" width="56" height="48" rx="6" fill="#facc15" stroke="#1e293b" strokeWidth="2" />
            <text x="0" y="-4" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#111827">어린이보호</text>
            <circle cx="0" cy="12" r="11" fill="#fff" stroke="#dc2626" strokeWidth="2.5" />
            <text x="0" y="16" textAnchor="middle" fontSize="10" fontWeight="900" fill="#111827">30</text>
          </g>
          <text x="240" y="282" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fef08a">
            어린이보호구역 · 신호없는 횡단보도 → 일시정지!
          </text>
          <InfoBanner text="어린이보호구역 'ㅏ'자 무신호 교차로 · 보행자 없어도 일시정지!" tone="red" />
        </SceneCanvas>
      );

    // test4 Q33: 1차로 직진 교차로 접근 + 앞 택시/보행자 + 양쪽 주차 + 오른쪽 후사경 접근 승용차!
    case 'test4:33':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={145} topRight={335} bottomLeft={18} bottomRight={462} />
          <line x1="210" y1="148" x2="170" y2="300" stroke="#facc15" strokeWidth="4" />
          <line x1="270" y1="148" x2="310" y2="300" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="12 8" />
          {/* Parked cars on sides */}
          <CarRear x={115} y={196} scale={0.62} color="#94a3b8" />
          <CarRear x={378} y={196} scale={0.62} color="#cbd5e1" />
          {/* Taxi ahead in lane 1 */}
          <CarRear x={232} y={208} scale={0.8} color="#facc15" brake={true} label="1차로 택시" />
          <PedestrianIcon x={294} y={208} scale={0.85} shirt="#ef4444" />
          {/* Right Side Mirror showing approaching car! */}
          <MirrorInset x={352} y={196} title="오른쪽 후사경">
            <rect width="116" height="88" fill="#64748b" />
            <line x1="58" y1="24" x2="58" y2="88" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 4" />
            <CarRear x={62} y={58} scale={0.68} color="#3b82f6" />
          </MirrorInset>
          <InfoBanner text="1차로 앞 택시·보행자 · 오른쪽 후사경 접근 승용차 주의!" tone="amber" />
        </SceneCanvas>
      );

    // test4 Q34: 도로유지 보수(우측 라바콘) + 우→좌 진행 흰색 차 + 반대편 빨간 승용차
    case 'test4:34':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={155} topRight={325} bottomLeft={20} bottomRight={460} />
          <line x1="240" y1="148" x2="240" y2="300" stroke="#facc15" strokeWidth="4.5" />
          {/* Opposing RED car on left */}
          <CarRear x={175} y={182} scale={0.65} color="#ef4444" label="반대 빨간차" />
          {/* White car crossing right -> left */}
          <g transform="translate(305, 198)">
            <rect x="-32" y="-12" width="64" height="22" rx="6" fill="#ffffff" stroke="#334155" strokeWidth="2" />
            <circle cx="-18" cy="12" r="6" fill="#0f172a" />
            <circle cx="18" cy="12" r="6" fill="#0f172a" />
            <path d="M-38 0 L-62 0" stroke="#38bdf8" strokeWidth="3.5" />
            <polygon points="-70,0 -58,-6 -58,6" fill="#38bdf8" />
            <text x="0" y="3" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1e293b">흰색차 →좌</text>
          </g>
          {/* Construction cones on right */}
          {[226, 248, 270].map((cy, i) => (
            <g key={i} transform={`translate(${366 + i * 16}, ${cy})`}>
              <polygon points="0,-16 9,8 -9,8" fill="#f97316" stroke="#ffffff" strokeWidth="1.5" />
              <rect x="-11" y="7" width="22" height="4" rx="2" fill="#ea580c" />
            </g>
          ))}
          <InfoBanner text="우측 도로유지 보수 · 흰색차 우→좌 진입 · 반대편 빨간차 주의" tone="amber" />
        </SceneCanvas>
      );

    // test4 Q35: 도심지 이면도로 — 횡단하려는 어린이들 + 애완견과 산책 중인 자전거
    case 'test4:35':
      return (
        <SceneCanvas>
          <CityHorizon />
          <RoadTrapezoid topLeft={170} topRight={310} bottomLeft={35} bottomRight={445} />
          {/* Children on left about to cross */}
          <PedestrianIcon x={132} y={214} scale={0.82} shirt="#facc15" />
          <PedestrianIcon x={162} y={222} scale={0.78} shirt="#ec4899" />
          <path d="M178 220 L220 220" stroke="#ef4444" strokeWidth="3" strokeDasharray="5 4" />
          <polygon points="228,220 218,215 218,225" fill="#ef4444" />
          {/* Cyclist walking a dog on right */}
          <CyclistIcon x={345} y={224} scale={1.0} withDog={true} />
          <InfoBanner text="도심지 이면도로 · 횡단하려는 어린이 & 애완견 산책 자전거" tone="amber" />
        </SceneCanvas>
      );

    default:
      return null;
  }
}

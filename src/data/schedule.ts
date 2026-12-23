export const ACADEMY_INFO = {
  name: '서울광명자동차운전전문학원',
  course: '2종 자동',
  phone: '02-894-6000',
  website: 'https://www.sgcar.co.kr',
  hoursWeekday: '평일 09:00 ~ 21:00',
  hoursWeekend: '토·일·공휴일 09:00 ~ 17:00',
  examShuttle: '강서운전면허시험장 무료셔틀 · 월~금 오전 09:00 학원 출발',
  rules: [
    {
      title: '입·퇴실 처리 필수!',
      severity: 'critical' as const,
      detail: '매 교육 시 입·퇴실 처리를 누락하면 교육 불인정 → 보충교육비(시간당 69,300원) 발생',
    },
    {
      title: '예약 취소는 48시간 전 전화만 가능',
      severity: 'warning' as const,
      detail: '영업일 기준 예약시간 48시간 전 전화 통지 필수 (지각·불참 시 비용 발생, 전화 예약은 불가 / 방문 예약만 가능)',
    },
    {
      title: '유효기간 3개월 (기능 합격 6개월)',
      severity: 'info' as const,
      detail: '과정별 교육 시작일로부터 3개월 내 이수, 기능시험은 6개월 이내 합격 필요',
    },
    {
      title: '기능시험 접수 조건',
      severity: 'info' as const,
      detail: '학과 의무교육 3시간 + 기능교육 4시간 + 학과(필기) 합격원서 제출 후 접수 (월~금 13:00 / 토 15:30 학원 자체시험)',
    },
  ],
  fees: [
    { step: '학과(필기)시험', detail: '신체검사 6,000원 + 인지대(응시료) 10,000원', total: '16,000원' },
    { step: '장내기능 검정', detail: '검정료 57,200원 + 연습면허 제작비 4,000원', total: '61,200원' },
    { step: '도로주행 검정', detail: '검정료 57,200원 + 면허증 제작비 10,000원', total: '67,200원' },
    { step: '재응시 / 보충교육', detail: '불합격 시 3일 후 재응시 · 보충 1시간 69,300원', total: '참고' },
  ],
};

export interface ShuttleSlot {
  round: number;
  academyDepart: string;
  nangokPickup: string;
  callBefore: string;
  academyArrive: string;
  note?: string;
}

export const SHUTTLE_5 = {
  busName: '5호차',
  routeLabel: '봉천역 · 신림역 · 난곡사거리 · 구로전화국 · 독산홈플러스 방면',
  myStop: '난곡사거리 허브약국앞',
  driverPhone: '010-3475-8766',
  rule: '운행 시간 1시간 전 기사님께 전화 통화 후 탑승 필수!',
  operatingDays: '월~금요일 운행 (토요일 15:40 퇴송)',
  slots: [
    { round: 1, academyDepart: '첫차', nangokPickup: '08:26', callBefore: '07:26', academyArrive: '08:45', note: '09:00 수업용 추천!' },
    { round: 2, academyDepart: '09:00', nangokPickup: '09:26', callBefore: '08:26', academyArrive: '09:45' },
    { round: 3, academyDepart: '10:00', nangokPickup: '10:26', callBefore: '09:26', academyArrive: '10:45' },
    { round: 4, academyDepart: '11:00', nangokPickup: '11:26', callBefore: '10:26', academyArrive: '11:45', note: '01/04·05 기능 후 퇴송' },
    { round: 5, academyDepart: '12:55', nangokPickup: '13:21', callBefore: '12:21', academyArrive: '13:36', note: '12/28 학과 후 퇴송 (점심 후)' },
    { round: 6, academyDepart: '13:40', nangokPickup: '14:06', callBefore: '13:06', academyArrive: '14:20' },
    { round: 7, academyDepart: '14:40', nangokPickup: '15:06', callBefore: '14:06', academyArrive: '15:20' },
    { round: 8, academyDepart: '15:40', nangokPickup: '16:06', callBefore: '15:06', academyArrive: '16:20' },
    { round: 9, academyDepart: '16:40', nangokPickup: '17:06', callBefore: '16:06', academyArrive: '17:20' },
    { round: 10, academyDepart: '17:50', nangokPickup: '18:16', callBefore: '17:16', academyArrive: '18:30' },
    { round: 11, academyDepart: '18:50', nangokPickup: '19:16', callBefore: '18:16', academyArrive: '19:30' },
    { round: 12, academyDepart: '19:50', nangokPickup: '20:16', callBefore: '19:16', academyArrive: '20:30' },
  ] as ShuttleSlot[],
};

export interface ExamDateOption {
  date: string;
  label: string;
  sublabel: string;
  time: string;
  usesShuttle: boolean;
}

export const EXAM_DATE_OPTIONS: ExamDateOption[] = [
  {
    date: '2026-12-28',
    label: '12/28 (월) 오후',
    sublabel: '학과교육(12:00 종료) 후 시험장 직접 이동',
    time: '14:00 ~ 16:00',
    usesShuttle: false,
  },
  {
    date: '2026-12-29',
    label: '12/29 (화) 오전 (추천)',
    sublabel: '09:00 강서시험장 학원 무료셔틀 이용',
    time: '09:00 ~ 12:00',
    usesShuttle: true,
  },
  {
    date: '2026-12-30',
    label: '12/30 (수) 오전',
    sublabel: '09:00 강서시험장 학원 무료셔틀 이용',
    time: '09:00 ~ 12:00',
    usesShuttle: true,
  },
  {
    date: '2026-12-31',
    label: '12/31 (목) 오전 (마감일)',
    sublabel: '09:00 강서시험장 학원 무료셔틀 이용',
    time: '09:00 ~ 12:00',
    usesShuttle: true,
  },
];

export const PREP_CHECKLIST = [
  { id: 'photo', label: '여권용 사진 2매 준비', detail: '최근 6개월 이내 촬영 (3.5×4.5cm)', critical: true },
  { id: 'idcard', label: '신분증 또는 여권 지참', detail: '주민등록증·여권·모바일신분증 등 실물 필수', critical: true },
  { id: 'fee_health', label: '신체검사비 6,000원', detail: '시험장 내 신체검사실 (최근 2년 내 건강검진 이력 시 면제 가능)', critical: true },
  { id: 'fee_exam', label: '필기시험 인지대(응시료) 10,000원', detail: '총 16,000원 현금/카드 준비', critical: true },
  { id: 'inout', label: '학과교육 입·퇴실 카드 체크 숙지', detail: '미처리 시 교육 불인정 (보충비 69,300원/시간)', critical: true },
  { id: 'pass_sheet', label: '필기 합격원서 학원 제출 준비', detail: '합격 후 원서를 학원에 제출해야 기능시험 접수 가능', critical: false },
];

export interface StudyDayPlan {
  id: string;
  date: string;
  weekday: string;
  badge: string;
  badgeTone: 'study' | 'class' | 'exam' | 'func';
  title: string;
  tasks: string[];
  recommendedTestId?: string;
  shuttleInfo?: string;
}

export function buildDailyPlan(examDate: string): StudyDayPlan[] {
  const examOpt = EXAM_DATE_OPTIONS.find((o) => o.date === examDate) ?? EXAM_DATE_OPTIONS[1];
  const days: StudyDayPlan[] = [
    {
      id: 'd-1223',
      date: '2026-12-23',
      weekday: '수',
      badge: '오늘 · 준비',
      badgeTone: 'study',
      title: '일정 확인 & 준비물 점검',
      tasks: [
        '여권용 사진 2매(6개월 이내) 유무 확인 및 촬영 계획',
        '5호차 셔틀 기사님 번호(010-3475-8766) 연락처 저장',
        'pre-test 1 앞부분 10문항 가볍게 워밍업',
      ],
      recommendedTestId: 'test1',
    },
    {
      id: 'd-1224',
      date: '2026-12-24',
      weekday: '목',
      badge: '1단계 학습',
      badgeTone: 'study',
      title: 'pre-test 1 (40문항) 완주 + 오답 복습',
      tasks: [
        '1단계 선행학습 pre-test 1 전체 40문항 풀기 (목표 70점+)',
        '틀린 문제 해설 읽고 오답노트 확인',
      ],
      recommendedTestId: 'test1',
    },
    {
      id: 'd-1225',
      date: '2026-12-25',
      weekday: '금',
      badge: '2단계 학습',
      badgeTone: 'study',
      title: 'pre-test 2 (40문항) 완주 + 표지판 익히기',
      tasks: [
        '2단계 핵심학습 pre-test 2 전체 40문항 풀기',
        '교통안전표지 일람표에서 주의·규제·지시 표지 구분하기',
      ],
      recommendedTestId: 'test2',
    },
    {
      id: 'd-1226',
      date: '2026-12-26',
      weekday: '토',
      badge: '총정리',
      badgeTone: 'study',
      title: 'self-test 3 (40문항) 실전 시간 체크',
      tasks: [
        'self-test 3를 실전 시험 모드(40분 타이머)로 풀기 (목표 80점+)',
        '사진형·복수선택(2가지) 문항 집중 복습',
      ],
      recommendedTestId: 'test3',
    },
    {
      id: 'd-1227',
      date: '2026-12-27',
      weekday: '일',
      badge: '최종 점검',
      badgeTone: 'study',
      title: 'level-test 4 (40문항) + 내일 등원 준비',
      tasks: [
        '3단계 수준평가 level-test 4 실전 모의고사 (80점 이상 확인)',
        '오답노트 전 문항 최종 복습',
        '내일 07:20 알람 설정 (07:26 전 5호차 기사님 전화 필수!) & 신분증 챙기기',
      ],
      recommendedTestId: 'test4',
    },
    {
      id: 'd-1228',
      date: '2026-12-28',
      weekday: '월',
      badge: '확정 수업',
      badgeTone: 'class',
      title: '학과 의무교육 3시간 (09:00~12:00 · 101호)',
      shuttleInfo: '07:26 전 전화 → 08:26 난곡사거리 허브약국앞 탑승 → 08:45 도착 (퇴송 12:55)',
      tasks: [
        '07:20~07:26: 5호차 기사님(010-3475-8766) 전화 예약',
        '08:26 난곡사거리 허브약국앞 탑승 → 08:45 학원 도착',
        '09:00~12:00 101호 학과교육 01~03교시 수강 (★ 입·퇴실 처리 필수!)',
        examDate === '2026-12-28'
          ? '★ 오후 강서시험장 방문하여 필기시험 응시 (사진 2매 + 신분증 + 16,000원)'
          : '학원 사무실에 내일 강서시험장 09:00 무료셔틀 탑승 문의 · 귀가 후 오답 최종 확인',
      ],
    },
  ];

  if (examDate !== '2026-12-28') {
    const dObj = new Date(`${examDate}T09:00:00+09:00`);
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    days.push({
      id: `d-exam`,
      date: examDate,
      weekday: weekdays[dObj.getDay()],
      badge: '필기 D-Day',
      badgeTone: 'exam',
      title: `필기(학과)시험 응시 (${examOpt.time})`,
      shuttleInfo: examOpt.usesShuttle
        ? '07:26 전 5호차 전화 → 08:26 탑승 → 08:45 학원 도착 → 09:00 강서시험장 무료셔틀 출발!'
        : '시험장 직접 이동',
      tasks: [
        '준비물 최종 확인: 여권사진 2매, 신분증, 16,000원(신체검사 6,000 + 인지대 10,000)',
        '2종 보통 60점 이상 합격! (40문항 / 40분)',
        '합격 후 학과 합격원서 꼭 챙기기 (장내기능시험 접수 시 제출)',
      ],
    });
  }

  days.push(
    {
      id: 'd-0104',
      date: '2027-01-04',
      weekday: '월',
      badge: '확정 기능',
      badgeTone: 'func',
      title: '장내 기능교육 1일차 (09:00~11:00 · 차량 37호)',
      shuttleInfo: '07:26 전 전화 → 08:26 탑승 → 08:45 도착 (퇴송 11:00)',
      tasks: [
        '07:20~07:26: 5호차 기사님 전화 예약 → 08:26 탑승',
        '09:00~11:00 차량 37호 장내기능 01~02교시 (★ 입·퇴실 처리 필수!)',
        '필기 합격원서 아직 미제출 시 학원 사무실 제출',
      ],
    },
    {
      id: 'd-0105',
      date: '2027-01-05',
      weekday: '화',
      badge: '확정 기능',
      badgeTone: 'func',
      title: '장내 기능교육 2일차 (09:00~11:00 · 차량 36호) + 기능시험 예약',
      shuttleInfo: '07:26 전 전화 → 08:26 탑승 → 08:45 도착 (퇴송 11:00)',
      tasks: [
        '07:20~07:26: 5호차 기사님 전화 예약 → 08:26 탑승',
        '09:00~11:00 차량 36호 장내기능 03~04교시 (★ 입·퇴실 처리 필수!)',
        '★ 교육 종료 후 사무실 방문하여 기능시험 접수·예약 (검정료 57,200 + 연습면허 4,000)',
      ],
    }
  );

  return days;
}

export const FUNCTIONAL_SCORING = {
  passScore: 80,
  basicOps: [
    { item: '1. 기어 변속', penalty: 5, criteria: '정지 상태에서 지시 후 기어변속을 하지 못한 경우' },
    { item: '2. 전조등 조작', penalty: 5, criteria: '정지 상태에서 지시 후 전조등(하향·상향 각 1회) 조작 실패' },
    { item: '3. 방향지시등 조작', penalty: 5, criteria: '정지 상태에서 지시 후 방향지시등 조작 실패' },
    { item: '4. 앞유리 창닦이기(와이퍼) 조작', penalty: 5, criteria: '정지 상태에서 지시 후 와이퍼 조작 실패' },
  ],
  drivingItems: [
    { item: '1. 차로준수', penalty: 15, criteria: '과제수행 중 바퀴가 중앙선·차선·길가장자리구역선 접촉/이탈' },
    { item: '2. 돌발상황에서 급정지', penalty: 10, criteria: '돌발등 점등 후 2초 내 미정지 / 정지 후 3초 내 비상점멸등 미작동 / 출발 시 비상등 미소등' },
    { item: '3. 경사로에서의 정지 및 출발', penalty: 10, criteria: '정지검지구역 정지 후 출발 시 후방으로 50cm 이상 밀림' },
    { item: '4. 좌회전 또는 우회전', penalty: 5, criteria: '진로변경 시 방향지시등 미점등' },
    { item: '5. 가속코스', penalty: 10, criteria: '가속구간 내에서 속도가 시속 20km 미만인 경우' },
    { item: '6. 신호교차로', penalty: 5, criteria: '교차로 내에서 20초 이상 이유 없이 정차할 때마다' },
    { item: '7. 직각주차 (T자)', penalty: 10, criteria: '검지선 접촉 시마다 / 주차브레이크 미작동 / 지정시간(2분) 초과 시마다' },
    { item: '8. 방향지시등 작동', penalty: 5, criteria: '출발 시 또는 종료 시 방향지시등 미점등' },
    { item: '9. 시동상태 유지', penalty: 5, criteria: '엔진시동 미유지 또는 4,000RPM 이상 회전 시마다' },
    { item: '10. 전체 지정시간·속도 초과', penalty: 5, criteria: '전체 지정시간 초과 매 5초마다 / 가속구간 외 시속 20km 초과 시마다' },
  ],
};

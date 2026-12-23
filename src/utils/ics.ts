import { EXAM_DATE_OPTIONS } from '../data/schedule';

function pad(n: number) {
  return String(n).padStart(2, '0');
}

function fmtLocal(dateStr: string, hh: number, mm: number) {
  return `${dateStr.replace(/-/g, '')}T${pad(hh)}${pad(mm)}00`;
}

interface CalEvent {
  uid: string;
  summary: string;
  description: string;
  location?: string;
  date: string;
  startH: number;
  startM: number;
  endH: number;
  endM: number;
  alarmsMin: number[];
}

export function generateDrivingIcs(examDate: string): string {
  const examOpt = EXAM_DATE_OPTIONS.find((o) => o.date === examDate) ?? EXAM_DATE_OPTIONS[1];

  const events: CalEvent[] = [
    {
      uid: 'study-1224@driving-prep',
      summary: '[운전면허 필기] 1단계 pre-test 1 (40문항) 풀기',
      description: '합격 플래너 웹앱에서 pre-test 1 풀고 오답 정리하기 (목표 70점 이상)',
      date: '2026-12-24',
      startH: 20,
      startM: 0,
      endH: 21,
      endM: 0,
      alarmsMin: [15],
    },
    {
      uid: 'study-1225@driving-prep',
      summary: '[운전면허 필기] 2단계 pre-test 2 (40문항) + 표지판 복습',
      description: 'pre-test 2 완주 및 교통안전표지 일람표 확인',
      date: '2026-12-25',
      startH: 20,
      startM: 0,
      endH: 21,
      endM: 0,
      alarmsMin: [15],
    },
    {
      uid: 'study-1226@driving-prep',
      summary: '[운전면허 필기] self-test 3 (40문항) 실전 타이머 풀이',
      description: '실전 시험 모드(40분)로 self-test 3 풀고 오답노트 점검',
      date: '2026-12-26',
      startH: 20,
      startM: 0,
      endH: 21,
      endM: 0,
      alarmsMin: [15],
    },
    {
      uid: 'study-1227@driving-prep',
      summary: '[운전면허 필기] level-test 4 최종 점검 + 내일 셔틀/준비물 챙기기',
      description: 'level-test 4 완료, 오답 최종 복습, 내일 07:26 전 5호차 기사님(010-3475-8766) 전화 알람 확인, 신분증·여권사진 2매 준비!',
      date: '2026-12-27',
      startH: 20,
      startM: 0,
      endH: 21,
      endM: 0,
      alarmsMin: [15],
    },
    {
      uid: 'shuttle-call-1228@driving-prep',
      summary: '📞 [셔틀전화 필수] 5호차 기사님 전화 (010-3475-8766)',
      description: '난곡사거리 허브약국앞 08:26 탑승 (운행 1시간 전인 07:26 전 통화 필수!)',
      location: '난곡사거리 허브약국앞',
      date: '2026-12-28',
      startH: 7,
      startM: 20,
      endH: 7,
      endM: 30,
      alarmsMin: [5, 0],
    },
    {
      uid: 'class-theory-1228@driving-prep',
      summary: '[운전면허] 학과 의무교육 3시간 (101호 · 입·퇴실 필수!)',
      description: '서울광명자동차운전전문학원 101호 01~03교시 (09:00~12:00). ★ 입·퇴실 체크 누락 시 보충비 69,300원/시간! 퇴송 5호차 12:55 출발.',
      location: '서울광명자동차운전전문학원 101호 (02-894-6000)',
      date: '2026-12-28',
      startH: 9,
      startM: 0,
      endH: 12,
      endM: 0,
      alarmsMin: [40, 15],
    },
    {
      uid: `exam-written-${examDate}@driving-prep`,
      summary: `🚗 [운전면허] 필기(학과)시험 D-Day (${examOpt.usesShuttle ? '09:00 학원셔틀' : '직접방문'})`,
      description: '준비물: 여권사진 2매(6개월 이내), 신분증/여권, 신체검사비 6,000원, 인지대 10,000원. 합격 후 합격원서 꼭 챙기기!',
      location: examOpt.usesShuttle ? '서울광명자동차운전전문학원 → 강서운전면허시험장' : '강서운전면허시험장',
      date: examDate,
      startH: examOpt.usesShuttle ? 9 : 14,
      startM: 0,
      endH: examOpt.usesShuttle ? 12 : 16,
      endM: 0,
      alarmsMin: [90, 30],
    },
    {
      uid: 'shuttle-call-0104@driving-prep',
      summary: '📞 [셔틀전화 필수] 5호차 기사님 전화 (010-3475-8766)',
      description: '장내기능 1일차! 난곡사거리 허브약국앞 08:26 탑승 (07:26 전 전화 필수)',
      location: '난곡사거리 허브약국앞',
      date: '2027-01-04',
      startH: 7,
      startM: 20,
      endH: 7,
      endM: 30,
      alarmsMin: [5, 0],
    },
    {
      uid: 'class-func-0104@driving-prep',
      summary: '[운전면허] 장내 기능교육 1일차 (차량 37호 · 입·퇴실 필수!)',
      description: '서울광명자동차운전전문학원 차량 37호 01~02교시 (09:00~11:00). 필기 합격원서 미제출 시 사무실 제출. 퇴송 5호차 11:00 출발.',
      location: '서울광명자동차운전전문학원 (02-894-6000)',
      date: '2027-01-04',
      startH: 9,
      startM: 0,
      endH: 11,
      endM: 0,
      alarmsMin: [40, 15],
    },
    {
      uid: 'shuttle-call-0105@driving-prep',
      summary: '📞 [셔틀전화 필수] 5호차 기사님 전화 (010-3475-8766)',
      description: '장내기능 2일차! 난곡사거리 허브약국앞 08:26 탑승 (07:26 전 전화 필수)',
      location: '난곡사거리 허브약국앞',
      date: '2027-01-05',
      startH: 7,
      startM: 20,
      endH: 7,
      endM: 30,
      alarmsMin: [5, 0],
    },
    {
      uid: 'class-func-0105@driving-prep',
      summary: '[운전면허] 장내 기능교육 2일차 (차량 36호) + 기능시험 예약',
      description: '차량 36호 03~04교시 (09:00~11:00). ★ 수업 후 사무실 방문하여 기능시험 접수/예약 (검정료 57,200원 + 연습면허 4,000원). 퇴송 11:00.',
      location: '서울광명자동차운전전문학원 (02-894-6000)',
      date: '2027-01-05',
      startH: 9,
      startM: 0,
      endH: 11,
      endM: 0,
      alarmsMin: [40, 15],
    },
  ];

  if (examOpt.usesShuttle) {
    events.push({
      uid: `shuttle-call-exam-${examDate}@driving-prep`,
      summary: '📞 [셔틀전화 필수] 필기시험날 5호차 기사님 전화 (010-3475-8766)',
      description: '08:26 난곡사거리 탑승 → 08:45 학원 도착 → 09:00 강서시험장 무료셔틀 출발!',
      location: '난곡사거리 허브약국앞',
      date: examDate,
      startH: 7,
      startM: 20,
      endH: 7,
      endM: 30,
      alarmsMin: [5, 0],
    });
  }

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DrivingPrep//SeoulGwangmyeong//KO',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:운전면허 2종자동 일정',
    'X-WR-TIMEZONE:Asia/Seoul',
  ];

  for (const ev of events) {
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${ev.uid}`);
    lines.push(`DTSTART;TZID=Asia/Seoul:${fmtLocal(ev.date, ev.startH, ev.startM)}`);
    lines.push(`DTEND;TZID=Asia/Seoul:${fmtLocal(ev.date, ev.endH, ev.endM)}`);
    lines.push(`SUMMARY:${ev.summary}`);
    lines.push(`DESCRIPTION:${ev.description.replace(/\n/g, '\\n')}`);
    if (ev.location) lines.push(`LOCATION:${ev.location}`);
    for (const m of ev.alarmsMin) {
      lines.push('BEGIN:VALARM');
      lines.push('ACTION:DISPLAY');
      lines.push(`DESCRIPTION:${ev.summary}`);
      lines.push(`TRIGGER:-PT${m}M`);
      lines.push('END:VALARM');
    }
    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadIcs(examDate: string) {
  const ics = generateDrivingIcs(examDate);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `운전면허_합격일정_${examDate}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  Bus,
  Calendar,
  CheckCircle2,
  Download,
  Phone,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  ACADEMY_INFO,
  EXAM_DATE_OPTIONS,
  PREP_CHECKLIST,
  SHUTTLE_5,
  buildDailyPlan,
} from '../data/schedule';
import { MockTest, UserProgress } from '../types';
import { downloadIcs } from '../utils/ics';

interface Props {
  tests: MockTest[];
  progress: UserProgress;
  onChangeExamDate: (date: string) => void;
  onTogglePrep: (id: string) => void;
  onToggleDay: (id: string) => void;
  onStartTest: (testId: string, mode: 'study' | 'exam') => void;
  onGoTab: (tab: 'dashboard' | 'quiz' | 'shuttle' | 'reference') => void;
}

function calcDday(targetDateStr: string): string {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = targetDateStr.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const diff = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return 'D-Day';
  if (diff > 0) return `D-${diff}`;
  return `D+${Math.abs(diff)}`;
}

export const DashboardTab: React.FC<Props> = ({
  tests,
  progress,
  onChangeExamDate,
  onTogglePrep,
  onToggleDay,
  onStartTest,
  onGoTab,
}) => {
  const totalQuestions = tests.reduce((acc, t) => acc + t.questions.length, 0);
  const answeredCount = Object.keys(progress.answeredMap).length;
  const correctCount = Object.values(progress.answeredMap).filter((v) => v.correct).length;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const progressPct = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  const dailyPlan = buildDailyPlan(progress.examDate);
  const todayStr = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
  const prepDoneCount = progress.checkedPrepIds.length;

  return (
    <div>
      {/* Hero */}
      <section className="hero-card">
        <div className="hero-top">
          <div>
            <div className="hero-badge">
              <Sparkles size={13} />
              {ACADEMY_INFO.name} · {ACADEMY_INFO.course}
            </div>
            <h1 className="hero-title">운전면허 필기 · 실기 합격 플래너</h1>
            <p className="hero-sub">
              예약 일정 · 5호차 셔틀 · 모의고사 {totalQuestions}문항을 한 곳에서 준비하세요
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => downloadIcs(progress.examDate)}>
              <Download size={14} /> 캘린더(.ics) 저장
            </button>
            <a className="btn btn-ghost btn-sm" href={`tel:${SHUTTLE_5.driverPhone}`}>
              <Phone size={14} /> 5호차 기사님
            </a>
          </div>
        </div>

        <div className="dday-strip">
          <div className="dday-pill">
            <div className="dday-label">학과 의무교육 (3h)</div>
            <div className="dday-value">{calcDday('2026-12-28')}</div>
            <div className="dday-date">12/28(월) 09:00 · 101호</div>
          </div>
          <div className="dday-pill highlight">
            <div className="dday-label">필기시험 목표</div>
            <div className="dday-value">{calcDday(progress.examDate)}</div>
            <div className="dday-date">{progress.examDate.slice(5).replace('-', '/')} (12/31 기한)</div>
          </div>
          <div className="dday-pill">
            <div className="dday-label">장내 기능교육 (4h)</div>
            <div className="dday-value">{calcDday('2027-01-04')}</div>
            <div className="dday-date">01/04~05 09:00</div>
          </div>
        </div>
      </section>

      {/* Critical warning */}
      <div className="alert-box alert-critical" style={{ marginBottom: 16 }}>
        <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>등원 필수 규칙 2가지:</strong> ① <strong>셔틀 5호차(난곡사거리 허브약국앞 08:26)</strong>는{' '}
          <strong>1시간 전(07:26)까지 기사님({SHUTTLE_5.driverPhone}) 전화 필수!</strong> ② 매 수업{' '}
          <strong>입·퇴실 카드 체크 누락 시 교육 불인정</strong>(보충비 시간당 69,300원)됩니다.
        </div>
      </div>

      {/* Progress & Exam Date Picker */}
      <div className="grid-2" style={{ marginBottom: 16 }}>
        <div className="card">
          <h2 className="section-title">
            <BookOpen size={18} color="#2563eb" /> 필기 학습 현황
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: '#475569' }}>
              전체 풀이 <strong>{answeredCount}</strong> / {totalQuestions}문항 ({progressPct}%)
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: accuracy >= 60 ? '#059669' : '#d97706' }}>
              정답률 {accuracy}% (2종 합격 60점↑)
            </span>
          </div>
          <div className="progress-track" style={{ marginBottom: 14 }}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="grid-2" style={{ gap: 8, marginBottom: 12 }}>
            <div style={{ background: '#f8fafc', padding: 10, borderRadius: 10, border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 11, color: '#64748b' }}>오답노트 대기</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#dc2626' }}>{progress.wrongKeys.length}문항</div>
            </div>
            <div style={{ background: '#f8fafc', padding: 10, borderRadius: 10, border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 11, color: '#64748b' }}>모의고사 응시</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#2563eb' }}>{progress.attempts.length}회</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => onGoTab('quiz')}>
              <Play size={15} /> 모의고사 풀기
            </button>
            <button className="btn btn-secondary" onClick={() => onGoTab('shuttle')}>
              <Bus size={15} /> 셔틀 시간표
            </button>
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">
            <Calendar size={18} color="#2563eb" /> 필기시험 목표일 선택 (12/31까지)
          </h2>
          <p style={{ margin: '0 0 10px', fontSize: 12.5, color: '#64748b' }}>
            12/28(월) 학과교육 3시간 이수 후 응시할 날짜를 고르면 하단 일정표와 캘린더(.ics)가 자동 반영됩니다.
          </p>
          <div className="date-pill-row">
            {EXAM_DATE_OPTIONS.map((opt) => (
              <button
                key={opt.date}
                className={`date-pill ${progress.examDate === opt.date ? 'active' : ''}`}
                onClick={() => onChangeExamDate(opt.date)}
                style={{ flex: '1 1 46%' }}
              >
                <div>{opt.label}</div>
                <div style={{ fontSize: 11, fontWeight: 500, opacity: 0.85, marginTop: 2 }}>{opt.sublabel}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            <CheckCircle2 size={18} color="#059669" /> 필기시험 · 등원 필수 준비물 체크리스트
          </h2>
          <span className="badge badge-func">
            {prepDoneCount} / {PREP_CHECKLIST.length} 완료
          </span>
        </div>
        <div className="grid-2" style={{ gap: 10 }}>
          {PREP_CHECKLIST.map((item) => {
            const checked = progress.checkedPrepIds.includes(item.id);
            return (
              <label key={item.id} className={`check-item ${checked ? 'checked' : ''}`}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onTogglePrep(item.id)}
                />
                <div>
                  <div className="check-label" style={{ fontSize: 13.5, fontWeight: 700 }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{item.detail}</div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Day-by-day Plan */}
      <div className="card">
        <h2 className="section-title">
          <Calendar size={18} color="#2563eb" /> 내 일정 맞춤 합격 로드맵 (12/23 ~ 01/05)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {dailyPlan.map((day) => {
            const isToday = day.date === todayStr;
            const isDone = progress.checkedDayIds.includes(day.id);
            return (
              <div key={day.id} className={`day-card ${isToday ? 'today' : ''} ${isDone ? 'done' : ''}`}>
                <div className="day-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => onToggleDay(day.id)}
                      style={{ width: 17, height: 17, accentColor: '#059669' }}
                      aria-label={`${day.date} 완료`}
                    />
                    <strong style={{ fontSize: 14 }}>
                      {day.date.slice(5).replace('-', '/')} ({day.weekday})
                    </strong>
                    <span className={`badge badge-${day.badgeTone}`}>{day.badge}</span>
                    {isToday && <span className="badge badge-warn">TODAY</span>}
                  </div>
                  {day.recommendedTestId && (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => onStartTest(day.recommendedTestId!, 'study')}
                    >
                      <Play size={13} /> 바로 풀기
                    </button>
                  )}
                </div>

                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{day.title}</div>

                {day.shuttleInfo && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#1d4ed8',
                      background: '#eff6ff',
                      padding: '5px 10px',
                      borderRadius: 8,
                      margin: '4px 0 6px',
                    }}
                  >
                    <Bus size={14} /> {day.shuttleInfo}
                  </div>
                )}

                <ul className="day-tasks">
                  {day.tasks.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

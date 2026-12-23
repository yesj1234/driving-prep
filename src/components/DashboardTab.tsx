import React, { useState } from 'react';
import {
  Bus,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Download,
  Flame,
  Phone,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import {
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
  const dailyPlan = buildDailyPlan(progress.examDate);
  const todayStr = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
  const defaultExpanded =
    dailyPlan.find((d) => d.date === todayStr)?.id ??
    dailyPlan.find((d) => d.date >= todayStr)?.id ??
    dailyPlan[0]?.id;

  const [expandedDayId, setExpandedDayId] = useState<string | null>(defaultExpanded ?? null);
  const [showPrepSheet, setShowPrepSheet] = useState(false);
  const [showDateSheet, setShowDateSheet] = useState(false);

  const totalQuestions = tests.reduce((acc, t) => acc + t.questions.length, 0);
  const answeredCount = Object.keys(progress.answeredMap).length;
  const correctCount = Object.values(progress.answeredMap).filter((v) => v.correct).length;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const progressPct = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;
  const prepDoneCount = progress.checkedPrepIds.length;

  // Next key milestone for Spotlight card
  const nextMilestone =
    dailyPlan.find((d) => d.date >= todayStr && d.badgeTone !== 'study') ??
    dailyPlan[dailyPlan.length - 1];

  const todayPlan =
    dailyPlan.find((d) => d.date === todayStr) ??
    dailyPlan.find((d) => d.recommendedTestId) ??
    dailyPlan[0];
  const recommendedTestId = todayPlan?.recommendedTestId ?? 'test1';

  const examOpt = EXAM_DATE_OPTIONS.find((o) => o.date === progress.examDate) ?? EXAM_DATE_OPTIONS[1];

  return (
    <div>
      {/* 1. Toss-style Spotlight Card: Single Most Important Next Milestone */}
      <section className="spotlight-card">
        <div className="spotlight-pill">
          <Sparkles size={13} />
          다가오는 일정 · {calcDday(nextMilestone.date)}
        </div>
        <h1 className="spotlight-title">
          {nextMilestone.date.slice(5).replace('-', '/')}({nextMilestone.weekday}) {nextMilestone.title.split(' (')[0]}
        </h1>
        <p className="spotlight-desc">
          {nextMilestone.shuttleInfo
            ? `셔틀 5호차 · 07:26 전 전화 → 08:26 난곡사거리 탑승`
            : '학과 12/28 · 필기 12/31까지 · 장내기능 01/04~05'}
        </p>

        <div className="spotlight-actions">
          <button
            className="btn btn-white"
            style={{ flex: '1 1 160px' }}
            onClick={() => onStartTest(recommendedTestId, 'study')}
          >
            <Play size={16} fill="#1b64da" /> 오늘의 모의고사 시작
          </button>
          <a className="btn btn-glass" href={`tel:${SHUTTLE_5.driverPhone}`}>
            <Phone size={15} /> 5호차 전화
          </a>
        </div>
      </section>

      {/* 2. Apple Health / Toss Bento KPI Grid (4 Crisp Scannable Tiles) */}
      <section className="bento-grid">
        <button className="bento-tile clickable" onClick={() => setShowDateSheet(true)}>
          <div className="bento-label">
            <span>필기 목표일</span>
            <ChevronRight size={15} />
          </div>
          <div>
            <div className="bento-value" style={{ color: '#ff4b4b' }}>
              {calcDday(progress.examDate)}
            </div>
            <div className="bento-meta" style={{ marginTop: 4 }}>
              {examOpt.label.replace(' (추천)', '')}
            </div>
          </div>
        </button>

        <button className="bento-tile clickable" onClick={() => onGoTab('quiz')}>
          <div className="bento-label">
            <span>학습 진행</span>
            <ChevronRight size={15} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <div>
              <div className="bento-value">
                {answeredCount}
                <span style={{ fontSize: 13.5, fontWeight: 700, color: '#8b95a1' }}>/{totalQuestions}</span>
              </div>
              <div className="bento-meta" style={{ marginTop: 4 }}>
                정답률 {accuracy}%
              </div>
            </div>
            <svg width="46" height="46" viewBox="0 0 46 46" style={{ flexShrink: 0 }}>
              <circle cx="23" cy="23" r="18" fill="none" stroke="#e9edf3" strokeWidth="5" />
              <circle
                cx="23"
                cy="23"
                r="18"
                fill="none"
                stroke="#58cc02"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 18}`}
                strokeDashoffset={`${2 * Math.PI * 18 * (1 - progressPct / 100)}`}
                transform="rotate(-90 23 23)"
              />
              <text x="23" y="26.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#191f28">
                {progressPct}%
              </text>
            </svg>
          </div>
        </button>

        <button className="bento-tile clickable" onClick={() => setShowPrepSheet(true)}>
          <div className="bento-label">
            <span>필수 준비물</span>
            <ChevronRight size={15} />
          </div>
          <div>
            <div className="bento-value" style={{ color: prepDoneCount === PREP_CHECKLIST.length ? '#2e7d00' : undefined }}>
              {prepDoneCount}
              <span style={{ fontSize: 14, fontWeight: 700, color: '#8b95a1' }}>/{PREP_CHECKLIST.length}</span>
            </div>
            <div className="bento-meta" style={{ marginTop: 4 }}>
              사진 2매 · 신분증 · 16,000원
            </div>
          </div>
        </button>

        <button className="bento-tile clickable" onClick={() => onGoTab('quiz')}>
          <div className="bento-label">
            <span>오답노트</span>
            <Flame size={15} color="#ff9600" />
          </div>
          <div>
            <div className="bento-value" style={{ color: progress.wrongKeys.length > 0 ? '#ff9600' : '#2e7d00' }}>
              {progress.wrongKeys.length}문항
            </div>
            <div className="bento-meta" style={{ marginTop: 4 }}>
              {progress.wrongKeys.length > 0 ? '탭해서 바로 복습' : '틀린 문제 없음'}
            </div>
          </div>
        </button>
      </section>

      {/* 3. Concise Accordion Roadmap (Only 1 day expanded at a time for effortless scanning) */}
      <section className="card">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              <Calendar size={18} color="#3182f6" /> 전체 일정 로드맵
            </h2>
            <p className="section-sub">날짜를 탭하면 세부 할 일과 셔틀 시각이 열립니다</p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => downloadIcs(progress.examDate)}>
            <Download size={14} /> .ics
          </button>
        </div>

        <div className="timeline-list">
          {dailyPlan.map((day) => {
            const isExpanded = expandedDayId === day.id;
            const isDone = progress.checkedDayIds.includes(day.id);
            const isToday = day.date === todayStr;

            return (
              <div
                key={day.id}
                className={`timeline-row ${isExpanded ? 'expanded' : ''} ${isDone ? 'done' : ''}`}
              >
                <button
                  className="timeline-trigger"
                  onClick={() => setExpandedDayId(isExpanded ? null : day.id)}
                >
                  <div className={`timeline-date-chip ${day.badgeTone}`}>
                    <div style={{ fontSize: 13, fontWeight: 800, lineHeight: 1.2 }}>
                      {day.date.slice(5).replace('-', '/')}
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 600 }}>{day.weekday}요일</div>
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                      <span
                        className={`badge ${
                          day.badgeTone === 'exam'
                            ? 'badge-red'
                            : day.badgeTone === 'class'
                              ? 'badge-blue'
                              : day.badgeTone === 'func'
                                ? 'badge-green'
                                : 'badge-gray'
                        }`}
                      >
                        {day.badge}
                      </span>
                      {isToday && <span className="badge badge-gold">오늘</span>}
                      {isDone && <span className="badge badge-green">완료</span>}
                    </div>
                    <div
                      style={{
                        fontSize: 14.5,
                        fontWeight: 700,
                        color: '#191f28',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: isExpanded ? 'normal' : 'nowrap',
                      }}
                    >
                      {day.title}
                    </div>
                  </div>

                  {isExpanded ? <ChevronUp size={18} color="#8b95a1" /> : <ChevronDown size={18} color="#8b95a1" />}
                </button>

                {isExpanded && (
                  <div className="timeline-body">
                    {day.shuttleInfo && (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          marginTop: 12,
                          padding: '10px 12px',
                          borderRadius: 12,
                          background: '#e8f3ff',
                          color: '#1b64da',
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        <Bus size={16} style={{ flexShrink: 0 }} />
                        <span>{day.shuttleInfo}</span>
                      </div>
                    )}

                    <ul className="clean-list">
                      {day.tasks.map((t, i) => (
                        <li key={i}>
                          <span style={{ color: '#3182f6', fontWeight: 800 }}>•</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>

                    <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                      {day.recommendedTestId && (
                        <button
                          className="btn btn-primary btn-sm"
                          style={{ flex: 1 }}
                          onClick={() => onStartTest(day.recommendedTestId!, 'study')}
                        >
                          <Play size={14} fill="#fff" /> 이 날의 모의고사 풀기
                        </button>
                      )}
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => onToggleDay(day.id)}
                      >
                        <Check size={14} /> {isDone ? '완료 해제' : '완료 표시'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Sheet: Prep Checklist */}
      {showPrepSheet && (
        <div className="sheet-backdrop" onClick={() => setShowPrepSheet(false)}>
          <div className="sheet-panel anim-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div className="section-header">
              <div>
                <h3 className="section-title">필기시험 · 등원 필수 준비물</h3>
                <p className="section-sub">{prepDoneCount}/{PREP_CHECKLIST.length}개 준비 완료</p>
              </div>
              <button className="icon-btn" onClick={() => setShowPrepSheet(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="check-list">
              {PREP_CHECKLIST.map((item) => {
                const checked = progress.checkedPrepIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`check-row ${checked ? 'checked' : ''}`}
                    onClick={() => onTogglePrep(item.id)}
                  >
                    <div className="check-circle">{checked && <Check size={14} strokeWidth={3} />}</div>
                    <div style={{ flex: 1 }}>
                      <div className="check-title" style={{ fontSize: 14.5, fontWeight: 700 }}>
                        {item.label}
                      </div>
                      <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 2 }}>{item.detail}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Sheet: Target Exam Date Picker */}
      {showDateSheet && (
        <div className="sheet-backdrop" onClick={() => setShowDateSheet(false)}>
          <div className="sheet-panel anim-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div className="section-header">
              <div>
                <h3 className="section-title">필기시험 목표일 변경</h3>
                <p className="section-sub">12/28 학과수료 후 12/31 기한 내 선택</p>
              </div>
              <button className="icon-btn" onClick={() => setShowDateSheet(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="check-list">
              {EXAM_DATE_OPTIONS.map((opt) => {
                const active = progress.examDate === opt.date;
                return (
                  <div
                    key={opt.date}
                    className={`check-row ${active ? 'checked' : ''}`}
                    onClick={() => {
                      onChangeExamDate(opt.date);
                      setShowDateSheet(false);
                    }}
                  >
                    <div className="check-circle">{active && <Check size={14} strokeWidth={3} />}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 700 }}>{opt.label}</div>
                      <div style={{ fontSize: 12.5, color: '#4e5968', marginTop: 2 }}>{opt.sublabel}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

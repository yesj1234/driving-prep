import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  FileImage,
  Flame,
  Grid,
  Play,
  RotateCcw,
  Shuffle,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
  XCircle,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MockTest, Question, UserProgress } from '../types';
import { playCorrectSound, playWrongSound } from '../utils/sound';
import { QUESTION_SCENE_KEYS, QuestionSceneSvg } from './QuestionSceneSvg';
import { QUESTION_SIGN_KEYS, QuestionSignSvg } from './QuestionSignSvg';

interface Props {
  tests: MockTest[];
  progress: UserProgress;
  activeSession: {
    testId: string;
    mode: 'study' | 'exam';
    title: string;
    questions: Array<Question & { sourceTestId: string }>;
  } | null;
  onStartSession: (
    testId: string,
    mode: 'study' | 'exam',
    customQuestions?: Array<Question & { sourceTestId: string }>,
    customTitle?: string
  ) => void;
  onExitSession: () => void;
  onRecordAnswer: (key: string, selected: number[], correct: boolean) => void;
  onToggleBookmark: (key: string) => void;
  onRemoveWrong: (key: string) => void;
  onFinishAttempt: (
    testId: string,
    mode: 'study' | 'exam',
    correctCount: number,
    totalCount: number,
    score: number
  ) => void;
}

const CIRCLED = ['①', '②', '③', '④', '⑤'];
const UNIT_COLORS = ['#58cc02', '#1cb0f6', '#a855f7', '#ff9600'];

function arraysEqualSorted(a: number[], b: number[]) {
  if (a.length !== b.length) return false;
  const sa = [...a].sort((x, y) => x - y);
  const sb = [...b].sort((x, y) => x - y);
  return sa.every((v, i) => v === sb[i]);
}

function calcQuestionWeight(q: Question): number {
  if (q.type === 'video_ref') return 5;
  if (q.multiSelect || q.type === 'photo' || q.type === 'illustration') return 3;
  return 2;
}

export const QuizTab: React.FC<Props> = ({
  tests,
  progress,
  activeSession,
  onStartSession,
  onExitSession,
  onRecordAnswer,
  onToggleBookmark,
  onRemoveWrong,
  onFinishAttempt,
}) => {
  const [idx, setIdx] = useState(0);
  const [selections, setSelections] = useState<Record<number, number[]>>({});
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showCompleteScreen, setShowCompleteScreen] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(40 * 60);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption: string } | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState<1 | 2 | 3>(1);
  const [showNav, setShowNav] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    // Auto-resume from first unanswered question in study mode for regular tests
    let startIdx = 0;
    if (activeSession && activeSession.mode === 'study' && activeSession.testId.startsWith('test')) {
      const firstUnanswered = activeSession.questions.findIndex(
        (q) => !progress.answeredMap[`${q.sourceTestId}:${q.num}`]
      );
      if (firstUnanswered > 0) startIdx = firstUnanswered;
    }
    setIdx(startIdx);
    setSelections({});
    setCheckedMap({});
    setSubmitted(false);
    setShowCompleteScreen(false);
    setStreak(0);
    setBestStreak(0);
    setSecondsLeft(40 * 60);
    setShowNav(false);
  }, [activeSession?.testId, activeSession?.mode, activeSession?.title]);

  useEffect(() => {
    if (activeSession) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [idx, activeSession]);

  useEffect(() => {
    if (!activeSession || activeSession.mode !== 'exam' || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeSession, submitted]);

  const allQuestionsMap = useMemo(() => {
    const map = new Map<string, Question & { sourceTestId: string }>();
    for (const t of tests) {
      for (const q of t.questions) {
        map.set(`${t.id}:${q.num}`, { ...q, sourceTestId: t.id });
      }
    }
    return map;
  }, [tests]);

  const openLightbox = (src: string, caption: string) => {
    setLightboxZoom(1);
    setLightboxImg({ src, caption });
  };

  // ==================== DUOLINGO-STYLE LEARNING PATH HUB ====================
  if (!activeSession) {
    const totalQuestions = allQuestionsMap.size;
    const solvedTotal = Object.keys(progress.answeredMap).length;
    const correctTotal = Object.values(progress.answeredMap).filter((v) => v.correct).length;
    const accuracy = solvedTotal > 0 ? Math.round((correctTotal / solvedTotal) * 100) : 0;

    const wrongQuestions = progress.wrongKeys
      .map((k) => allQuestionsMap.get(k))
      .filter((x): x is Question & { sourceTestId: string } => Boolean(x));

    const bookmarkedQuestions = progress.bookmarks
      .map((k) => allQuestionsMap.get(k))
      .filter((x): x is Question & { sourceTestId: string } => Boolean(x));

    const startRandom40 = () => {
      const pool = Array.from(allQuestionsMap.values());
      const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 40);
      onStartSession('random-40', 'exam', shuffled, '랜덤 실전 40문항');
    };

    const startQuick10 = () => {
      const pool = Array.from(allQuestionsMap.values());
      const unanswered = pool.filter((q) => !progress.answeredMap[`${q.sourceTestId}:${q.num}`]);
      const source = unanswered.length >= 10 ? unanswered : pool;
      const picked = [...source].sort(() => Math.random() - 0.5).slice(0, 10);
      onStartSession('quick-10', 'study', picked, '스피드 10문항 학습');
    };

    // Determine next recommended incomplete unit
    const nextUnitIdx = tests.findIndex((t) => {
      const solved = t.questions.filter((q) => progress.answeredMap[`${t.id}:${q.num}`]).length;
      return solved < t.questions.length;
    });
    const activeUnitIdx = nextUnitIdx === -1 ? 0 : nextUnitIdx;

    return (
      <div>
        {/* Duolingo-style compact top stats bar */}
        <div className="duo-stats-bar">
          <div className="duo-stat-chip" style={{ color: '#2e7d00' }}>
            <Star size={18} fill="#58cc02" color="#58cc02" />
            {solvedTotal}/{totalQuestions}
          </div>
          <div className="duo-stat-chip" style={{ color: '#1b64da' }}>
            <Trophy size={17} color="#3182f6" />
            정답률 {accuracy}%
          </div>
          <div className="duo-stat-chip" style={{ color: '#b91c1c' }}>
            <Flame size={18} color="#ff4b4b" />
            오답 {wrongQuestions.length}
          </div>
        </div>

        {/* Bite-sized Duolingo 10-question Sprint CTA */}
        <button
          className="duo-btn duo-btn-green"
          style={{ marginBottom: 12, padding: '13px 16px', fontSize: 15 }}
          onClick={startQuick10}
        >
          <Zap size={18} fill="#fff" /> 3분 스피드 10문항 (안 푼 문제 우선)
        </button>

        {/* 3 Clean Quick Mode Pills */}
        <div className="quick-mode-row">
          <button className="quick-mode-btn" onClick={startRandom40}>
            <Shuffle size={19} color="#3182f6" />
            <span>랜덤 40문항</span>
          </button>
          <button
            className="quick-mode-btn"
            disabled={wrongQuestions.length === 0}
            onClick={() =>
              onStartSession('wrong-review', 'study', wrongQuestions, `오답 복습 (${wrongQuestions.length}문항)`)
            }
          >
            <RotateCcw size={19} color="#ff4b4b" />
            <span>오답 복습 ({wrongQuestions.length})</span>
          </button>
          <button
            className="quick-mode-btn"
            disabled={bookmarkedQuestions.length === 0}
            onClick={() =>
              onStartSession('bookmarks', 'study', bookmarkedQuestions, `북마크 (${bookmarkedQuestions.length}문항)`)
            }
          >
            <Bookmark size={19} color="#ff9600" />
            <span>북마크 ({bookmarkedQuestions.length})</span>
          </button>
        </div>

        {/* Stepped Duolingo Unit Path */}
        {tests.map((test, tIdx) => {
          const solved = test.questions.filter((q) => progress.answeredMap[`${test.id}:${q.num}`]).length;
          const pct = Math.round((solved / Math.max(1, test.questions.length)) * 100);
          const bestAttempt = progress.attempts
            .filter((a) => a.testId === test.id)
            .sort((a, b) => b.score - a.score)[0];
          const isCurrent = tIdx === activeUnitIdx;
          const unitColor = UNIT_COLORS[tIdx % UNIT_COLORS.length];

          return (
            <div key={test.id} className={`duo-path-card ${isCurrent ? 'active-unit' : ''}`}>
              <div className="duo-unit-header">
                <div className="duo-unit-orb" style={{ background: unitColor }}>
                  {tIdx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 3 }}>
                    <span className="badge badge-gray">{test.stage}</span>
                    <span style={{ fontSize: 12, color: '#8b95a1', fontWeight: 600 }}>
                      권장 {test.recommendedDate.slice(5)}
                    </span>
                    {bestAttempt && (
                      <span className={`badge ${bestAttempt.passed2 ? 'badge-green' : 'badge-red'}`}>
                        최고 {bestAttempt.score}점
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em' }}>{test.title}</div>
                  <div style={{ fontSize: 13, color: '#4e5968', marginTop: 1 }}>{test.subtitle}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div className="duo-progress-track" style={{ height: 11 }}>
                  <div className="duo-progress-fill" style={{ width: `${pct}%`, background: unitColor }} />
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 800, color: '#4e5968', minWidth: 44, textAlign: 'right' }}>
                  {solved}/{test.questions.length}
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 8 }}>
                <button
                  className={`duo-btn ${isCurrent ? 'duo-btn-green' : 'duo-btn-blue'}`}
                  style={{ padding: '12px 14px', fontSize: 14.5 }}
                  onClick={() => onStartSession(test.id, 'study')}
                >
                  <Play size={16} fill="#fff" /> {solved > 0 && solved < 40 ? '이어 학습하기' : '학습 시작'}
                </button>
                <button
                  className="duo-btn duo-btn-outline"
                  style={{ padding: '12px 12px', fontSize: 14 }}
                  onClick={() => onStartSession(test.id, 'exam')}
                >
                  <Clock size={15} /> 실전 40분
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // ==================== SESSION COMPLETE CELEBRATION SCREEN ====================
  const questions = activeSession.questions;
  const computeScore = () => {
    let earned = 0;
    let maxPts = 0;
    let correctCnt = 0;
    questions.forEach((item, i) => {
      const w = calcQuestionWeight(item);
      maxPts += w;
      if (arraysEqualSorted(selections[i] ?? [], item.answers)) {
        earned += w;
        correctCnt += 1;
      }
    });
    const score = maxPts > 0 ? Math.round((earned / maxPts) * 100) : 0;
    return { score, correctCnt };
  };

  if (showCompleteScreen) {
    const { score, correctCnt } = computeScore();
    const passed2 = score >= 60;
    const wrongInSession = questions.filter((item, i) => !arraysEqualSorted(selections[i] ?? [], item.answers));

    return (
      <div style={{ padding: '40px 20px', textAlign: 'center', maxWidth: 460, margin: '0 auto' }}>
        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: 28,
            background: passed2 ? '#e7f9d7' : '#fff4e0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
          }}
        >
          <Trophy size={46} color={passed2 ? '#58cc02' : '#ff9600'} />
        </div>
        <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 900, letterSpacing: '-0.03em' }}>
          {passed2 ? '2종 보통 합격 기준 돌파!' : '학습 완료! 오답만 잡으면 합격'}
        </h2>
        <p style={{ margin: '0 0 24px', fontSize: 14.5, color: '#4e5968' }}>
          {activeSession.title} · 틀린 문항은 오답노트에 자동 저장됐어요
        </p>

        <div className="bento-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 24 }}>
          <div className="bento-tile" style={{ alignItems: 'center', border: '1.5px solid #e5e8eb' }}>
            <div className="bento-label">환산 점수</div>
            <div className="bento-value" style={{ color: passed2 ? '#2e7d00' : '#ff9600' }}>{score}점</div>
          </div>
          <div className="bento-tile" style={{ alignItems: 'center', border: '1.5px solid #e5e8eb' }}>
            <div className="bento-label">정답</div>
            <div className="bento-value">{correctCnt}/{questions.length}</div>
          </div>
          <div className="bento-tile" style={{ alignItems: 'center', border: '1.5px solid #e5e8eb' }}>
            <div className="bento-label">최대 콤보</div>
            <div className="bento-value" style={{ color: '#ff9600' }}>{bestStreak}🔥</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {wrongInSession.length > 0 && (
            <button
              className="duo-btn duo-btn-blue"
              onClick={() =>
                onStartSession(
                  'wrong-review',
                  'study',
                  wrongInSession,
                  `방금 틀린 ${wrongInSession.length}문항 복습`
                )
              }
            >
              <RotateCcw size={18} /> 틀린 {wrongInSession.length}문항 바로 복습하기
            </button>
          )}
          <button className="duo-btn duo-btn-green" onClick={onExitSession}>
            학습 홈으로 돌아가기
          </button>
          <button
            className="duo-btn duo-btn-outline"
            onClick={() => {
              setShowCompleteScreen(false);
              setIdx(0);
            }}
          >
            전체 문제 해설 다시 보기
          </button>
        </div>
      </div>
    );
  }

  // ==================== DISTRACTION-FREE DUOLINGO SESSION ====================
  const q = questions[idx];
  const qKey = `${q.sourceTestId}:${q.num}`;
  const selected = selections[idx] ?? [];
  const isStudy = activeSession.mode === 'study';
  const isRevealed = (isStudy && Boolean(checkedMap[idx])) || submitted;
  const isCorrect = arraysEqualSorted(selected, q.answers);
  const isBookmarked = progress.bookmarks.includes(qKey);
  const requiredSelectCount = q.multiSelect ? q.answers.length : 1;
  const canCheck = selected.length === requiredSelectCount;

  const handleSelectChoice = (choiceNum: number) => {
    if (isRevealed) return;
    if (q.multiSelect) {
      let next: number[];
      if (selected.includes(choiceNum)) {
        next = selected.filter((n) => n !== choiceNum);
      } else {
        next = [...selected, choiceNum].slice(-2);
      }
      setSelections((prev) => ({ ...prev, [idx]: next }));
    } else {
      setSelections((prev) => ({ ...prev, [idx]: [choiceNum] }));
    }
  };

  const handleCheckCurrent = () => {
    if (!canCheck || isRevealed) return;
    const ok = arraysEqualSorted(selected, q.answers);
    setCheckedMap((prev) => ({ ...prev, [idx]: true }));
    onRecordAnswer(qKey, selected, ok);
    if (ok) {
      if (soundOn) playCorrectSound();
      setStreak((s) => {
        const ns = s + 1;
        setBestStreak((b) => Math.max(b, ns));
        return ns;
      });
      if (activeSession.testId === 'wrong-review') {
        onRemoveWrong(qKey);
      }
    } else {
      if (soundOn) playWrongSound();
      setStreak(0);
    }
  };

  const handleFinishSession = () => {
    let earned = 0;
    let maxPts = 0;
    let correctCnt = 0;
    questions.forEach((item, i) => {
      const w = calcQuestionWeight(item);
      maxPts += w;
      const sel = selections[i] ?? [];
      const ok = arraysEqualSorted(sel, item.answers);
      if (ok) {
        earned += w;
        correctCnt += 1;
      }
      onRecordAnswer(`${item.sourceTestId}:${item.num}`, sel, ok);
    });
    const score = maxPts > 0 ? Math.round((earned / maxPts) * 100) : 0;
    setSubmitted(true);
    setShowCompleteScreen(true);
    onFinishAttempt(activeSession.testId, activeSession.mode, correctCnt, questions.length, score);
  };

  const handleContinue = () => {
    if (idx < questions.length - 1) {
      setIdx((i) => i + 1);
    } else {
      handleFinishSession();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0 && idx < questions.length - 1) setIdx((i) => i + 1);
      else if (dx > 0 && idx > 0) setIdx((i) => i - 1);
    }
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const pct = Math.round(((idx + 1) / questions.length) * 100);
  const answeredTotal = Object.keys(selections).filter((k) => (selections[Number(k)]?.length ?? 0) > 0).length;
  const baseUrl = import.meta.env.BASE_URL;
  const hasVectorSign = QUESTION_SIGN_KEYS.has(qKey);
  const hasVectorScene = QUESTION_SCENE_KEYS.has(qKey);
  const cropImgUrl = !hasVectorSign && !hasVectorScene && q.cropImage ? `${baseUrl}${q.cropImage}` : null;
  const pageImgUrl = q.imagePage ? `${baseUrl}images/pages/${q.imagePage}.jpg` : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Duolingo-style clean progress header */}
      <div className="duo-session-header">
        <button className="icon-btn" onClick={onExitSession} aria-label="나가기">
          <X size={20} />
        </button>

        <div className="duo-progress-track">
          <div className="duo-progress-fill" style={{ width: `${pct}%` }} />
        </div>

        {isStudy ? (
          streak >= 2 ? (
            <span className="badge badge-gold" style={{ fontSize: 13, padding: '5px 10px' }}>
              <Flame size={14} /> {streak}
            </span>
          ) : (
            <span style={{ fontSize: 13.5, fontWeight: 800, color: '#4e5968', minWidth: 42, textAlign: 'right' }}>
              {idx + 1}/{questions.length}
            </span>
          )
        ) : (
          <span className="badge badge-gold" style={{ fontSize: 12.5 }}>
            <Clock size={13} /> {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
        )}

        {isStudy && (
          <button
            className="icon-btn"
            onClick={() => setSoundOn((s) => !s)}
            aria-label={soundOn ? '효과음 끄기' : '효과음 켜기'}
          >
            {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} color="#94a3b8" />}
          </button>
        )}

        <button className="icon-btn" onClick={() => setShowNav(true)} aria-label="문항표">
          <Grid size={18} />
        </button>
      </div>

      {/* Main Focused Question Stage */}
      <div
        key={`${activeSession.testId}-${idx}`}
        className="duo-stage anim-fade-in"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className="badge badge-blue">문제 {q.num}</span>
            {q.multiSelect && <span className="badge badge-red">2개 선택</span>}
            {q.type === 'sign' && <span className="badge badge-gold">안전표지</span>}
            {(q.type === 'photo' || q.type === 'illustration') && <span className="badge badge-gray">상황형</span>}
          </div>
          <button
            className="icon-btn"
            style={{ width: 34, height: 34, color: isBookmarked ? '#ff9600' : undefined }}
            onClick={() => onToggleBookmark(qKey)}
            aria-label="북마크"
          >
            <Bookmark size={17} fill={isBookmarked ? '#ff9600' : 'none'} />
          </button>
        </div>

        <h2 className="duo-question-stem">{q.question}</h2>

        {q.conditions && q.conditions.length > 0 && (
          <div className="duo-condition-chips">
            {q.conditions.map((c, i) => (
              <span key={i} className="duo-condition-chip">
                {c}
              </span>
            ))}
          </div>
        )}

        {hasVectorSign ? (
          <div className="duo-img-card" style={{ padding: '18px 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <QuestionSignSvg qKey={qKey} />
            </div>
            {pageImgUrl && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => openLightbox(pageImgUrl, `원본 (${q.imagePage})`)}
                >
                  <FileImage size={14} /> 원본 페이지
                </button>
              </div>
            )}
          </div>
        ) : hasVectorScene ? (
          <div className="duo-img-card" style={{ padding: 10 }}>
            <QuestionSceneSvg qKey={qKey} />
            {pageImgUrl && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => openLightbox(pageImgUrl, `원본 (${q.imagePage})`)}
                >
                  <FileImage size={14} /> 원본 페이지 비교
                </button>
              </div>
            )}
          </div>
        ) : (cropImgUrl || pageImgUrl) && (
          <div className="duo-img-card">
            {cropImgUrl && (
              <img
                src={cropImgUrl}
                alt={`문제 ${q.num} 그림`}
                onClick={() => openLightbox(cropImgUrl, `문제 ${q.num} 확대`)}
              />
            )}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 8 }}>
              {cropImgUrl && (
                <button className="btn btn-secondary btn-sm" onClick={() => openLightbox(cropImgUrl, `문제 ${q.num} 확대`)}>
                  <ZoomIn size={14} /> 크게 보기
                </button>
              )}
              {pageImgUrl && (
                <button className="btn btn-secondary btn-sm" onClick={() => openLightbox(pageImgUrl, `원본 (${q.imagePage})`)}>
                  <FileImage size={14} /> 원본 페이지
                </button>
              )}
            </div>
          </div>
        )}

        {q.type === 'video_ref' && (
          <div
            style={{
              marginTop: 14,
              padding: '10px 14px',
              borderRadius: 12,
              background: '#fff4e0',
              color: '#92400e',
              fontSize: 13.5,
              fontWeight: 600,
            }}
          >
            동영상형 공개문제입니다. 실제 시험에서는 영상이 재생되며, 교재 정답 기준 핵심 원칙을 익혀두세요.
          </div>
        )}

        {/* Duolingo Chunky Tactile Choice Cards */}
        <div className="duo-choices">
          {q.choices.map((choiceText, cIdx) => {
            const cNum = cIdx + 1;
            const isSel = selected.includes(cNum);
            const isAns = q.answers.includes(cNum);
            let cls = 'duo-choice';
            if (isRevealed) {
              if (isAns) cls += ' correct';
              else if (isSel && !isAns) cls += ' wrong';
            } else if (isSel) {
              cls += ' selected';
            }
            return (
              <button key={cNum} className={cls} disabled={isRevealed} onClick={() => handleSelectChoice(cNum)}>
                <span className="duo-choice-badge">{cNum}</span>
                <span style={{ flex: 1 }}>{choiceText}</span>
                {isRevealed && isAns && <CheckCircle2 size={20} color="#58cc02" style={{ flexShrink: 0 }} />}
                {isRevealed && isSel && !isAns && <XCircle size={20} color="#ff4b4b" style={{ flexShrink: 0 }} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Duolingo Fixed Bottom Action / Feedback Drawer */}
      <div className={`duo-bottom-bar ${isRevealed ? (isCorrect ? 'correct anim-slide-up' : 'wrong anim-slide-up') : ''}`}>
        <div className="duo-bottom-inner">
          {isRevealed ? (
            <>
              <div className={`duo-feedback-title ${isCorrect ? 'correct' : 'wrong'}`}>
                {isCorrect ? (
                  <>
                    <CheckCircle2 size={22} /> 정답이에요! {streak >= 3 ? `(${streak}연속 🔥)` : ''}
                  </>
                ) : (
                  <>
                    <XCircle size={22} /> 아쉬워요 · 정답 {q.answers.map((a) => CIRCLED[a - 1]).join(' ')}
                  </>
                )}
              </div>
              <div className="duo-feedback-text">{q.explanation}</div>
              <button
                className={`duo-btn ${isCorrect ? 'duo-btn-green' : 'duo-btn-red'}`}
                onClick={handleContinue}
              >
                {idx < questions.length - 1 ? '계속하기' : '학습 결과 보기'}
              </button>
            </>
          ) : isStudy ? (
            <button
              className="duo-btn duo-btn-green"
              disabled={!canCheck}
              onClick={handleCheckCurrent}
            >
              {canCheck
                ? '정답 확인'
                : q.multiSelect
                  ? `보기 2개를 선택하세요 (${selected.length}/2)`
                  : '보기를 선택하세요'}
            </button>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: idx > 0 ? '1fr 2fr' : '1fr', gap: 10 }}>
              {idx > 0 && (
                <button className="duo-btn duo-btn-outline" onClick={() => setIdx((i) => i - 1)}>
                  이전
                </button>
              )}
              {idx < questions.length - 1 ? (
                <button className="duo-btn duo-btn-blue" onClick={() => setIdx((i) => i + 1)}>
                  다음 문제 ({idx + 1}/{questions.length})
                </button>
              ) : (
                <button className="duo-btn duo-btn-green" onClick={handleFinishSession}>
                  시험 제출 및 채점하기
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Sheet Question Navigator */}
      {showNav && (
        <div className="sheet-backdrop" onClick={() => setShowNav(false)}>
          <div className="sheet-panel anim-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div className="section-header">
              <h3 className="section-title">
                문항 이동 ({answeredTotal}/{questions.length})
              </h3>
              <button className="icon-btn" onClick={() => setShowNav(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="q-nav-grid" style={{ marginBottom: 16 }}>
              {questions.map((item, i) => {
                const sel = selections[i] ?? [];
                const rev = (isStudy && checkedMap[i]) || submitted;
                let cls = 'q-nav-dot';
                if (i === idx) cls += ' current';
                if (rev) cls += arraysEqualSorted(sel, item.answers) ? ' correct' : ' wrong';
                else if (sel.length > 0) cls += ' answered';
                return (
                  <button
                    key={i}
                    className={cls}
                    onClick={() => {
                      setIdx(i);
                      setShowNav(false);
                    }}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            {!submitted && (
              <button
                className="duo-btn duo-btn-green"
                onClick={() => {
                  setShowNav(false);
                  handleFinishSession();
                }}
              >
                지금 바로 채점하기
              </button>
            )}
          </div>
        </div>
      )}

      {/* Zoomable Lightbox */}
      {lightboxImg && (
        <div className="lightbox" onClick={() => setLightboxImg(null)}>
          <div className="lightbox-header" onClick={(e) => e.stopPropagation()}>
            <strong style={{ fontSize: 13.5 }}>{lightboxImg.caption}</strong>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="btn btn-glass btn-sm"
                onClick={() => setLightboxZoom((z) => (z === 1 ? 2 : z === 2 ? 3 : 1))}
              >
                {lightboxZoom === 3 ? <ZoomOut size={15} /> : <ZoomIn size={15} />} {lightboxZoom}x
              </button>
              <button className="btn btn-glass btn-sm" onClick={() => setLightboxImg(null)}>
                <X size={16} /> 닫기
              </button>
            </div>
          </div>
          <div className="lightbox-scroll" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.caption}
              className="lightbox-zoom-img"
              style={{ width: `${lightboxZoom * 100}%` }}
              onClick={() => setLightboxZoom((z) => (z === 1 ? 2 : z === 2 ? 3 : 1))}
            />
          </div>
        </div>
      )}
    </div>
  );
};

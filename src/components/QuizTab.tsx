import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  FileImage,
  Grid,
  RotateCcw,
  Shuffle,
  Trophy,
  X,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MockTest, Question, UserProgress } from '../types';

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
  const [secondsLeft, setSecondsLeft] = useState(40 * 60);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption: string } | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState<1 | 2 | 3>(1);
  const [showNav, setShowNav] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setIdx(0);
    setSelections({});
    setCheckedMap({});
    setSubmitted(false);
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

  // Hub view when no session active
  if (!activeSession) {
    const wrongQuestions = progress.wrongKeys
      .map((k) => allQuestionsMap.get(k))
      .filter((x): x is Question & { sourceTestId: string } => Boolean(x));

    const bookmarkedQuestions = progress.bookmarks
      .map((k) => allQuestionsMap.get(k))
      .filter((x): x is Question & { sourceTestId: string } => Boolean(x));

    const startRandom40 = () => {
      const pool = Array.from(allQuestionsMap.values());
      const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 40);
      onStartSession('random-40', 'exam', shuffled, '랜덤 실전 모의고사 (40문항 · 40분)');
    };

    return (
      <div>
        <div className="card" style={{ marginBottom: 16 }}>
          <h2 className="section-title">
            <Trophy size={18} color="#2563eb" /> 필기 모의고사 센터 (총 {allQuestionsMap.size}문항)
          </h2>
          <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#475569' }}>
            2종 보통 필기시험은 <strong>40문항 · 40분 · 60점 이상 합격</strong>(1종 70점 이상)입니다.
            모바일에서는 <strong>좌·우 스와이프</strong>로 문제를 바로 넘길 수 있습니다.
          </p>

          <div className="grid-3">
            <button className="btn btn-primary" onClick={startRandom40}>
              <Shuffle size={16} /> 랜덤 40문항 실전 모의고사
            </button>
            <button
              className="btn btn-danger-soft"
              disabled={wrongQuestions.length === 0}
              onClick={() =>
                onStartSession(
                  'wrong-review',
                  'study',
                  wrongQuestions,
                  `오답노트 집중 복습 (${wrongQuestions.length}문항)`
                )
              }
            >
              <RotateCcw size={16} /> 오답노트 복습 ({wrongQuestions.length})
            </button>
            <button
              className="btn btn-secondary"
              disabled={bookmarkedQuestions.length === 0}
              onClick={() =>
                onStartSession(
                  'bookmarks',
                  'study',
                  bookmarkedQuestions,
                  `북마크 문제 (${bookmarkedQuestions.length}문항)`
                )
              }
            >
              <Bookmark size={16} /> 북마크 모아보기 ({bookmarkedQuestions.length})
            </button>
          </div>
        </div>

        <div className="grid-2">
          {tests.map((test) => {
            const solvedInTest = test.questions.filter(
              (q) => progress.answeredMap[`${test.id}:${q.num}`]
            ).length;
            const correctInTest = test.questions.filter(
              (q) => progress.answeredMap[`${test.id}:${q.num}`]?.correct
            ).length;
            const bestAttempt = progress.attempts
              .filter((a) => a.testId === test.id)
              .sort((a, b) => b.score - a.score)[0];

            return (
              <div key={test.id} className="test-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span className="badge badge-study">{test.stage}</span>
                    <span style={{ fontSize: 12, color: '#64748b' }}>권장 {test.recommendedDate.slice(5)}</span>
                  </div>
                  <h3 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 800 }}>{test.title}</h3>
                  <p style={{ margin: '0 0 12px', fontSize: 13, color: '#64748b' }}>{test.subtitle}</p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#475569', marginBottom: 6 }}>
                    <span>풀이 {solvedInTest}/{test.questions.length} · 정답 {correctInTest}개</span>
                    {bestAttempt && (
                      <strong style={{ color: bestAttempt.passed2 ? '#059669' : '#dc2626' }}>
                        최고 {bestAttempt.score}점 {bestAttempt.passed2 ? '(합격)' : '(미달)'}
                      </strong>
                    )}
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${Math.round((solvedInTest / Math.max(1, test.questions.length)) * 100)}%` }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => onStartSession(test.id, 'study')}
                  >
                    학습 모드 (즉시 해설)
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => onStartSession(test.id, 'exam')}
                  >
                    <Clock size={14} /> 실전 40분
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {progress.attempts.length > 0 && (
          <div className="card" style={{ marginTop: 16 }}>
            <h3 className="section-title">최근 모의고사 기록</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>회차</th>
                    <th>모드</th>
                    <th>정답</th>
                    <th>점수</th>
                    <th>2종 판정</th>
                  </tr>
                </thead>
                <tbody>
                  {[...progress.attempts]
                    .reverse()
                    .slice(0, 8)
                    .map((a, i) => (
                      <tr key={i}>
                        <td><strong>{a.testId}</strong></td>
                        <td>{a.mode === 'exam' ? '실전' : '학습'}</td>
                        <td>{a.correctCount}/{a.totalCount}</td>
                        <td><strong>{a.score}점</strong></td>
                        <td>
                          <span className={`badge ${a.passed2 ? 'badge-func' : 'badge-exam'}`}>
                            {a.passed2 ? '합격' : '불합격'}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Active Quiz Runner
  const questions = activeSession.questions;
  const q = questions[idx];
  const qKey = `${q.sourceTestId}:${q.num}`;
  const selected = selections[idx] ?? [];
  const isStudy = activeSession.mode === 'study';
  const isRevealed = (isStudy && Boolean(checkedMap[idx])) || submitted;
  const isCorrect = arraysEqualSorted(selected, q.answers);
  const isBookmarked = progress.bookmarks.includes(qKey);

  const handleChoose = (choiceNum: number) => {
    if (isRevealed) return;
    if (q.multiSelect) {
      let next: number[];
      if (selected.includes(choiceNum)) {
        next = selected.filter((n) => n !== choiceNum);
      } else {
        next = [...selected, choiceNum].slice(-2);
      }
      setSelections((prev) => ({ ...prev, [idx]: next }));
      if (isStudy && next.length === q.answers.length) {
        const ok = arraysEqualSorted(next, q.answers);
        setCheckedMap((prev) => ({ ...prev, [idx]: true }));
        onRecordAnswer(qKey, next, ok);
        if (ok && activeSession.testId === 'wrong-review') {
          onRemoveWrong(qKey);
        }
      }
    } else {
      const next = [choiceNum];
      setSelections((prev) => ({ ...prev, [idx]: next }));
      if (isStudy) {
        const ok = arraysEqualSorted(next, q.answers);
        setCheckedMap((prev) => ({ ...prev, [idx]: true }));
        onRecordAnswer(qKey, next, ok);
        if (ok && activeSession.testId === 'wrong-review') {
          onRemoveWrong(qKey);
        }
      }
    }
  };

  const handleSubmitExam = () => {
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
    onFinishAttempt(activeSession.testId, activeSession.mode, correctCnt, questions.length, score);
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
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.45) {
      if (dx < 0 && idx < questions.length - 1) {
        setIdx((i) => Math.min(questions.length - 1, i + 1));
      } else if (dx > 0 && idx > 0) {
        setIdx((i) => Math.max(0, i - 1));
      }
    }
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const answeredTotal = Object.keys(selections).filter((k) => (selections[Number(k)]?.length ?? 0) > 0).length;
  const pct = Math.round(((idx + 1) / questions.length) * 100);

  let examResultBanner = null;
  if (submitted) {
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
    const pass2 = score >= 60;
    examResultBanner = (
      <div
        className={`alert-box ${pass2 ? 'alert-info' : 'alert-critical'}`}
        style={{ marginBottom: 14, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}
      >
        <div>
          <strong style={{ fontSize: 15.5 }}>
            {pass2 ? '🎉 2종 보통 합격 기준 달성!' : '💪 조금만 더 복습하면 합격!'} — {score}점 ({correctCnt}/{questions.length})
          </strong>
          <div style={{ fontSize: 12.5, marginTop: 2 }}>
            틀린 문항은 오답노트에 자동 저장되었습니다.
          </div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={onExitSession}>
          목록으로
        </button>
      </div>
    );
  }

  const baseUrl = import.meta.env.BASE_URL;
  const cropImgUrl = q.cropImage ? `${baseUrl}${q.cropImage}` : null;
  const pageImgUrl = q.imagePage ? `${baseUrl}images/pages/${q.imagePage}.jpg` : null;

  return (
    <div className="quiz-runner-wrap">
      {/* Compact Sticky Quiz Top Bar */}
      <div className="quiz-topbar">
        <div className="quiz-topbar-row">
          <button className="btn btn-secondary btn-sm" onClick={onExitSession}>
            <ArrowLeft size={15} /> 목록
          </button>
          <div className="quiz-topbar-title">
            <span className="quiz-title-text">{activeSession.title}</span>
            <strong style={{ color: '#2563eb', whiteSpace: 'nowrap' }}>
              {idx + 1}/{questions.length}
            </strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {activeSession.mode === 'exam' && !submitted && (
              <span className="badge badge-warn" style={{ fontSize: 12, padding: '4px 8px' }}>
                <Clock size={12} /> {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </span>
            )}
            {!submitted && (
              <button className="btn btn-primary btn-sm" onClick={handleSubmitExam}>
                채점
              </button>
            )}
          </div>
        </div>
        <div className="progress-track" style={{ height: 5, marginTop: 8 }}>
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {examResultBanner}

      {showNav && (
        <div className="card" style={{ marginBottom: 14, padding: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <strong style={{ fontSize: 13 }}>문항 이동 ({answeredTotal}/{questions.length} 응답)</strong>
            <button className="btn btn-secondary btn-sm" onClick={() => setShowNav(false)}>
              닫기
            </button>
          </div>
          <div className="q-nav-grid">
            {questions.map((item, i) => {
              const sel = selections[i] ?? [];
              const rev = (isStudy && checkedMap[i]) || submitted;
              let cls = 'q-nav-dot';
              if (i === idx) cls += ' current';
              if (rev) {
                cls += arraysEqualSorted(sel, item.answers) ? ' correct' : ' wrong';
              } else if (sel.length > 0) {
                cls += ' answered';
              }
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
        </div>
      )}

      {/* Question Card with Left/Right Swipe Support */}
      <div
        className="quiz-question-box"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="badge badge-study">
              문제 {q.num} {q.bankNo ? `(공개 ${q.bankNo})` : ''}
            </span>
            {q.multiSelect && <span className="badge badge-exam">정답 2개</span>}
            {q.type === 'sign' && <span className="badge badge-warn">안전표지</span>}
            {(q.type === 'photo' || q.type === 'illustration') && <span className="badge badge-class">사진·상황</span>}
            {q.type === 'video_ref' && <span className="badge badge-warn">동영상형</span>}
          </div>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => onToggleBookmark(qKey)}
            style={{ color: isBookmarked ? '#d97706' : undefined }}
          >
            <Bookmark size={14} fill={isBookmarked ? '#d97706' : 'none'} />
            {isBookmarked ? '저장됨' : '북마크'}
          </button>
        </div>

        <h3 style={{ margin: '0 0 8px', fontSize: 16.5, fontWeight: 700, lineHeight: 1.55 }}>{q.question}</h3>

        {q.conditions && q.conditions.length > 0 && (
          <div className="condition-box">
            {q.conditions.map((c, i) => (
              <div key={i}>▪ {c}</div>
            ))}
          </div>
        )}

        {(cropImgUrl || pageImgUrl) && (
          <div className="quiz-img-wrap">
            {cropImgUrl && (
              <img
                src={cropImgUrl}
                alt={`문제 ${q.num} 그림`}
                className="quiz-img"
                onClick={() => openLightbox(cropImgUrl, `문제 ${q.num} 확대 이미지`)}
              />
            )}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 8 }}>
              {cropImgUrl && (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => openLightbox(cropImgUrl, `문제 ${q.num} 그림 확대`)}
                >
                  <ZoomIn size={13} /> 그림 확대
                </button>
              )}
              {pageImgUrl && (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => openLightbox(pageImgUrl, `문제지 원본 (${q.imagePage})`)}
                >
                  <FileImage size={13} /> 원본 페이지
                </button>
              )}
            </div>
          </div>
        )}

        {q.type === 'video_ref' && (
          <div className="alert-box alert-warning" style={{ margin: '10px 0' }}>
            동영상형 공개문제(교재 내 &quot;홈페이지 참조&quot;)입니다. 실제 시험에서는 영상이 재생되며, 교재 정답 기준 핵심 개념을 익혀두세요.
          </div>
        )}

        {/* Choices */}
        <div className="choice-list">
          {q.choices.map((choiceText, cIdx) => {
            const cNum = cIdx + 1;
            const isSel = selected.includes(cNum);
            const isAns = q.answers.includes(cNum);
            let cls = 'choice-btn';
            if (isRevealed) {
              if (isAns) cls += ' correct';
              else if (isSel && !isAns) cls += ' wrong';
            } else if (isSel) {
              cls += ' selected';
            }
            return (
              <button key={cNum} className={cls} onClick={() => handleChoose(cNum)}>
                <span className="choice-num">{cNum}</span>
                <span style={{ flex: 1 }}>{choiceText}</span>
                {isRevealed && isAns && <CheckCircle2 size={18} color="#059669" style={{ flexShrink: 0 }} />}
                {isRevealed && isSel && !isAns && <XCircle size={18} color="#dc2626" style={{ flexShrink: 0 }} />}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {isRevealed && (
          <div className={`explanation-box ${isCorrect ? '' : 'wrong'}`}>
            <div style={{ fontWeight: 800, marginBottom: 4 }}>
              {isCorrect ? '✅ 정답입니다!' : `❌ 오답입니다 · 정답: ${q.answers.map((a) => CIRCLED[a - 1]).join(' ')}`}
            </div>
            <div>{q.explanation}</div>
          </div>
        )}

        {/* Desktop inline Prev/Next */}
        <div className="quiz-desktop-actions">
          <button
            className="btn btn-secondary"
            disabled={idx === 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
          >
            <ArrowLeft size={16} /> 이전
          </button>
          <button className="btn btn-secondary" onClick={() => setShowNav((v) => !v)}>
            <Grid size={16} /> 문항표 ({answeredTotal}/{questions.length})
          </button>
          {idx < questions.length - 1 ? (
            <button className="btn btn-primary" onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))}>
              다음 문제 <ArrowRight size={16} />
            </button>
          ) : (
            <button className="btn btn-success" onClick={submitted ? onExitSession : handleSubmitExam}>
              {submitted ? '목록으로' : '전체 채점 완료'}
            </button>
          )}
        </div>

        <div className="swipe-hint">← 좌우로 밀어서 문제 이동 가능 →</div>
      </div>

      {/* Mobile Sticky One-Handed Bottom Quiz Action Bar */}
      <div className="mobile-quiz-dock">
        <button
          className="btn btn-secondary"
          disabled={idx === 0}
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
        >
          <ArrowLeft size={16} /> 이전
        </button>
        <button className="btn btn-secondary" onClick={() => setShowNav((v) => !v)}>
          <Grid size={15} /> {answeredTotal}/{questions.length}
        </button>
        {idx < questions.length - 1 ? (
          <button className="btn btn-primary" onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))}>
            다음 <ArrowRight size={16} />
          </button>
        ) : (
          <button className="btn btn-success" onClick={submitted ? onExitSession : handleSubmitExam}>
            {submitted ? '목록' : '채점 완료'}
          </button>
        )}
      </div>

      {/* Zoomable Lightbox */}
      {lightboxImg && (
        <div className="lightbox" onClick={() => setLightboxImg(null)}>
          <div className="lightbox-header" onClick={(e) => e.stopPropagation()}>
            <strong style={{ fontSize: 13.5 }}>{lightboxImg.caption}</strong>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setLightboxZoom((z) => (z === 1 ? 2 : z === 2 ? 3 : 1))}
              >
                {lightboxZoom === 3 ? <ZoomOut size={15} /> : <ZoomIn size={15} />} {lightboxZoom}x
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => setLightboxImg(null)}>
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

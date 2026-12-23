import React, { useMemo, useState } from 'react';
import {
  Car,
  CheckCircle2,
  Eye,
  EyeOff,
  Search,
  ShieldAlert,
  Sparkles,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { FUNCTIONAL_SCORING } from '../data/schedule';
import {
  SIGN_CATEGORIES,
  SignCategory,
  TRAFFIC_SIGNS,
  TrafficSignItem,
} from '../data/trafficSigns';
import { playCorrectSound, playWrongSound } from '../utils/sound';
import { COURSE_STAGES, FunctionalCourseSvg } from './FunctionalCourseSvg';
import { TrafficSignSvg } from './TrafficSignSvg';

const CAT_BADGE: Record<SignCategory, { label: string; cls: string }> = {
  warning: { label: '주의표지', cls: 'badge-gold' },
  regulatory: { label: '규제표지', cls: 'badge-red' },
  mandatory: { label: '지시표지', cls: 'badge-blue' },
  pavement: { label: '노면·보조', cls: 'badge-gray' },
};

interface SignQuizQ {
  target: TrafficSignItem;
  options: TrafficSignItem[];
}

function buildSignQuiz(count = 10): SignQuizQ[] {
  const shuffled = [...TRAFFIC_SIGNS].sort(() => Math.random() - 0.5).slice(0, count);
  return shuffled.map((target) => {
    const sameCat = TRAFFIC_SIGNS.filter((s) => s.id !== target.id && s.category === target.category);
    const otherCat = TRAFFIC_SIGNS.filter((s) => s.id !== target.id && s.category !== target.category);
    const distractors = [...sameCat.sort(() => Math.random() - 0.5), ...otherCat.sort(() => Math.random() - 0.5)].slice(
      0,
      3
    );
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    return { target, options };
  });
}

export const ReferenceTab: React.FC = () => {
  const [subTab, setSubTab] = useState<'signs' | 'functional'>('signs');
  const [category, setCategory] = useState<'all' | SignCategory>('all');
  const [onlyHighFreq, setOnlyHighFreq] = useState(false);
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [selectedSign, setSelectedSign] = useState<TrafficSignItem | null>(null);

  // Interactive Sign Speed Quiz state
  const [signQuiz, setSignQuiz] = useState<SignQuizQ[] | null>(null);
  const [sqIdx, setSqIdx] = useState(0);
  const [sqSelectedId, setSqSelectedId] = useState<string | null>(null);
  const [sqScore, setSqScore] = useState(0);
  const [sqDone, setSqDone] = useState(false);

  // Interactive Functional Course Map selected stage (1..7)
  const [courseStage, setCourseStage] = useState<number>(1);

  const filteredSigns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRAFFIC_SIGNS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (onlyHighFreq && !item.highFreq) return false;
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.shortDesc.toLowerCase().includes(q) ||
          item.examTip.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, onlyHighFreq, query]);

  const startSignQuiz = () => {
    setSignQuiz(buildSignQuiz(10));
    setSqIdx(0);
    setSqSelectedId(null);
    setSqScore(0);
    setSqDone(false);
  };

  const handleCardTap = (sign: TrafficSignItem) => {
    if (flashcardMode && !revealedIds.includes(sign.id)) {
      setRevealedIds((prev) => [...prev, sign.id]);
      return;
    }
    setSelectedSign(sign);
  };

  const activeCourseInfo = COURSE_STAGES.find((s) => s.num === courseStage) ?? COURSE_STAGES[0];

  // Inline Duolingo-style Sign Speed Quiz overlay
  if (signQuiz) {
    if (sqDone) {
      return (
        <div className="card" style={{ textAlign: 'center', padding: '32px 20px' }}>
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 26,
              background: sqScore >= 8 ? '#e7f9d7' : '#fff4e0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
            }}
          >
            <Trophy size={40} color={sqScore >= 8 ? '#58cc02' : '#ff9600'} />
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 900 }}>
            표지판 퀴즈 {sqScore} / {signQuiz.length} 정답!
          </h2>
          <p style={{ margin: '0 0 20px', fontSize: 14, color: '#4e5968' }}>
            {sqScore >= 8 ? '표지판 마스터 수준이에요!' : '한 번만 더 돌리면 표지판 문제는 100% 맞힐 수 있어요!'}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button className="duo-btn duo-btn-green" onClick={startSignQuiz}>
              <Zap size={18} /> 새 10문제 다시 도전
            </button>
            <button className="duo-btn duo-btn-outline" onClick={() => setSignQuiz(null)}>
              표지판 도감으로 돌아가기
            </button>
          </div>
        </div>
      );
    }

    const cur = signQuiz[sqIdx];
    const answered = sqSelectedId !== null;
    const isRight = sqSelectedId === cur.target.id;
    const pct = Math.round(((sqIdx + 1) / signQuiz.length) * 100);

    const pickOption = (id: string) => {
      if (answered) return;
      setSqSelectedId(id);
      if (id === cur.target.id) {
        setSqScore((s) => s + 1);
        playCorrectSound();
      } else {
        playWrongSound();
      }
    };

    const nextSignQ = () => {
      if (sqIdx < signQuiz.length - 1) {
        setSqIdx((i) => i + 1);
        setSqSelectedId(null);
      } else {
        setSqDone(true);
      }
    };

    return (
      <div className="card anim-fade-in" style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <button className="icon-btn" onClick={() => setSignQuiz(null)} aria-label="종료">
            <X size={18} />
          </button>
          <div className="duo-progress-track">
            <div className="duo-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span style={{ fontSize: 13, fontWeight: 800, color: '#4e5968' }}>
            {sqIdx + 1}/{signQuiz.length}
          </span>
        </div>

        <div style={{ textAlign: 'center', padding: '10px 0 18px' }}>
          <span className={`badge ${CAT_BADGE[cur.target.category].cls}`} style={{ marginBottom: 12 }}>
            {CAT_BADGE[cur.target.category].label}
          </span>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '6px 0 12px' }}>
            <TrafficSignSvg id={cur.target.id} size={132} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 800 }}>이 표지판의 이름은 무엇일까요?</div>
        </div>

        <div className="duo-choices" style={{ marginTop: 8 }}>
          {cur.options.map((opt, i) => {
            let cls = 'duo-choice';
            if (answered) {
              if (opt.id === cur.target.id) cls += ' correct';
              else if (opt.id === sqSelectedId) cls += ' wrong';
            }
            return (
              <button key={opt.id} className={cls} disabled={answered} onClick={() => pickOption(opt.id)}>
                <span className="duo-choice-badge">{i + 1}</span>
                <span style={{ flex: 1 }}>{opt.name}</span>
                {answered && opt.id === cur.target.id && <CheckCircle2 size={20} color="#58cc02" />}
                {answered && opt.id === sqSelectedId && opt.id !== cur.target.id && (
                  <XCircle size={20} color="#ff4b4b" />
                )}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            className="anim-slide-up"
            style={{
              marginTop: 16,
              padding: 14,
              borderRadius: 16,
              background: isRight ? '#e7f9d7' : '#ffebeb',
            }}
          >
            <div
              style={{
                fontWeight: 900,
                fontSize: 15.5,
                color: isRight ? '#2e7d00' : '#b91c1c',
                marginBottom: 4,
              }}
            >
              {isRight ? '✅ 정답이에요!' : `❌ 정답: ${cur.target.name}`}
            </div>
            <div style={{ fontSize: 13.5, color: '#191f28', marginBottom: 12 }}>{cur.target.examTip}</div>
            <button
              className={`duo-btn ${isRight ? 'duo-btn-green' : 'duo-btn-red'}`}
              onClick={nextSignQ}
            >
              {sqIdx < signQuiz.length - 1 ? '다음 표지판' : '결과 보기'}
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="segmented">
        <button
          className={`segmented-btn ${subTab === 'signs' ? 'active' : ''}`}
          onClick={() => setSubTab('signs')}
        >
          <ShieldAlert size={16} /> 교통안전표지 ({TRAFFIC_SIGNS.length})
        </button>
        <button
          className={`segmented-btn ${subTab === 'functional' ? 'active' : ''}`}
          onClick={() => setSubTab('functional')}
        >
          <Car size={16} /> 장내기능·채점
        </button>
      </div>

      {subTab === 'signs' ? (
        <div>
          {/* Clean Sign Speed Quiz Banner + Search & Filters */}
          <button
            className="duo-btn duo-btn-green"
            style={{ marginBottom: 14, padding: '13px 16px', fontSize: 15 }}
            onClick={startSignQuiz}
          >
            <Zap size={18} fill="#fff" /> 표지판 10문제 스피드 퀴즈 도전
          </button>

          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div className="search-input-wrap">
              <Search size={17} color="#8b95a1" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="표지판 검색 (예: 우선도로, 철길, 낙석, 횡풍...)"
                className="search-input"
              />
              {query && (
                <button className="icon-btn" style={{ width: 28, height: 28 }} onClick={() => setQuery('')}>
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="chip-scroll-row">
              {SIGN_CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  className={`filter-chip ${category === c.key ? 'active' : ''}`}
                  onClick={() => setCategory(c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button
                className={`btn btn-sm ${onlyHighFreq ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1 }}
                onClick={() => setOnlyHighFreq((v) => !v)}
              >
                <Sparkles size={14} /> 시험 빈출 ({TRAFFIC_SIGNS.filter((s) => s.highFreq).length})
              </button>
              <button
                className={`btn btn-sm ${flashcardMode ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1 }}
                onClick={() => {
                  setFlashcardMode((v) => !v);
                  setRevealedIds([]);
                }}
              >
                {flashcardMode ? <Eye size={14} /> : <EyeOff size={14} />}
                {flashcardMode ? '암기 모드 켜짐' : '이름 숨겨 암기'}
              </button>
            </div>
          </div>

          {flashcardMode && (
            <div
              style={{
                marginBottom: 12,
                padding: '10px 14px',
                borderRadius: 14,
                background: '#e7f9d7',
                color: '#2e7d00',
                fontSize: 13,
                fontWeight: 700,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>한 번 탭: 이름 공개 · 두 번 탭: 상세 해설</span>
              {revealedIds.length > 0 && (
                <button
                  className="btn btn-sm"
                  style={{ background: '#fff', color: '#2e7d00', padding: '4px 10px' }}
                  onClick={() => setRevealedIds([])}
                >
                  다시 가리기
                </button>
              )}
            </div>
          )}

          {filteredSigns.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 32, color: '#8b95a1' }}>
              검색 결과가 없습니다.
            </div>
          ) : (
            <div className="sign-grid">
              {filteredSigns.map((sign) => {
                const isHidden = flashcardMode && !revealedIds.includes(sign.id);
                const badge = CAT_BADGE[sign.category];
                return (
                  <button key={sign.id} className="sign-card" onClick={() => handleCardTap(sign)}>
                    <div className="sign-card-top">
                      <span className={`badge ${badge.cls}`} style={{ fontSize: 10.5, padding: '2px 7px' }}>
                        {badge.label}
                      </span>
                      {sign.highFreq && <span className="sign-star">★</span>}
                    </div>

                    <div className="sign-svg-stage">
                      <TrafficSignSvg id={sign.id} size={78} />
                    </div>

                    <div className="sign-card-name">
                      {isHidden ? (
                        <span style={{ color: '#8b95a1', fontWeight: 700 }}>탭해서 확인 ?</span>
                      ) : (
                        sign.name
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div>
          {/* Interactive Vector Functional Course Map */}
          <div className="card">
            <div className="section-header" style={{ marginBottom: 10 }}>
              <div>
                <h2 className="section-title">장내 기능시험 인터랙티브 코스</h2>
                <p className="section-sub">코스 번호 ①~⑦을 탭하면 구간별 감점·합격 팁이 표시됩니다</p>
              </div>
              <span className="badge badge-green">80점↑ 합격</span>
            </div>

            <FunctionalCourseSvg selectedStage={courseStage} onSelectStage={setCourseStage} />

            {/* Interactive Stage Pills */}
            <div className="chip-scroll-row" style={{ marginTop: 12 }}>
              {COURSE_STAGES.map((st) => (
                <button
                  key={st.num}
                  className={`filter-chip ${courseStage === st.num ? 'active' : ''}`}
                  onClick={() => setCourseStage(st.num)}
                >
                  {st.num}. {st.label.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Active Stage Spotlight Tip */}
            <div
              key={activeCourseInfo.num}
              className="anim-fade-in"
              style={{
                marginTop: 12,
                padding: '14px 16px',
                borderRadius: 16,
                background: '#e8f3ff',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <strong style={{ fontSize: 15, color: '#1b64da' }}>
                  {activeCourseInfo.num}단계 · {activeCourseInfo.label}
                </strong>
                <span className="badge badge-red">{activeCourseInfo.penalty}</span>
              </div>
              <div style={{ fontSize: 13.5, color: '#191f28', lineHeight: 1.55 }}>{activeCourseInfo.tip}</div>
            </div>
          </div>

          <div className="card">
            <h3 className="section-title" style={{ marginBottom: 12 }}>
              감점 기준 요약 (큰 감점 먼저 외우기)
            </h3>

            <div className="check-list" style={{ marginBottom: 16 }}>
              {FUNCTIONAL_SCORING.drivingItems
                .filter((r) => r.penalty >= 10)
                .map((row, i) => (
                  <div key={i} className="check-row" style={{ background: '#ffebeb', cursor: 'default' }}>
                    <span className="badge badge-red">-{row.penalty}점</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 800, color: '#191f28' }}>{row.item}</div>
                      <div style={{ fontSize: 12.5, color: '#4e5968', marginTop: 2 }}>{row.criteria}</div>
                    </div>
                  </div>
                ))}
            </div>

            <h4 style={{ margin: '0 0 8px', fontSize: 14, color: '#4e5968' }}>나머지 5점 감점 항목</h4>
            <div className="check-list">
              {[...FUNCTIONAL_SCORING.basicOps, ...FUNCTIONAL_SCORING.drivingItems.filter((r) => r.penalty < 10)].map(
                (row, i) => (
                  <div key={i} className="check-row" style={{ cursor: 'default' }}>
                    <span className="badge badge-gold">-{row.penalty}점</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>{row.item}</div>
                      <div style={{ fontSize: 12.5, color: '#4e5968', marginTop: 2 }}>{row.criteria}</div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sign Detail Bottom Sheet */}
      {selectedSign && (
        <div className="sheet-backdrop" onClick={() => setSelectedSign(null)}>
          <div className="sheet-panel anim-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div className="section-header" style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span className={`badge ${CAT_BADGE[selectedSign.category].cls}`}>
                  {CAT_BADGE[selectedSign.category].label}
                </span>
                {selectedSign.highFreq && <span className="badge badge-gold">★ 시험 빈출</span>}
              </div>
              <button className="icon-btn" onClick={() => setSelectedSign(null)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 0 18px' }}>
              <TrafficSignSvg id={selectedSign.id} size={136} />
              <h3 style={{ margin: '14px 0 6px', fontSize: 22, fontWeight: 900, letterSpacing: '-0.03em' }}>
                {selectedSign.name}
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, color: '#4e5968', textAlign: 'center' }}>
                {selectedSign.shortDesc}
              </p>
            </div>

            <div
              style={{
                padding: '14px 16px',
                borderRadius: 16,
                background: '#e8f3ff',
                color: '#1b64da',
                fontSize: 14,
                fontWeight: 700,
                lineHeight: 1.55,
                marginBottom: 14,
              }}
            >
              💡 시험 핵심 포인트: {selectedSign.examTip}
            </div>

            <button className="duo-btn duo-btn-green" onClick={() => setSelectedSign(null)}>
              확인했어요
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

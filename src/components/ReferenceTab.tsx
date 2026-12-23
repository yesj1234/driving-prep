import React, { useMemo, useState } from 'react';
import {
  Car,
  Eye,
  EyeOff,
  Search,
  ShieldAlert,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { FUNCTIONAL_SCORING } from '../data/schedule';
import {
  SIGN_CATEGORIES,
  SignCategory,
  TRAFFIC_SIGNS,
  TrafficSignItem,
} from '../data/trafficSigns';
import { TrafficSignSvg } from './TrafficSignSvg';

const CAT_BADGE: Record<SignCategory, { label: string; cls: string }> = {
  warning: { label: '주의표지', cls: 'badge-gold' },
  regulatory: { label: '규제표지', cls: 'badge-red' },
  mandatory: { label: '지시표지', cls: 'badge-blue' },
  pavement: { label: '노면·보조', cls: 'badge-gray' },
};

export const ReferenceTab: React.FC = () => {
  const [subTab, setSubTab] = useState<'signs' | 'functional'>('signs');
  const [category, setCategory] = useState<'all' | SignCategory>('all');
  const [onlyHighFreq, setOnlyHighFreq] = useState(false);
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [selectedSign, setSelectedSign] = useState<TrafficSignItem | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [zoom, setZoom] = useState<1 | 2 | 3>(2);
  const baseUrl = import.meta.env.BASE_URL;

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

  const handleCardTap = (sign: TrafficSignItem) => {
    if (flashcardMode && !revealedIds.includes(sign.id)) {
      setRevealedIds((prev) => [...prev, sign.id]);
      return;
    }
    setSelectedSign(sign);
  };

  const openViewer = (src: string, title: string, initialZoom: 1 | 2 | 3 = 2) => {
    setZoom(initialZoom);
    setLightbox({ src, title });
  };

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
          {/* Clean Filter & Search Controls */}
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
                <Sparkles size={14} /> 시험 빈출만 ({TRAFFIC_SIGNS.filter((s) => s.highFreq).length})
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
                {flashcardMode ? '암기 모드 켜짐' : '암기 모드 (이름 숨김)'}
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
              <span>표지판을 한 번 탭하면 이름 공개, 한 번 더 탭하면 상세 해설!</span>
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

          {/* Crisp Vector Sign Grid */}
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
          <div className="card">
            <div className="section-header">
              <div>
                <h2 className="section-title">장내 기능시험 배치도</h2>
                <p className="section-sub">80점 이상 합격 · 01/04~05 기능교육 예습용</p>
              </div>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => openViewer(`${baseUrl}images/functional-course.jpg`, '장내 기능시험 배치도', 2)}
              >
                <ZoomIn size={14} /> 확대
              </button>
            </div>

            <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid #e5e8eb' }}>
              <img
                src={`${baseUrl}images/functional-course.jpg`}
                alt="장내 기능시험 배치도"
                style={{ width: '100%', display: 'block', cursor: 'zoom-in' }}
                onClick={() => openViewer(`${baseUrl}images/functional-course.jpg`, '장내 기능시험 배치도', 2)}
              />
            </div>
          </div>

          <div className="card">
            <h3 className="section-title" style={{ marginBottom: 12 }}>
              핵심 감점 기준 (큰 감점 먼저 외우기)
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
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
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

      {/* Functional Course Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <div className="lightbox-header" onClick={(e) => e.stopPropagation()}>
            <strong style={{ fontSize: 13.5 }}>{lightbox.title}</strong>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="btn btn-glass btn-sm"
                onClick={() => setZoom((z) => (z === 1 ? 2 : z === 2 ? 3 : 1))}
              >
                {zoom === 3 ? <ZoomOut size={15} /> : <ZoomIn size={15} />} {zoom}x
              </button>
              <button className="btn btn-glass btn-sm" onClick={() => setLightbox(null)}>
                <X size={16} /> 닫기
              </button>
            </div>
          </div>
          <div className="lightbox-scroll" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="lightbox-zoom-img"
              style={{ width: `${zoom * 100}%` }}
              onClick={() => setZoom((z) => (z === 1 ? 2 : z === 2 ? 3 : 1))}
            />
          </div>
        </div>
      )}
    </div>
  );
};

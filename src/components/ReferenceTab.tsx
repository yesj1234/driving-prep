import React, { useState } from 'react';
import { Car, ShieldAlert, X, ZoomIn, ZoomOut } from 'lucide-react';
import { FUNCTIONAL_SCORING } from '../data/schedule';

export const ReferenceTab: React.FC = () => {
  const [subTab, setSubTab] = useState<'signs' | 'functional'>('signs');
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [zoom, setZoom] = useState<1 | 2 | 3>(2);
  const baseUrl = import.meta.env.BASE_URL;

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
          <ShieldAlert size={16} /> 교통안전표지
        </button>
        <button
          className={`segmented-btn ${subTab === 'functional' ? 'active' : ''}`}
          onClick={() => setSubTab('functional')}
        >
          <Car size={16} /> 장내기능·채점
        </button>
      </div>

      {subTab === 'signs' ? (
        <div className="card">
          <div className="section-header">
            <div>
              <h2 className="section-title">교통안전표지 일람표</h2>
              <p className="section-sub">이미지를 누르면 2x·3x 배율로 확대됩니다</p>
            </div>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => openViewer(`${baseUrl}images/signs-poster.jpg`, '교통안전표지 일람표', 2)}
            >
              <ZoomIn size={14} /> 확대
            </button>
          </div>

          <div className="bento-grid" style={{ marginBottom: 14 }}>
            <div className="bento-tile" style={{ background: '#fef9c3', boxShadow: 'none', padding: 12, gap: 4 }}>
              <strong style={{ fontSize: 13.5, color: '#713f12' }}>▲ 주의표지</strong>
              <span style={{ fontSize: 12, color: '#854d0e' }}>노랑 삼각 · 위험 경고</span>
            </div>
            <div className="bento-tile" style={{ background: '#ffebeb', boxShadow: 'none', padding: 12, gap: 4 }}>
              <strong style={{ fontSize: 13.5, color: '#b91c1c' }}>⭕ 규제표지</strong>
              <span style={{ fontSize: 12, color: '#991b1b' }}>빨강 테두리 · 금지·제한</span>
            </div>
            <div className="bento-tile" style={{ background: '#e8f3ff', boxShadow: 'none', padding: 12, gap: 4 }}>
              <strong style={{ fontSize: 13.5, color: '#1b64da' }}>🔵 지시표지</strong>
              <span style={{ fontSize: 12, color: '#1e40af' }}>파랑 도형 · 통행 지시</span>
            </div>
            <div className="bento-tile" style={{ background: '#f1f3f5', boxShadow: 'none', padding: 12, gap: 4 }}>
              <strong style={{ fontSize: 13.5, color: '#334155' }}>⬜ 보조표지</strong>
              <span style={{ fontSize: 12, color: '#475569' }}>흰 사각 · 거리·시간 보충</span>
            </div>
          </div>

          <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid #e5e8eb' }}>
            <img
              src={`${baseUrl}images/signs-poster.jpg`}
              alt="교통안전표지 일람표"
              style={{ width: '100%', display: 'block', cursor: 'zoom-in' }}
              onClick={() => openViewer(`${baseUrl}images/signs-poster.jpg`, '교통안전표지 일람표', 2)}
            />
          </div>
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

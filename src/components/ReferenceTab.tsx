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
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button
          className={`btn ${subTab === 'signs' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1 }}
          onClick={() => setSubTab('signs')}
        >
          <ShieldAlert size={16} /> 교통안전표지 일람표
        </button>
        <button
          className={`btn ${subTab === 'functional' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1 }}
          onClick={() => setSubTab('functional')}
        >
          <Car size={16} /> 장내기능 · 채점표
        </button>
      </div>

      {subTab === 'signs' ? (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <h2 className="section-title" style={{ margin: 0 }}>
              <ShieldAlert size={18} color="#2563eb" /> 교통안전표지 일람표
            </h2>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => openViewer(`${baseUrl}images/signs-poster.jpg`, '교통안전표지 일람표 (터치로 확대/축소)', 2)}
            >
              <ZoomIn size={14} /> 2배 확대해서 보기
            </button>
          </div>

          <div className="grid-4" style={{ marginBottom: 14 }}>
            <div style={{ background: '#fef9c3', border: '1px solid #fde047', borderRadius: 12, padding: 10 }}>
              <strong style={{ fontSize: 13 }}>▲ 주의표지</strong>
              <div style={{ fontSize: 11.5, color: '#713f12', marginTop: 2 }}>노랑 삼각 · 위험 미리 경고</div>
            </div>
            <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 12, padding: 10 }}>
              <strong style={{ fontSize: 13 }}>⭕ 규제표지</strong>
              <div style={{ fontSize: 11.5, color: '#991b1b', marginTop: 2 }}>빨강 테두리 · 금지·제한·정지</div>
            </div>
            <div style={{ background: '#dbeafe', border: '1px solid #93c5fd', borderRadius: 12, padding: 10 }}>
              <strong style={{ fontSize: 13 }}>🔵 지시표지</strong>
              <div style={{ fontSize: 11.5, color: '#1e3a8a', marginTop: 2 }}>파랑 도형 · 통행방법 지시</div>
            </div>
            <div style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: 12, padding: 10 }}>
              <strong style={{ fontSize: 13 }}>⬜ 보조표지</strong>
              <div style={{ fontSize: 11.5, color: '#334155', marginTop: 2 }}>흰 사각 · 거리·시간·견인 보충</div>
            </div>
          </div>

          <p style={{ margin: '0 0 8px', fontSize: 12.5, color: '#64748b' }}>
            이미지를 탭하면 모바일에서도 작은 표지판 글씨까지 2x·3x 배율로 확대해 좌우·상하로 스크롤하며 볼 수 있습니다.
          </p>

          <div style={{ textAlign: 'center', background: '#f8fafc', padding: 8, borderRadius: 12, border: '1px solid #e2e8f0' }}>
            <img
              src={`${baseUrl}images/signs-poster.jpg`}
              alt="교통안전표지 일람표"
              style={{ width: '100%', borderRadius: 8, cursor: 'zoom-in' }}
              onClick={() => openViewer(`${baseUrl}images/signs-poster.jpg`, '교통안전표지 일람표 (터치로 확대/축소)', 2)}
            />
          </div>
        </div>
      ) : (
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <h2 className="section-title" style={{ margin: 0 }}>
                <Car size={18} color="#059669" /> 장내 기능시험 배치도 (01/04·05 대비)
              </h2>
              <button
                className="btn btn-primary btn-sm"
                onClick={() =>
                  openViewer(`${baseUrl}images/functional-course.jpg`, '장내 기능시험 배치도 및 채점기준', 2)
                }
              >
                <ZoomIn size={14} /> 크게 보기
              </button>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: '#475569' }}>
              100점 만점 중 <strong>{FUNCTIONAL_SCORING.passScore}점 이상 합격</strong>입니다. 순서: ① 운전장치 조작 → ③ 경사로 → 교차로 → ⑤ 직각주차(T자) → 교차로 → ⑦ 가속구간(20km/h↑) → 도착 (전구간 ② 돌발 대비!).
            </p>
            <div style={{ textAlign: 'center', background: '#f8fafc', padding: 8, borderRadius: 12, border: '1px solid #e2e8f0' }}>
              <img
                src={`${baseUrl}images/functional-course.jpg`}
                alt="장내 기능시험 배치도"
                style={{ width: '100%', maxWidth: 680, borderRadius: 8, cursor: 'zoom-in' }}
                onClick={() =>
                  openViewer(`${baseUrl}images/functional-course.jpg`, '장내 기능시험 배치도 및 채점기준', 2)
                }
              />
            </div>
          </div>

          <div className="card">
            <h3 className="section-title">제 1·2종 보통면허 기능시험 감점 기준표</h3>
            <h4 style={{ margin: '0 0 8px', fontSize: 14, color: '#2563eb' }}>기본 조작 (각 5점 감점)</h4>
            <table className="data-table" style={{ marginBottom: 16 }}>
              <thead>
                <tr>
                  <th>시험 항목</th>
                  <th style={{ width: 68 }}>감점</th>
                  <th>채점 방법</th>
                </tr>
              </thead>
              <tbody>
                {FUNCTIONAL_SCORING.basicOps.map((row, i) => (
                  <tr key={i}>
                    <td><strong>{row.item}</strong></td>
                    <td style={{ whiteSpace: 'nowrap' }}><span className="badge badge-warn">-{row.penalty}점</span></td>
                    <td>{row.criteria}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h4 style={{ margin: '0 0 8px', fontSize: 14, color: '#dc2626' }}>기본 주행 (차로준수 15점 · 돌발/경사로/가속/주차 10점)</h4>
            <table className="data-table">
              <thead>
                <tr>
                  <th>시험 항목</th>
                  <th style={{ width: 68 }}>감점</th>
                  <th>채점 방법</th>
                </tr>
              </thead>
              <tbody>
                {FUNCTIONAL_SCORING.drivingItems.map((row, i) => (
                  <tr key={i}>
                    <td><strong>{row.item}</strong></td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span className={`badge ${row.penalty >= 10 ? 'badge-exam' : 'badge-warn'}`}>
                        -{row.penalty}점
                      </span>
                    </td>
                    <td>{row.criteria}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <div className="lightbox-header" onClick={(e) => e.stopPropagation()}>
            <strong style={{ fontSize: 13.5 }}>{lightbox.title}</strong>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setZoom((z) => (z === 1 ? 2 : z === 2 ? 3 : 1))}
              >
                {zoom === 3 ? <ZoomOut size={15} /> : <ZoomIn size={15} />} {zoom}x
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => setLightbox(null)}>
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

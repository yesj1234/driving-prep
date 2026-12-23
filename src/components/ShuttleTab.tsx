import React, { useState } from 'react';
import {
  AlertTriangle,
  Bus,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
} from 'lucide-react';
import { ACADEMY_INFO, SHUTTLE_5 } from '../data/schedule';

export const ShuttleTab: React.FC = () => {
  const [selectedRound, setSelectedRound] = useState<number>(1);
  const [showFullTable, setShowFullTable] = useState<boolean>(false);
  const [showRules, setShowRules] = useState<boolean>(false);

  const activeSlot = SHUTTLE_5.slots.find((s) => s.round === selectedRound) ?? SHUTTLE_5.slots[0];

  return (
    <div>
      {/* 1. Hero 3-Step Visual Shuttle Card (Zero Wall of Text) */}
      <section className="card">
        <div className="section-header" style={{ marginBottom: 10 }}>
          <div>
            <span className="badge badge-blue" style={{ marginBottom: 6 }}>
              내 탑승 노선 · {SHUTTLE_5.busName}
            </span>
            <h2 className="section-title" style={{ fontSize: 20 }}>
              <Bus size={20} color="#3182f6" /> {SHUTTLE_5.myStop}
            </h2>
            <p className="section-sub">{SHUTTLE_5.operatingDays}</p>
          </div>
        </div>

        {/* Big Clear 3-Step Timeline */}
        <div className="step-strip">
          <div className="step-box" style={{ background: '#ffebeb', color: '#b91c1c' }}>
            <div className="step-box-label">① 전화 마감</div>
            <div className="step-box-time">{activeSlot.callBefore}</div>
          </div>
          <div className="step-box" style={{ background: '#e8f3ff', color: '#1b64da' }}>
            <div className="step-box-label">② 난곡 탑승</div>
            <div className="step-box-time">{activeSlot.nangokPickup}</div>
          </div>
          <div className="step-box" style={{ background: '#e7f9d7', color: '#2e7d00' }}>
            <div className="step-box-label">③ 학원 도착</div>
            <div className="step-box-time">{activeSlot.academyArrive}</div>
          </div>
        </div>

        <div
          style={{
            marginTop: 12,
            padding: '10px 12px',
            borderRadius: 12,
            background: '#fff4e0',
            color: '#92400e',
            fontSize: 13,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <AlertTriangle size={16} style={{ flexShrink: 0 }} />
          <span>운행 1시간 전 기사님께 꼭 전화 후 탑승하세요!</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 8, marginTop: 14 }}>
          <a className="btn btn-primary" href={`tel:${SHUTTLE_5.driverPhone}`}>
            <Phone size={16} /> 기사님 전화
          </a>
          <a className="btn btn-secondary" href={`tel:${ACADEMY_INFO.phone}`}>
            <Phone size={15} /> 학원 전화
          </a>
        </div>
      </section>

      {/* 2. Quick Recommended Trips + Collapsible Full Timetable */}
      <section className="card">
        <div className="section-header">
          <div>
            <h3 className="section-title">
              <Clock size={18} color="#3182f6" /> 자주 타는 회차 빠른 선택
            </h3>
            <p className="section-sub">회차를 누르면 위 3단계 시각이 자동 계산됩니다</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
          {[
            { round: 1, title: '09:00 등원', sub: '08:26 탑승' },
            { round: 4, title: '기능 후 퇴송', sub: '11:00 출발' },
            { round: 5, title: '학과 후 퇴송', sub: '12:55 출발' },
          ].map((preset) => (
            <button
              key={preset.round}
              className="bento-tile clickable"
              style={{
                padding: '12px 10px',
                background: selectedRound === preset.round ? '#e8f3ff' : '#f7f9fc',
                borderColor: selectedRound === preset.round ? '#3182f6' : 'transparent',
                boxShadow: 'none',
                gap: 4,
              }}
              onClick={() => setSelectedRound(preset.round)}
            >
              <span style={{ fontSize: 12.5, fontWeight: 800, color: selectedRound === preset.round ? '#1b64da' : '#191f28' }}>
                {preset.title}
              </span>
              <span style={{ fontSize: 12, color: '#4e5968', fontWeight: 600 }}>{preset.sub}</span>
            </button>
          ))}
        </div>

        <button
          className="btn btn-secondary"
          style={{ width: '100%' }}
          onClick={() => setShowFullTable((v) => !v)}
        >
          {showFullTable ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          5호차 전체 시간표 (1~12회차) {showFullTable ? '접기' : '펼치기'}
        </button>

        {showFullTable && (
          <div style={{ marginTop: 12, overflowX: 'auto' }}>
            <table className="data-table shuttle-table">
              <thead>
                <tr>
                  <th>회차</th>
                  <th>전화(1h전)</th>
                  <th>난곡 탑승</th>
                  <th>학원 출발</th>
                  <th>도착</th>
                </tr>
              </thead>
              <tbody>
                {SHUTTLE_5.slots.map((slot) => (
                  <tr
                    key={slot.round}
                    className={slot.round === selectedRound ? 'highlight-row' : ''}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedRound(slot.round)}
                  >
                    <td>
                      <div>{slot.round}회</div>
                      {slot.note && (
                        <div style={{ fontSize: 10.5, color: '#3182f6', fontWeight: 700 }}>
                          {slot.note.replace(' 추천!', '')}
                        </div>
                      )}
                    </td>
                    <td style={{ color: '#b91c1c', fontWeight: 700 }}>{slot.callBefore}</td>
                    <td style={{ color: '#1b64da', fontWeight: 700 }}>{slot.nangokPickup}</td>
                    <td>{slot.academyDepart}</td>
                    <td>{slot.academyArrive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 3. Gangseo Test Center Free Shuttle & Academy Info */}
      <section className="card">
        <div className="section-header">
          <div>
            <h3 className="section-title">
              <MapPin size={18} color="#2e7d00" /> 강서시험장 무료셔틀 · 학원 규정
            </h3>
            <p className="section-sub">월~금 오전 09:00 학원 출발 (1회차 탑승 시 바로 연계)</p>
          </div>
        </div>

        <div className="check-list" style={{ marginBottom: 12 }}>
          <div className="check-row" style={{ background: '#ffebeb', cursor: 'default' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#b91c1c' }}>입·퇴실 카드 체크 필수</div>
              <div style={{ fontSize: 13, color: '#7f1d1d', marginTop: 2 }}>
                누락 시 교육 불인정 → 보충비 시간당 69,300원
              </div>
            </div>
          </div>
          <div className="check-row" style={{ background: '#f7f9fc', cursor: 'default' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 800 }}>예약 취소는 48시간 전 전화만 가능</div>
              <div style={{ fontSize: 13, color: '#4e5968', marginTop: 2 }}>
                영업일 기준 · 전화 예약 불가(방문 예약만 가능)
              </div>
            </div>
          </div>
        </div>

        <button
          className="btn btn-secondary"
          style={{ width: '100%' }}
          onClick={() => setShowRules((v) => !v)}
        >
          {showRules ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          단계별 시험 비용 & 학원 상세정보 {showRules ? '접기' : '보기'}
        </button>

        {showRules && (
          <div style={{ marginTop: 14 }}>
            <table className="data-table" style={{ marginBottom: 14 }}>
              <thead>
                <tr>
                  <th>단계</th>
                  <th>내역</th>
                  <th>합계</th>
                </tr>
              </thead>
              <tbody>
                {ACADEMY_INFO.fees.map((f, i) => (
                  <tr key={i}>
                    <td><strong>{f.step}</strong></td>
                    <td style={{ fontSize: 12.5, color: '#4e5968' }}>{f.detail}</td>
                    <td style={{ whiteSpace: 'nowrap' }}><strong>{f.total}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ fontSize: 13, color: '#4e5968', marginBottom: 10 }}>
              {ACADEMY_INFO.name} · {ACADEMY_INFO.hoursWeekday} / {ACADEMY_INFO.hoursWeekend}
            </div>
            <a
              href={ACADEMY_INFO.website}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              홈페이지 열기 <ExternalLink size={13} />
            </a>
          </div>
        )}
      </section>
    </div>
  );
};

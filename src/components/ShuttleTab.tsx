import React, { useState } from 'react';
import { AlertTriangle, Bus, Clock, ExternalLink, Info, MapPin, Phone } from 'lucide-react';
import { ACADEMY_INFO, SHUTTLE_5 } from '../data/schedule';

export const ShuttleTab: React.FC = () => {
  const [selectedRound, setSelectedRound] = useState<number>(1);
  const activeSlot = SHUTTLE_5.slots.find((s) => s.round === selectedRound) ?? SHUTTLE_5.slots[0];

  return (
    <div>
      {/* Highlight Shuttle 5 Card */}
      <div className="card" style={{ borderColor: '#93c5fd', background: 'linear-gradient(180deg, #eff6ff 0%, #ffffff 35%)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge badge-study" style={{ marginBottom: 6 }}>
              내 탑승 노선 · {SHUTTLE_5.busName}
            </span>
            <h2 className="section-title" style={{ margin: '0 0 4px', fontSize: 20 }}>
              <Bus size={20} color="#2563eb" /> {SHUTTLE_5.myStop}
            </h2>
            <div style={{ fontSize: 13, color: '#475569' }}>{SHUTTLE_5.routeLabel}</div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{SHUTTLE_5.operatingDays}</div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <a className="btn btn-primary" href={`tel:${SHUTTLE_5.driverPhone}`}>
              <Phone size={16} /> 기사님 전화 ({SHUTTLE_5.driverPhone})
            </a>
            <a className="btn btn-secondary" href={`tel:${ACADEMY_INFO.phone}`}>
              <Phone size={16} /> 학원 ({ACADEMY_INFO.phone})
            </a>
          </div>
        </div>

        <div className="alert-box alert-critical" style={{ marginTop: 14 }}>
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>{SHUTTLE_5.rule}</strong>
            <div style={{ marginTop: 3 }}>
              예약된 <strong>09:00 수업</strong> 기준: <strong>07:26까지 전화</strong> →{' '}
              <strong>08:26 난곡사거리 허브약국앞 탑승</strong> → <strong>08:45 학원 도착</strong>
            </div>
          </div>
        </div>

        {/* Interactive call-time calculator */}
        <div
          style={{
            marginTop: 14,
            padding: 14,
            borderRadius: 12,
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Clock size={15} color="#2563eb" /> 선택 회차 전화/탑승 타임라인 ({activeSlot.round}회차)
          </div>
          <div className="grid-3">
            <div style={{ background: '#fef2f2', padding: 10, borderRadius: 10, border: '1px solid #fecaca' }}>
              <div style={{ fontSize: 11, color: '#991b1b' }}>① 기사님 전화 마감 (1시간 전)</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#dc2626' }}>{activeSlot.callBefore}</div>
            </div>
            <div style={{ background: '#eff6ff', padding: 10, borderRadius: 10, border: '1px solid #bfdbfe' }}>
              <div style={{ fontSize: 11, color: '#1e40af' }}>② 난곡사거리 허브약국앞 탑승</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#2563eb' }}>{activeSlot.nangokPickup}</div>
            </div>
            <div style={{ background: '#ecfdf5', padding: 10, borderRadius: 10, border: '1px solid #a7f3d0' }}>
              <div style={{ fontSize: 11, color: '#065f46' }}>③ 학원 도착 예정</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#059669' }}>{activeSlot.academyArrive}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Timetable */}
      <div className="card" style={{ marginTop: 16 }}>
        <h3 className="section-title">
          <Clock size={18} color="#2563eb" /> 5호차 전체 시간표 (클릭하여 전화 시각 확인)
        </h3>
        <div style={{ overflowX: 'auto' }}>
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
                  className={slot.round === selectedRound || slot.note ? 'highlight-row' : ''}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedRound(slot.round)}
                >
                  <td>
                    <div>{slot.round}회</div>
                    {slot.note && (
                      <div style={{ fontSize: 10.5, color: '#2563eb', fontWeight: 700, marginTop: 2 }}>
                        {slot.note.replace(' 추천!', '')}
                      </div>
                    )}
                  </td>
                  <td style={{ color: '#dc2626', fontWeight: 700 }}>{slot.callBefore}</td>
                  <td style={{ color: '#2563eb', fontWeight: 700 }}>{slot.nangokPickup}</td>
                  <td>{slot.academyDepart}</td>
                  <td>{slot.academyArrive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Gangseo Test Center Free Shuttle */}
      <div className="card" style={{ marginTop: 16 }}>
        <h3 className="section-title">
          <MapPin size={18} color="#059669" /> 강서운전면허시험장 무료셔틀 & 학원 안내
        </h3>
        <div className="alert-box alert-info" style={{ marginBottom: 14 }}>
          <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>{ACADEMY_INFO.examShuttle}</strong>
            <div style={{ marginTop: 3 }}>
              필기시험 당일 5호차 1회차(08:26 탑승 → 08:45 학원 도착)를 이용하면 <strong>09:00 강서시험장 무료셔틀</strong>에 맞춰 바로 출발할 수 있습니다! (학과수업일 12/28에 사무실에 미리 말씀해 두면 더욱 안전합니다.)
            </div>
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: 14 }}>
          <div style={{ padding: 14, borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>{ACADEMY_INFO.name}</div>
            <div style={{ fontSize: 13, color: '#475569' }}>전화: {ACADEMY_INFO.phone}</div>
            <div style={{ fontSize: 13, color: '#475569' }}>{ACADEMY_INFO.hoursWeekday}</div>
            <div style={{ fontSize: 13, color: '#475569' }}>{ACADEMY_INFO.hoursWeekend}</div>
            <a
              href={ACADEMY_INFO.website}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
              style={{ marginTop: 10 }}
            >
              홈페이지 (www.sgcar.co.kr) <ExternalLink size={13} />
            </a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ACADEMY_INFO.rules.map((r, i) => (
              <div key={i} className={`alert-box alert-${r.severity}`} style={{ padding: '10px 12px' }}>
                <div>
                  <strong>{r.title}</strong>
                  <div style={{ fontSize: 12, marginTop: 2 }}>{r.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <h4 style={{ margin: '12px 0 8px', fontSize: 14.5 }}>단계별 시험 비용 요약</h4>
        <table className="data-table">
          <thead>
            <tr>
              <th>단계</th>
              <th>세부 내역</th>
              <th>합계</th>
            </tr>
          </thead>
          <tbody>
            {ACADEMY_INFO.fees.map((f, i) => (
              <tr key={i}>
                <td><strong>{f.step}</strong></td>
                <td>{f.detail}</td>
                <td><strong>{f.total}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

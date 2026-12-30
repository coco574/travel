import { ArrowRight, CalendarDays, MapPin, Minus, Plus, Wallet } from 'lucide-react'
import { MAX_DAYS, addDaysISO, countDaysInclusive, formatDayLabel } from '../utils/date.js'
import { formatKRW } from '../utils/format.js'
import RegionCarousel from './RegionCarousel.jsx'

function Stat({ icon, label, value }) {
  return (
    <div className="stat">
      {icon}
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export default function HomeView({ trip, dayCount, placeCount, grandTotal, onUpdateTrip, onStart, onTrip }) {
  // 출발일을 바꿔도 정해둔 여행 일수는 유지합니다.
  const changeStart = (e) => {
    if (!e.target.value) return
    onUpdateTrip({ startDate: e.target.value, endDate: addDaysISO(e.target.value, dayCount - 1) })
  }

  // 여행 일수를 바꾸면 도착일을 다시 계산합니다.
  const changeDays = (days) => {
    const next = Math.min(MAX_DAYS, Math.max(1, days))
    onUpdateTrip({ endDate: addDaysISO(trip.startDate, next - 1) })
  }

  return (
    <div className="home">
      <section className="card trip-setup" aria-label="여행 기간 정하기">
        <h2 className="card-title">언제, 며칠 동안 떠나나요?</h2>

        <div className="setup-row">
          <label className="field">
            <span>출발일</span>
            <input type="date" value={trip.startDate} onChange={changeStart} />
          </label>

          <div className="field">
            <span>여행 기간</span>
            <div className="stepper" role="group" aria-label="여행 일수">
              <button
                type="button"
                className="icon-btn"
                aria-label="하루 줄이기"
                onClick={() => changeDays(dayCount - 1)}
                disabled={dayCount <= 1}
              >
                <Minus size={18} aria-hidden="true" />
              </button>
              <output className="stepper-value">{dayCount}일</output>
              <button
                type="button"
                className="icon-btn"
                aria-label="하루 늘리기"
                onClick={() => changeDays(dayCount + 1)}
                disabled={dayCount >= MAX_DAYS}
              >
                <Plus size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <p className="settings-hint">
          {formatDayLabel(trip.startDate)} ~ {formatDayLabel(trip.endDate)} (총 {countDaysInclusive(trip.startDate, trip.endDate)}일, 최대 {MAX_DAYS}일)
        </p>
      </section>

      <section className="home-hero">
        <p>나의 여행</p>
        <h2>{trip.title}</h2>
        <p>
          {formatDayLabel(trip.startDate)} ~ {formatDayLabel(trip.endDate)} · {dayCount}일
        </p>
        <button type="button" className="btn btn-accent" onClick={onStart} style={{ marginTop: 16 }}>
          관광지 고르기 <ArrowRight size={18} aria-hidden="true" />
        </button>
      </section>

      <section className="stat-grid" aria-label="여행 요약">
        <Stat icon={<CalendarDays size={20} aria-hidden="true" />} label="여행 기간" value={`${dayCount}일`} />
        <Stat icon={<MapPin size={20} aria-hidden="true" />} label="담은 관광지" value={`${placeCount}곳`} />
        <Stat icon={<Wallet size={20} aria-hidden="true" />} label="예상 경비" value={formatKRW(grandTotal)} />
      </section>

      <RegionCarousel />

      <button type="button" className="btn btn-primary" onClick={onTrip} style={{ width: '100%', marginTop: 14 }}>
        내 일정 자세히 보기
      </button>
    </div>
  )
}

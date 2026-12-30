import { MAX_DAYS, addDaysISO } from '../utils/date.js'

export default function TripSettings({ trip, dayCount, onChange }) {
  // 날짜 입력을 지웠을 때(빈 값)는 무시해서 상태가 깨지지 않도록 합니다.
  const handleDate = (key) => (e) => {
    if (e.target.value) onChange({ [key]: e.target.value })
  }

  return (
    <div>
      <div className="trip-settings">
        <label className="field field-title">
          <span>여행 이름</span>
          <input
            type="text"
            value={trip.title}
            maxLength={30}
            placeholder="예: 제주 가족여행"
            onChange={(e) => onChange({ title: e.target.value })}
          />
        </label>

        <label className="field">
          <span>출발일</span>
          <input type="date" value={trip.startDate} onChange={handleDate('startDate')} />
        </label>

        <label className="field">
          <span>도착일</span>
          <input
            type="date"
            value={trip.endDate}
            min={trip.startDate}
            max={addDaysISO(trip.startDate, MAX_DAYS - 1)}
            onChange={handleDate('endDate')}
          />
        </label>

        <label className="field field-title">
          <span>예산 (원)</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            step={10000}
            placeholder="0"
            value={trip.budget || ''}
            onChange={(e) => onChange({ budget: Math.max(0, Number(e.target.value) || 0) })}
          />
        </label>
      </div>
      <p className="settings-hint">총 {dayCount}일 여행 (최대 {MAX_DAYS}일)</p>
    </div>
  )
}

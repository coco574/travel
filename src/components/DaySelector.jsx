import { formatDayLabel } from '../utils/date.js'

export default function DaySelector({ dates, value, plan, onChange }) {
  return (
    <div className="day-selector" role="tablist" aria-label="날짜 선택">
      {dates.map((date, index) => {
        const count = plan[date]?.length ?? 0
        const active = date === value
        return (
          <button
            key={date}
            type="button"
            role="tab"
            aria-selected={active}
            className={`day-chip ${active ? 'is-active' : ''}`}
            onClick={() => onChange(date)}
          >
            <strong>{index + 1}일차</strong>
            <small>
              {formatDayLabel(date)} · {count}곳
            </small>
          </button>
        )
      })}
    </div>
  )
}

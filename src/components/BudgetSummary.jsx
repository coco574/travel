import { formatDayLabel } from '../utils/date.js'
import { formatKRW } from '../utils/format.js'

export default function BudgetSummary({ dates, dayTotals, plan, grandTotal, budget }) {
  const remaining = budget - grandTotal
  const over = budget > 0 && remaining < 0
  const ratio = budget > 0 ? Math.min(100, (grandTotal / budget) * 100) : 0

  return (
    <div className="budget">
      <div className="section-head">
        <h2>예상 경비</h2>
      </div>

      <div className="budget-summary">
        <div>
          <span>여행 총 경비</span>
          <strong>{formatKRW(grandTotal)}</strong>
        </div>
        {budget > 0 && (
          <div className={over ? 'over' : ''}>
            <span>{over ? '예산 초과' : '남은 예산'}</span>
            <strong>{formatKRW(Math.abs(remaining))}</strong>
          </div>
        )}
      </div>

      {budget > 0 && (
        <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(ratio)}>
          <div className={`progress-bar ${over ? 'over' : ''}`} style={{ width: `${ratio}%` }} />
        </div>
      )}

      <ul className="budget-days">
        {dates.map((date, index) => {
          const count = plan[date]?.length ?? 0
          return (
            <li key={date}>
              <span>
                {index + 1}일차 · {formatDayLabel(date)}
              </span>
              <span>{count}곳</span>
              <strong>{formatKRW(dayTotals[index])}</strong>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

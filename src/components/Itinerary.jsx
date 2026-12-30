import { ArrowDown, ArrowUp, X } from 'lucide-react'
import { PLACE_MAP } from '../data/places.js'
import { formatDayLabel } from '../utils/date.js'
import { formatKRW } from '../utils/format.js'

export default function Itinerary({ date, dayNumber, items, onChange, onRemove, onMove }) {
  const total = items.reduce((sum, item) => sum + (Number(item.cost) || 0), 0)
  const visibleItems = items.filter((item) => PLACE_MAP[item.placeId])

  return (
    <div className="itinerary">
      <div className="section-head">
        <h2>{dayNumber}일차 일정</h2>
        <span>{formatDayLabel(date)}</span>
      </div>

      {visibleItems.length === 0 ? (
        <p className="empty">아직 일정이 없어요. 검색 탭에서 관광지를 “+ 일정에 추가”해 보세요.</p>
      ) : (
        <ol className="timeline">
          {visibleItems.map((item, index) => {
            const place = PLACE_MAP[item.placeId]
            return (
              <li key={item.uid} className="timeline-item">
                <div className="order">{index + 1}</div>

                <div className="item-info">
                  <div className="item-name">
                    {place.emoji} {place.name}
                  </div>
                  <small>
                    {place.region} · {place.category}
                  </small>
                  <label className="cost-field">
                    <span>경비</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      step={1000}
                      value={item.cost}
                      aria-label={`${place.name} 경비`}
                      onChange={(e) => onChange(item.uid, { cost: Math.max(0, Number(e.target.value) || 0) })}
                    />
                    <span>원</span>
                  </label>
                </div>

                <div className="item-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="위로 이동"
                    onClick={() => onMove(item.uid, -1)}
                    disabled={index === 0}
                  >
                    <ArrowUp size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="아래로 이동"
                    onClick={() => onMove(item.uid, 1)}
                    disabled={index === visibleItems.length - 1}
                  >
                    <ArrowDown size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn danger"
                    aria-label="일정에서 삭제"
                    onClick={() => onRemove(item.uid)}
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
              </li>
            )
          })}
        </ol>
      )}

      <div className="day-total">
        <span>이날 경비 합계</span>
        <strong>{formatKRW(total)}</strong>
      </div>
    </div>
  )
}

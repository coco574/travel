import { formatKRW } from '../utils/format.js'

export default function PlaceCard({ place, added, onAdd }) {
  return (
    <article className="place-card" style={{ '--accent': place.color }}>
      <div className="place-visual">
        {place.image ? (
          <img src={place.image} alt={place.name} loading="lazy" draggable={false} />
        ) : (
          <span aria-hidden="true">{place.emoji}</span>
        )}
        <span className="badge">{place.category}</span>
      </div>

      <div className="place-body">
        <div className="place-title">
          <h3>{place.name}</h3>
          <span className="region">{place.region}</span>
        </div>
        <p className="place-desc">{place.description}</p>
        <div className="place-meta">
          <span>{place.price > 0 ? `약 ${formatKRW(place.price)}/인` : '무료'}</span>
          <span>약 {place.duration}시간</span>
        </div>
        <button
          type="button"
          className={`btn ${added ? 'btn-done' : 'btn-primary'}`}
          onClick={onAdd}
          disabled={added}
        >
          {added ? '✓ 일정에 담김' : '+ 일정에 추가'}
        </button>
      </div>
    </article>
  )
}

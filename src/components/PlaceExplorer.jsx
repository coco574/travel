import { useMemo, useState } from 'react'
import { PLACES, CATEGORIES } from '../data/places.js'
import PlaceCard from './PlaceCard.jsx'

export default function PlaceExplorer({ addedIds, onAdd }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('전체')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PLACES.filter((place) => {
      if (category !== '전체' && place.category !== category) return false
      if (!q) return true
      return [place.name, place.region, place.category, place.description].some((text) =>
        text.toLowerCase().includes(q),
      )
    })
  }, [query, category])

  return (
    <div className="places">
      <div className="places-toolbar">
        <input
          className="search"
          type="search"
          placeholder="관광지, 지역 검색 (예: 제주, 바다)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="chips" role="group" aria-label="카테고리">
          {CATEGORIES.map((name) => (
            <button
              key={name}
              type="button"
              className={`chip ${category === name ? 'is-active' : ''}`}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="empty">검색 결과가 없어요.</p>
      ) : (
        <div className="place-grid">
          {filtered.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              added={addedIds.has(place.id)}
              onAdd={() => onAdd(place)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

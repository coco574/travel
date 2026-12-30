import { useMemo, useRef, useState } from 'react'
import { PLACES } from '../data/places.js'
import { formatKRW } from '../utils/format.js'

const DRAG_THRESHOLD = 40 // px: 이만큼 끌어야 다음/이전 카드로 넘어감

// 지역별 추천 관광지 슬라이더 목록
export default function RegionCarousel() {
  const regions = useMemo(() => [...new Set(PLACES.map((p) => p.region))], [])

  return (
    <section className="region-carousels" aria-label="지역별 추천 관광지">
      <h2 className="section-title">지역별 추천</h2>
      {regions.map((region) => (
        <RegionSlider key={region} region={region} places={PLACES.filter((p) => p.region === region)} />
      ))}
    </section>
  )
}

function RegionSlider({ region, places }) {
  const trackRef = useRef(null)
  const drag = useRef({ active: false, startX: 0, startScroll: 0 })
  const [index, setIndex] = useState(0)
  const [dragging, setDragging] = useState(false)

  // 카드 한 장의 너비 + 간격
  const getStep = () => {
    const track = trackRef.current
    const slide = track.children[0]
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    return slide.offsetWidth + gap
  }

  const clampIndex = (i) => Math.min(places.length - 1, Math.max(0, i))

  const snapTo = (i) => {
    const target = clampIndex(i)
    trackRef.current.scrollTo({ left: target * getStep(), behavior: 'smooth' })
    setIndex(target)
  }

  // 스크롤 위치에 따라 현재 점 표시 (터치 스와이프도 여기서 반영)
  const onScroll = () => {
    if (dragging) return
    setIndex(clampIndex(Math.round(trackRef.current.scrollLeft / getStep())))
  }

  // 마우스 드래그 (터치는 브라우저 기본 스크롤과 scroll-snap을 그대로 사용)
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return
    drag.current = { active: true, startX: e.clientX, startScroll: trackRef.current.scrollLeft }
    trackRef.current.setPointerCapture(e.pointerId)
    setDragging(true)
  }

  const onPointerMove = (e) => {
    if (!drag.current.active) return
    const dx = e.clientX - drag.current.startX
    trackRef.current.scrollLeft = drag.current.startScroll - dx
  }

  const endDrag = (e) => {
    if (!drag.current.active) return
    const dx = e.clientX - drag.current.startX
    const current = clampIndex(Math.round(drag.current.startScroll / getStep()))
    drag.current.active = false
    setDragging(false)
    if (dx < -DRAG_THRESHOLD) snapTo(current + 1)
    else if (dx > DRAG_THRESHOLD) snapTo(current - 1)
    else snapTo(current)
  }

  return (
    <div className="slider">
      <div className="slider-head">
        <h3>{region}</h3>
        <span>{places.length}곳</span>
      </div>

      <div
        ref={trackRef}
        className={`slider-track ${dragging ? 'is-dragging' : ''}`}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {places.map((place) => (
          <article key={place.id} className="slide" style={{ '--accent': place.color }}>
            <div className="slide-visual">
              {place.image ? (
                <img src={place.image} alt={place.name} draggable={false} />
              ) : (
                <span aria-hidden="true">{place.emoji}</span>
              )}
              <span className="badge">{place.category}</span>
            </div>
            <div className="slide-body">
              <h4>{place.name}</h4>
              <p>{place.description}</p>
              <small>
                {place.price > 0 ? `약 ${formatKRW(place.price)}/인` : '무료'} · 약 {place.duration}시간
              </small>
            </div>
          </article>
        ))}
      </div>

      <div className="dots">
        {places.map((place, i) => (
          <button
            key={place.id}
            type="button"
            className={i === index ? 'is-active' : ''}
            aria-label={`${place.name} 보기`}
            onClick={() => snapTo(i)}
          />
        ))}
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import AppNav from './components/AppNav.jsx'
import HeaderMenu from './components/HeaderMenu.jsx'
import HomeView from './components/HomeView.jsx'
import DaySelector from './components/DaySelector.jsx'
import PlaceExplorer from './components/PlaceExplorer.jsx'
import Itinerary from './components/Itinerary.jsx'
import BudgetSummary from './components/BudgetSummary.jsx'
import SettingsView from './components/SettingsView.jsx'
import { loadState, saveState, loadTheme, saveTheme } from './utils/storage.js'
import { MAX_DAYS, addDaysISO, getDateRange, isValidISO, todayISO } from './utils/date.js'

function createDefaultState() {
  const start = todayISO()
  return {
    trip: { title: '나의 여행', startDate: start, endDate: addDaysISO(start, 2), budget: 0 },
    plan: {}, // { 'YYYY-MM-DD': [{ uid, placeId, cost }] }
  }
}

// 저장된 데이터가 손상되었거나 형식이 맞지 않으면 기본값으로 대체
function normalizeState(raw) {
  const fallback = createDefaultState()
  if (!raw || typeof raw !== 'object') return fallback
  const trip = { ...fallback.trip, ...(raw.trip ?? {}) }
  if (!isValidISO(trip.startDate) || !isValidISO(trip.endDate) || trip.endDate < trip.startDate) return fallback
  const plan = raw.plan && typeof raw.plan === 'object' ? raw.plan : {}
  return { trip, plan }
}

const newUid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

const applyTheme = (mode) => {
  const dark = mode === 'dark' || (mode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}

export default function App() {
  const [state, setState] = useState(() => normalizeState(loadState()))
  const [tab, setTab] = useState('home') // home | search | trip | settings
  const [selectedDate, setSelectedDate] = useState(null)
  const [themeMode, setThemeMode] = useState(loadTheme)

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    saveTheme(themeMode)
    applyTheme(themeMode)
    if (themeMode !== 'auto') return undefined
    // 자동 모드일 때 시스템 테마가 바뀌면 즉시 반영
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyTheme('auto')
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [themeMode])

  const { trip, plan } = state
  const dates = getDateRange(trip.startDate, trip.endDate)
  const currentDate = dates.includes(selectedDate) ? selectedDate : dates[0]
  const currentItems = plan[currentDate] ?? []

  const addedIds = new Set(currentItems.map((item) => item.placeId))
  const dayTotals = dates.map((date) => (plan[date] ?? []).reduce((sum, item) => sum + (Number(item.cost) || 0), 0))
  const grandTotal = dayTotals.reduce((sum, value) => sum + value, 0)
  const placeCount = dates.reduce((sum, date) => sum + (plan[date]?.length ?? 0), 0)

  const updateTrip = (patch) =>
    setState((prev) => {
      const next = { ...prev.trip, ...patch }
      if (next.endDate < next.startDate) next.endDate = next.startDate
      const maxEnd = addDaysISO(next.startDate, MAX_DAYS - 1)
      if (next.endDate > maxEnd) next.endDate = maxEnd
      return { ...prev, trip: next }
    })

  const updateDay = (date, updater) =>
    setState((prev) => ({
      ...prev,
      plan: { ...prev.plan, [date]: updater(prev.plan[date] ?? []) },
    }))

  const addPlace = (place) => {
    if (!currentDate) return
    updateDay(currentDate, (items) =>
      items.some((item) => item.placeId === place.id)
        ? items
        : [...items, { uid: newUid(), placeId: place.id, cost: place.price }],
    )
  }

  const changeItem = (uid, patch) =>
    updateDay(currentDate, (items) => items.map((item) => (item.uid === uid ? { ...item, ...patch } : item)))

  const removeItem = (uid) => updateDay(currentDate, (items) => items.filter((item) => item.uid !== uid))

  const moveItem = (uid, direction) =>
    updateDay(currentDate, (items) => {
      const index = items.findIndex((item) => item.uid === uid)
      const target = index + direction
      if (index < 0 || target < 0 || target >= items.length) return items
      const copy = [...items]
      ;[copy[index], copy[target]] = [copy[target], copy[index]]
      return copy
    })

  const resetAll = () => {
    if (window.confirm('모든 일정과 경비를 초기화할까요? 이 작업은 되돌릴 수 없어요.')) {
      setState(createDefaultState())
      setSelectedDate(null)
    }
  }

  const dayNumber = dates.indexOf(currentDate) + 1

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <div className="logo">
              <svg className="logo-mark" width="22" height="26" viewBox="0 0 26 30" aria-hidden="true">
                <path fill="#ffc926" d="M13 29 C13 29 2 17 2 11 A11 11 0 0 1 24 11 C24 17 13 29 13 29 Z" />
                <circle cx="13" cy="11" r="4.5" fill="#5c1680" />
              </svg>
              <h1 className="logo-text">여행 플래너</h1>
            </div>
            <span>{trip.title}</span>
          </div>
          <AppNav variant="top" tab={tab} onChange={setTab} />
          <HeaderMenu tab={tab} onChange={setTab} />
        </div>
      </header>

      <main className="container">
        {tab === 'home' && (
          <HomeView
            trip={trip}
            dayCount={dates.length}
            placeCount={placeCount}
            grandTotal={grandTotal}
            onUpdateTrip={updateTrip}
            onStart={() => setTab('search')}
            onTrip={() => setTab('trip')}
          />
        )}

        {tab === 'search' && (
          <>
            <DaySelector dates={dates} value={currentDate} plan={plan} onChange={setSelectedDate} />
            <PlaceExplorer addedIds={addedIds} onAdd={addPlace} />
          </>
        )}

        {tab === 'trip' && (
          <>
            <DaySelector dates={dates} value={currentDate} plan={plan} onChange={setSelectedDate} />
            <div className="trip-grid">
              <Itinerary
                date={currentDate}
                dayNumber={dayNumber}
                items={currentItems}
                onChange={changeItem}
                onRemove={removeItem}
                onMove={moveItem}
              />
              <BudgetSummary dates={dates} dayTotals={dayTotals} plan={plan} grandTotal={grandTotal} budget={trip.budget} />
            </div>
          </>
        )}

        {tab === 'settings' && (
          <SettingsView
            trip={trip}
            dayCount={dates.length}
            onChange={updateTrip}
            onReset={resetAll}
            themeMode={themeMode}
            onThemeMode={setThemeMode}
          />
        )}
      </main>

      <AppNav variant="bottom" tab={tab} onChange={setTab} />
    </div>
  )
}

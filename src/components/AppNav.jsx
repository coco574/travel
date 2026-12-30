import { CalendarDays, Home, Search, Settings } from 'lucide-react'

const TABS = [
  { id: 'home', label: '홈', Icon: Home, filled: true },
  { id: 'search', label: '검색', Icon: Search, filled: false },
  { id: 'trip', label: '내 여행', Icon: CalendarDays, filled: true },
  { id: 'settings', label: '설정', Icon: Settings, filled: false },
]

// variant: 'top' (데스크톱, 헤더 안) | 'bottom' (모바일, 하단 고정)
export default function AppNav({ variant, tab, onChange }) {
  const isBottom = variant === 'bottom'
  return (
    <nav className={isBottom ? 'bottom-nav' : 'top-nav'} aria-label={isBottom ? '하단 메뉴' : '상단 메뉴'}>
      {TABS.map(({ id, label, Icon, filled }) => {
        const active = tab === id
        return (
          <button
            key={id}
            type="button"
            className={active ? 'active' : ''}
            aria-current={active ? 'page' : undefined}
            onClick={() => onChange(id)}
          >
            <Icon
              size={isBottom ? 24 : 18}
              strokeWidth={active ? 2.6 : 2}
              fill={active && filled ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}

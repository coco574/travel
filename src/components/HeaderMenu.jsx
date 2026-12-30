import { useEffect, useRef, useState } from 'react'
import { CalendarDays, Home, Menu, Search, Settings, X } from 'lucide-react'

const ITEMS = [
  { id: 'home', label: '홈', Icon: Home },
  { id: 'search', label: '검색', Icon: Search },
  { id: 'trip', label: '내 여행', Icon: CalendarDays },
  { id: 'settings', label: '설정', Icon: Settings },
]

// 헤더 오른쪽의 햄버거 버튼과 메뉴 패널
export default function HeaderMenu({ tab, onChange }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    // 바깥을 누르거나 Esc를 누르면 닫기
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const select = (id) => {
    onChange(id)
    setOpen(false)
  }

  return (
    <div className="header-menu" ref={rootRef}>
      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
        aria-expanded={open}
        aria-controls="header-menu-panel"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>

      {open && (
        <nav id="header-menu-panel" className="menu-panel" aria-label="메뉴">
          {ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`menu-item ${tab === id ? 'is-active' : ''}`}
              aria-current={tab === id ? 'page' : undefined}
              onClick={() => select(id)}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  )
}

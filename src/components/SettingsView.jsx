import { Trash2 } from 'lucide-react'
import TripSettings from './TripSettings.jsx'
import imageCredits from '../data/image-credits.json'

const THEME_OPTIONS = [
  { id: 'light', label: '밝은 모드' },
  { id: 'dark', label: '다크 모드' },
  { id: 'auto', label: '자동' },
]

export default function SettingsView({ trip, dayCount, onChange, onReset, themeMode, onThemeMode }) {
  return (
    <div className="settings">
      <section className="card">
        <h2 className="card-title">여행 정보</h2>
        <TripSettings trip={trip} dayCount={dayCount} onChange={onChange} />
      </section>

      <section className="card">
        <h2 className="card-title">화면 테마</h2>
        <div className="segmented" role="radiogroup" aria-label="화면 테마">
          {THEME_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={themeMode === option.id}
              className={themeMode === option.id ? 'is-active' : ''}
              onClick={() => onThemeMode(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">사진 출처</h2>
        <ul className="credit-list">
          {Object.values(imageCredits).map((c) => (
            <li key={c.file}>
              <a href={c.sourcePage} target="_blank" rel="noopener noreferrer">
                {c.title}
              </a>
              <span className="muted">
                {' '}
                · {c.license}
                {c.artist && c.artist !== '확인 필요' ? ` · 작가: ${c.artist}` : ''}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="card-title">데이터</h2>
        <p className="muted" style={{ margin: '0 0 12px', fontSize: '0.9rem' }}>
          일정과 경비는 이 브라우저의 LocalStorage에 저장돼요.
        </p>
        <button type="button" className="btn btn-danger" onClick={onReset}>
          <Trash2 size={18} aria-hidden="true" /> 일정 초기화
        </button>
      </section>
    </div>
  )
}

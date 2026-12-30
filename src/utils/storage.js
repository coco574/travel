const STORAGE_KEY = 'travel-planner:v1'
const THEME_KEY = 'travel-planner:theme'

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (error) {
    console.warn('일정 저장에 실패했습니다.', error)
  }
}

// 테마: 'light' | 'dark' | 'auto'
export function loadTheme() {
  try {
    const mode = JSON.parse(window.localStorage.getItem(THEME_KEY))
    return ['light', 'dark', 'auto'].includes(mode) ? mode : 'auto'
  } catch {
    return 'auto'
  }
}

export function saveTheme(mode) {
  try {
    window.localStorage.setItem(THEME_KEY, JSON.stringify(mode))
  } catch (error) {
    console.warn('테마 저장에 실패했습니다.', error)
  }
}

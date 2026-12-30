// 날짜는 모두 'YYYY-MM-DD' 문자열로 다룹니다. (타임존 문제를 피하기 위해 로컬 기준으로 파싱)
export const MAX_DAYS = 30

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']
const pad = (n) => String(n).padStart(2, '0')

export function toISO(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function parseISO(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function isValidISO(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(parseISO(value).getTime())
}

export const todayISO = () => toISO(new Date())

export function addDaysISO(iso, days) {
  const date = parseISO(iso)
  date.setDate(date.getDate() + days)
  return toISO(date)
}

// 시작일부터 종료일까지의 날짜 배열 (최대 MAX_DAYS일)
export function getDateRange(start, end) {
  if (!isValidISO(start) || !isValidISO(end) || end < start) return []
  const result = []
  let cur = start
  while (cur <= end && result.length < MAX_DAYS) {
    result.push(cur)
    cur = addDaysISO(cur, 1)
  }
  return result
}

// 시작일과 종료일을 포함한 일수 (예: 3/1~3/3 → 3)
export function countDaysInclusive(start, end) {
  return Math.round((parseISO(end) - parseISO(start)) / 86400000) + 1
}

export function formatDayLabel(iso) {
  const d = parseISO(iso)
  return `${d.getMonth() + 1}/${d.getDate()} (${WEEKDAYS[d.getDay()]})`
}

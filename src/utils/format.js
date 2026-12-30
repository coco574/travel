export const formatKRW = (value) => `₩${Math.round(Number(value) || 0).toLocaleString('ko-KR')}`

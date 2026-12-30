// 사진은 public/images 에 있으며, 배포 경로(BASE_URL)에 맞춰 주소를 만듭니다.
const imageUrl = (file) => `${import.meta.env.BASE_URL}images/${file}`

// price: 1인 기준 예상 입장료/식비 (원). 0이면 무료.
// duration: 예상 소요 시간 (시간)
export const CATEGORIES = ['전체', '자연', '문화', '음식', '쇼핑', '액티비티']

export const PLACES = [
  { id: 'seoul-gyeongbok', image: imageUrl('seoul-gyeongbok.jpg'), name: '경복궁', region: '서울', category: '문화', emoji: '🏯', price: 3000, duration: 2, color: '#f4d9b8', description: '조선의 법궁으로 수문장 교대의식과 한복 입장 혜택으로 유명해요.' },
  { id: 'seoul-bukchon', image: imageUrl('seoul-bukchon.jpg'), name: '북촌 한옥마을', region: '서울', category: '문화', emoji: '🏘️', price: 0, duration: 2, color: '#e8d5f0', description: '전통 한옥이 늘어선 골목을 걸으며 서울의 옛 정취를 느낄 수 있어요.' },
  { id: 'seoul-namsan', image: imageUrl('seoul-namsan.jpg'), name: '남산서울타워', region: '서울', category: '자연', emoji: '🗼', price: 21000, duration: 2, color: '#d6e8f7', description: '서울 전경을 한눈에 내려다볼 수 있는 대표 전망 명소예요.' },
  { id: 'seoul-gwangjang', image: imageUrl('seoul-gwangjang.jpg'), name: '광장시장', region: '서울', category: '음식', emoji: '🥟', price: 20000, duration: 1.5, color: '#fde2c4', description: '빈대떡, 마약김밥 등 다양한 길거리 음식을 맛볼 수 있어요.' },
  { id: 'seoul-hongdae', image: imageUrl('seoul-hongdae.jpg'), name: '홍대 거리', region: '서울', category: '쇼핑', emoji: '🛍️', price: 30000, duration: 3, color: '#f9d5e5', description: '개성 있는 카페와 소품 가게, 거리 공연이 어우러진 번화가예요.' },
  { id: 'busan-haeundae', image: imageUrl('busan-haeundae.jpg'), name: '해운대 해수욕장', region: '부산', category: '자연', emoji: '🏖️', price: 0, duration: 3, color: '#cdeffd', description: '넓은 백사장과 야경이 아름다운 부산의 대표 해변이에요.' },
  { id: 'busan-gamcheon', image: imageUrl('busan-gamcheon.jpg'), name: '감천문화마을', region: '부산', category: '문화', emoji: '🎨', price: 0, duration: 2, color: '#ffe5b4', description: '계단식 집들과 벽화가 어우러진 알록달록한 예술 마을이에요.' },
  { id: 'busan-jagalchi', image: imageUrl('busan-jagalchi.jpg'), name: '자갈치시장', region: '부산', category: '음식', emoji: '🐟', price: 30000, duration: 2, color: '#d0f0e0', description: '싱싱한 해산물을 사서 바로 맛볼 수 있는 부산의 대표 시장이에요.' },
  { id: 'busan-haedong', image: imageUrl('busan-haedong.jpg'), name: '해동용궁사', region: '부산', category: '문화', emoji: '⛩️', price: 0, duration: 1.5, color: '#c9e4ff', description: '바다 위 절벽에 자리한 사찰로 파도 소리와 함께 참배할 수 있어요.' },
  { id: 'jeju-seongsan', image: imageUrl('jeju-seongsan.jpg'), name: '성산일출봉', region: '제주', category: '자연', emoji: '🌅', price: 5000, duration: 2, color: '#ffd6a5', description: '바다에서 솟아오른 화산체로, 정상에서 보는 일출이 특히 유명해요.' },
  { id: 'jeju-udo', image: imageUrl('jeju-udo.jpg'), name: '우도', region: '제주', category: '액티비티', emoji: '🛵', price: 15000, duration: 5, color: '#bde0fe', description: '배로 건너가 전기차나 자전거로 섬을 한 바퀴 돌아볼 수 있어요.' },
  { id: 'jeju-hallasan', image: imageUrl('jeju-hallasan.jpg'), name: '한라산 등반', region: '제주', category: '액티비티', emoji: '⛰️', price: 0, duration: 6, color: '#cfe8cf', description: '백록담까지 오르는 국내 최고봉 등산 코스예요. 사전 예약이 필요해요.' },
  { id: 'gyeongju-bulguksa', image: imageUrl('gyeongju-bulguksa.jpg'), name: '불국사·석굴암', region: '경주', category: '문화', emoji: '🛕', price: 6000, duration: 3, color: '#e6e0f8', description: '신라 불교 예술의 정수를 간직한 유네스코 세계문화유산이에요.' },
]

export const PLACE_MAP = Object.fromEntries(PLACES.map((p) => [p.id, p]))

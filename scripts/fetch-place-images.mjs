// 관광지 사진을 위키백과/위키미디어 커먼즈에서 받아 public/images 에 저장하고,
// 출처와 라이선스를 public/images/credits.json 에 기록합니다.
// 실행: node scripts/fetch-place-images.mjs
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const IMAGE_DIR = join(ROOT, 'public', 'images')
const PLACES_FILE = join(ROOT, 'src', 'data', 'places.js')
const UA = 'travel-planner-image-fetch/1.0 (educational project)'

// 관광지 id -> 위키백과 문서 제목
const TITLES = {
  'seoul-gyeongbok': '경복궁',
  'seoul-bukchon': '북촌 한옥마을',
  'seoul-namsan': '남산서울타워',
  'seoul-gwangjang': '광장시장',
  'seoul-hongdae': '홍대입구역',
  'busan-haeundae': '해운대해수욕장',
  'busan-gamcheon': '감천문화마을',
  'busan-jagalchi': '자갈치시장',
  'busan-haedong': '해동용궁사',
  'jeju-seongsan': '성산일출봉',
  'jeju-udo': '우도',
  'jeju-hallasan': '한라산',
  'gyeongju-bulguksa': '불국사',
}

// 문서 대표 사진이 장소를 잘 보여주지 않을 때, 직접 고른 커먼즈 파일명 (사진 확인 후 지정)
const FILE_OVERRIDES = {
  'seoul-namsan': 'Seoul Tower from Namsan Park (9595146693).jpg', // 남산타워가 화면 가운데 보이는 사진
}

const stripHtml = (s = '') => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// 429(요청 제한) 등 일시 오류는 몇 번 재시도
async function getJson(url) {
  for (let attempt = 1; attempt <= 5; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } })
    if (res.ok) return res.json()
    if (res.status !== 429 && res.status < 500) throw new Error(`${res.status} ${url}`)
    await sleep(5000 * attempt)
  }
  throw new Error(`재시도 실패 ${url}`)
}

async function fetchPlace(id, title) {
  // 1) 문서의 대표 이미지: 800px 썸네일 주소와 파일명을 위키백과 API로 한 번에 받기
  const page = await getJson(
    `https://ko.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}` +
      `&prop=pageimages&pithumbsize=800&format=json&formatversion=2`,
  )
  let imgSource = page.query?.pages?.[0]?.thumbnail?.source
  let fileName = page.query?.pages?.[0]?.pageimage
  if (FILE_OVERRIDES[id]) {
    fileName = FILE_OVERRIDES[id]
    imgSource = null // 아래에서 Special:FilePath 로 받음
  } else if (!imgSource || !fileName) {
    // 대체: 문서 요약 API의 대표 이미지에서 파일명을 얻고, 썸네일 크기만 800px로 바꿈
    const summary = await getJson(`https://ko.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
    const orig = summary.originalimage?.source
    const thumb = summary.thumbnail?.source
    if (!orig || !thumb) throw new Error('대표 이미지 없음')
    fileName = decodeURIComponent(orig.split('?')[0].split('/').pop())
    imgSource = thumb.split('?')[0].replace(/\/\d+px-/, '/800px-')
  }

  // 2) 라이선스와 작가 정보 (위키미디어 커먼즈)
  await sleep(1500)
  const info = await getJson(
    `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent('File:' + fileName)}` +
      `&prop=imageinfo&iiprop=extmetadata&format=json&formatversion=2`,
  )
  const meta = info.query?.pages?.[0]?.imageinfo?.[0]?.extmetadata ?? {}

  // 3) 이미지 내려받기
  // 커먼즈 Special:FilePath 로 800px 버전을 받음 (썸네일 주소 규칙에 의존하지 않음)
  const res = await fetch(`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=800`, {
    headers: { 'User-Agent': UA },
  })
  if (!res.ok) throw new Error(`이미지 다운로드 실패 ${res.status}`)
  const localName = `${id}.${/\.png$/i.test(fileName) ? 'png' : 'jpg'}`
  await writeFile(join(IMAGE_DIR, localName), Buffer.from(await res.arrayBuffer()))

  return {
    file: localName,
    title,
    sourceFile: fileName,
    sourcePage: `https://ko.wikipedia.org/wiki/${encodeURIComponent(title)}`,
    license: meta.LicenseShortName?.value ?? '확인 필요',
    licenseUrl: meta.LicenseUrl?.value ?? '',
    artist: stripHtml(meta.Artist?.value) || '확인 필요',
  }
}

async function main() {
  await mkdir(IMAGE_DIR, { recursive: true })
  const credits = {}
  for (const [id, title] of Object.entries(TITLES)) {
    await sleep(3000) // 요청 간격을 둬서 요청 제한(429)을 피함
    try {
      credits[id] = await fetchPlace(id, title)
      console.log(`✓ ${id}  ${credits[id].license}  (${credits[id].sourceFile})`)
    } catch (err) {
      console.warn(`✗ ${id}  ${err.message}`)
    }
  }
  await writeFile(join(ROOT, 'src', 'data', 'image-credits.json'), JSON.stringify(credits, null, 2), 'utf8')

  // places.js 갱신: 성공한 곳은 image 추가, 실패한 곳은 image 항목 제거 (깨진 이미지 방지)
  let src = await readFile(PLACES_FILE, 'utf8')
  for (const id of Object.keys(TITLES)) {
    const entry = new RegExp(`id: '${id}', image: imageUrl\\('[^']+'\\),`)
    if (!credits[id]) {
      await rm(join(IMAGE_DIR, `${id}.jpg`), { force: true })
      await rm(join(IMAGE_DIR, `${id}.png`), { force: true })
      src = src.replace(entry, `id: '${id}',`)
      continue
    }
    const line = `id: '${id}', image: imageUrl('${credits[id].file}'),`
    src = entry.test(src) ? src.replace(entry, line) : src.replace(`id: '${id}',`, line)
  }
  if (!src.includes('const imageUrl')) {
    src = src.replace(
      "// price:",
      "const imageUrl = (file) => `${import.meta.env.BASE_URL}images/${file}`\n\n// price:",
    )
  }
  await writeFile(PLACES_FILE, src, 'utf8')
  console.log(`완료: ${Object.keys(credits).length}/${Object.keys(TITLES).length}개`)
}

main()

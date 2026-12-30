# 여행 플래너

React + Vite로 만든 여행 플래너 웹앱입니다.

- 관광지를 카드 형태로 보고, 원하는 곳을 날짜별 일정에 추가
- 일정 순서 변경, 1인 기준 예상 경비 수정, 일별 · 전체 경비 합계와 예산 대비 현황 표시
- 일정과 경비는 브라우저 LocalStorage에 자동 저장
- 모바일에서는 하단 탭으로 관광지 / 일정 화면 전환

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist/ 에 프로덕션 빌드
npm run preview  # 빌드 결과 미리보기
```

## GitHub Pages 배포

1. GitHub에 저장소를 만들고 이 프로젝트를 `main` 브랜치에 push합니다.
2. 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 선택합니다.
3. `main`에 push하면 `.github/workflows/deploy.yml` 이 빌드 후 자동으로 배포합니다.

`vite.config.js` 의 `base: './'` 설정 덕분에 `https://<사용자명>.github.io/<저장소명>/` 같은 하위 경로에서도 별도 수정 없이 동작합니다.

## 데이터 수정

관광지 목록은 `src/data/places.js` 에서 추가·수정할 수 있습니다.

```js
{ id: 'unique-id', name: '장소명', region: '지역', category: '문화', emoji: '🏯',
  price: 3000, duration: 2, color: '#f4d9b8', description: '설명' }
```

- `price`: 1인 기준 예상 경비 (원), 무료는 `0`
- `duration`: 예상 소요 시간 (시간)
- `category`: `CATEGORIES` 목록 중 하나와 일치해야 합니다.

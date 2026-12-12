# fonts

Pyeojin Gothic(펴진고딕) 웹폰트. `css/tokens.css`의 `@font-face`가 사용합니다.

| 굵기 | 파일 |
|---|---|
| 400 Regular | `PyeojinGothic-Regular.woff2` |
| 500 Medium | `PyeojinGothic-Medium.woff2` |
| 600 SemiBold | `PyeojinGothic-Semibold.woff2` |
| 700 Bold | `PyeojinGothic-Bold.woff2` |
| 800 ExtraBold | `PyeojinGothic-Extrabold.woff2` (로고 원본 글꼴, 로고는 SVG) |

- 2026-12-13: 사용자가 넣은 원본 ttf를 woff2로 변환(fontTools, 각 약 0.8MB). 원본 otf · ttf(Light · Black 포함)는 이 폴더에 두지만 `.gitignore`로 GitHub에는 올리지 않음.
- 파일 이름은 대소문자를 구분합니다(`Semibold` · `Extrabold`) — GitHub Pages 같은 서버에서 다르면 안 불러와짐.
- 출처: 사용자가 확인한 GitHub 배포판(웹 사용 가능). 산돌구름 무료 폰트 페이지에는 SIL OFL로 표기되어 있습니다.
- Orbitron(수치)은 Google Fonts로 불러옵니다.

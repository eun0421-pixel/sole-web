# RESULT 19 — md · 코드 파일 ↔ 현재 Figma 규칙 대조

- 작성일: 2026-12-13
- 프롬프트: `PROMPT-19-figma-rule-audit.md`

## 1. 무엇과 대조했나

| Figma | 내용 |
|---|---|
| `포폴` 디자인 시스템 보드 660:14699 · 664:47977 · 686:14976 · 15133 · 15289 | 서체(Pyeojin Gothic · Orbitron), 8가지 색 역할(Primary · Warm · Cool · Text · Sub text · Accent · Active · Background), Atomic → Semantic 표, 아이콘, 컴포넌트 예시 |
| 로컬 변수 | Atomic 38 · Semantic 51 · Spacing 12 · Radius 4 = 105 |
| 스타일 | 텍스트 31 · 페인트 3(`card/warm` · `card/cool` · `overlay/modal`) · 효과 1(`shadow/card`) |
| 컴포넌트 | `최종 프레임` › 섹션 `SOLE · Main Components`(663:13437), 53개 |

보드의 색 · 서체 값은 모두 기존 토큰과 같음(어긋난 값 0). Atomic 38 · Spacing · Radius · 텍스트 스타일 31 · 그림자도 `tokens.css`와 같음.

## 2. 고친 것

| 파일 | 어긋남 | 수정 |
|---|---|---|
| `DESIGN.md` 1-2 · 6장 | Semantic 50 · 변수 104로 적혀 있음. Figma에 `surface/chip/glass`(719:27747, 흰색 35% **원시값**)가 새로 있음 | 51 · 105로 고치고 표에 행 추가, ‘원시값 예외 1개’ 명시 |
| `DESIGN.md` 1-4 | 로고 = Manrope ‘LOGO’로 적혀 있음 | 실제 로고 = 컴포넌트 `Logo / Full` 532:11156 · `Logo / Mark` 532:11157(‘sole.’ Pyeojin Gothic Extra-bold 그림), 웹은 SVG |
| `DESIGN.md` 6장 Components | 위치 ‘Page 4 섹션 Components’, 아이콘 20 · 30 각 12개 | 위치 `SOLE · Main Components`(663:13437), 새 항목(Logo · `calendar/day` · `fit/ground-strip` · `icon/gait-stand`), 아이콘 20 = 15 · 30 = 4 |
| `DESIGN.md` 1-8 (신규) | 포폴 보드와 토큰의 관계가 문서에 없음 | 보드 8색 → 토큰 대조표, Light 굵기 미사용, Cool(카드 배경) ↔ Blue(데이터 색) 설명 |
| `css/tokens.css` | `surface/chip/glass` 없음, 텍스트 스타일 3개(`num/hero-strong` · `num/lg-strong` · `body/sm-relaxed-strong`) 클래스 없음 | `--color-surface-chip-glass`, `.t-num-hero-strong` · `.t-num-lg-strong` · `.t-body-sm-relaxed-strong` 추가 |
| `css/main.css` 칩 | `rgb(255 255 255 / 35%)` 직접 입력 | `var(--color-surface-chip-glass)` |
| `css/shoes.css` 신발 탭 흐림 | `#F8FAFA` 직접 입력 | `var(--color-background-page-default)` |
| `css/fit.css` | `var(..., #fff)` 대체값 | 대체값 삭제 |
| `js/shoes.js` 쿠션 게이지 눈금 | `#A84923` · `#FFFFFF` · `#F7BD90` | Figma에 연결된 변수 그대로 `chart/shoe/daily` · `surface/card/default` · `chart/grid/warm` (30 · 7 · 4칸, Figma와 개수까지 같음) |
| `js/fit.js` 기운 색 | 히트 5색을 hex로 다시 적음 | `--color-chart-heat-level0–4`에서 읽음(못 읽으면 같은 값) |

확인(미리보기): 나의 신발 눈금 41개 색 30 · 4 · 7, 탭 흐림 같은 색 · 착화감 분석 기본 6.8 → 단계 3 `#F8B997` · 대시보드 칩 35% 흰색 그대로 · 콘솔 오류 0.

## 3. 못 고친 것 (Figma 쪽 · 사용자 결정 필요)

1. **Menubar 컴포넌트 안 로고가 아직 ‘LOGO’ 글자(Manrope)** — 최종 화면 26곳(열림)은 이 글자를 투명도 0으로 숨기고 `Logo / Full` 인스턴스를 프레임 위에 따로 얹음(41곳). 컴포넌트 안에 `Logo / Full`·`Logo / Mark`를 넣으면 화면마다 얹은 로고를 지워야 해서 Figma를 함께 정리해야 함.
2. **`surface/chip/glass`가 원시값** — Semantic은 Atomic 참조가 원칙. Atomic에 흰색 35%를 두거나(투명도를 가진 원색), 지금처럼 예외로 둘지 결정 필요. 문서에는 예외로 적어 둠.
3. **활동 기록 인사이트 띠 그라디언트 `#FCE3D1 → #DBEBED`** — Figma에서도 변수 · 스타일에 연결되지 않은 값(웹도 같은 값). 토큰으로 만들지 결정 필요.
4. **텍스트 스타일 `brand/logo`(Manrope)** — 실제 로고가 컴포넌트라 사용처는 Menubar 안 숨긴 ‘LOGO’뿐. 1번을 정리하면 지워도 됨.
5. **포폴 보드의 ‘Light’ 굵기** — 텍스트 스타일 · 웹 어디에도 없음. 보드 설명에서 빼거나, 쓸 곳을 정해야 함.
6. **간격 4의 배수 규칙 밖 값** — 웹의 6 · 10 · 18 · 22 · 51 등은 Figma 실측값을 옮긴 것(점-글자 6, 태그 좌우 10 등, DESIGN-VALUES에 기록). Figma 원본을 고치지 않는 한 웹만 바꾸면 시안과 달라지므로 그대로 둠.
7. `css/profile.css` 사진 자리 바닥색 `#BDBAB5`, 착화감 분석 컨트롤 패널 그림자 `0 4 10`(토큰 `shadow/card`는 blur 20) — 둘 다 Figma 값 그대로라 유지.

## 4. 19-2 — 사용자 답변에 따라 처리 (2026-12-13)

원문: “1. 너가 지울 수 있다면 logo는 지워줘. 2. 새로 만들어줘 3. 새로 만들어서 연결해줘. 4. 지워줘 5. 빼줘 6. 그대로 둬야할 것 같은데... 만약 맞추면 많이 바뀌어?”

| # | 처리 | Figma | 코드 · 문서 |
|---|---|---|---|
| 1 | Menubar 12개 변형 안 ‘LOGO’ 글자(열림) · 벡터 그룹(닫힘)을 `Logo / Full` · `Logo / Mark` 인스턴스로 교체(감싼 프레임 110×55 · 28.5×24.5로 레이아웃 그대로, 위치 · 크기는 얹어 두던 로고와 0.01 단위까지 같음). 화면마다 얹어 둔 로고 삭제 — 최종 프레임 41 · 포폴 53(메뉴바 안 로고와 위치 · 크기가 겹치는 것만). page 4의 옛 시안 82곳은 이제 ‘LOGO’ 대신 ‘sole.’로 보임 | 663:13437 Menubar | DESIGN.md 6장 Menubar 행 |
| 2 | Atomic `Alpha/White35`(725:50248, 흰색 α0.35, 코드 `var(--color-alpha-white-35)`) 새로 만들고 `surface/chip/glass`를 여기에 연결 → Semantic 원시값 예외 없음 | 변수 106개 | `tokens.css` Atomic 39, DESIGN.md 1-1 · 1-2 · 6장 |
| 3 | 페인트 스타일 `banner/insight`(#FCE3D1 → #DBEBED, 왼쪽 → 오른쪽) 새로 만들고 연결 — 최종 프레임 4 · 포폴 7 · page 4 11곳 | 페인트 4개 | `--gradient-banner-insight`, `activity.css`, DESIGN.md 1-3(가로 띠 방향 예외) |
| 4 | 텍스트 스타일 `brand/logo`(Manrope) 삭제 | 텍스트 30개 | DESIGN.md 1-4 · 6장 (웹은 원래 Manrope 안 씀) |
| 5 | 포폴 디자인 시스템 보드 7곳 ‘Light / ’ 삭제 → ‘Regular / Medium / Semi-bold / Bold’ | 631:13247 · 664:47985 · 660:14707 · 634:13134 · 686:14983 · 15140 · 15296 | DESIGN.md 1-8 |
| 6 | 그대로 둠(아래 답) | — | — |

확인: Figma 메인(열림) · 발 프로필(닫힘) · 포폴 UI E 화면에 로고가 한 겹으로 보임, 화면에 남은 ‘LOGO’ 글자 0. 웹 인사이트 띠 · 칩 색 같음, 콘솔 오류 0.

### 6번 — 간격을 4의 배수로 맞추면

- 웹에서 4의 배수가 아닌 간격은 약 30곳(차트 안 소수점 위치 같은 그림 내부 제외): 점 ↔ 글자 6(약 10곳), 숫자 ↔ 단위 2(3곳), 태그 · 칩 좌우 10(4곳), 나머지 18 · 22 · 14 · 13 · 5 · 51 · 49.
- 하나하나는 1–3px 차이라 화면 인상은 거의 그대로. 다만
  - 6 · 10은 Figma 컴포넌트(Glass 칩 · 태그) 값이라 웹만 바꾸면 시안과 달라짐 → Figma 컴포넌트도 같이 고쳐야 함.
  - 22(발 프로필 제목 아래 = 격자 10 + 22 = 32), 49(본문 아래 끝 975), 22(착화감 분석 보행 섹션 시작)는 다른 규칙을 맞추려고 고른 값이라 바꾸면 그 규칙이 깨짐.
- 결론: 그대로 두는 쪽을 권장. 바꾸려면 Figma 컴포넌트 · 시안부터 함께 고쳐야 함.

# DESIGN.md — 착화감 대시보드

> 출처: Figma `장채은` › Page 4 — 화면 프레임 목록과 노드 ID는 「6. Figma 반영 현황 › 화면」 표를 기준으로 합니다. 접힘형 메인의 실제 노드는 `메인 (닫힘)` **89:35318**입니다(67:21378은 파일에 없음).
> 함께 보는 문서: `DESIGN-VALUES.md` (실제 사용값과 위치, 2026-12-06 조회 기준 — 초기 5개 화면 대상). 결정 기록과 아직 없는 항목은 「7. 결정 기록과 남은 항목」, 화면 간 예시 데이터는 「8. 예시 데이터」에 있습니다.
> 상태: **승인 · Figma 반영 완료 (2026-12-06, 2차 갱신: My Shoes·Foot Profile 확장, Button·Meta Chip 컴포넌트, 아이콘 크기 체계, `num/hero-strong`)**. **2026-12-08 갱신: 활동 기록 · 설정 신규, 나의 신발 수정본, 컴포넌트 Record Status · Activity Row · Toggle · Collection Status 추가 — 현재 화면 목록은 「6. 최종 화면」, 작업 내역은 「10. 작업 로그」(1~49).** Figma에 실제로 만든 이름·ID는 「6. Figma 반영 현황」을 기준으로 합니다.
> **통합 (2026-12-08)**: 같은 날 두 갈래로 진행된 기록을 이 파일 하나로 합쳤습니다. ① 이 파일의 작업(아이콘 크기 체계, 32 간격, 정수 맞춤, Select Small 등) ② `DESIGN2.md`의 교수님 피드백 반영 작업(메뉴 국문화, 밑줄형 지표 탭, 카드 헤더 통일, 변수 2개·텍스트 스타일 3개, 최종 검토안 `메인 · 오늘의 활동 B안 (검토용)` 216:4223). 사실관계가 다른 곳은 Figma 현재 상태로 정했고, 규칙끼리 부딪히는 곳은 교수님 피드백(②)을 우선 반영한 뒤 「7-4. 통합 시 확인 필요」에 따로 모았습니다.
> **2026-12-09 갱신**: 칩 스타일 **Glass(C안)** 채택 · 변형 등록 · 빨간 박스(Rectangle 45) 안 6개 프레임 적용, 새 변수 `border/divider/on-cool`, Option `Type=Icon` + 활동 아이콘 3종, Tag Glass 3종, 새 컴포넌트 `Activity Timeline Item`, 꺾은선 그래프 금지, 제목 옆 채움 규칙, 발 프로필 AI 카드 Cool 전환. 결정은 「7-5」, 작업은 「10. 작업 로그 › 2026-12-09」.
> **2026-12-10 정정 (사용자 확정)**: ① 제목 계열 텍스트 스타일(`display`·`heading/*`·`title/md-strong`·`title/sm`) 글꼴은 **Pyeojin Gothic**(이전 ‘42dot Sans’ 기록은 틀림) ② 사이드바 개인 섹션 메뉴 이름은 **‘발 프로필’**(‘나의 발 프로필’ 아님). 프레임 이름과 작업 로그 속 옛 표기는 기록이라 그대로 둠. 구현 기준 페이지 `최종 프레임`(504:39699)은 아래 「메뉴바 열림 · 닫힘 화면 목록」의 복사본 — 조사 내용은 `RESEARCH-figma-504-39699.md`.
> **2026-12-10 갱신**: 최신 화면 13종 모두 메뉴바 **열림 · 닫힘 두 버전** 등록(6장 「메뉴바 열림 · 닫힘 화면 목록」). 개요 표 최신화: Semantic 50개(`surface/overlay/default` 30%), 텍스트 스타일 31개(`num/base`), 페인트 스타일 3개(`overlay/modal` 미사용), 컴포넌트 `Shoe Tab`(Photo 속성) · Glass 스타일 축 · Button Tone · 새 아이콘 4종 반영, 미사용 `Activity Item`과 아이콘 9개는 `_archive (미사용)`.

> **2026-12-13 갱신 (RESULT-19)**: Figma와 다시 대조 — Semantic **51개**(`surface/chip/glass` 원시값 예외 추가), 컴포넌트 위치 `최종 프레임 › SOLE · Main Components`(663:13437), 로고 = `Logo / Full` · `Logo / Mark` 컴포넌트, 아이콘 수 최신화, 포폴 디자인 시스템 보드와의 대조표 「1-8」.
> **2026-12-13 갱신 (RESULT-20)**: 착화감 분석 발 단면 = 컴포넌트 **`fit/foot-stage`**(729:14099, `Focus` Heel · Arch · Ball · All, 슬롯 `Foot`). 관찰 방향에 **아치** 추가 — 아치는 보기 창 가운데, 발볼은 발끝까지, 발 전체는 가로 스크롤. 「2-1」 · 「6 Components」.
> **2026-12-13 갱신 (RESULT-21)**: 시안 없던 화면 Figma 추가(각 메뉴 열림 · 닫힘) — 설정 상세 6종 · 활동 기간 직접 선택 · 자동 수집 값 수정 · 신발 이전 점검 비교 · 오른쪽 신발, 예시값 상태(대시보드 압박감 · 쓸림, 착화감 카드 시트). 모달 패턴 「2 › 상세 모달」, 화면 목록 「6 › 21 새 화면」. `fit/foot-stage` Arch 이동 160 → 130 · 점 450. 관찰 방향 첫 항목 = `문제 지점: 부위`.
> **2026-12-13 갱신 (23)**: 착화감 발 단면 통증 기운(`fit/foot-stage` `glow`) 투명도 = **부위(Heel · Arch · Ball) 55% · 발 전체 45%** (예전 100% · 60%, 너무 진함). 웹 `.fit-stage__glow` .55 · 발 전체 .45.
> **2026-12-13 갱신 (22)**: 지면 유형 그림 = 새 밑창과 같은 3D 소재 이미지(`ground/*` 6 · `fit/ground-strip` 6, 띠 높이 35.29 같음). **Option Thumbnail 선택 = 테두리만**(`border/control/selected` 1.5, 채움 `background/page/default`, 그림자 없음, 주황 점) — 그림을 가리지 않게(리뷰 피드백). 웹 `ground-*.webp` · `fit-ground-*.webp`.
> **2026-12-13 갱신 (21-10)**: 대시보드 제목 아래 한 줄 = 왼쪽 지표 탭(원래 자리) · 오른쪽 끝 **왼발 · 오른발**(Option Text Glass, 나의 신발과 같음, 21-11). 오른발 = 발 그림 좌우 뒤집기 · 기운 75% · 값 낮음(예시). 시안 756:22312 · 756:22566(`최종 프레임` 대시보드 아래).
> **2026-12-13 갱신 (21-12)**: 착화감 발 단면 밑창 = 신발별 사진 컴포넌트 **`fit/shoe-sole`**(763:23620, `Shoe` Daily · Running · Slip-on, 지면 아래 끝 같은 기준선 · 두꺼우면 발이 위로). `fit/foot-stage`에 `Shoe` 속성 추가(12변형). 21-13: 밑창 = 투명 배경 원본(웹 `fit-sole-*.webp`).

---

## 1. Design Tokens

토큰은 색상 2층(**Atomic** 원색 → **Semantic** 용도), 간격·반경 1층으로 둡니다. 화면과 컴포넌트에는 Semantic만 연결합니다.
상세 실제 사용값과 위치는 `DESIGN-VALUES.md`를 봅니다.

### 1-1. Color — Atomic (Figma 컬렉션 `Atomic`, 39개)

이름 규칙: `계열/계열+단계` (예: `Neutral/Neutral900`, 코드 `var(--color-neutral-900)`). 단계는 밝을수록 작은 숫자입니다. Scope는 모두 비워 속성 선택 목록에 나오지 않습니다. "보완"은 단계를 채우기 위한 중간값으로 현재 시안에는 쓰이지 않습니다.

| 계열 | 단계 · 값 |
|---|---|
| **Neutral** | 0 `#FFFFFF` · 50 `#F8FAFA` · 100 `#F2F4F5` · 200 `#EEEEEE` · 300 `#DDDDDD` · 400 `#B2B2B2`(보완) · 500 `#888888` · 600 `#757A7C`(보완) · 700 `#626D70` · 800 `#495052`(보완) · 900 `#303435` · 950 `#232528` |
| **Blue** | 100 `#D5E3E5` · 200 `#B0CED3`(보완) · 300 `#8CBAC2` · 400 `#82A9B0` · 500 `#518B98` · 600 `#427580`(보완) · 700 `#345F69` · 800 `#27474F`(보완) · 900 `#1D343A`(보완) |
| **Orange** (브랜드) | 50 `#FDE8DC` · 100 `#FBE1CF` · 200 `#F7BD90` · 300 `#F5B38D` · 400 `#F49668`(보완) · **500 `#F37942`(브랜드 대표색)** · 600 `#E66A32` · 700 `#C75A2B`(보완) · 800 `#A84923` · 900 `#6D2F17`(보완) |
| **Slate** | 500 `#858B99` (푸른 기 회색, 차트 '쓸림') |
| **Brown** | 900 `#4D2020` (데이터 수치 텍스트, 차트 보조선) |
| **Heat** | 0 `#FFFFFF` · 1 `#FCE2A1` · 2 `#FBD2AF` · 3 `#F8B997` · 4 `#F37942` (히트맵 범례 단계) |
| **Alpha** (2026-12-13) | White35 `#FFFFFF` α0.35 (725:50248, 코드 `var(--color-alpha-white-35)`) — 투명도를 가진 원색. Glass 칩 배경 |

통합 기록: `#777777`·`#999999` → Neutral500, `#333333`·`#242424` → Neutral900, `#AE5A37` → Orange800, `#F2F2F2` → Neutral200.

### 1-2. Color — Semantic (Figma 컬렉션 `Semantic`, 51개, Mode `Light`)

이름 규칙: `용도/역할/변형` (변형이 없으면 `default`). 모두 Atomic을 참조(Alias)합니다. (2026-12-13: 원시값이던 `surface/chip/glass`를 새 Atomic `Alpha/White35`에 연결해 예외 없앰) 코드 `var(--color-용도-역할-변형)`.

| 토큰 | → Atomic | 쓰임 |
|---|---|---|
| `brand/primary/default` | Orange500 | 브랜드 대표색 (그라디언트 강조 단계) |
| `background/page/default` | Neutral50 | 콘텐츠 영역 배경 |
| `background/sidebar/default` | Neutral0 | 사이드바 |
| `surface/card/default` | Neutral0 | 흰 카드 |
| `surface/panel/default` | Neutral50 | Control Panel |
| `surface/control/selected` | Orange100 | 선택된 탭·옵션 |
| `surface/control/subtle` | Blue100 | 아이콘 버튼, Chip 컴포넌트 Selected 기본값 |
| `surface/chip/strong` | Brown900 | 그라디언트 카드 위 선택 칩 (2026-12-08 추가, 교수님 피드백) |
| `surface/chip/glass` (719:27747, 2026-12-13 문서 반영) | Alpha/White35 | 그라디언트 카드 위 Glass 칩 배경. Figma 설명 ‘Glass 칩 배경 · 그라데이션 카드 위 반투명 흰색 (35%)’. 스코프 FRAME_FILL·SHAPE_FILL. 사용: Chip `Style=Glass, Surface=Gradient` 원본과 메인 B안 칩. 코드 `var(--color-surface-chip-glass)` |
| `surface/nav/active` | Orange50 | 활성 메뉴 |
| `surface/tag/light` · `surface/tag/dark` | Blue300 · Blue500 | 상태 태그 |
| `text/primary/default` | Neutral900 | 기본 텍스트 |
| `surface/overlay/default` (2026-12-09) | Neutral900 | 모달·드로어 뒤 오버레이. 채우기에 변수 직접 연결 + **페인트 불투명도 30%**, 레이어 불투명도 1. 스타일은 쓰지 않음(스타일을 적용하면 불투명도가 1로 돌아감) |
| `text/secondary/default` | Neutral700 | 보조 텍스트 |
| `text/tertiary/default` | Neutral500 | 라벨, 축, 캡션 |
| `text/control/selected` | Orange800 | 선택 상태 텍스트 |
| `text/accent/default` | Orange600 | 확인 필요 항목, 주 행동, 카드당 1곳의 핵심 수치 강조(예: 메인 B안 ‘서 있는 시간’ 값) |
| `text/data/default` | Brown900 | 데이터 수치·차트 라벨 |
| `text/inverse/default` | Neutral0 | 진한 배경(선택 칩) 위 글자 (2026-12-08 추가, 교수님 피드백) |
| `border/control/default` · `strong` · `selected` | Blue100 · Blue400 · Orange300 | 입력·탭·옵션 테두리 |
| `border/divider/default` · `on-gradient` | Neutral300 · Brown900 | 구분선. **`on-gradient`는 Warm 카드 전용(2026-12-09)** |
| `border/divider/on-cool` (2026-12-09 신규, 372:12044) | Blue900 `#1D343A` | **Cool 카드 위 구분선** — 선 paint 투명도 0.24. 기존 Cool 카드 구분선 18곳(원본 포함)을 이 변수로 다시 연결 |
| `icon/neutral/default` · `strong` · `muted` | Neutral700 · Neutral950 · Neutral500 | 아이콘 |
| `icon/brand/active` | Orange600 | 활성 메뉴 아이콘 |
| `control/radio/selected` · `outline` | Orange500 · Neutral0 | 라디오 점, 바깥 선 |
| `chart/metric/fatigue` · `pressure` · `friction` | Orange600 · Blue500 · Slate500 | 피로감·압박감·쓸림 |
| `chart/shoe/daily` · `running` · `slipon` | Orange800 · Blue700 · Neutral500 | 신발별 계열 |
| `chart/heat/level0~4` | Heat0~Heat4 | 히트맵 범례 |
| `chart/grid/default` · `warm` | Neutral200 · Orange200 | 격자, 웜 카드 위 보조선 |
| `chart/guide/default` | Brown900 | 기준선 (선에 투명도 0.24 적용) |
| `chart/axis/default` · `timeline/default` | Neutral900 · Neutral700 | 축선, 발 일러스트 리드선(α0.37, B안), 보행 타임라인 |
| `chart/highlight/default` | Orange500 | 현재 단계 강조 |
| `chart/point/outline` · `chart/line/strong` | Neutral0 · Blue700 | 포인트 외곽선, 강조 추세선 |

**투명도:** 별도 토큰 없이 각 레이어의 paint 투명도로 처리합니다. 현재 사용: `chart/guide/default` 선 α0.24, `border/divider/on-gradient` 구분선 α0.24, `chart/line/strong` 14시 세로 점선 α0.55, 발 일러스트 리드선 `chart/axis/default` α0.37(B안), 그라디언트 카드 위 기본 칩 `surface/card/default` α0.41(B안), 그라디언트 스톱 투명도(1-3 참고). **(2026-12-09 추가)** `border/divider/on-cool` 구분선 α0.24 · Glass 칩 반투명: 그라디언트 위 기본 `surface/card/default` α0.35 · Tag Glass α0.45 · 헤어라인 `surface/card/default` α0.9. 투명도는 `setBoundVariableForPaint`에 넘기는 paint 안에 넣어야 유지됨(연결 후 바꾸면 사라짐).
밝은 색(흰색·회색)을 투명하게 겹치면 아래 색이 탁해지므로, 겹쳐 쓰는 선·보조 요소는 **어두운 색 + 투명도**로 만듭니다(교수님 피드백, 2026-12-08). **Warm 카드 그래프의 보조선은 `chart/guide/default` α0.24**(메인 B안 시간대별, 핵심 ‘시간별 감각 변화’). **예외: 핵심 ‘착용 조건별 감각 비교’(Cool) 격자는 흰색 계열 `chart/grid/default` α1 유지 — 사용자 지시(2026-12-08), 어둡게 바꾸지 않음.** 흰 카드 위 격자도 `chart/grid/default`

### 1-3. Gradient (Paint Style — 스톱 색은 Variables에 연결되지 않음)

**방향 규칙:** 카드 배경(`card/warm`·`card/cool`)은 모두 같은 방향 — 왼쪽 위 → 오른쪽 아래(정규화 좌표 시작 (0.05, 0) → 끝 (0.79, 0.94), 약 52°). 차트 영역·막대처럼 데이터를 채우는 그라디언트는 위 → 아래(90°). 새 그라디언트도 이 두 방향만 씁니다.

| 이름 | 값 (스톱 색 · 투명도 · 위치) | 쓰임 |
|---|---|---|
| `card/warm` (스타일) | linear · `#F2F4F5` α1 0% → `#F7BD90` α1 54% → `#F37942` α1 100% | 핵심 지표 카드 (시간대별, 착용 시간별, 착용 요약) |
| `card/cool` (스타일) | linear · `#F2F4F5` α1 0% → `#D5E3E5` α1 44% → `#8CBAC2` α1 100% | 인사이트·비교 카드 |
| `banner/insight` (스타일, 2026-12-13) | linear · `#FCE3D1` → `#DBEBED`, **왼쪽 → 오른쪽(방향 규칙의 예외 — 가로로 긴 띠)** | 활동 기록 인사이트 띠 |
| 스타일 없음 | linear · `#D5E3E5` α0.86 → `#FFFFFF` α0.35 | 시간대별 차트 선 아래 영역 |
| 스타일 없음 | linear · `#82A9B0` α1 → `#D5E3E5` α0 / `#F7BD90` α1 → `#82A9B0` α0.15 / `#F37942` α1 → `#F7BD90` α0 / `#F7BD90` α1 → `#F37942` α0.43·0.63·0.69 | 보행 중 발에 가해지는 힘 막대 |

- 페인트 스타일 `overlay/modal`(2026-12-09)은 파일에 남아 있지만 **사용하지 않음** — 오버레이는 위 `surface/overlay/default` 30%를 직접 연결.

### 1-4. Typography

**Font family** — 아래 `font/*`는 문서에서 부르는 이름이며 Figma 변수는 아닙니다. Figma에서는 텍스트 스타일로 적용합니다.

| 이름 | 값 | 쓰임 |
|---|---|---|
| `font/ui` | Pyeojin Gothic | 한글 UI 전반, 사이드바 메뉴(2026-12-08부터) |
| `font/heading` | Pyeojin Gothic | `display`, `heading/*`, `title/md-strong`, `title/sm` (2026-12-10 사용자 확정 — 이전 기록 ‘42dot Sans’는 틀림) |
| 로고 | (서체 토큰 없음) | 2026-12-13 Manrope · 텍스트 스타일 `brand/logo` 삭제. **로고는 컴포넌트 `Logo / Full`(532:11156, ‘sole.’ 워드마크) · `Logo / Mark`(532:11157, ‘s.’ 심볼)** — Pyeojin Gothic Extra-bold를 그림으로 만든 것. 웹은 `assets/img/logo-full.svg` · `logo-mark.svg` (2026-12-13 확인) |
| `font/numeric` | Orbitron | 수치(점수·통계) |

**Text Style (Pyeojin Gothic)** — line-height는 auto, `display`만 54 고정, `body/sm-relaxed*`만 160%. `display`·`heading/*`·`title/md-strong`·`title/sm`을 포함한 한글 텍스트 스타일은 모두 **Pyeojin Gothic**입니다(2026-12-10 사용자 확정. 2026-12-08의 ‘42dot Sans’ 기록은 틀림). 웹에서는 Pyeojin Gothic GitHub 배포판을 웹폰트로 씁니다.

| 스타일 | size / weight / line-height | 쓰임 |
|---|---|---|
| `display` | 44 / Bold / 54 | 페이지 타이틀 |
| `heading/md` | 22 / Bold | 카드 타이틀 (기존 24·22·21.99 → 22로 통합), 밑줄형 지표 탭(선택) |
| `heading/md-medium` | 22 / Medium (Pyeojin Gothic) | 밑줄형 지표 탭(기본, 레이어 투명도 0.4) — 2026-12-08 추가 |
| `heading/sm` | 20 / Bold | 패널 타이틀 |
| `title/lg` | 18 / Semi-bold | 신발 이름, 강조 값(현재 하중 강도 "보통") |
| `title/md` | 16 / Semi-bold | Tab Large(선택), Button Large, 강조 라벨, 한글 단위(회·월·일) |
| `title/md-strong` | 16 / Bold | 강조 라벨(굵게) |
| `title/sm` | 14 / Bold | 섹션 라벨, 드롭다운 값 |
| `body/xl` | 20 / Regular | 상단 날짜 |
| `body/lg` | 16 / Regular | Tab Large(기본) |
| `body/md` | 14 / Regular | 본문, **카드 헤더 설명 줄(전 화면)**, 오늘의 활동·인사이트 수치 라벨(B안) |
| `body/md-strong` | 14 / Semi-bold | 날짜 범위 등 강조 본문, 강조 수치 라벨(B안 ‘서 있는 시간’) |
| `body/sm` | 13 / Regular | 칩, 서브타이틀 |
| `body/sm-medium` | 13 / Medium | 카드 필터 탭(선택), 보조 설명 |
| `body/sm-relaxed` | 13 / Regular / 160% | 카드 안 설명 문단(활동 타임라인 아래) — 2026-12-08 추가 |
| `body/sm-relaxed-strong` | 13 / Semi-bold / 160% | 설명 문단 속 강조 구절 — 2026-12-08 추가 |
| `caption/lg` | 12 / Regular | 라벨, 범례 |
| `caption/md` | 11 / Regular | 옵션, 섹션 라벨 |
| `caption/sm` | 10 / Regular | 차트 축 |

**Numeric (Orbitron)** — 기존 10가지 크기(65·60·58·45·40·32·28·24·19·12)를 5단계로 통합해 적용

| 스타일 | 값 | 통합된 기존 크기 |
|---|---|---|
| `num/hero` | 64 Regular | 65(오늘의 착화감), 60(일러스트 수치), 58(시간대별) |
| `num/xl` | 40 Regular | 40, 45(발 일러스트 수치) |
| `num/lg` | 32 Regular | 32, 28(일러스트 수치) |
| `num/lg-strong` | 32 SemiBold | 어제 대비 증감(+1.2) |
| `num/hero-strong` | 64 Medium | 화면의 핵심 수치 강조 — My Shoes 체감 쿠션 `−18%` (2026-12-06 등록) |
| `num/md` | 24 Regular | 24(통계값), 19 |
| `num/sm` | 12 Regular | 12(/10 단위, 축 수치) |
| `num/base` (2026-12-09) | 16 Regular, 줄 높이 auto | 'n / N회' 같은 작은 비율 수치(활동 드로어, 06 상세 분석) |

**로고**: 컴포넌트 `Logo / Full` · `Logo / Mark` (텍스트 스타일 아님, 2026-12-13 `brand/logo` 삭제).
**Nav (Pyeojin Gothic, 2026-12-08 Manrope → 펴진 고딕)**: `nav/active` 15 Bold, `nav/default` 14 Regular, `nav/section` 11 Regular.

**스타일 연결 규칙 (2026-12-06)** — 텍스트는 반드시 위 스타일 중 하나에 연결합니다. 크기·굵기·자간을 레이어에서 직접 바꾸면 스타일 연결이 풀리므로 하지 않습니다.
- 더 크게/굵게 보여야 하면 **가까운 기존 스타일로 바꿉니다** (예: 강조 문구 18·22 → `body/xl` 20, 안내 문구 → `body/xl`).
- 기존 스타일로 표현할 수 없는 반복 역할만 **새 스타일로 등록**합니다 (예: `num/hero-strong`).
- 숫자와 단위 사이 간격은 자간 대신 auto-layout 간격(`space/1`~`space/2`)으로 조절합니다 (예: 다음 점검 `12 월 14 일` = `num/lg` + `title/md`, 간격 `space/2`).
- 숫자 아래 줄 맞춤은 auto-layout `BASELINE` 정렬을 씁니다.

### 1-5. Spacing

현재 시안의 간격·여백은 모두 아래 토큰을 씁니다 (Card 슬롯 내부 포함). 토큰에 없는 값은 쓰지 않습니다.

| 토큰 | 값 | 쓰임 |
|---|---|---|
| `space/1` | 4 | 범례 점-텍스트 |
| `space/2` | 8 | 사이드바 섹션 내부 |
| `space/3` | 12 | 카드 내부 기본 gap, 입력 좌우 패딩 |
| `space/4` | 16 | 카드 패딩(소), 리스트 gap |
| `space/5` | 20 | 패널 상하 패딩 |
| `space/6` | 24 | 카드 패딩(대), 헤더 gap, 태그 좌우 패딩 |
| `space/8` | 32 | 페이지 바깥 여백 (`layout/page-margin`) |
| `space/10` | 40 | |
| `layout/gutter` | 10 | 카드 간 간격 (실측 유지로 결정) |
| `layout/page-margin` | 32 | 페이지 바깥 여백 (등록만, 레이어 연결 없음) |
| `layout/sidebar-expanded` · `collapsed` | 240 · 80 | 사이드바 폭 (등록만) |

### 1-6. Radius

| 토큰 | 값 | 쓰임 |
|---|---|---|
| `radius/sm` | 5 | 드롭다운(Select), 옵션 박스, 상태 태그(Tag, 2026-12-08~) |
| `radius/md` | 10 | Control Panel, 접힘 메뉴 항목(48×48), 사진·썸네일 칸 |
| `radius/lg` | 20 | 카드 |
| `radius/full` | 999 | 탭·칩·내비·아이콘버튼·Button·Meta Chip (현재 12·14.5·17.5·18·21.5·50 → 모두 높이/2이므로 통합) |

### 1-7. Elevation (Effect Style)

| 이름 | 값 | 비고 |
|---|---|---|
| `shadow/card` | `#182A30` 4%, y4, blur20 | 모든 카드(`Card` White·Warm·Cool)와 Control Panel |
| ~~`shadow/card-alt`~~ | `#000000` 8%, x2 y2, blur12.6 | 흰 카드에 쓰이던 값 → `shadow/card`로 통합 완료 |

### 1-8. 포폴 디자인 시스템 보드와의 대조 (2026-12-13)

`포폴` 페이지(460:20712)의 디자인 시스템 보드 — `SOLE · Design System B`(660:14699), `디자인 시스템 수정본`(664:47977), `디자인 시스템 A·B·C`(686:14976 · 15133 · 15289) — 는 위 토큰을 줄여 보여 주는 요약판입니다. 값은 모두 위 토큰과 같습니다.

| 보드 이름 | 보드 값 · 설명 | 토큰 |
|---|---|---|
| Primary | `#F37942` 주요 행동 · 지표 | `brand/primary/default` (Orange500) |
| Warm | `#F2F4F5 → #F37942` 피로 · 불편감 | 페인트 스타일 `card/warm` (중간 스톱 `#F7BD90`은 보드에서 생략) |
| Cool | `#F2F4F5 → #8CBAC2` 분석 · 요약 | 페인트 스타일 `card/cool` (중간 스톱 `#D5E3E5` 생략) |
| Text | `#303435` 제목 · 본문 | `text/primary/default` |
| Sub text | `#626D70` 부가 설명 | `text/secondary/default` |
| Accent | `#E66A32` 강조 · 변화량 | `text/accent/default` |
| Active | `#FDE8DC` 선택 상태 | `surface/nav/active` (Orange50) |
| Background | `#F8FAFA` 페이지 배경 | `background/page/default` |
| Atomic → Semantic 표 (660:14699) | Orange500 · Orange600 · Orange50 · Neutral900 · Orange600 · Blue500 · Slate500 | `brand/primary` · `text/accent` · `surface/nav/active` · `text/primary` · `chart/metric/fatigue` · `pressure` · `friction` — 1-2와 같음 |

- 서체: 보드의 굵기 표기는 ‘Regular / Medium / Semi-bold / Bold’(2026-12-13 쓰지 않는 Light를 보드 7곳에서 뺌). 숫자 = Orbitron.
- 컴포넌트 예시(664:47977): ‘저장’ = Button `Tone=Solid` Primary, ‘오래 서있기’ = Chip Glass 선택, ‘AI 추정’ = Meta Chip, ‘마모 보통’ = Tag, ‘왼발·오른발’ = Option Radio, ‘최근 7일’ = Tab 선택, ‘발생 · 미기록’ = Record Status.
- 색 의미(4장 규칙 5)와 보드 설명이 다르게 보이는 곳: 보드는 Cool을 ‘분석 · 요약’ 카드 배경으로, 규칙 5는 Blue를 ‘압박감 · 보조 상태’ 데이터 색으로 설명합니다. 하나는 카드 배경, 하나는 데이터 색이라 서로 부딪히지 않습니다.

---

## 2. 반복 UI 컴포넌트와 패턴

열림/닫힘 시안은 사이드바와 콘텐츠 폭만 다르고 컴포넌트는 동일하므로 한 벌만 만듭니다. 아래 **컴포넌트**는 Figma `Components` 섹션에 원본이 있으니 인스턴스로 넣고, **패턴**은 원본 없이 스타일과 변수로 조립합니다. 속성 이름은 Figma 표기 그대로입니다. hover·pressed·disabled 상태는 정의되어 있지 않습니다(정적 시안).

### 2-1. 컴포넌트 (Figma 원본 있음)

| Component | 속성 (Figma 이름) | 스펙 |
|---|---|---|
| **Menubar** | `Size`: Expanded · Collapsed / `Active`: Overview · Fit Analysis · My Shoes · Activity Log · Foot Profile · Settings | 사이드바 전체. Expanded 240×1024(로고 LOGO, 메뉴 라벨, 닫기 버튼 ‹), Collapsed 80×1024(심볼 S., 아이콘만, 열기 버튼 › 이 경계에 걸침). 메뉴 순서 고정. 높이는 프레임 높이에 맞춰 늘림. **라벨은 국문(2026-12-08)**: 메뉴 섹션 대시보드·착화감 분석·나의 신발·활동 기록 / 개인 섹션 발 프로필·설정(2026-12-10 사용자 확정 — ‘나의 발 프로필’ 아님), 첫 메뉴 아이콘 `dashboard`. Variant 값(`Active=Overview` 등)은 개발 참조용으로 영문 유지 |
| **Nav Item** | `Size`: Expanded · Collapsed / `State`: Default · Active / `Label` / `Icon`(swap) | Menubar 안에서만 씀. Expanded 176×43, 좌우 16, 아이콘 20 + 간격 12 + 라벨 / Collapsed 48×48. Active = `surface/nav/active`, `nav/active`(펴진 고딕 Bold 15) `text/primary/default`, 아이콘 `icon/brand/active`; Default = `nav/default`(펴진 고딕 14) `text/secondary/default` |
| **Icon Button** | `Icon`(swap, 추천 목록 = `icon/20/*`) | 30×30 원형, `surface/control/subtle`, 아이콘 20. 사이드바 열기·닫기, 날짜 이전/다음. **카드 액션에는 쓰지 않음**(아래 ‘카드 액션 아이콘’ 패턴) |
| **Button** (2026-12-06 신규) | `Style`: Primary · Secondary / `Size`: Large · Small / **`Tone`: Default · Solid**(2026-12-09, Solid는 부가 페이지 하단 버튼) / `Label` / `Show Icon` / `Icon`(swap, `icon/20/*`) | 화면의 **행동 버튼**. Large 높이 40·좌우 20(`space/5`)·`title/md`, Small 높이 32·좌우 16(`space/4`)·`title/sm`, 아이콘-라벨 간격 8, radius/full. Primary = `surface/control/selected` + `border/control/selected` + `text/control/selected`(주 행동, 예: 저장). Secondary = `surface/card/default` + `border/control/strong` + `text/secondary/default`(보조 행동, 예: 다시 측정하기 · ＋ 신발 추가하기). 탭을 버튼 대신 쓰지 않음 |
| **Tab** | `Size`: Large · Medium · Small / `State`: Default · Selected / **`Style`: Pill · Underline**(2026-12-08) / `Label` | 높이 Large 35 · Medium 24 · Small 24, 좌우 여백 24 · 20 · 16. Selected = `surface/control/selected` + `border/control/selected` + `text/control/selected`; Default = 흰 배경 + `border/control/strong` + `text/secondary/default` (Small은 `border/control/default` + `text/primary/default`). Large: (구) 지표 탭, Medium: 카드 필터 탭, Small: 패널 세그먼트·부위 선택(신발 손상 상태 1·2·3). **선택용만** — 행동은 Button. **Style=Underline**(Size=Large만, 268:5064 기본 · 268:5066 선택): 교수님 피드백 지표 탭. 선택 = `heading/md` `text/primary/default` + 아래 2px `icon/brand/active`(테두리는 레이아웃에서 제외), 기본 = `heading/md-medium` `text/primary/default` **색 투명도 0.4**(레이어 투명도 아님). 글자 ↔ 밑줄 4(`space/1`), 높이 30, 탭 사이 20(`space/5`) — 페이지 지표 탭(메인 B안 피로감·압박감·쓸림). **Underline Size=Medium**(269:5067 기본 · 269:5069 선택): 카드 안 탭 — 선택 `body/sm-medium` + 밑줄 2px, 기본 `body/sm` 색 투명도 0.4(Pill Medium과 같은 13 크기), 높이 20, 탭 사이 16(`space/4`). 사용: 핵심 ‘착용 조건별 감각 비교’ 신발별·지면별·착지별 |
| **Chip** | `State`: Default · Selected / `Surface`: Default · Gradient / **`Style`: Default · Glass**(2026-12-09, 새 칩 기본값) / `Label` | 높이 36, 좌우 16, 흰 배경 / 선택 `surface/control/subtle`, 테두리 없음, `body/sm`. 그라디언트 카드 위 **선택지**만 (행동·출처 표시에 쓰지 않음). **`Surface`: Default · Gradient(2026-12-08 추가)** — Gradient 선택 = `surface/chip/strong` + 글자 `text/inverse/default`(교수님 피드백: 흰색 선택은 구멍 뚫린 느낌), Gradient 기본 = 흰색. 그라디언트 카드 위 칩은 Surface=Gradient 사용(덮어쓰기 금지) | **`Style`: Default · Glass (2026-12-09)** — Glass 기본 = 흰 카드 위 `background/page/default` + 헤어라인 `border/control/default` / 그라디언트 위 `surface/card/default` α0.35 + 헤어라인 흰색 α0.9, 글자 `text/secondary`; Glass 선택 = `surface/card/default` + 그림자(0·1·4, α0.10) + 주황 점 6(`text/accent/default`) + `body/sm-medium` `text/primary`. **빨간 박스 프레임은 Glass 사용** |
| **Tag** | `Tone`: Light · Dark · **Glass · Glass Alert · Glass Muted**(2026-12-09) / `Label` | 높이 29, 좌우 24, **모서리 `radius/sm`(2026-12-08 `radius/full` → `radius/sm`: 알약형 탭과 구분, ‘라운딩 과다’ 피드백)**, `surface/tag/light` · `surface/tag/dark`, `caption/lg`. **정적 상태 표시**만 (예: 쿠션 상태 · 보통, 사진 위 ‘대표 사진 · 위에서 본 모습’). 색 덮어쓰기 금지 | **(2026-12-09) `Tone`: Glass · Glass Alert · Glass Muted 추가** — 알약형(`radius/full`), 점 6 + 글자. Glass = 그라디언트 카드 위(`surface/card/default` α0.45 + 헤어라인 흰색 α0.9, 점 `surface/tag/dark`) · Glass Alert = 흰 카드 위 불편감(`background/page/default` + `border/control/default`, 점 `text/accent`, 글자 `text/control/selected`, 위아래 4 · 좌우 10) · Glass Muted = 흰 카드 위 ‘없음’(점 `text/tertiary`, 글자 `text/secondary`). 예: 쿠션 상태 · 보통(Glass), 활동 기록 불편감/없음 |
| **Status Item** (2026-12-08 신규) | `Tone`: Pressure · Fatigue / `Label` | **상태 목록용 점 + 글자**. 점 8(Ellipse) + 글자 `body/md` `text/primary/default`, 간격 8(`space/2`), 세로 가운데. 점 색 = Pressure `chart/metric/pressure`(파랑, 부종·압박 계열) · Fatigue `chart/metric/fatigue`(주황, 피로 계열) — 색 의미 규칙 5. 여러 개를 나란히 둘 때 간격 16(`space/4`). 탭·칩과 모양이 겹치지 않게 테두리·배경 없음. 예: 핵심 ‘오늘의 발 상태’ |
| **Record Status** (2026-12-08 신규, 284:5217) | `Status`: Occurred · None · NotRecorded | **기록의 불편감 상태 표시**(활동 기록 표·목록). 점 8 + `body/md`, 간격 8(Status Item과 같은 모양). 발생 = 점 `chart/highlight/default` + 글자 `text/primary`, 없음 = 점 `icon/neutral/muted` + `text/secondary`, 미기록 = 빈 점(테두리 `border/control/strong` 1.5) + `text/tertiary`. 라벨은 상태마다 고정(발생·없음·미기록) — 글자 속성 없음 |
| **Activity Row** (2026-12-08 신규, 284:5270) | `State`: Default · Selected / `Date` `Time`(날짜 옆 같은 줄, 간격 8, BASELINE — 로그 39) `Shoe` `Activity` `Duration` `Distance` `Surface`(글자) / `record-status`(노출된 Record Status) | **활동 기록 표의 한 행**, 폭 1088(FILL로 늘림), 여백 좌우 12 · 위아래 8(`space/2`), **높이 48**(구분선은 레이아웃에서 제외). **열 6개(로그 42)**: 날짜·시간 120(`body/md` + `caption/lg` secondary 한 줄) · 착용 신발 180(썸네일 32 `radius/md` + `body/md`) · 활동 · 환경 300(유형 `body/md` + 환경 `body/sm` secondary, 간격 8) · 착용 시간 · 거리 176(`num/sm` 2개, 간격 12) · 불편감 120 · 상세 **FILL**(`icon/20/chevron-down`, 오른쪽 끝) — 남는 폭은 상세 칸이 가져가 다른 열끼리 붙어 있음. Default = 아래 구분선 `border/divider/default`, Selected = `surface/control/selected` + 글자 `text/control/selected` + 꺾쇠 뒤집힘. 사진이 있는 신발은 `shoe-thumb` 채움을 이미지로 바꾸고 아이콘 숨김 |
| **Toggle** (2026-12-08 신규, 296:6012) | `Value`: On · Off / `Disabled`: False · True | **즉시 적용되는 켜기·끄기**(설정). 40 × 24(Select Small·Tab Small과 같은 높이), 안쪽 여백 4(`space/1`), 손잡이 16 `control/radio/outline`, `radius/full`. On = `control/radio/selected`(주황), Off = `border/control/strong`. Disabled(필수라 끌 수 없음 등) = On `border/control/selected` · Off `border/control/default` |
| **Collection Status** (2026-12-08 신규, 296:6025) | `Status`: Auto · **Estimated**(로그 46) · Manual · NotConnected · Off | **데이터 수집 방식 표시**(설정). 점 8 + `body/sm`, 간격 8. 자동 수집 = `surface/tag/dark` · 자동 추정 · 확인 = `surface/tag/dark` 2px 테두리 점(기기 데이터로 추정 → 사용자가 확인) · 사용자 직접 기록 = `surface/tag/light`(파랑 계열 = 데이터 연결·수집) · 연동되지 않음 = 빈 점(`border/control/strong`) + `text/secondary` · 수집하지 않음 = `icon/neutral/muted` + `text/tertiary`. 라벨 고정. 출처는 옆 칸 글자로 따로 표시(수집 방식과 구분) |
| ~~**Activity Item**~~ (2026-12-08 신규, 325:8940 — **미사용, `_archive (미사용)` 섹션으로 옮김**. Activity Timeline Item으로 대체) | `State`: Default · Selected / `Day` `MonthWeekday` `Title` `Sub` `Meta`(글자) / 노출된 record-status | **카드형 활동 목록 한 줄**(교수님 시안 C 기반). 440 폭, 여백 12·16, 간격 16, `radius/md`, 테두리 1(레이아웃 제외). 날짜(일 `num/md` + 월·요일 `caption/lg`) · 세로 구분선 · 유형 `body/md-strong` / 신발·환경 `caption/lg` / 시간·거리 `num/sm` · Record Status. Selected = 선택 3종 세트. 높이 78 |
| **Activity Timeline Item** (2026-12-09 신규, 388:13903) | `State`: Default · Selected / `Discomfort`: Yes · No (Selected는 Yes만) / `Date` `Time` `Title` `Place` `Shoe` `Stats` `Note`(글자) / 안에 Tag(Glass Alert·Muted) | **활동 기록 시안 D 타임라인 한 줄** — 날짜·시간(88) · 점 12(불편감 있음 `text/accent`, 없음 `text/tertiary`, 테두리 흰색 3) · 카드(여백 12·18, 간격 10, radius 14, 헤어라인 `border/control/default`). Default 카드 = `background/page/default`, Selected = `surface/card/default` + 그림자 + 날짜 `text/accent` + 메모 줄(`background/page/default`, 글자 `text/control/selected`). 기존 `Activity Item`(325:8940, 카드형 목록)과 다른 컴포넌트 |
| **Shoe Tab** (2026-12-09, 388:14096) | `State`: Selected · Default / `Photo`: Image · None | 나의 신발 신발 선택 탭(밑줄형). Selected = 사진 64 + `heading/md` + 정보 줄 + 아래 선 2(`text/accent` 계열 변수 93:1210), Default = 라벨 본문 스타일, 정보 줄 숨김. Photo=None은 `surface` 채움 64 + icon/30/shoes. 나의 신발 탭 화면에서 사용
| **ground/*** (2026-12-08 신규) | asphalt · paving · track · grass · dirt · indoor | 지면 유형 썸네일, **72×52**(12-08 40 → 52), 모서리 `radius/sm`. **2026-12-13(22): 새 밑창 톤 3D 소재 이미지(이미지 채움 FILL)로 교체 — 아래 평면 일러스트 색 기록은 옛 버전(벡터는 숨김으로 남음).** 옛: 처음 드롭다운 썸네일(회색 + 흰 점)과 같은 스타일. 색은 Atomic 팔레트 값(그림 요소라 변수 미연결): 아스팔트 #888888+#EEEEEE · 보도블록 #DDDDDD+#B2B2B2 · 트랙 #F37942+#FFFFFF · **잔디 #8CC46A + #4E8F3A·#6AAE4C·#A9D88A(사용자 요청으로 팔레트 밖 초록 — 그림 요소 예외)** · 흙길 #F7BD90+#A84923·#C75A2B · 실내 #F2F4F5+#DDDDDD. Components 섹션 `Ground Thumbnails` 프레임 |
| **fit/foot-stage** (2026-12-13 신규, 729:14099) | `Focus`: Heel · Arch · Ball · All / `Label` `Value`(글자) / `Foot`(슬롯) | **착화감 분석 발 단면**. 573 × 486(열림 — 닫힘 인스턴스는 616 폭). 보기 창(x 67.2부터, 잘라 보임) 안에서 발 전체 그림(865.6 폭)을 옆으로 옮김: Heel 0 · Arch 130(아치 450이 창 가운데 — 12-13 RESULT-21에서 160 → 130, 기운 · 점 30 왼쪽) · Ball 307(발끝이 보이게) · All 0 + 가로 스크롤(기운 투명도 60% → **45%**, 23 · 부위 기운 55%)(아래 막대 4px `border/divider/default` + `icon/neutral/muted`). 숫자 · 라벨 · 지시선은 왼쪽 고정, 지시선 끝은 점을 따라감 — **점은 항상 기운 색 안쪽에**(지시선이 색에 닿게). 기운 색 = 통증 범례 5단계 변수(인스턴스에서 덮어씀). `Foot` 슬롯 = 발 그림 · 쿠션 · `fit/ground-strip` — 화면마다 다른 눌림 · 쿠션 모양을 넣음. 웹 `.fit-stage__view` / `__track`. **왼쪽 끝 120 흐림 · 부드러운 곡선**(view 안 `edge-fade` 알파 마스크 · 웹 mask-image, 배경이 비침, 21-9) |
| **상세 모달 · 확인창** (2026-12-13 패턴, RESULT-21) | S 560 · M 945 · 확인창 420 · 드로어 440 | 원본 없이 조립. 흰 판 `surface/card/default` + `radius/lg` + 점검 달력 모달(579:8208)과 같은 그림자, 뒤에 `overlay`(`surface/overlay/default`). 머리 32(제목 `heading/md` + 설명 `body/md` `text/secondary`, 닫기 = Button Secondary Small), 본문 좌우 32 · 구역 간격 24, 필드 라벨 `caption/lg` `text/secondary`, 목록 줄 = 위아래 12 + 아래 구분선 `border/divider/default`(체크 20 `radius/sm`: 선택 `control/radio/selected` + 흰 체크 / 기본 `border/control/strong` 1.5), 아래 줄 = 위 구분선 + 안내 `caption/lg` `text/tertiary` + Button Large Solid(Secondary · Primary). 확인창은 여백 24 · Button Small. 날짜 범위 = `calendar/day` + 범위 칸 `surface/control/subtle` · 양끝 주황 원. 웹 `css/detail-modals.css` |
| **Meta Chip** (2026-12-06 신규) | `Kind`: Source · Period · Source on Gradient / **`Style`: Default · Glass**(2026-12-09) / `Label` | 상태가 아닌 **부가 정보**(데이터 출처·기간). 높이 28, 좌우 12(`space/3`), `caption/lg`, radius/full. Source = `surface/control/subtle`(#D5E3E5) + `text/primary/default`(#303435) — 점검 기록 · 사진 기반 추정 · 사용자 체감 기록. Period = `surface/card/default` + `border/control/strong` + `text/secondary/default` — 2026.03.02부터 | **(2026-12-08~09) `Kind`: Source on Gradient 추가(흰 바탕), `Style`: Default · Glass 추가** — Glass = 흰 카드 위 `background/page/default` + 헤어라인 / 그라디언트 위 흰색 α0.35 + 헤어라인 흰색 α0.9, 글자 `text/secondary` |
| **Option** | `Type`: Text · Radio · **Thumbnail**(2026-12-08) · **Icon**(2026-12-09) / `State`: Default · Selected / **`Style`: Default · Glass**(2026-12-09) / `Label` / `Thumbnail`(swap, `ground/*`) / `Icon`(swap, walk · run · stand) | radius/sm, Text 높이 28 · Radio 높이 42(라디오 아이콘 + 라벨 세로, 간격 4) · **Thumbnail 폭 80 · 높이 79(여백 4, 간격 4, 위 썸네일 72×52 + 아래 라벨 `caption/md`)**. 선택 = 오렌지 3종 세트. Thumbnail은 이미지로 구분되는 선택지(지면 유형)용 | **(2026-12-09) `Type`: Icon 추가** — 아이콘 20 + 라벨(세로, 간격 4), `Icon`(swap: `icon/20/walk`·`run`·`stand`), 아이콘 색 = 라벨 색. 활동 유형(걷기·달리기·서 있기)에 사용 — 라디오 원 대신. **`Style`: Default · Glass 추가** — Glass 기본 = `background/page/default` + `border/control/default`, Text는 알약형(`radius/full`) 좌우 12 · HUG, Icon·Thumbnail은 radius 12; Glass 선택 = 흰색 + 그림자 + 주황 점 6(라벨 앞) + `text/primary`, 글자 크기는 기본과 같음(`caption/md`). Radio Glass 선택은 점 없음. **(2026-12-13) Thumbnail Glass 선택 = 테두리만**: 채움 `background/page/default`(기본과 같음) + `border/control/selected` 1.5 + 그림자 없음 + 주황 점 — 그림을 가리지 않게(리뷰 피드백) |
| **Select** | `Leading`: None · Thumbnail / `Size`: Large · Small (2026-12-08) / `Value` | **드롭다운은 항상 Select** (칩·탭에 꺾쇠를 붙여 쓰지 않음). Large = 42 높이, 좌우 12, 값 `title/sm`, 꺾쇠 `icon/20`, 폭 고정·꺾쇠 오른쪽 끝(Control Panel·입력 폼). **Small = 24 높이(Tab Medium·Small과 같음), 좌우 8(`space/2`), 값-꺾쇠 간격 4(`space/1`), 값 `caption/lg`, 꺾쇠 `icon/16/chevron-down`, 폭 HUG 후 정수 고정** — 카드 헤더처럼 세부 내용 안에 들어가는 작은 드롭다운(예: 핵심 ‘시간별 감각 변화’ 카드 제목 줄의 지표 선택 ‘피로감’). 공통: radius/sm(각진 모서리로 알약형 탭·칩과 구분), `surface/card/default`, `border/control/default`, 값 `text/primary/default`. Small × Thumbnail 조합은 없음 |
| **Legend Item** | `Series`: Fatigue · Pressure · Friction / `Label` | 점 8 + `caption/lg` `text/tertiary/default`, 간격 4 |
| **Stat** | `Size`: Default · Large / `Emphasis`: Off · On / `Label` / `Value` (2026-12-08 변형 세트로 전환, 262:4799) | **Size=Default**: 라벨 `body/sm` `text/tertiary/default` + 값 `num/md`, 간격 4 / **Size=Large**: 라벨 `body/md`, 간격 8(`space/2`) — 카드의 주 수치(메인 오늘의 활동·인사이트) / **Emphasis=On**(Large만): 라벨 `body/md-strong` + 값 `text/accent/default` — 카드당 1곳(규칙 5). 이전 기록: **메인 B안의 오늘의 활동·오늘의 인사이트는 라벨 `body/md`, 간격 6으로 덮어써 두 카드 형식을 맞춤**, 강조 1개만 라벨 `body/md-strong` + 값 `text/accent/default` — 간격 6은 토큰 밖(규칙 8), 7-4 #4 |
| **Card** | `Surface`: White · Warm · Cool / `Content`(Slot) | radius/lg, 기본 여백 24, 간격 12, `shadow/card`. 사용법은 4장 규칙 4 |
| **icon/{크기}/{이름}** (2026-12-06 이름 변경) | — | 크기별 세트. 같은 크기끼리 Instance Swap으로 교체. **`icon/20/*`** 12종(arrow-right, bell, calendar, chart-line, chevron-down·left·right, **dashboard**(2×2 그리드, 2026-12-08 추가, 대시보드 메뉴), foot, home, settings, shoes) — 내비·입력·버튼·썸네일 안 아이콘. **`icon/30/*`** 같은 12종 — 상단 바 알림, 카드 액션(화살표·캘린더), 빈 사진 칸. **`icon/12/*`** radio-on·off. **`icon/16/*`** chevron-down 1종(2026-12-08, 필요할 때 추가) — 작은 드롭다운용. 크기를 레이어에서 늘리지 않고 해당 크기 세트로 교체합니다. 색은 `icon/*` 변수(기본 `icon/neutral/default`, 카드 액션은 `icon/neutral/strong`). 옛 이름 `착화감/Icon/*`. 24 크기는 기존 화면 크기(20·30)를 바꾸지 않기 위해 만들지 않음 | **(2026-12-09) `icon/20/walk` · `run` · `stand` 추가**(사람 모양, 선 1.5 둥근 끝, `icon/neutral/*` 색 변수 — Option Type=Icon용)  **2026-12-09 추가 `icon/20/*`**: walk · run · stand(활동 유형 Option), camera(03 밑창 점검). 미사용 아이콘 9개(icon/20/bell, icon/30/chart-line · chevron-down · chevron-left · chevron-right · foot · home · settings · dashboard)는 `_archive (미사용)`으로 옮김 |

### 2-2. 패턴 (Figma 원본 없음 — 스타일·변수로 조립)

| 패턴 | 스펙 |
|---|---|
| **Top Bar Actions** | [Icon Button · 날짜 `body/xl` · Icon Button](간격 8) + 알림 `icon/30/bell` + 프로필 40, 간격 24. 오른쪽 끝 1408. 날짜 이동은 필요한 화면에만 표시(3장 Top Bar 참고) |
| **Card Header** | **‘큰 제목 + 작은 설명’ 형식(2026-12-08, 교수님 피드백)**: 제목 `heading/md`(짧은 명사형 한 줄, 예: 오늘의 인사이트·오늘의 활동) + 설명 한 줄 `body/md` `text/primary/default`(예: 발 앞부분의 피로감이 높아요), 간격 8. 문장형 제목·영문 라벨(‘DAILY INSIGHT’) 쓰지 않음. 오른쪽 액션(화살표 아이콘, Tab Medium, 날짜 범위, Select Small 등). 제목 오른쪽 화살표와 겹치는 컨트롤(날짜 범위)은 제목 아래 왼쪽에 둠. 문장과 컨트롤이 한 줄에 있으면 사이 최소 8(`space/2`) — 모자라면 글자 크기를 낮추지 않고 문구를 먼저 줄임. **전 화면 공통(2026-12-08 결정, 7-1 #19)** — 설명 줄이 없는 카드는 제목만 둠(예: 최근 7일, 누적 착용, 다음 점검) |
| **지표 탭 (밑줄형)** (2026-12-08, B안) | **Tab `Style=Underline` 컴포넌트로 등록(로그 29)** — 프레임으로 조립하지 않음. 라벨만 나열, 간격 20. 배경·테두리·라운딩 없음 (교수님 피드백: 라운딩 과다·선택 구분 약함) |
| **카드 설명 문단** (2026-12-08, B안) | `body/sm-relaxed` + 강조 구절 `body/sm-relaxed-strong`, 색 `text/primary/default`. 칩·차트·패널 아래에서 ‘왜 그런지’를 1~2문장으로 설명. (처음 기록의 ‘기본 글자 α0.75’는 Figma에서 글자 범위 투명도가 적용되지 않아 실제로는 α1 — 2026-12-08 확인) |
| **Field** | 라벨 `body/sm` `text/secondary/default` + 컨트롤(Select, Option, Tab Small), 간격 8. Control Panel 안 각 행. **선택지 줄은 패널 안쪽 폭을 꽉 채움**(2개 = 반씩, 3개 = 3등분, 정수 폭·마지막 칸이 나머지). 선택지가 4개 이상이면 드롭다운 대신 3열로 펼쳐 보여 줌(가로·세로 간격 4). 이미지로 구분되는 선택지는 **Option Thumbnail**(예: 지면 유형 6개, 2026-12-08). 사용자 특성에 맞춘 추천이 있으면 선택지 아래 같은 항목 안(간격 8)에 **한 줄 추천 문구**(카드 설명 문단 스타일)를 둠(예: 착지 유형 ‘아치가 낮아 발 중앙 착지를 추천해요’) | **(2026-12-09) 여러 개를 고르는 항목(관찰 방향 문제 지점, 최대 3개)은 Select Large 하나로**: 닫힌 값 “문제 지점: 발볼 · 뒤꿈치”, 라벨 오른쪽 `caption/lg` `text/tertiary` “최대 3개”, 열면 체크 목록(줄 36, 선택 줄 = `surface/control/selected` + `text/control/selected`, 체크 상자 16 `control/radio/selected`) + 아래 안내 “2개 선택됨 · 1개 더 고를 수 있어요”. 토글 + 칩 줄·서브 배경 트레이는 시도 후 기각 |
| **Control Panel** | `surface/panel/default`, radius/md, 여백 20/16, 간격 12, `shadow/card` |
| **Card Header (확장)** | 왼쪽: 제목 `heading/md` + 설명 줄 `body/md` `text/primary/default`(간격 8, `space/2` — 위 Card Header와 같은 형식, 2026-12-08 통일). 오른쪽 한 가지: ① 카드 액션 아이콘 `icon/30/*`(원 없이, `icon/neutral/strong` — 화살표 = 상세 이동, 캘린더 = 일정 확인) ② Meta Chip ③ Tag(상태) ④ 기록일 `caption/lg` ⑤ **Select Small(지표 선택 드롭다운)** — 제목 줄 `title-row`(가로, SPACE_BETWEEN, 세로 가운데) 오른쪽. 제목과 최소 8 간격, 모자라면 제목을 줄임. 제목 줄과 오른쪽 요소는 세로 가운데 정렬 |
| **기록 출처 줄** | Meta Chip(Source) + 날짜 `body/sm` `text/secondary/default`, 간격 8, 세로 가운데 정렬. 예: [점검 기록] 마지막 점검일 2026.11.30. 출처가 다른 데이터(점검 기록 / 사진 기반 추정 / 사용자 체감 기록 / 착용 기록 기반)는 반드시 표시해 구분 |
| **결과 행** | 왼쪽 이름 `title/md` + 설명 `body/sm` / 오른쪽 [참고값 `caption/lg` 옅게 → 수치 `num/md` → · → 해석 `title/md`]. 수치는 같은 폭 칸에 오른쪽 정렬해 행끼리 한 열로 맞춤. 행 사이 구분선 `border/divider/default`. Foot Profile AI 발 특성 분석 |
| **사진·도식 위 표시** | **마모·통증 부위 = 메인 발 히트맵과 같은 방사형 그라디언트(2026-12-08~)**: 바깥 번짐(#FFAA56 α0.85 → 0.66@38% → 0.3@72% → 0@100%, 레이어 투명도 0.77) + 안쪽 중심(#EB7750 α0.53 → #FFAA56 α0.69@40% → #FFC477 α0@81%) 두 겹, 사진(밑창) 모양을 알파 마스크로 써서 번짐이 사진 밖으로 나가지 않게 함. **(35 이후) 색 단계를 `chart/heat/level1~4` 변수에 연결 + 단계별 투명도 + 레이어 흐림(glow 14.7 / core 24.7, 사용자 직접 설정)으로 부드럽게.** 팁: 변수에 연결하면 단계 투명도가 1로 바뀌므로, 연결 후 fills를 한 번 더 넣으며 투명도만 다시 지정하면 연결이 유지된 채 투명도가 남음. (이전 방식: `chart/highlight/default` 2px 점선 원 — 닫힘 버전 130:2523 일러스트에 남아 있음) + 흰 바탕 라벨(`surface/card/default`, `border/control/selected`, `caption/lg` `text/accent/default`). 측정 위치 가이드 = `chart/line/strong` 1.5px 선 + 양끝 세로 끝선 12 + `caption/lg` 라벨. 사진에서 보이지 않는 부위는 표시하지 않음 |
| **설정 행** (2026-12-08, 설정 페이지) | 한 카드 안 리스트. 행 = 위아래 여백 12(`space/3`), 아래 구분선 `border/divider/default`(레이아웃 제외, 마지막 행 없음). 왼쪽 항목명 `body/md-strong` + (필요할 때만) 짧은 설명 `caption/lg` secondary(간격 4) / 오른쪽 현재 값·컨트롤(Toggle, Select Small·Large, Option Text, 값 `body/sm` secondary + `icon/20/chevron-right` = 상세 진입, Button Secondary Small). 컨트롤이 두 개면 [Select · Toggle] 간격 12. 알림처럼 하위 설정이 있으면 항목명 줄 아래 8 간격에 둠(꺼지면 하위 설정 흐리게). 위험 동작(전체 초기화)은 리스트 아래 `surface/panel/default` `radius/md` 상자에 따로 | **(2026-12-09 설정 a)** 카드 여백 24, 제목 ↔ 목록 16, 일반 행 높이 36 고정, **되돌릴 수 없는 행(전체 기록 초기화 · 계정/로그아웃)은 카드 맨 아래에 붙이고 구분선 아래 위 여백 16** — 두 카드 대칭 |
| **Field** (입력) | 라벨 `body/sm` `text/secondary/default` + 입력칸, 간격 8. 직접 입력 = Select 외형에서 꺾쇠 숨김(값에 단위 포함: `55 kg`, `235 mm`), 선택 입력(드롭다운) = Select 꺾쇠 표시(예: 발 질환) |
| **제목 옆 채움** (2026-12-09, 리뷰어 피드백 · 사용자 결정) | Page Header 오른쪽 빈 공간은 원래 레이아웃을 유지한 채 **오른쪽 정렬 요소 1개**로 채움. 오른쪽 끝 1408, 아래 끝은 제목 블록 아래 끝(y183)에 맞춤, 높이 40(Button Large와 같은 느낌). 예: 나의 신발 = Button Large ‘＋ 신발 추가하기’ / 설정 = **기기 알약**(Apple Watch · iPhone 점 10 + `title/md` + 동기화 시각 `body/md` + 설정 아이콘, 398×40). 카드형 상자(372×87)는 어색하다는 피드백으로 쓰지 않음 |

> **입력칸(Input)**: 정식 Input 컴포넌트는 아직 없습니다. 현재는 Select 외형(높이 42, radius/sm, `border/control/default`)에서 꺾쇠를 숨겨 직접 입력칸으로 씁니다(Foot Profile 체중·발 사이즈). 포커스 상태(`border/control/selected`)와 정식 컴포넌트화는 7-2에 남아 있습니다.

---

## 3. 공통 Layout

```
┌──────────┬───────────────────────────────────────────────────────┐
│ Sidebar  │                          [Top Bar Actions] (top 32)  │
│ 240 열림 │  Page Header (top 96)                                  │
│  80 닫힘 │  ┌───────────── Content ───────────────────────────┐  │
│          │  │ 좌: 히어로/시각화 영역     우: Card 그리드      │  │
│          │  └─────────────────────────────────────────────────┘  │
└──────────┴───────────────────────────────────────────────────────┘
```

| 항목 | 값 |
|---|---|
| Frame | 기준 시안 1440 × 1024 (Desktop). 서비스는 반응형 웹 — 폭이 바뀌면 아래 12열 그리드의 열 너비가 늘고 줄어듭니다. 브레이크포인트별 배치는 아직 정하지 않음(7-2) |
| 그리드 | **정수 맞춤(2026-12-08): 열 너비는 계산상 소수여도 되지만, 화면에 놓는 레이아웃 요소(영역·열·카드·칸·컨트롤)의 x와 폭은 정수로 반올림하고 남거나 모자라는 1px은 행의 마지막 요소가 흡수합니다(예: 닫힘 5+7 = 534 + 752, 7열 안 4+3 = 425 + 317, 4+4+4 = 425 + 425 + 426, 열림 5+7 = 467 + 659).** 12열, 열 간격 10(`layout/gutter`), 콘텐츠 시작선 ~ 1408. 열림: 272~1408, 열 너비 85.5 / 닫힘: 112~1408, 열 너비 98.83. Figma 프레임에 숨김 레이아웃 그리드로 설정됨(오른쪽 정렬, 여백 32) |
| 페이지 높이 | **예외: 핵심 요소 페이지 2장의 `gait-force-section`(보행 중 발에 가해지는 힘)은 아래 끝 995로 975보다 20 내려가 있음 — 걷는 과정을 보여 주는 인터랙션 영역이라 의도적으로 내린 것(2026-12-08 확인). 맞추지 않음.** 내용이 1024를 넘으면 프레임을 아래로 늘립니다. 사이드바(`Menubar`)는 프레임 높이만큼 늘리고, 사이드바와 상단 바는 스크롤 시 고정(Figma 프로토타입 "스크롤 시 위치 고정")합니다. 콘텐츠 끝 아래 여백은 현재 시안 기준 49(975 → 1024) |
| 배경 | `background/page/default` |
| Sidebar 열림 | 폭 240, 흰 배경, 내부 x34 / y32, 콘텐츠 폭 176 |
| Sidebar 닫힘 | 폭 80, 내부 x16 / y32, 48×48 아이콘 내비, 로고 → 심볼 `S.` |
| Sidebar 토글 | `Menubar`에 포함. 열림 = 로고 오른쪽 ‹(닫기) / 닫힘 = 사이드바 경계에 걸친 ›(열기) |
| Sidebar 구성 | Logo → 메뉴 섹션(대시보드·착화감 분석·나의 신발·활동 기록) → Divider → 개인 섹션(발 프로필·설정 — 2026-12-10 사용자 확정). 2026-12-08 국문화(기존 WORKSPACE·PERSONAL, Overview 등) |
| Top Bar | 우측 정렬, 우측 끝 1408(여백 32), top 32, 높이 40. 알림은 `icon/30/bell` 인스턴스. 날짜 이동은 날짜별 데이터를 보여 주는 화면에만 표시 — **새 화면을 만들 때마다 표시 여부를 사용자에게 확인**. 현재: 메인·핵심·My Shoes = 표시 / Foot Profile = 날짜 이동 레이어 삭제(알림·프로필만, 마지막 분석일은 카드 안에 표시) |
| Page Header | top 96. 제목(`display`) + (선택) 보조 문구 + (선택) 컨트롤 줄. 제목 ↔ 보조 문구 16(`space/4`), 제목 블록 ↔ 컨트롤 줄 24(`space/6`) — 모든 화면 동일. **Page Header 아래 끝 ↔ 본문 첫 요소 32(`space/8`)** (2026-12-08) |
| 콘텐츠 좌측 시작선 | 사이드바 + 32 → 열림 **272**, 닫힘 **112** (기존 266·283·111에서 통일) |
| 콘텐츠 우측 끝선 | **1408** (여백 32) |
| 카드 간 간격 | 10 (`layout/gutter`) |
| 사이드바 열림/닫힘 시 | 콘텐츠 폭이 1136 → 1296으로 160 늘어납니다. 각 영역은 **차지하는 열 수를 그대로 유지**하고 열 너비만 넓어지므로, 늘어난 폭은 영역별 열 수에 비례해 나눠 가집니다(예: 5열 + 7열 배치 → 467.5 + 658.5 → 534.2 + 751.8). 카드 높이·내부 구성은 동일 |

---

## 4. 새 페이지 규칙

1. **틀은 고정.** 새 페이지는 사이드바 + Top Bar Actions + Page Header로 시작합니다. 상단 바의 날짜 이동은 화면을 만들 때마다 표시 여부를 사용자에게 확인합니다.
   - 사이드바는 `Menubar` 인스턴스를 (0, 0)에 넣고 `Size`(Expanded = 열림 240 / Collapsed = 닫힘 80)와 `Active`(해당 페이지 메뉴)만 지정합니다. Nav Item을 직접 배치하거나 인스턴스를 분리하지 않습니다.
   - 예: My Shoes 화면 = `Active=My Shoes`, Activity Log = `Active=Activity Log`, Foot Profile = `Active=Foot Profile`.
   - 높이는 프레임 높이에 맞춰 늘립니다.
2. **Page Header** = `display` 제목 1~2줄 + (선택) 보조 문구(`body/md` 또는 프로필 요약 줄) + (선택) 컨트롤 줄 1개(Tab Large, Tag 묶음 등). 간격은 제목 ↔ 보조 문구 16, 제목 블록 ↔ 컨트롤 줄 24로 모든 화면에서 같게 둡니다. **Page Header 아래 끝에서 본문 첫 요소(섹션·카드·패널)까지는 32(`space/8`, `layout/page-margin`과 같은 값)** 로 둡니다. 적용 범위는 Page Header와 **같은 열에서 바로 아래 놓인 요소**입니다(메인 ‘오늘의 착화감’, 핵심 Control Panel, My Shoes 보유 신발, Foot Profile 본문). 메인의 오른쪽 카드 묶음(y98)·핵심의 오른쪽 카드 열(y212)처럼 제목 옆에서 시작하는 영역은 대상이 아닙니다. 남거나 모자라는 높이는 본문 카드 높이로 흡수해 본문 아래 끝 975를 유지합니다(2026-12-08 결정 — 기존 28·29·35·39 혼재 정리). 보조 문구가 있으면 제목과 함께 `title-block` 프레임으로 묶습니다.
3. **본문 배치 유형.** 본문은 12열 그리드 위에 아래 유형 중 하나(또는 위아래로 조합)로 배치합니다. 영역 사이 간격은 10.
   | 유형 | 열 배분 | 쓰는 경우 | 현재 예 |
   |---|---|---|---|
   | A. 시각화 + 카드 | 5 + 7 | 큰 시각화 1개 + 카드 묶음. 오른쪽 7열 안은 열 단위로 나눔(예: 패널 3 + 카드 4) | 메인 |
   | A′. 시각화 + 패널 + 카드 열 (2026-12-08) | 6 + 3 + 3 | 큰 시각화 + 조건 패널 + 좁은 카드 열(교수님 재배치안) | 핵심 요소 페이지11 수정본(246:4402) |
   | B. 패널 + 시각화 + 카드 열 | 2 + 7 + 3 | 조건을 바꿔 보는 분석 화면 | 핵심 요소 페이지 |
   | C. 전체 폭 섹션 + 2단 | 12 위, 아래 5 + 7 | 목록·선택 영역 아래 상세 카드 | 나의 신발 초안(105:1400), 일상 운동화 1차(126:2317) |
   | D. 전체 폭 단일 | 12 | 타임라인·목록·표처럼 가로로 긴 내용 | 핵심 하단 '보행 중 힘' |
   | E. 균등 분할 | 6 + 6, 4 + 4 + 4, 3 × 4 | 같은 무게의 카드 여러 개 | 나의 신발 보유 신발 카드(4 + 4 + 4) |
   | F. 세로 카드 + 2행 (2026-12-06) | 12 위(선택 목록), 아래 4 + 8 — 왼쪽 4열 카드가 두 행을 차지, 오른쪽 8열은 위 5 + 3 / 아래 4 + 4 | 큰 시각 자료 1개 + 우선순위가 다른 카드 4개 | 나의 신발 · 1024 (130:2523) |
   | H. 조건 → 요약 → 통계 → 목록 (2026-12-08) | 12(조회 조건 패널) / 12(요약 카드) / 7 + 5(통계 2장) / 12(표) — 위에서 아래로 | 기록을 조건으로 걸러 보는 탐색 화면. 조건 패널이 아래 모든 영역에 적용됨을 문구로 밝힘. 통계 행은 줄바꿈(Wrap) 설정이라 폭이 좁아지면 5열 카드가 아래로 내려감 | 활동 기록 (280:5009) |
   | I. 설정 리스트 (2026-12-08) | 12(가장 중요한 카드) / 7 + 5 / 7 + 5 — 위에서 아래로 우선순위, **1024 안(본문 아래 끝 975)** | 그래프 없이 설정 행 리스트만 있는 관리 화면. 그라디언트 카드 쓰지 않음. 같은 행 카드는 높이를 맞추고 남는 높이는 우선순위 높은 행에(로그 44). 계정은 일반 설정 카드 마지막 행 | 설정 (297:6004) |
   | G. 큰 카드 + 세로 쌓기 (2026-12-06) | 5 + 7 — 오른쪽 7열에 카드 3장 위아래 | 사진·입력·결과처럼 한 흐름으로 읽는 카드 | 나의 발 프로필 (137:2682) |
   - 사이드바를 닫아도 열 배분은 그대로입니다.
   - **여러 행 높이 규칙:** 내용이 적은 행은 *내용 + 카드 여백*만큼만 잡고, 남는 높이는 우선순위가 높은 행(보통 위 행)에 줍니다. 오른쪽 열 위:아래는 약 2 : 1에서 시작합니다(나의 신발 377 : 181). 같은 행의 카드 높이는 같게, 오른쪽 열 아래 끝은 왼쪽 카드 아래 끝(975)과 맞춥니다.
   - 한 카드 안에서 남는 공간은 아래에 몰지 않고 묶음 사이에 나눕니다(auto-layout `SPACE_BETWEEN` 또는 핵심 묶음 아래 고정).
   - 기존 시안은 그리드가 정해지기 전에 만들어져 열 단위와 조금 다릅니다(예: 메인(닫힘) 좌 516 / 우 770 → 규칙상 534 / 752, 핵심 패널 209 → 규칙상 181, 오른쪽 열 291 → 276.5). 새 화면은 규칙을 따르고, 기존 시안은 요청 시 맞춥니다.
4. **Card 사용 규칙**
   - 카드는 모두 `Card` 인스턴스로 넣습니다. 핵심 지표·추세 1개 = `Surface=Warm`, 인사이트·비교 = `Surface=Cool`, 그 외 데이터 = `Surface=White`.
   - 한 화면에 그라디언트 카드는 Warm·Cool 각 1개 이하.
   - **내용 넣기:** 인스턴스를 분리하지 않고, `Content` 슬롯 안의 기본 문구를 지우고 auto-layout 프레임 하나(가로·세로 FILL, 이름 `content-root`)를 넣은 뒤 그 안에 내용을 배치합니다. 슬롯은 내용을 자르지 않습니다.
   - **크기:** 인스턴스 크기를 직접 지정하거나 부모 auto-layout에서 FILL로 늘립니다.
   - **여백:** 내용이 많은 카드(차트 + 범례 + 컨트롤 등 요소가 많거나 좁은 열에 들어가는 카드)는 16(`space/4`), 내용이 적은 카드는 24(`space/6`, 기본값). 인스턴스에서 네 변을 같은 값으로 지정합니다. 같은 행에 나란히 놓인 카드는 같은 여백으로 맞춥니다(예: 나의 신발 활동 비중·다음 점검 = 16). 메인 오른쪽 열의 위아래 24·좌우 16 카드는 이 규칙 이전의 예외입니다.
   - 카드 안은 Card Header → 수치(Stat/num) → 차트 → 보조 컨트롤 순.
   - **Warm/Cool 선택 기준 (2026-12-08 보강):** Warm(주황)은 화면에서 가장 중요한 카드에 쓰고, 같은 행에 그라디언트 카드가 둘이면 **Warm이 더 넓은 쪽**(예: 활동 기록 C 7열 Warm · D 5열 Cool). 분석·비교 카드라도 그 화면의 핵심이면 Warm. 화면에서 가장 중요한 결론 카드 = Warm(나의 신발: 체감 쿠션 변화, Foot Profile: AI 발 특성 분석), 그다음 인사이트·요약 = Cool(나의 신발: 누적 착용). Foot Profile은 2026-12-06 결정으로 Warm 1장만 사용.
   - **그라디언트 카드 위 가독성:** 보조 글씨는 `text/tertiary` 대신 `text/secondary/default`, 구분선은 `border/divider/on-gradient` + 투명도 0.24. Cool 카드 위 빈 썸네일 칸은 `surface/card/default`(흰색). **(2026-12-09) Cool 카드의 구분선은 `border/divider/on-cool` α0.24**(on-gradient는 Warm만).
   - **예외 (2026-12-09, 사용자 선택):** 나의 발 프로필 ‘AI 발 특성 분석’ 카드는 Warm 대신 **Cool**(5열 467, 옆 ‘추천 신발 조건’ 3열 275). 카드 위 출처 칩은 Meta Chip `Kind=Source on Gradient`
5. **색 의미 고정.** Orange = 피로감·선택·강조, Blue = 압박감·보조 상태, Slate500(`chart/metric/friction`) = 쓸림. 차트 범례 순서는 피로감 → 압박감 → 쓸림.
   - 포인트 주황(`text/accent/default`)은 **확인이 필요한 항목**(예: ‘뒤꿈치 바깥쪽’ 마모 확인, 확인 필요 문구), **주 행동 버튼(Button Primary)**, 그리고 **카드당 1곳의 핵심 수치 강조**(예: 메인 오늘의 활동 ‘서 있는 시간’ 값 — 라벨 `body/md-strong` + 값 주황)에 씁니다. 한 카드에 주황 강조는 1곳만 둡니다(2026-12-08 확장, 규칙 14와 연결).
   - 비율 막대: 큰 쪽 `chart/line/strong`, 작은 쪽 `surface/tag/light` (걷기 84% · 달리기 16%). 범례 점은 라벨 글자 줄의 세로 가운데에 맞춥니다.
   - 마모 강도 점: 높음 `chart/heat/level4` · 보통 `level3` · 낮음 `level2`.
6. **선택 상태는 확실하게 구분.** 탭·옵션·세그먼트·카드 필터 탭의 선택은 `surface/control/selected` + `border/control/selected` + `text/control/selected`. 예외: ① 페이지 헤더 지표 탭은 밑줄형(2-2 ‘지표 탭’, 2026-12-08), ② 그라디언트 카드 위 Chip — 원본 Selected는 `surface/control/subtle`, B안 활동 타임라인은 `surface/chip/strong` + `text/inverse/default`(흰색 선택은 ‘구멍 뚫린’ 느낌이 나서 진하게, 교수님 피드백 — 7-4 #3). 둥근 필 모양은 꼭 필요한 곳에만 씁니다. **(2026-12-09) 칩·옵션의 Glass 스타일** — 빨간 박스 프레임의 Option·Chip·Meta Chip·Tag는 `Style=Glass`(Tag는 `Tone=Glass*`): 선택 = 흰 알약 + 옅은 그림자 + 주황 점 6, 기본 = 연회색 + 헤어라인. 선택 3종 세트(주황 채움 + 주황 테두리)는 Style=Default에 그대로 남아 있음. **앞으로 새로 넣는 칩은 Glass가 기본**(박스 밖 기존 화면은 Default 유지, 7-5 #10)
7. **수치는 Orbitron.** 영문 단위(h, km, %)는 숫자와 한 텍스트로 같은 스타일에 붙입니다(예: "4.5h" `num/md`). "/ 10"은 숫자보다 작은 별도 텍스트로 둡니다(현재 `num/md` 또는 `num/sm`). 한글 단위(회)는 Orbitron에 글자가 없으므로 `title/md`로 붙입니다.
8. **간격은 토큰만.** spacing 4의 배수(+gutter 10), radius는 sm·md·lg·full 4개만 사용합니다.
9. **닫힘 상태 검증.** 새 페이지는 사이드바 닫힘 버전도 함께 만들어 우측 영역이 늘어날 때 깨지지 않는지 확인합니다.
10. **아이콘은 인스턴스로.** 아이콘은 `icon/{크기}/*` 컴포넌트 인스턴스로 넣고, 크기는 세트를 바꿔서(12 · 16 · 20 · 30), 색은 `icon/*` 변수로만 바꿉니다. 인스턴스 크기를 직접 늘리거나 줄이지 않습니다. **크기 선택 기준(2026-12-08):** 12 = 라디오 / **16 = 12~13px 글자 옆(작은 드롭다운 Select Small)** / 20 = 14~16px 글자 옆(내비, Select Large, 날짜 범위, Button, 썸네일 안) / 30 = 상단 바 알림, 카드 액션, 빈 사진 칸. 선 굵기는 세트 크기에 비례(꺾쇠 16 = 1.6, 20 = 2, 30 = 3).
11. **컴포넌트는 정의된 용도로만.** 행동 = Button, 선택 = Tab·Chip·Option·**Select(목록에서 고르는 드롭다운)**, 상태 = Tag(단일 상태 배지)·Status Item(상태 목록), 출처·기간 = Meta Chip. 다른 용도로 빌려 쓰거나 색을 덮어써야 한다면 새 컴포넌트를 만듭니다.
12. **나중 인터랙션 자리는 레이어 이름으로 표시.** 예: `action/calendar (mini calendar later)`, `wear-option/1~3`, `button/secondary 다시 측정하기`.
13. **위치·폭은 정수.** 레이아웃 요소의 x·폭은 정수로 둡니다(3장 그리드 ‘정수 맞춤’). FILL로 나눠 소수가 생기면 FIXED 정수로 바꾸고 마지막 칸이 나머지를 가집니다. 오른쪽 정렬된 HUG 요소(날짜 범위 등)도 폭을 정수로 고정합니다. 선택 상태처럼 테두리가 두꺼운 카드는 `strokesIncludedInLayout`을 꺼서 내용 위치가 다른 카드와 같게 둡니다. 예외: 글자 폭을 따라가는 HUG 폭, 그림 내부(아이콘·로고·일러스트·차트 안 요소)
14. **카드끼리 형식 통일 (2026-12-08, 교수님 피드백).** 카드 헤더는 ‘큰 제목 + 작은 설명’, 수치는 같은 Stat 형식(라벨 + `num/md`)으로 맞춥니다. 같은 이야기를 여러 카드에서 반복하지 않고, 강조는 카드당 1곳만 둡니다.
15. **발 일러스트 수치 리드선 (2026-12-08, 교수님 피드백).** 선은 숫자 옆에서 짧게 시작하고 숫자 아래로 내려가지 않습니다(숫자 0의 가운데 선과 겹침 방지). 색은 `chart/axis/default` α0.37(어두운 색 + 투명도) — 7-4 #5
16. **꺾은선 그래프 금지 (2026-12-09, 사용자 규칙).** 화면에 꺾은선 그래프가 이미 많으므로 새로 만들지 않습니다. 비교는 단일 막대·마커·숫자 중심으로 최소화합니다(예: 체감 쿠션 = 반원 눈금 게이지 + ‘-1.6 점’). 기존 꺾은선은 그대로 둠(7-5 #9). 꼭 필요할 때만 예외로 씀
17. **칩은 Glass (2026-12-09).** 새 화면의 선택 칩·옵션·상태 배지·메타 칩은 `Style=Glass`(Tag는 `Tone=Glass`·`Glass Alert`·`Glass Muted`)를 씁니다. 원본 컴포넌트의 Default 스타일은 지우지 않고 남겨 둡니다(규칙 11 — 색을 덮어쓰지 않고 변형으로)

---

## 5. 승인된 결정 사항

- [x] 혼재 값 통합: 텍스트 회색 3종→`text/tertiary/default`, 선택 텍스트 2종→`text/control/selected`, 그림자 2종→`shadow/card`, 카드 타이틀 24/22→`heading/md`(22)
- [x] 숫자 폰트 → 5단계(+`num/lg-strong`). 60·65·58→64, 45·40→40, 32·28→32, 24·19→24, 12
- [x] 콘텐츠 좌측 시작선 272(열림) / 112(닫힘), 우측 끝선 1408
- [x] 카드 간격 10 유지 (`layout/gutter`)
- [x] 차트 라인·포인트·그리드 색까지 변수 연결 (`chart/*`). 발 일러스트·히트맵의 방사형 그라디언트는 그림 요소라 제외

---

## 6. Figma 반영 현황 (Page 4)

### Variables — 4개 컬렉션, 106개 (2026-12-13 Figma 확인)
| 컬렉션 | 개수 | Mode | 내용 |
|---|---|---|---|
| `Atomic` | 39 | Value | 1-1 전체. Scope 없음(속성 선택 목록에서 숨김). 라이브러리 게시 시에도 숨기지 않기로 결정(2026-12-06) |
| `Semantic` | 51 | Light | 1-2 전체. 모두 Atomic 참조(Alias). `surface/chip/glass`(719:27747) → `Alpha/White35`(2026-12-13). 2026-12-08 `surface/chip/strong`, `text/inverse/default` 추가. 2026-12-09 `border/divider/on-cool`, `surface/overlay/default` 추가 |
| `Spacing` | 12 | Value | `space/1·2·3·4·5·6·8·10`, `layout/gutter 10`, `layout/page-margin 32`, `layout/sidebar-expanded 240`, `layout/sidebar-collapsed 80` |
| `Radius` | 4 | Value | `radius/sm 5`, `md 10`, `lg 20`, `full 999` |

모든 변수에 용도별 스코프와 Web code syntax(`var(--color-neutral-900)`, `var(--color-text-primary-default)` 형식)가 지정되어 있습니다. 등록만 하고 레이어에 연결하지 않은 변수: Atomic 보완 단계 10개, `space/8`, `layout/page-margin`, `layout/sidebar-expanded`·`collapsed`.

### Styles
- **Text 30개** (2026-12-13 `brand/logo` 삭제 · 2026-12-10 Figma 확인, 12-09 `num/base` 추가): Pyeojin Gothic — `display`, `heading/md·md-medium·sm`, `title/md-strong·sm`(2026-12-10 사용자 확정, 이전 ‘42dot Sans’ 기록 정정), `title/lg·md`, `body/xl·lg·md·md-strong·sm·sm-medium·sm-relaxed·sm-relaxed-strong`, `caption/lg·md·sm`, `nav/active·default·section` / Orbitron — `num/hero·hero-strong·xl·lg·lg-strong·md·sm` (12-08 추가: `heading/md-medium`·`body/sm-relaxed`·`body/sm-relaxed-strong`, `nav/*` 펴진 고딕으로 변경) 스타일 연결: 2026-12-08 오후 재점검에서 풀린 텍스트 77곳을 다시 연결 → 원본·최신 화면·검토용 모두 0개(핵심 재배치 시안 2장의 프로필 요약 줄 2곳만 맞는 스타일 없음, 7-4 #9)
- **Paint 4개**: `card/warm`, `card/cool`, `overlay/modal`(미사용), **`banner/insight`**(2026-12-13 — 활동 기록 인사이트 띠 `#FCE3D1 → #DBEBED`, 왼쪽 → 오른쪽. 최종 프레임 4 · 포폴 7 · page 4 11곳 연결, 코드 `var(--gradient-banner-insight)`)
- **Effect 1개**: `shadow/card`

### Components (2026-12-13 확인: `최종 프레임` 페이지 섹션 **`SOLE · Main Components`**(663:13437)로 옮겨져 있음 — 53개(+ 12-13 `fit/foot-stage` = 54). 새로 들어간 것: `Logo / Full`·`Logo / Mark`, `calendar/day`(점검 달력 날짜), `fit/ground-strip`, `icon/gait-stand`, `fit/foot-stage`. 이 섹션에는 `Activity Item`(미사용)과 `_archive` 섹션이 없음)
| 컴포넌트 | 변형 | 속성 |
|---|---|---|
| icon/20/* (15) · icon/30/* (4) · icon/12/* (2) · icon/16/* (1: chevron-down 189:3461) · icon/gait-stand (1) — 2026-12-13 확인. 20 = arrow-right · calendar · chart-line · chevron-down·left·right · foot · home · settings · shoes · dashboard · walk · run · stand · camera / 30 = arrow-right · bell · calendar · shoes (나머지는 12-10에 `_archive`로 이동) | arrow-right, bell, calendar, chart-line, chevron-down·left·right, foot, home, settings, shoes / radio-on·off | 색은 `icon/neutral/*`·`icon/brand/active` 변수. 옛 `착화감/Icon/*` 13개를 이름 변경(arrow-right는 28 → 30으로 정규화)하고 빠진 크기 11개를 추가 |
| Nav Item | Size(Expanded·Collapsed) × State(Default·Active) | Label, Icon(swap, 추천 목록 `icon/20/*`) |
| Icon Button | — | Icon(swap, 추천 목록 `icon/20/*`) |
| **Button** (162:3073) | Style(Primary·Secondary) × Size(Large·Small) × **Tone(Default·Solid, 2026-12-09)** | Label, Show Icon, Icon(swap, `icon/20/*`) |
| Tab (97:1195) | Size(Large·Medium·Small) × State(Default·Selected) × Style(Pill·Underline) — Underline은 Large·Medium | Label |
| Chip | State(Default·Selected) × Surface(Default·Gradient) × **Style(Default·Glass)** (Glass 386:13843~13850) | Label |
| Tag | Tone(Light·Dark·**Glass 386:13859 · Glass Alert 388:13830 · Glass Muted 388:13833**) | Label |
| **Status Item** (244:4589) | Tone(Pressure·Fatigue) | Label |
| **Record Status** (284:5217) | Status(Occurred·None·NotRecorded) | — (라벨 고정) |
| **Toggle** (296:6012) | Value(On·Off) × Disabled(False·True) | — |
| **Collection Status** (296:6025) | Status(Auto·Estimated·Manual·NotConnected·Off) | — (라벨 고정) |
| ~~**Activity Item**~~ (325:8940, 미사용 → `_archive (미사용)` 454:20679) | State(Default·Selected) | Day, MonthWeekday, Title, Sub, Meta + 노출된 record-status |
| **Activity Timeline Item** (388:13903, 2026-12-09) | State(Default·Selected) × Discomfort(Yes·No) — 3 변형 | Date, Time, Title, Place, Shoe, Stats, Note + 안의 Tag |
| **Shoe Tab** (388:14096, 2026-12-09) | State(Selected·Default) × Photo(Image·None) — 3 변형 | Label, Info |
| **Activity Row** (284:5270) | State(Default·Selected) | Date, Time, Shoe, Activity, Duration, Distance, Surface + 노출된 record-status |
| **ground/*** (6: 250:4569 asphalt · 250:4596 paving · 250:4614 track · 250:4617 grass · 250:4652 dirt · 250:4675 indoor) | — | 72×52, 프레임 `Ground Thumbnails`(250:4687) |
| **fit/foot-stage** (729:14099, 2026-12-13) | Focus(Heel 729:13593 · Arch 729:13719 · Ball 729:13845 · All 729:13971) | Label, Value, Foot(슬롯) — 인스턴스: 착화감 분석 10개 + 아치 2개(732:15357 · 732:16167) + 포폴 수정본 691:14177 |
| **Meta Chip** (162:3078) | Kind(Source·Period·Source on Gradient 369:11888) × **Style(Default·Glass)** (Glass 386:13853·13855·13857) | Label |
| Option (97:1218) | Type(Text·Radio·Thumbnail·**Icon**) × State(Default·Selected) × **Style(Default·Glass)** — 16 변형 | Label, Thumbnail(swap), **Icon(swap, 381:4 — walk 381:12570 · run 381:12577 · stand 381:12563)** |
| Select | Leading(None·Thumbnail) × Size(Large·Small) — Small은 Leading=None만 (189:3463) | Value |
| Legend Item | Series(Fatigue·Pressure·Friction) | Label |
| Stat (262:4799) | Size(Default·Large) × Emphasis(Off·On) — Default×On 없음 | Label, Value |
| **Card** | Surface(White·Warm·Cool) | Content(Slot) — 텍스트·수치·그래프 등 자유 배치, 인스턴스 크기 조절 가능. 패딩 24·간격 12·radius/lg·shadow/card |
| **Menubar** | Size(Expanded·Collapsed) × Active(Overview·Fit Analysis·My Shoes·Activity Log·Foot Profile·Settings) | 메뉴 항목 = Nav Item 인스턴스, 열기·닫기 = Icon Button. **로고 = `Logo / Full`(열림) · `Logo / Mark`(닫힘) 인스턴스(2026-12-13, ‘LOGO’ 글자 · 그룹 교체). 화면마다 따로 얹던 로고는 삭제 — 최종 프레임 41 · 포폴 53.** 높이 조절 가능. 라벨 국문·`nav/*` 스타일 연결, 첫 메뉴 아이콘 dashboard (2026-12-08) |

### 최종 화면 (2026-12-08 19시 Figma 확인 — 사용자가 Page 4를 다시 정리, 최종 줄 y −1158)
| 순서 | 프레임 | ID | 위치 (x, y) · 크기 | 사이드바 | 배치 | 카드 Surface |
|---|---|---|---|---|---|---|
| 1 | 메인 · 오늘의 활동 B안 (검토용) | 216:4223 | 8920, −1158 · 1440 × 1024 | Expanded · Overview | A (5 + 7) | Warm 1 · Cool 1 · White 2 |
| 2 | 핵심 요소 페이지11 · 지면 유형·발 상태 수정 | 246:4402 | 10412, −1158 · 1024 | Expanded · Fit Analysis | A′ (6 + 3 + 3) | Warm 1 · Cool 1 |
| 2′ | 복사본 (핵심 11 아래, 사용자가 만든 사본 — 내용 미확인) | 289:6041 | 10412, 54 · 1024 | — | — | — |
| 3 | 나의 신발 (My Shoes) · 일상 운동화 · 1024 (열림) | 264:4815 | 11968, −1158 · 1024 | Expanded · My Shoes | F (열림 12열) | White 6 · Warm 1 · Cool 1 |
| 3′ | 나의 신발 (My Shoes) · 일상 운동화 · 1024 (닫힘) | 130:2523 | 11968, −2232(3번 위) · 1024 | Collapsed · My Shoes | F | White 6 · Warm 1 · Cool 1 |
| 3″ | **나의 신발 · 수정본 (Nike Air Max 1 Ultra Moire)** | 306:6756 | 11968, −14(3번 아래) · 1024 | Expanded · My Shoes | F (열림, 배치 그대로) | White 4 · Warm 1 · Cool 1 |
| 3‴ | 밑창 마모 기록 · 이전 점검 비교 (상태) | 309:7020 | 11968, 1130 · 436 × 685 | — | 상태 | White 1 |
| 4 | 활동 기록 (Activity History) | 280:5009 | 13460, −1158 · 1440 × 1325 | Expanded · Activity Log | H | White 2 · Warm 1(C) · Cool 1(D) |
| 4′ | 활동 기록 (Activity History) · 닫힘 | 295:6098 | 13460, 287 · 1325 | Collapsed · Activity Log | H (닫힘 12열) | White 2 · Warm 1 · Cool 1 |
| 4″ | 활동 기록 · 서브 톤다운 (블루 강조 1곳, 검토용) | 322:8582 | 13460, 4490 · 1440 × 1325 | Expanded · Activity Log | H | White 3 · Cool 1(C) — Warm 없음 |
| 5 | 나의 발 프로필 (Foot Profile) | 137:2682 | 14952, −1158 · 1024 | Collapsed · Foot Profile | G | White 3 · Warm 1 |
| 6 | **설정 (Settings)** | 297:6004 | 16444, −1158 · 1024 | Expanded · Settings | I | White 5(그라디언트 없음) |
| 6′ | 설정 (Settings) · 닫힘 | 301:7297 | 16444, −14 · 1024 | Collapsed · Settings | I (닫힘 12열) | White 5 |
| 6″ | 설정 · 상태 예시 (연동 전 · 초기화 확인 · 변경 실패) | 300:6626 | 16052, −1782 · 1388 × 441 | — | 상태 모음 | White 3 |
| 6‴ | 설정 (Settings) · 단순화안 (검토용) | 302:6633 | 17976, −1158 · 1024 | Expanded · Settings | I | White 5 |

- 최종 줄 바깥의 큰 틀 `Rectangle 45`(258:11103, 채움 없음, 8808 ~ 19856 × −3021 ~ 1939)와 메모 `291:11943` ‘주황 그래디언트 그래프 색상 변경 전체적 레이아웃과 내용 다듬기’(사용자 메모 — 7-2 #16)가 있음
- 삭제된 프레임(로그에 남은 ID): 200:4799 · 238:4402(핵심 검토안), 287:8828 · 290:6288 · 292:6212 · 293:6152(활동 기록 닫힘 이전 버전), 299:6494(설정 닫힘 이전 버전), 216:4265(B안 오늘의 활동 분리 프레임 → Card 263:4793)

최종 4장 점검 결과는 로그 26. 아래 「화면」 표의 x·y는 정리 전 위치입니다(현재 위치는 위 표).

### 화면 (Page 4, 각 1440 폭, 모두 사이드바 닫힘 Collapsed)
| 프레임 | ID | 높이 | Menubar Active | 배치 유형 | 카드 |
|---|---|---|---|---|---|
| 메인 / 메인 (닫힘) | 89:35057 / 89:35318 | 1024 | Overview | A | 4 |
| 핵심 요소 페이지 / (닫힘) | 89:34670 / 89:35565 | 1024 | Fit Analysis | B | 2 |
| 나의 신발 (My Shoes) — 초안 | 105:1400 | 1024 | My Shoes | C | 5 |
| 나의 신발 · 일상 운동화 (1차, 콘텐츠 연장) | 126:2317 | 1149 | My Shoes | C 변형 | 8 |
| **나의 신발 · 일상 운동화 · 1024 (최신)** | 130:2523 | 1024 | My Shoes | F | 8 (Warm: 체감 쿠션 변화, Cool: 누적 착용) |
| **나의 발 프로필 (Foot Profile) (최신)** | 137:2682 | 1024 | Foot Profile | G | 4 (Warm: AI 발 특성 분석) |
| 나의 발 프로필 · 흰 카드 (비교용) | 150:2842 | 1024 | Foot Profile | G | 4 (모두 White) |
| 메인 (닫힘) · 그리드 534/752 (검토용) | 182:3060 | 1024 | Overview | A | 4 — 메인 (닫힘) 위(y −1073). 12열 규칙 적용안 |
| 메인 · 위 행 카드 여백 16 (검토용) | 182:3248 | 1024 | Overview | A | 4 — 메인 위(y −1073). 위 행 카드 여백 16 통일안. 교수님 피드백 작업의 출발점 |
| **메인 · 오늘의 활동 B안 (검토용) — 교수님 피드백 최종 검토안** | 216:4223 | 1024 | Overview | A | 4 — x −5318, y −1073. 12-08 변경 전부 반영(7-3) |
| 메인 · 위 행 카드 여백 16 (검토용) — 사본 2장 | 196:3471 / 201:3861 | 1024 | Overview | A | B안으로 가는 중간 단계(이름 중복). 196:3471(x −2250) = 메뉴 국문·밑줄형 지표 탭만 반영, 카드는 이전 형식 / 201:3861(x −3784) = 인사이트 카드·활동 타임라인 칩·설명 반영, 오늘의 활동은 이전 형식(A안 성격) — 7-4 #6 |
| ~~핵심 요소 페이지 · 피드백 반영 (검토용)~~ (삭제됨) | 238:4402 | 1024 | Fit Analysis | A (5 + 7, 오른쪽 7 = Control Panel 3 + 카드 4) | 2 (Warm: 시간별 감각 변화, Cool: 착용 조건별 감각 비교) — x −5318, y 118. 교수님 코멘트 4건 반영안(로그 17) |
| ~~핵심 요소 페이지 - 수정용~~ (삭제됨) | 200:4799 | — | — | — | 로그 18 |
| 핵심 요소 페이지11 (기준 시안) | 200:3125 | 1024 | Fit Analysis | 교수님 재배치 | 2 — x −5318, y 48 (이전 ‘핵심 요소 페이지’ 사본 이름 변경) |
| **핵심 요소 페이지11 · 지면 유형·발 상태 수정** | 246:4402 | 1024 | Fit Analysis | 교수님 재배치(그대로) | 2 — x −3784, y 48. 로그 19 |
| 핵심 요소 페이지 — 재배치 시안 2장 | 196:4624 / 200:3125 | 1024 | Fit Analysis | B 변형 | 교수님 코멘트(레이아웃 통일) 반영 중인 시안(이름 중복). 발 일러스트 왼쪽 · Control Panel 가운데 · 카드 열 오른쪽, 머리글에 프로필 요약 줄. 196:4624(x −2250)는 ‘오늘의 착화감 5.8’ 추가, 200:3125(x −3784)는 없음 — 7-4 #6·#9 |

### 메뉴바 열림 · 닫힘 화면 목록 (2026-12-10, 최신 화면 13종 × 2)
규칙 9(새 페이지는 닫힘 버전도 필요)에 따라 최신 화면 13종을 모두 **메뉴바 열림(Expanded) · 닫힘(Collapsed) 두 버전**으로 갖춤. 프레임 이름 끝에 " · 열림" / " · 닫힘". 위치: `포폴` 페이지(460:20712), 기준 화면 묶음 아래 두 줄(윗줄 열림, 아랫줄 닫힘). 기준 화면은 건드리지 않음.

| 화면 | 기준 화면 | 열림 | 닫힘 | 기준 상태 → 새로 만든 쪽 |
|---|---|---|---|---|
| 메인 B | 460:36231 | 501:5328 | 501:5516 | 열림 → 닫힘 변환 |
| 착화감 분석 복사본 | 460:36420 | 502:6257 | 502:6556 | 열림 → 닫힘 |
| 나의 신발 | 460:37141 | 502:7237 | 502:7431 | 열림 → 닫힘 |
| 활동 기록 D | 460:37062 | 502:7958 | 502:8037 | 열림 → 닫힘 |
| 발 프로필 | 460:36719 | 502:8334 | 502:8493 | 닫힘 → 열림 변환 |
| 설정 | 460:36878 | 502:8919 | 502:9103 | 열림 → 닫힘 |
| 02 신발 추가 (AI 자동) | 460:37335 | 502:9608 | 502:9942 | 열림 → 닫힘 |
| 02 신발 추가 (정보 없음) | 460:38447 | 502:10556 | 502:10890 | 열림 → 닫힘 |
| 03 밑창 점검 | 460:38781 | 502:11504 | 502:11841 | 열림 → 닫힘 |
| 01 착화감 기록 드로어 | 460:38126 | 502:12458 | 502:12620 | 열림 → 닫힘 |
| 06 상세 분석 | 460:39118 | 502:12979 | 502:13166 | 열림 → 닫힘 |
| 05-1 발 다시 측정 | 460:37669 | 502:13534 | 502:13756 | 닫힘 → 열림 |
| 05-2 측정 위치 확인 | 460:37891 | 502:14218 | 502:14454 | 닫힘 → 열림 |

**변환 방법** (§3 · §4): Menubar 인스턴스는 `Size` 속성만 바꿈(Expanded 240 ↔ Collapsed 80). 본문은 12열 그리드(거터 10) 비례 매핑 — 영역별 열 수는 그대로, 너비만 늘거나 줄어듦. 열림 272~1408(열 85.5) ↔ 닫힘 112~1408(열 98.83), 비율 K = 108.83 / 95.5. x' = 시작' + (x − 시작)·K, w' = (w + 10)·K − 10. 오토레이아웃 안 고정 너비 요소는 같은 비율로, 가득 채움 요소는 부모에 맞춤. 모달 · 드로어 · 오버레이 · 상단 아이콘(알림 · 프로필)은 위치 그대로.

**변환 후 손본 곳**
- 착화감 분석 닫힘 502:6556: 보행 타임라인 그룹 너비 1296으로 맞춤.
- 신발 탭 줄(502:7431 · 502:9942 · 502:10890 · 502:11841): 페이드 · 다음 버튼을 줄 끝으로(페이드 x1136, 버튼 x1266).
- 원본에서 꽉 차 있던 줄 · 카드 안 타일이 복사본에서도 꽉 차도록 다시 맞춤(설정 데이터 수집 타일 등, 화면당 0~6곳).
- 발 프로필 열림 3개(502:8334 · 502:13534 · 502:14454): AI 카드 머리 줄이 좁아져 설명 문장과 '사진 기반 추정' 칩이 겹침 → 머리 줄 간격 12, 제목 묶음 채움, 설명 문장 줄바꿈 허용(높이 자동).
- 열림 상태 메뉴바 로고 자리는 컴포넌트 원래 디자인('LOGO')이 그대로 보임.

### 시안 적용 결과 (초기 5개 화면)
- 사이드바: 5개 화면 모두 `Menubar` 인스턴스 (메인 Overview, 핵심 요소 페이지 Fit Analysis, 나의 신발 My Shoes)
- 카드: `Card` 인스턴스 — 메인 4 · 메인(닫힘) 4 · 핵심 2 · 핵심(닫힘) 2 · 나의 신발 5
- 그 밖의 인스턴스: Icon Button(날짜 이동), `icon/30/bell`(당시 `착화감/Icon/bell`), Tab, Tag, Option, Select, 카드 안의 Chip·Stat·Legend Item 등
- 나머지 레이어: 텍스트 스타일·색·모서리·간격 변수 연결
- 정렬: 좌측 시작선 272/112, 우측 끝선 1408

### 예외·참고
- Card와 Menubar는 원본 컴포넌트로 등록했습니다(2026-12-06). 5개 화면 모두에 적용했습니다: 사이드바 = `Menubar` 인스턴스(메인 Overview, 핵심 요소 페이지 Fit Analysis, 나의 신발 My Shoes / 열림·닫힘), 카드 = `Card` 인스턴스 + `Content` 슬롯(메인 4장·핵심 2장·나의 신발 5장, 화면별 여백 24 또는 16은 인스턴스에서 지정). Control Panel은 카드가 아닌 패널이라 그대로 둡니다. Card Header, Field, Top Bar는 스타일+변수로만 통일되어 있습니다.
- 아이콘 원본 이름은 Page 1의 다른 디자인 시스템(`Icon/*`)과 겹치지 않도록 `착화감/Icon/*`로 바꿨다가, 2026-12-06 2차 갱신에서 크기별 `icon/{크기}/{이름}`(소문자)으로 다시 바꿨습니다.
- `보행 중 발에 가해지는 힘` 차트는 정렬선(272·112 → 1408)에 맞춰 폭을 늘렸습니다. 막대·원은 크기를 유지하고 위치만 비율대로 다시 배치했고, 타임라인 선만 늘렸습니다.
- 차트 색은 `chart/*` 변수에 모두 연결했습니다. 슬립온 범례 점(#626D70)은 차트 점과 같은 `chart/shoe/slipon`(#888888)으로, 핵심 요소 페이지 (닫힘)의 달리기 아이콘(#A84923)은 열림 시안과 같은 `chart/highlight/default`(#F37942)로 맞췄습니다.
- Nav Item 좌우 패딩 14→16, 아이콘-라벨 간격 13→12, Option(Radio) 내부 간격 6→4로 토큰에 맞췄습니다.
- 검수 후 정리(2026-12-06): `score-row` 간격 6→4, `metric-select` 2→4, `date-nav` 10→8, 신발 썸네일 모서리 → `radius/md`, 알림·카드 화살표·꺾쇠 아이콘 13개 → `착화감/Icon/*` 인스턴스, 사이드바 로고·경계선·토글 배경 색 → 변수, 메인 (닫힘) `heat-legend` x117→112.
- Daily Insight의 "발볼"은 `heading/md`(Bold 22)로 통일했습니다(기존 Medium 23).
- 발 일러스트·히트맵의 그림 요소와 보행 막대의 그라디언트 채움은 변수 연결에서 뺐습니다.
- Pyeojin Gothic은 Figma 계정에 업로드되어 있어야 스타일 편집이 가능합니다.
- 토큰 이름 체계 변경(2026-12-06): `Primitives`→`Atomic`(`gray/*`→Neutral, `teal/*`→Blue, `gray/500`→Slate500, orange 200·300 번호를 밝기 순으로 교환), `Color`→`Semantic`(`용도/역할/변형`). 연결된 레이어는 그대로 유지됩니다. 히트맵 범례는 `chart/heat/level0~4`, 라디오 바깥 선은 `control/radio/outline`으로 연결했습니다.
- 상단 바 오른쪽 끝은 1408로 다시 맞췄습니다(메인 2장·나의 신발). 핵심 요소 페이지 2장의 상단 바는 위 33(다른 화면 32), 핵심 (닫힘)의 page-header는 위 101(다른 화면 96)로 남아 있습니다.

---

### 21 새 화면 (2026-12-13, RESULT-21) — `최종 프레임` 504:39699, 열림 y 1606 · 닫힘 y 5306

| 화면 | 열림 | 닫힘 |
|---|---|---|
| 설정 · 데이터 내보내기 | 739:18793 | 739:19030 |
| 설정 · 저장된 사진 | 739:19267 | 739:19478 |
| 설정 · 수집 데이터와 권한 | 739:19689 | 739:19908 |
| 나의 신발 · 오른쪽 신발 | 739:17851 | 739:18324 |
| 설정 · 기록 삭제 | 739:20127 | 739:20352 |
| 설정 · 기기 연결 관리 | 739:20577 | 739:20801 |
| 설정 · 로그아웃 확인 | 739:21025 | 739:21216 |
| 활동 기록 · 기간 직접 선택 | 739:21407 | 739:21574 |
| 나의 신발 · 이전 점검 비교 | 739:21741 | 739:21996 |
| 활동 기록 · 자동 수집 값 수정 | 739:22251 | 739:22572 |
| 메인 B안 · 압박감 탭 (예시값) | 739:27591 | — |
| 메인 B안 · 쓸림 탭 (예시값) | 739:27992 | — |
| 착화감 · 예시값 상태 시트(카드 5장) | 739:28393 | — |

## 7. 결정 기록과 남은 항목

### 7-1. 결정됨 (2026-12-06)
1. 그리드 — 현재 배치 기준 12열, 간격 10, 시작선 272/112 ~ 1408 (3장)
2. 열림·닫힘 폭 배분 — 영역별 열 수 유지, 열 너비 비례로 나눔 (3장)
3. 본문 배치 유형 — A~E (4장 규칙 3)
4. Page Header — 보조 문구 허용, 간격 16 / 24 고정, top 96 (4장 규칙 2). 핵심 (닫힘) y101 → 96으로 맞춤, 나의 신발 제목-설명 12 → 16
5. Top Bar — 날짜 이동은 필요한 화면에만, 확장 때마다 사용자 확인. 핵심 2장 y33 → 32로 맞춤
6. Card 여백 — 내용 많음 16, 적음 24 (4장 규칙 4)
7. 페이지 높이 — 프레임 연장, 사이드바는 아래로 늘림, 사이드바·상단 바 스크롤 고정 (3장)
8. 화면 크기 — 반응형 웹, 기준 시안 1440 (3장)
9. 그라디언트 방향 — 카드 52°(왼쪽 위 → 오른쪽 아래)로 통일(`card/cool`을 `card/warm`과 같은 방향으로 변경), 데이터 그라디언트 90° (1-3)

10. 버튼 — `Button` 컴포넌트 신규(Primary·Secondary × Large·Small). Tab·Chip을 버튼 대신 쓰던 곳을 교체(다시 측정하기, ＋ 신발 추가하기)
11. 의미가 다른 칩 — 상태(Tag)와 분리해 `Meta Chip` 신규(Source·Period). 점검 기록 · 사진 기반 추정 · 사용자 체감 기록 · 2026.03.02부터를 교체. Tag 색 덮어쓰기 제거
12. 아이콘 — `icon/{크기}/{이름}` 체계(20·30·12), 같은 크기끼리 교체. 24는 기존 화면 크기를 바꾸므로 만들지 않음
13. 텍스트 — 레이어에서 크기·굵기·자간 직접 수정 금지. `num/hero-strong`(Orbitron Medium 64) 신규, 나머지는 기존 스타일로 재연결(1-4 ‘스타일 연결 규칙’)
14. 카드 우선순위 색 — 가장 중요한 결론 = Warm, 다음 인사이트 = Cool (4장 규칙 4)
15. Foot Profile — 날짜 이동 없음, 주황은 확인 필요 항목·주 행동에만, 사진 분석(사진 기반 추정)과 착용 기록(착용 기록 기반)을 구분 표시, ‘프로필에 저장’ 버튼은 제거
17. **Page Header ↔ 본문 32 (2026-12-08)** — 기존 메인 28 · 핵심 29 · 나의 신발 초안 39 · 최신 2장 35로 제각각, 35는 토큰 밖 값. 35가 작은 값은 아니어서(카드 간격 10·섹션 내부 12·카드 내부 24보다 큼) 넓히지 않고 가장 가까운 토큰 32로 통일. My Shoes 1024·Foot Profile·메인 2장·핵심 2장 모두 적용 완료(Page 4 최신 화면 6장 통일). 제목 옆에서 시작하는 오른쪽 열은 대상 아님
18. **위치·폭 정수 맞춤 (2026-12-08)** — 소수 위치의 1px 테두리가 흐려지고 전달 시 값이 읽기 어려워서, 레이아웃 요소의 x·폭을 정수로 통일(4장 규칙 13). 행 마지막 요소가 나머지 흡수
19. **카드 헤더 설명 줄 통일 (2026-12-08)** — 메인 B안(교수님 피드백) 형식 기준: 제목 `heading/md` + 설명 `body/md` `text/primary/default`, 간격 8(`space/2`). 서브 페이지(핵심·My Shoes·Foot Profile)도 같은 형식. 그라디언트 카드 위에서도 설명 줄은 `text/primary`
20. **주황 강조 범위 확장 (2026-12-08)** — 확인 필요 항목·주 행동 버튼에 더해 ‘카드당 1곳의 핵심 수치 강조’ 허용 (4장 규칙 5). 근거: 메인 B안(교수님 피드백) 오늘의 활동 ‘서 있는 시간’
16. My Shoes 카드 이름 — ‘밑창 마모’ → ‘신발 손상 상태’, 보유 신발 카드 보조 줄은 최근 착용일 대신 사이즈·특징

21. **페이지 높이 (2026-12-08, 사용자 결정)** — 기본은 1024(본문 아래 끝 975). **활동 기록만** 목록을 스크롤하는 긴 페이지로 허용(1325). 설정은 1024 안에 넣음(로그 44)
22. **내용 최소화 원칙 (2026-12-08, 사용자 피드백 반복)** — 카드 안은 숫자·막대·표·현재 값 중심. 설명 문장·출처 칩·같은 수치 반복은 빼고, 꼭 필요한 기준·주의만 한 줄. 새 화면은 처음부터 이 기준으로(로그 38~45)
23. **같은 행의 그라디언트 카드 (2026-12-08)** — 화면 핵심 카드 = Warm이고 더 넓은 쪽(4장 규칙 4, 로그 38)
24. **데이터 연동 (2026-12-08, 사용자 기획)** — 스마트워치 데이터를 Apple 건강 · Health Connect로 받아 걸음 수·거리·활동 시간은 자동, 활동 유형·실내외는 추정 후 확인, 신발·노면·착화감만 직접 기록. 언더아머 커넥티드 슈즈는 단종으로 제외(9-5, 로그 46·47)

25. **서브 페이지는 힘을 뺌 (2026-12-08, 교수님 예시 시안 보고 사용자 결정)** — 진한 Warm·Cool 카드 그라디언트는 **메인(대시보드)** 의 표현. 서브 페이지(착화감 분석 · 나의 신발 · 활동 기록 · 나의 발 프로필)는 우선순위가 낮은 영역의 강조를 빼고 흰 카드 기본 + 강조는 한 곳만. 강조 방식 후보: ① 블루 계열 그라디언트만(`card/cool`) ② 교수님 시안의 **채도 낮은 그라디언트 띠** — `insight-banner` 1136 × 73, linear `#FCE3D1` → `#DBEBED`(주황 → 파랑 옅게, 팔레트의 Orange100 `#FBE1CF` · Blue100 `#D5E3E5`와 거의 같음), 결론 3개를 한 줄에. 설정은 그라디언트 없음 유지. 규칙 4의 ‘Warm·Cool 각 1개 이하’는 **상한**이지 꼭 넣어야 하는 수가 아님. 어느 방식으로 어떤 페이지에 적용할지는 결정 대기(7-2 #17)

### 7-2. 아직 없음 (나중에 제작)
1. **목록 행·빈 상태** — 목록 행은 **완료(로그 37: `Activity Row`·`Record Status`)**. 빈 상태(조건에 맞는 기록 0건)·정렬 드롭다운 펼침 목록·직접 선택 기간 달력은 아직 없음
2. **입력칸(Input)** — 정식 컴포넌트 없음. 현재 Select 외형(꺾쇠 숨김)으로 대체 중. 포커스·오류 상태와 함께 컴포넌트로 등록 필요 (2-2 하단 메모)
3. **반응형 브레이크포인트** — 1440 외 폭(태블릿·모바일)에서 사이드바 상태, 열 수, 배치 유형 변화
4. **기존 시안의 그리드 정렬** — 메인(닫힘)은 검토용 복사본(182:3060)에 534/752 적용 완료, 채택 여부 결정 대기. 핵심 열 폭(패널 209 → 181, 오른쪽 열 291 → 276.5)은 요청 시 맞춤. (Page Header ↔ 본문 32는 2026-12-08 적용 완료)
5. **열린·닫힘 두 버전** (규칙 9) — 완료: My Shoes(264:4815 · 130:2523), 활동 기록(280:5009 · 295:6098), 설정(297:6004 · 301:7297). 남음: Foot Profile(닫힘만), 메인 B안·핵심 11(열림만), My Shoes 수정본 306:6756 · 설정 단순화안 302:6633(열림만 — 채택 후 제작)
6. **인터랙션 상태 시안** — 신발 손상 상태 2·3번 부위 확대 보기, 다음 점검 미니 캘린더, 발 질환 드롭다운 펼침 목록(없음·족저근막염·무지외반증·평발·아킬레스건염 등), 다시 측정하기 흐름
7. **이미지 교체** — 신발 손상 상태의 마모 일러스트(AI 생성)와 Foot Profile 발 사진(AI 생성 예시)을 실제 이미지로 교체. 러닝화·슬립온 사진 없음(빈 칸)
8. **사진 위 마모 라벨 컴포넌트화** — 지금은 토큰으로 조립한 패턴(2-2 ‘사진·도식 위 표시’)
9. ~~`DESIGN-VALUES.md` 갱신~~ — **완료(2026-12-08)**: 7장에 My Shoes 1024(130:2523)·Foot Profile(137:2682)·Button·Meta Chip 실측값 추가. 새 화면을 만들 때마다 7장 방식으로 이어서 기록
10. ~~옛 화면의 아이콘 크기~~ — **완료(2026-12-08)**: 실제로는 메인(열림) 카드 화살표 2개가 27.9·27.8로 줄어 있었음 → 30, 날짜 범위 꺾쇠 19(열림)·20.5(닫힘) → 20. 메인 2장의 아이콘 인스턴스는 모두 세트 크기(20·30) 그대로. 새 화면은 크기 세트 교체 방식만 사용
11. ~~밑줄형 지표 탭 컴포넌트화~~ — **완료(로그 29)**: Tab `Style=Underline`
12. **12/8 교수님 피드백 변경을 다른 화면에 전파** — 현재 B안(216:4223)에만 전부 반영. 메인 원본·메인 (닫힘), 핵심 요소 페이지, My Shoes, Foot Profile의 카드 헤더·Stat·지표 탭은 아직 이전 형식(메뉴 국문화·dashboard 아이콘은 컴포넌트라 전 화면 적용됨)
13. **핵심 요소 페이지 교수님 코멘트 4건** — 풋 프로필 삭제 제안, 탭 디자인, 오늘의 착화감 폰트 위계, 레이아웃 통일. 원본(89:34670·89:35565)에는 미반영. **반영안 `핵심 요소 페이지 · 피드백 반영 (검토용)`(238:4402)** 완료 — 채택 시 원본·닫힘 버전에 적용
14. **‘발볼’처럼 한글 값의 수치 폰트** — Orbitron에 한글이 없어 대체 폰트로 표시됨. 지금은 교수님 시안대로 `num/md` 유지, 별도 규칙 필요 여부 확인
15. **시간대별 차트 14시 포인트 색** — 교수님 시안은 어두운 색, 현재 B안은 흰색. 확정 필요
17. **서브 페이지 그라디언트 정리 적용** (7-1 #25) — 방식: **페이지마다 맞게**(사용자 선택 — 시각화가 핵심인 카드는 블루, 목록형 결론은 저채도 띠). 1차 시도: 활동 기록(322:8582, 로그 51). 다른 서브 페이지는 결과 보고 결정
19. **활동 기록 채택안 (진행 중, 로그 52)** — 교수님 시안 중 **시안 C(카드 목록 + 상세, 318:8432)** 채택. 계획: 280:5009 복사 → 제목만(부제 없음, 본문 y 182) / 조회 카드(필터 + 기간 누적 요약 한 카드) / 인사이트 띠(새 Paint 스타일 `banner/insight-soft` #FCE3D1 → #DBEBED, 결론 3개 + ‘분석 자세히 보기’ 버튼, 주황 강조 없음) / 목록 5열 467(Activity Item × 5 + 페이지) + 상세 7열 659(제목 · 사실 2열 · 메모 · 처음 기록 시점 차트는 회색 상자 `surface/panel/default` — 그라디언트는 띠 1곳만) / 본문 아래 끝 975(1024). 시안 C 원본은 위치 −(y 25 헤더, 높이 1075 넘침), 스타일 없는 글자 49 · 변수 없는 색 60 · 토큰 밖 간격(6 · 10 · 14 · 18 · 28) → 채택안에서 정리 예정. **Figma에는 Activity Item 컴포넌트만 만들어졌고 프레임 작업은 중단됨**(첫 스크립트 실패 · 되돌려짐)
18. **교수님 예시 시안 (빨간 틀 아래, 2026-12-08)** — 활동 기록 요약안 315:7079 · 요약안 상세 드로어 315:7590(오른쪽에서 열리는 상세 패널) · 시안 A 인사이트 한 줄 317:7701 · 시안 B 조회 카드 통합 + 인사이트 띠 317:8246 · 시안 C 카드 목록 + 상세 318:8432 · 시안 D 인사이트 띠 + 타임라인 319:8509 / 나의 신발 수정본 사본 313:8176. 공통: 흰 카드 기본, 그라디언트는 얇은 인사이트 띠(#FCE3D1 → #DBEBED) 또는 차트 한 곳
16. **사용자 메모 (Figma 291:11943)** — ‘주황 그래디언트 그래프 색상 변경 전체적 레이아웃과 내용 다듬기’. 대상 화면·범위 확인 필요(아직 작업 안 함)

---

### 7-3. 결정됨 (2026-12-08, 교수님 피드백 반영 — `DESIGN2.md`에서 옮김)
대상: Figma `메인 · 위 행 카드 여백 16 (검토용)` → 최종 검토안 `메인 · 오늘의 활동 B안 (검토용)`(216:4223)
1. **사이드바 메뉴 국문화** — 펴진 고딕, Overview → 대시보드(아이콘 dashboard), WORKSPACE/PERSONAL → 메뉴/개인. Menubar·Nav Item 컴포넌트에 반영되어 모든 화면에 적용
2. **지표 탭 밑줄형** — 피로감·압박감·쓸림 (규칙 6, 2-2)
3. **발 일러스트 리드선** — 숫자 옆 짧게, `chart/axis/default` α0.37 (규칙 15). 발 이미지 13px 왼쪽 이동
4. **활동 타임라인 칩** — 기본은 배경이 비치는 반투명, 선택은 진한 브라운 + 흰 글자
5. **활동 타임라인 설명** — ‘선택 시간의 활동 · 오래 서 있기’ 줄 삭제, 원인 설명 2문장 추가(발볼이 넓은 편 → 앞쪽 체중 → 발볼 피로 상승). 타임라인 위 간격 12 → 32, 칩 ↔ 설명 16
6. **오늘의 인사이트 카드** — 제목 ‘오늘의 인사이트’ + 설명 ‘발 앞부분의 피로감이 높아요’, 수치(불편한 부위·어제 대비)는 오늘의 활동과 같은 Stat 형식. 수치 묶음은 위에서부터 쌓고 제목 영역과 36 간격
7. **오늘의 활동 카드** — 수치 4개 유지(3개·2개 안 비교 후 4개 선택), 설명 ‘평소보다 서 있는 시간이 길었어요’, 설명 ↔ 수치 22, ‘서 있는 시간’만 강조, 신발 영역은 테두리 박스 대신 구분선 + 이미지 52, ‘포장도로 · 실내’ 삭제
8. **최근 7일 카드** — 날짜 범위를 제목 아래 왼쪽으로(오른쪽 화살표와 겹침 방지), 범례는 같은 줄 오른쪽
9. **변수·스타일 연결 검수** — B안 프레임 미연결 색 10곳·텍스트 25곳을 모두 연결(재검수 0건)

### 7-5. 결정됨 (2026-12-09)
1. **칩 스타일 Glass(C안)** — 시안 보드(384:12592)에서 A 소프트 틴트 · B 잉크 솔리드 · C 글래스 · D 세그먼트 + 점 비교 → C·D를 실제 화면 복사본에 적용해 본 뒤 **C 채택**. 컴포넌트에 Style=Glass 변형으로 등록, 빨간 박스 6개 프레임 칩 37개 + 활동 기록 배지 10개 + 드로어 칩 2개 교체(모두 인스턴스 연결 확인). 박스 밖 원본은 Default 그대로
2. **`border/divider/on-cool`** — Cool 카드 위 붉은 갈색 구분선(on-gradient = Brown900)이 어울리지 않아 Blue900 기반 새 변수. on-gradient는 Warm 전용
3. **꺾은선 그래프 금지** (규칙 16)
4. **제목 옆 채움** — 원래 레이아웃 유지 + 오른쪽 정렬 버튼/기기 알약 1개(2-2). 나의 신발 A안(Button Large) 채택, 설정은 연결된 기기 a(기기 알약) 선택
5. **나의 발 프로필 AI 카드 = Cool** (규칙 4 예외)
6. **체감 쿠션 카드** — 반원 2겹 게이지 기각 → 반원 눈금(41개) 게이지, 가운데 ‘-1.6 점’(감소 강조) + ‘처음보다 줄어든 쿠션 · 현재 7.4점’, 범례 2칸(현재 7.4 / 처음 9.0). Warm 위 ‘줄어든’ 구간 흰색
7. **나의 신발 탭(사진 + ‘종류 · 브랜드’)** — 선택 탭만 펼쳐 정보 줄(모델 · 사이즈 · 쿠션) 표시, 선택 = `heading/md` + 밑줄 2px, 기본 = `title/lg`. **밑줄 스타일 유지(Glass로 바꾸지 않음, 사용자 지시)**
8. **착화감 Control Panel** — 관찰 방향 = 다중 선택 드롭다운(최대 3개, 값 “문제 지점: …”), 활동 유형 = Option Type=Icon, 필터 초기화 = 패널 맨 아래, 패널 간격 24 → 20(`space/5`). 착지 유형 세그먼트 3칸은 행을 채우도록 79 × 3 FIXED(간격 4, 행 245)
9. **기존 꺾은선 그래프는 그대로 둠** (7-4 #17 해결) — 앞으로는 꺾은선을 쓰지 않는 쪽으로, 꼭 필요할 때만 사용
10. **Glass 범위** (7-4 #18 해결) — 빨간 박스 밖 기존 화면은 바꾸지 않음. 앞으로 새로 만드는 칩·옵션·배지는 Glass 스타일 사용
11. **시안 보드 보관** (7-4 #19 해결) — 칩 스타일 보드 384:12592, C/D 적용 복사본 4장, 편하게 신었던 조건 시안 370:*, 연결된 기기 시안 371:12033 모두 그대로 둠. 단, 선정된 C 복사본 2장(착화감 385:12592 · 나의 신발 385:13233)은 칩을 **Glass 변형 인스턴스로 교체**(덮어쓰기 초기화 후 Style=Glass, 글자·아이콘 속성만 다시 넣음, 크기는 빨간 박스 프레임과 맞춤). D 복사본 2장은 비교용 덮어쓰기 그대로
12. **나의 신발 탭은 밑줄형 유지** — Glass로 바꿨던 `Shoe Tab` 세트(388:14096)는 화면에서 빼고 분리된 밑줄 탭 프레임으로 되돌림(389:14020 · 389:14027 · 389:14034). 세트는 **밑줄형으로 다시 만듦**(사용자 결정, 같은 ID 유지): 선택 = 라벨 `heading/md` + 정보 줄 + 아래 밑줄 2px(`icon/brand/active` 93:1210), 기본 = 라벨만(정보 줄 숨김), 사진 64, 간격 12, 아래 여백 8. 화면 탭과 크기·스타일 동일(332×74 / 209×72). 화면 탭은 사용자가 만든 분리 프레임이라 인스턴스로 바꾸지 않음. 탭 줄 360:11830은 사용자가 직접 4개로 고침: Nike(선택) · 일상 운동화 · ASICS · 러닝화 · ASICS(339:19655) · 슬립온 — **사용자 수정이므로 라벨을 고치지 않음**. 선택 안 된 일상 운동화 참고 탭 390:14007(프레임 아래)
13. **신발이 많을 때 탭 시안** — 보드 391:14007(프레임 위, 11828,11380): A = 페이드 + › Icon Button(신발 7개), B = 탭 4개(간격 24) + Button ‘+3 더보기’ 닫힘/열림(메뉴, 사진 40). **사용자가 A 방식으로 직접 적용**: 359:11595의 탭 줄은 이제 `shoe-tabs (overflow · fade + arrow)` 339:19737(y207, 1136 × 74, 안쪽 스크롤 줄 1707, 탭 사이 32, 신발 7개: 일상 운동화 · Nike(선택) / 일상 운동화 · New Balance / 러닝화 · ASICS / 슬립온 · UGG / 등산화 · Salomon / 샌들 · Teva / 구두 · Clarks — 사진 없는 3개는 회색 칸 + icon/30/shoes, 오른쪽 페이드 160 + 다음 Icon Button). 이전 4탭 줄 360:11830은 없음. 사용자 작업이므로 그대로 둠
14. **빨간 박스(258:11103) 최종 프레임 7장 (2026-12-09 점검)** — 메인 B 339:14459 · 착화감 334:10176 · 나의 신발 359:11595 · 활동 기록 D 339:13957 · 상세 드로어 365:11819 · 설정 a 339:16324 · 나의 발 프로필 339:19984(사용자 복사본). 칩·배지 전부 Glass(기본 스타일 0) — 발 프로필의 Tag Dark · Meta Chip Source on Gradient 2개를 마지막으로 Glass로 바꿈. 착화감의 변수 없는 단색은 지면 썸네일·발 일러스트 내부(예외)

15. **부가 페이지 6종 (2026-12-09, 사용자 명세)** — 빨간 박스 아래 y15300(1줄)·y16524(2줄), 모두 기존 컴포넌트(Glass Option·Chip·Meta Chip·Tag, Select, Toggle, Button, Stat, Card)와 기존 텍스트 스타일·변수만 사용, 새 컴포넌트 없음. 공통 패턴: 배경 화면 복제 + overlay(기존 드로어 overlay 복제, α0.32) + 흰 패널(`surface/card`, `shadow/card`) / 머리(제목 `heading/md` + 설명 `body/md` `text/secondary` + 닫기 Secondary Small) / 본문 구역 제목 `title/md-strong` + 설명 `caption/lg` `text/tertiary`, 필드 라벨 `caption/lg` `text/secondary` / 하단 고정 버튼(위 구분선, Secondary Large + Primary Large, 왼쪽에 안내 `caption/lg`). 0~10 점수 = Option Glass Text 11개. 입력칸 = Select Large 꺾쇠 숨김(2-2 입력칸 규칙)
   - 01 착화감 기록 396:14244 — 활동 기록 위 오른쪽 드로어 560(x880), 본문 스크롤 + 펼친 전체 396:14868(높이 2253). 기본 활동 정보(자동 수집 Meta Chip) · 착화감 4점수 + 불편감 Toggle · 부위별(3D 발 이미지 + 부위 다중 선택 + 부위별 강도) · 추가 기록(설정에서 켠 항목만)
   - 02 신발 추가하기 397:15034 — 중앙 모달 960. 왼쪽 사진·초기 상태(선택: 밑창 사진 2칸, 새/사용 중, 최초 쿠션은 ‘선택 안 함’ 드롭다운) / 오른쪽 기본 정보·신발 특성
   - 03 밑창 점검 기록 398:15343 — 중앙 모달 1160. 상단 점검 정보(Stat 4) / 사진(좌우 전환, 이전·새 사진, 촬영 가이드) / 3D 밑창 + 마모 표시(나의 신발 wear-detail 복제) / 부위별 정도 + 이전 대비 변화, 현재 쿠션, 특이사항, 메모
   - 04 이전 점검 비교 399:15637 — 가로형 모달 1280. 조건(방향·두 날짜·분석/실제 사진) / 같은 크기 3D 밑창 2장 / 부위별 변화(Tag Glass Alert ‘심해짐’ · Muted ‘변화 없음’) / 기간 사용량 Stat / 마모율(%) 미표시 안내. 버튼 닫기 하나
   - 05 발 다시 측정하기 — 단계형 모달 1160, 단계 표시(현재 단계 = 선택 3종 세트). 05-1 사진 등록 402:15910 / 05-2 측정 위치 확인 402:16152(측정선 `chart/line/strong` 2px + 끌기 점, 추정값 + 이전 대비). 3단계 결과는 기존 발 프로필 화면 재사용(명세 권장). 측면 발 사진은 Figma AI 예시 이미지
   - 06 활동별 상세 분석 402:16786 — 별도 상세 페이지(활동 기록 D 복제). 제목 옆 ‘활동 기록으로 돌아가기’ Button Large(제목 옆 채움 규칙) / 조회 조건(Meta Chip Glass) + 기간 요약 Stat Large(발생률 Emphasis) / **기존 Warm(활동 유형별 발생률, 282:5101) · Cool(처음 기록 시점, 283:5149) 카드 재사용** — Warm 행마다 ‘n/N회’ 추가 / 부위별 불편감 카드(단일 막대 `chart/highlight` + `chart/grid`, 975까지 채움). Cool 카드의 꺾은선은 기존 그래프 재사용(새로 그리지 않음)
   - 06 보완(사용자 피드백): 부위별 카드에 ‘자주 겹친 부위 × 활동’ 3줄 · ‘부위별 평균 감각 강도’ 막대 3줄 · 한 줄 요약 추가(예시 데이터, 패딩 아래 20, 975 맞춤). 활동 유형별 발생률 카드 레이아웃 시안 보드 405:16463(06 오른쪽): 현재 / A 대표 수치 + 목록 / B 행 간격 넓힘 / C 2×2 타일 / D 기록 점 / E 굵은 막대 + 라벨 위 + F 세로 막대 · G 원형 진행 · H 좌우 분할(결론+순위) · I 전체 평균 대비 · J 표 — 선택 대기.
   - 01 단순화 시안(사용자 요청, y22083, 드로어 440 · 스크롤 없음): A 요약+접기 408:18961 · B 3단계 408:19397 · C 빠른 기록 408:19824. 점수 입력은 슬라이더 패턴(레일 `surface/control/subtle` 6 · 채움 `text/accent` · 손잡이 16 흰색 + `text/accent` 2px, 아직 컴포넌트 아님)
   - **지면 유형·실내/실외 = 자동 추정 (2026-12-09 사용자 결정)** — 이동 경로(GPS + 지도 노면 정보), 고도 변화, 움직임 센서로 추정. 별도 지면 입력 항목 없음. 자동 수집 요약에 ‘지면 · 포장도로 80% · 비포장 20%’ + Meta Chip Glass Source ‘경로 기반 추정’(‘사진 기반 추정’과 같은 표시 방식), ‘수정’을 누르면 고칠 수 있음. A·C 반영(B는 1단계 ‘활동 확인’에서 같은 요약을 씀). ~~원본 01·통일안 복사본의 지면 썸네일 입력은 아직 남아 있음~~ → A안 적용으로 해소
   - **01 = A안 확정 (2026-12-09 사용자 결정, B는 비교용으로 보관)** — 원본 01(396:14244, 드로어 560 → 413:20228, 슬라이더 채움을 트랙 370 폭에 맞춰 다시 계산)과 통일안 복사본(407:17420, 드로어 440 → 413:20146)의 드로어를 A안 내용으로 교체(지면 썸네일 입력 제거). 이전 펼침본 396:14868 · 407:20920은 지우지 않고 이름 앞에 ‘(이전 버전)’
   - **02 신발 추가하기 — 신발 특성 AI 자동 입력 (2026-12-09 사용자 결정)** — 모델명으로 제품 정보를 찾아 쿠션·발볼·발등·착용 방식·소재를 미리 채움. 구역 제목 옆 Meta Chip Glass Source ‘AI 자동 입력’ + 설명 `caption/lg` ‘…실제와 다르면 눌러서 바꿀 수 있어요’(선택지는 그대로 수정 가능). 정보를 못 찾으면 선택지를 비워 두고 Tag Glass Muted ‘제품 정보 없음’ + ‘신어 보고 느낀 대로 직접 선택해 주세요’(구매한 신발이라 신어 본 뒤 사용자가 고름). 통일안 복사본 407:17704 = 자동 입력 상태(사용자가 바꾼 사진 = Calvin Klein Jeans 청키 스니커즈, 모델명 ‘Chunky Runner Sneaker’·특성은 사진 기반 예시 데이터) / 407:17704 아래 413:19495 = 못 찾음 상태. 원본 02(397:15034)는 그대로
   - **03 밑창 점검 기록 — 사용자 수정 유지**: 통일안 407:18035 상단 띠는 사용자가 직접 고침(현재 점검 제거, ‘이후 누적 사용량/이동’ → ‘누적 사용량/이동’, 간격 넓힘) — 되돌리지 않음. 시안(407:18035 아래 y20691): A 414:19206 = 새 사진 추가를 Icon Button(새 아이콘 icon/20/camera 414:19202, 좌우 전환 줄 오른쪽)으로 빼고 이전 사진을 열 폭 280 × 269로 키움 / B 414:19831 = 이전·새 사진 두 칸 유지, 높이 180 → 271로 키워 촬영 가이드까지 열 끝 509(마모 상태 열과 맞춤). 두 시안 모두 현재 체감 쿠션을 0~10 칩 11개 대신 01 A안과 같은 슬라이더로 바꾸고 이전 값(7.8) 눈금 2 × 12 `text/tertiary` 표시. **→ 시안 A 확정(2026-12-09), 사용자가 직접 다듬은 상태 그대로 유지**
   - **05 = 모달 M 945 (2026-12-09 사용자 요청, 통일안 복사본만, 원본 402:15910·402:16152 유지)** — 내용에 비해 1136이 넓어 02와 같은 945(x248)로 좁힘. 05-1 407:18706: 사진 두 장(252 + 330) 그대로, 촬영 가이드 열 300 → 나머지 폭 251(팁 줄바꿈, 높이 286), 모달 높이 663 그대로 / 05-2 407:18927: 측정값 열 228 유지, 측정 사진 두 장을 0.76배(300 × 333 → 228 × 253, 496 × 333 → 377 × 253) — 측정선 길이·위치만 비율대로, 점 12와 라벨 글자 크기는 그대로. 위쪽 사진의 ‘발 길이’ 라벨은 사진 밖으로 나가서 측정선 왼쪽으로 옮김. 모달 높이 585 → 547, 세로 가운데 정렬
   - **05 통일안 2차 (2026-12-09 사용자 피드백)** — 05-1: 촬영 가이드 카드 높이는 사용자가 늘린 값 유지, 팁 문장을 한 줄에 들어가게 줄임(한두 글자만 다음 줄로 넘어가지 않게), 카드 안을 SPACE_BETWEEN으로 바꿔 ‘기준 물체 배치’를 카드 아래쪽으로. 발 사진 두 장을 A4 용지 위에 선 발 사진으로 교체(Figma AI 생성 예시 이미지, 05-2에도 같은 사진) / 05-2: 측정선·끌기 점 테두리·측정 라벨 글자 → `brand/primary/default`(주황, 이전 `chart/line/strong`), 측정선 위치를 새 사진에 맞춤, 측정값 줄의 값 56 · 변화 48 고정 폭 오른쪽 정렬로 세로 줄 맞춤. **3차**: 사진을 왼발(메인에서 문제였던 쪽) · 발볼이 넓은 여성 발 235 mm로 다시 생성(Figma AI 예시, 윗면은 엄지가 오른쪽), 05-2 측정선을 새 사진에 다시 맞춤. ‘기준 물체 배치’는 사용자가 회색 박스(Rectangle 46, 417:27421)로 표시한 위치(카드 안 y181)로 — 간격 `space/10` 40 + 구역 위 패딩 `space/6` 24 = 64(토큰만 사용). 회색 박스는 지우지 않고 absolute로 빼 둠(삭제 여부 사용자 확인 대기). 흐름: 05-2(측정 위치 확인)에서 ‘프로필에 저장하기’ → 3단계 분석 결과는 기존 발 프로필 화면(서브페이지)으로 이동
   - **06 위쪽 카드 차분하게 (2026-12-09)** — 사용자: 아래 내용은 괜찮고 위의 Warm 그라디언트(활동 유형별 발생률)가 복잡해 보임. 처음 만든 단순화안(420:20098, 아래 블록 삭제)은 지움. 원본 402:16786 아래 시안 2장, 아래 부위별 블록은 원본 그대로: A 421:20235 = Card Surface=White, 막대 바탕 `chart/grid`, 채움 `chart/line/strong`, 1위 활동만 채움 `chart/highlight` + 비율 `text/accent`, 횟수 `text/tertiary` / B 421:20566 = A + 비율 `num/md` → `body/md-strong`, 횟수 `caption/lg`(큰 숫자를 줄여 더 가볍게). 옅은 웜 톤은 Card에 변형이 없어 새 Surface 변형이 필요(규칙 11) — 사용자 확인 전 만들지 않음
   - **06 위쪽 영역 내용 재검토 (2026-12-09)** — 판단: 활동별 발생률은 페이지 주제라 남기되, 단독 카드로는 활동 기록 인사이트 띠와 겹치고 ‘활동 ↔ 부위’ 연결이 없음. 원본 아래 두 번째 줄(y21915)에 위쪽(조회 조건 아래 328 높이)만 바꾼 시안 4장, 부위별 영역은 원본 그대로, 새 꺾은선 없음, 모두 흰 카드(`surface/card/default`, `radius/lg`, `shadow/card`, 패딩 20/24): 1 활동 × 부위 표 423:20388(발생률 막대 + 5부위 칸, 칸 색 `chart/highlight` α0.35=1회 · α0.8=2회, 0회 `surface/control/subtle`) / 2 활동별 상세 행 423:20812(발생률 막대 + 주 부위 Tag Glass Alert + 처음 불편감 평균 시간) / 3 핵심 인사이트 + 근거 423:21215(왼쪽 467 ‘비포장도로 보행 × 발볼’ num/hero 66.7% + 오른쪽 근거 3열) / 4 다른 신발과 비교 423:21607(활동마다 일상 운동화 `chart/highlight` vs 러닝화 `chart/line/strong` 막대 2줄 + 차이 %p). 1위(60% 이상) 강조만 주황. 예시 데이터는 기존 숫자(활동 4종, 부위 5회/3회/2회/1회/1회)와 합이 맞게 만듦. ~~→ 시안 3 선택~~ (이후 A로 변경), 나머지 시안은 보드에 유지. 활동 기록 인사이트 띠(가장 잦은 활동 66.7% · 처음 기록 평균 42분 · 37.5%)와 겹치지 않게 큰 숫자를 66.7% → ‘2 / 2회’(그 활동의 불편 2회 모두 발볼)로 바꾸고 66.7%는 설명 줄로 내림. 띠에 없는 정보 = 부위(발볼)와 그 활동의 처음 불편감 35분(평균 42분 대비). 시안 1 보완: 0회 칸 `surface/control/subtle`(파랗게 보임) → `background/page`. 사용자 걱정(표의 부위 합계 = 아래 부위별 막대, 같은 내용 반복)에 맞춰 시안 1′ 425:20765(시안 1 아래): 표 맨 아래 ‘부위 합계’ 줄(5회 · 56% …, 발볼 `text/accent`)로 부위별 막대를 흡수하고, 아래는 흰 카드 2장 — 부위별 불편감 강도(0~10 평균, 발볼 6.4 강조) · 처음 불편감까지 걸린 시간(활동별 평균 분, 비포장도로 35분 강조, 전체 평균 42분 안내). 새 꺾은선 없음. **최종 선택(2026-12-09 07:23): 흰 카드 시안 A 421:20235** — 위쪽 Warm 카드만 흰 카드로, 아래 부위별 영역은 원본 그대로. 시안 1 · 1′ · 2 · 3 · 4 · B는 보드에 유지. 시안 A의 파란 카드(불편감 처음 기록 시점)만 수정(사용자 승인): 보조 문구 ‘일상 운동화 · 보행 기록 5회 기준 (전체 24회 중)’으로 범위 표시 / 큰 숫자 평균 42분 → 최근 값 ‘최근 처음 기록 · 12.08’ 35분(평균은 활동 기록 띠에 있음) / ‘첫 기록(12.02) 대비 13분 빨라짐’ / 제목 줄 오른쪽에 해석 Tag Glass Alert ‘불편감이 점점 빨리 와요’. 기존 꺾은선 그래프 그대로 → **다시 줄임(사용자: 제목이 어색하고 글자가 많음)**: 제목 ‘불편해지기까지 걸린 시간’, 보조 문구 ‘보행 기록 5회 · 신고 나서 처음 불편해진 때’, 숫자 하나(35분) + 옆에 ‘처음보다 13분 빨라졌어요’(`body/md` `text/secondary`, 간격 `space/3`). 해석 태그 · 두 번째 Stat · 숫자 라벨 삭제. 문구 잘림 수정: Stat 프레임(clip)이 고정 폭 217이라 ‘처음보다 13분 빨라졌어요’가 잘렸음 → Stat 프레임 FILL(카드 내용 폭), 숫자 줄 HUG, 문구 글자 크기에 맞춤(스크린샷으로 전체 보임 확인). 간격 수정: 제목 줄과 숫자 줄을 ‘header’ 프레임(세로, 간격 `space/2` = 8)으로 묶어 35분을 보조 문구 바로 아래로 붙임(이전에는 SPACE_BETWEEN으로 위아래 20씩 떠 있었음). 그래프는 카드 아래쪽 그대로
   - **발 프로필 사진 왼발로 (2026-12-09)** — ‘제목 옆 채움 시안’ 334:10843 · 339:19984의 대표 사진(위)과 썸네일 2개(위 · 안쪽 옆)를 05와 같은 왼발 사진으로 교체, 발볼 측정 가이드 위치·폭을 새 사진에 맞춤(x152 y184 폭 170)
   - 창 너비 통일안(복사본, 원본 유지, y19467 줄): 드로어 440(기존 상세 드로어와 같음, 407:17420 + 펼침 407:20920) · 모달 M 945 = 10열(02, 407:17704) · 모달 L 1136 = 12열(03 407:18035 · 04 407:18382 · 05 407:18706 / 407:18927). 440 드로어는 0~10 점수 칩을 행 폭에 맞춰 같은 폭으로 늘리고(좌우 패딩 0, 간격 2) 3D 발 이미지 200 → 160. 04는 오른쪽 열 512 → 368, 사용량 Stat 줄바꿈. 채택 여부 결정 대기

### 7-4. 통합 시 확인 필요 (두 기록의 규칙이 부딪히는 곳)
아래는 교수님 피드백(B안)을 우선 반영해 두었지만, 기존 규칙과 맞지 않아 결정이 필요한 항목입니다.
1. ~~카드 헤더 설명 줄~~ — **결정·적용(2026-12-08)**: 메인 B안 형식(`body/md` `text/primary/default`, 간격 8)으로 전 화면 통일 (7-1 #19, 로그 15)
2. ~~주황 강조의 용도~~ — **결정(2026-12-08)**: 규칙 5를 넓혀 ‘카드당 1곳의 핵심 수치 강조’ 허용 (7-1 #20). B안 그대로 유지
3. ~~그라디언트 카드 위 칩 색~~ — **해결(로그 27)**: Chip `Surface=Gradient` 변형 추가, B안 칩 4개 교체·덮어쓰기 제거. 이전: B안은 Chip 인스턴스에서 색을 덮어씀(기본 흰색 α0.41, 선택 `surface/chip/strong`). 규칙 11(색을 덮어써야 하면 새 컴포넌트·변형)에 맞추려면 Chip에 `Surface=Gradient` 같은 변형 추가 필요
4. ~~토큰 밖 간격~~ — **해결(로그 27)**: 36 → 40, 22 → 24, Stat 6 → Stat Large 8. 이전: B안: Stat 라벨-값 6, 오늘의 활동 헤더 ↔ 수치 22, 인사이트 제목 영역 ↔ 수치 36. 규칙 8(4의 배수·토큰만)과 충돌 → 가까운 토큰으로 맞출지 결정 필요
5. **발 일러스트 리드선 색** — B안·핵심 반영안: `chart/axis/default` α0.37(규칙 15) / 메인 원본 2장·핵심 원본 2장: 아직 이전 방식(메인 = `icon/neutral/muted`, 핵심 = `#626D70` 변수 없음 일러스트 내부). 원본에도 적용 필요
6. **이름이 겹치는 사본 4장** — 메인 중간 단계 196:3471·201:3861(이름이 원본 검토용 182:3248과 같음), 핵심 재배치 시안 196:4624·200:3125(이름이 원본과 같음). 보관(이름 변경) 또는 정리 결정 필요
7. **12-08 규칙의 B안 적용 여부** — 2026-12-08 오후 재점검: Page Header ↔ 본문 32·정수 맞춤·아이콘 크기는 B안에도 맞음(원본에서 이어받음). 남은 위반은 #4(간격 6·22·36)와 #8
8. ~~B안 ‘오늘의 활동’ 카드가 분리된 프레임~~ — **해결(로그 27)**: Card(White) 인스턴스 263:4793으로 감쌈. 이전: `card/today-activity`(216:4265)가 Card 인스턴스가 아닌 FRAME. 규칙 4(카드는 인스턴스, 분리 금지) 위반 → Card(White) 인스턴스로 다시 감싸야 함
10. **Control Panel 실제 값 ≠ 문서** (활동 기록 작업 중 발견) — 문서(2-2): `surface/panel/default`, `radius/md`, 여백 20/16 / 최종 시안 핵심 11(246:4402) `control-panel`: `surface/card/default`(흰색), 모서리 20(`radius/lg`), 여백 16. 활동 기록 조회 조건 패널은 **최종 시안 값(흰색·`radius/lg`·16)**을 따름. 문서를 시안에 맞출지 결정 필요
11. **기준 화면 크기** — 활동 기록 작업 요청서는 ‘iPad 기준 프레임’이라고 했으나, 문서·시안은 1440 × 1024(Desktop, 3장). 1440 그대로 사용
12. **Stat에 한글 단위 없음** — `Stat` 값은 Orbitron 한 줄이라 ‘회·분’을 붙일 수 없음. 한글 단위 수치는 My Shoes 누적 착용과 같은 조립(값 `num/md` + 단위 `title/md`, BASELINE, 간격 4)으로 만듦. Stat에 단위 속성을 넣을지 결정 필요
16. **나의 신발 수정본 확인 필요** (306:6756) — ① 모델명 ‘Nike Air Max 1 Ultra Moire’는 추정 · 임시(특성 줄에 ‘임시 모델명’). 러닝화·슬립온은 모델·사진 없음 ② 밑창 이미지는 시안용 3D 에셋(실제 제품 밑창 구조 아님). 엄지가 왼쪽이라 **왼쪽 신발**로 보고 바깥쪽 = 오른쪽에 표시 — 오른쪽 신발 이미지 없음 ③ 이전 점검일 2026.11.16은 14일 주기로 계산한 가정 ④ 활동 비중 전체 착용 기준(서 있기 · 기타 착용)은 스마트워치 연동(로그 46) 데이터가 있다는 가정 — 연동 전이면 기존 이동 117h 기준으로 되돌려야 함 ⑤ 비교 상태 카드 높이 592 > 기본 568
15. **설정 기능 구현 확인 필요** (설정 페이지) — ⓪ (로그 46) 연동 서비스는 Apple 건강 · Health Connect로 정함(사용자 기획). 장시간 서 있기 추정 규칙, 실내·실외 추정, 신발 기본값 규칙은 실제 데이터로 검증 필요 / ⑥ 단순화안(302:6633)은 데이터 출처 칸을 뺌(요청서의 ‘출처와 수집 방식 구분’은 상세 화면에서 보여 줄지 결정 필요) / ① 연동 서비스: MD·시안에 확정된 서비스 없음 → ‘미설정’으로 둠, 연동 시 걸음 수·보행 거리·활동 시간이 자동 수집으로 바뀌는 상태는 상태 예시 프레임에만 ② 내보내기 형식 미정 → ‘형식 확정 전’ ③ 단위 변경(km·mile, mm·cm, kg·lb, 24·12시간) 지원 여부 미정 — 지금 쓰는 단위를 기본값으로 넣음. 언어 설정은 다국어 계획이 없어 뺌 ④ 계정: 상단 바에 프로필이 있어 계정 기반으로 보고 이메일 + 로그아웃만 둠 ⑤ 꺼진 알림의 하위 드롭다운은 레이어 투명도 0.4로 흐리게 함(Select에 비활성 변형 없음 — 변형을 만들지 결정 필요)
14. **Select Small 값 연결 끊김** — `Select` Size=Small 변형의 글자가 `Value` 속성에 연결되어 있지 않음(Large 2개는 연결됨). 그래서 인스턴스에서 Value를 바꿔도 ‘일상 운동화’로 보임 → 활동 기록 정렬 드롭다운은 글자를 직접 ‘최신순’으로 덮어씀(로그 41). 컴포넌트를 고치면 핵심 ‘피로감’ 드롭다운 등 기존 화면 글자가 바뀔 수 있어 그대로 둠 — 고칠지 결정 필요
13. **Warm 카드 위 주황 강조** — 규칙 5의 ‘카드당 1곳 수치 주황’은 Warm 카드(주황 그라디언트) 위에서 대비가 낮아 활동 기록 C(Warm) 카드에는 쓰지 않음. Warm 카드에서는 강조 없이 둘지 결정 필요
9. ~~핵심 재배치 시안의 프로필 요약 줄 스타일 없음~~ — 최종본 246:4402에서는 `body/md`로 연결해 해소(로그 22). 사본 196:4624·200:3125에는 남아 있음. **기록:** — 196:4636·200:3137 ‘235mm · 55kg · …’이 42dot Sans Medium 14로, 맞는 텍스트 스타일이 없음. 기존 스타일(`title/sm` 42dot Bold 14 또는 `body/md`)로 연결할지, 새 스타일을 만들지 결정 필요
17. ~~(2026-12-09) 꺾은선 금지 규칙 vs 기존 화면~~ — **결정(7-5 #9)**: 기존 것은 그대로. — 9-1′ 나의 신발 수정본 ‘체감 쿠션 추이 꺾은선’, 9-4 활동 기록 D ‘불편감 처음 기록 시점’ 꺾은선, 메인·핵심 ‘시간별 감각 변화’ 등 기존 꺾은선은 그대로 있음. 새 규칙 16에 맞춰 바꿀지 결정 필요
18. ~~(2026-12-09) Glass 적용 범위~~ — **결정(7-5 #10)**: 박스 밖 유지, 새 칩은 Glass. Shoe Tab은 7-5 #12. — 빨간 박스 밖 원본·복사본 프레임은 아직 Style=Default(주황 채움 + 테두리). 전 화면에 넓힐지 결정 필요. 나의 신발 신발 탭은 사용자 지시로 밑줄 유지, `Shoe Tab` 컴포넌트(388:14096) 처리 대기
20. **(2026-12-09) 활동 기록 D · 드로어의 스타일 없는 글자** — 인사이트 띠·타임라인 항목(`Activity Timeline Item`)에 맞는 텍스트 스타일이 없는 글자가 남음: 42dot Sans Medium 12 · Medium 13 · Bold 13 · Bold 15 · Medium 14, Orbitron 13 (339:13957 38개, 365:11819 40개, 원본 시안 319:8509에서 이어받음). 값이 정확히 같은 14개(Bold 14/16/20/22)는 연결함. 나머지는 가까운 스타일로 바꿀지(글꼴·크기 조금 바뀜) 새 스타일을 만들지 결정 필요
19. ~~(2026-12-09) 쓰이지 않는 시안·보드~~ — **결정(7-5 #11)**: 보관. — 칩 스타일 보드 384:12592, C/D 적용 복사본 4장(385:12592 · 385:13233 · 385:13697 · 385:14338), 편하게 신었던 조건 시안 4장(370:*), 연결된 기기 시안 섹션 371:12033 — 정리 여부 결정 필요


## 8. 예시 데이터 (화면 간 일관성 — 정적 시안용)

| 항목 | 값 | 쓰인 곳 |
|---|---|---|
| 선택 신발 | 일상 운동화 · 235 mm · 쿠션 보통 · 앞볼 여유 (러닝화: 푹신한 쿠션 · 가벼움, 슬립온: 단단한 쿠션 · 끈 없음) | My Shoes 보유 신발, Foot Profile 편하게 신었던 조건 |
| 착용 시작 | 2026.03.02 | 누적 착용 Meta Chip |
| 누적 착용 | 128회 · 486h · 612km / 회당 평균 3.8h · 4.8km | 누적 착용 |
| 활동 비중 | 이동 117h = 걷기 98h(84%) + 달리기 19h(16%), 이동 시간 기준 | 활동 비중 |
| 체감 쿠션 | 처음 9.0 → 현재 7.4 / 10 (−1.6점, −18%), 최근 기록 2026.12.05, 쿠션 상태 보통 | 체감 쿠션 변화 |
| 점검 | 지난 점검 2026.11.30, 주기 14일, 다음 점검 12월 14일, 확인 부위 뒤꿈치 바깥쪽 | 신발 손상 상태, 다음 점검 |
| 마모 | 뒤꿈치 바깥쪽 높음 · 앞꿈치 안쪽 보통 · 엄지 끝 낮음 | 신발 손상 상태 |
| 발 프로필 | 성인 여성 · 55 kg · 235 mm · 발 질환 족저근막염(예시) | Foot Profile 기본 정보 |
| AI 발 특성 | 발볼 너비 103 mm 넓음 / 발등 높이 59 mm 높음 / 아치 높이 19 mm 낮음, 참고 평균 95 / 53 / 25 mm(예시), 마지막 분석 2026.12.05 | AI 발 특성 분석 |
| 편하게 신었던 조건 | 오래 서 있을 때 단단한 쿠션(슬립온) · 오래 걸을 때 푹신한 쿠션(러닝화) · 하루 종일 앞발 공간 넉넉(일상 운동화) | Foot Profile |
| 나의 신발 수정본 (306:6756) | 선택 신발 **Nike Air Max 1 Ultra Moire**(임시 모델명) · 일상 운동화 · 235 mm / 체감 쿠션 기록 3월 8.9 · 5월 8.7 · 7월 8.8 · 9월 8.1 · 11월 7.8 · 12월 7.3(최초 대비 −1.6점, 최근 기록 2026.12.05) / 활동 비중(전체 착용 486h 기준) 걷기 98h 20.2% · 달리기 19h 3.9% · 서 있기 150h 30.9% · 기타 착용 219h 45.1% / 마모(사진 기반 추정, 이전 11.16 → 최근 11.30) 뒤꿈치 바깥쪽 보통 → 높음 · 앞꿈치 안쪽 보통 → 보통 · 엄지 끝 낮음 → 낮음 | 나의 신발 수정본. 원본 화면 값(9.0 → 7.4, 이동 117h 기준)과 다름 |
| 활동 기록 기간 | 최근 30일 = 2026.11.09 – 2026.12.08, 신발·활동·환경 ‘전체’ | 활동 기록 조회 조건 |
| 활동 기록 합계 | 24회 · 38h 20m(2,300분) · 86.4km · 불편감 발생 9회 / 없음 15회 / 미기록 0회(유효 기록 24회 → 발생률 37.5%) | 활동 기록 요약·표 |
| 활동 유형별 | 평지 보행 12회 중 2회(16.7%) · 경사로 보행 4회 중 2회(50%) · 장시간 서 있기 5회 중 3회(60%) · 비포장도로 보행 3회 중 2회(66.7%) | 활동 기록 C |
| 처음 불편감 기록 시점 | 일상 운동화 · 보행 활동(평지·경사로·비포장): 12.02 48분 · 12.03 45분 · 12.04 43분 · 12.06 39분 · 12.08 35분(평균 42분, 첫 기록 대비 −13분). 같은 조건 13회 중 불편감 없음 7회, 시점 미기록 1회(11.27) | 활동 기록 D |
| 활동 상세 (12.08) | 08:10 – 09:22(1h 12m) · 일상 운동화 · 4.1km · 경사로 보행 · 실외 · 아스팔트 / 활동 전 발볼 피로 남아 있음 · 부기 없음 / 불편감 부위 앞꿈치 바깥쪽(발볼) / 처음 기록 착용 후 35분(08:45) / 체감 강도 35분 3 → 52분 4 → 72분 5(0–10) / 메모 ‘오르막이 끝난 뒤부터 발볼 바깥쪽이 조이는 느낌이 있었어요.’ | 활동 기록 F |
| 24건 전체 목록 | 「9-4」 표 참고 | 활동 기록 |

---

## 9. 화면별 구성 (최신 시안 기준, 2026-12-06)

카드 위치·크기는 6장 「화면」 표와 4장 규칙 3(F·G)을 따르고, 여기에는 카드 안 구성만 적습니다. 수치는 8장 예시 데이터를 씁니다.

### 9-1. 나의 신발 · 일상 운동화 · 1024 (130:2523)

| 영역 | 카드 · Surface · 여백 | 구성 (위 → 아래) |
|---|---|---|
| Top Bar | — | 날짜 이동 표시, 알림 `icon/30/bell`, 프로필 |
| Page Header | — | ‘나의 신발’ + 보조 문구 ‘보유 신발 3켤레 · 선택한 신발의 착용 기록과 상태를 확인하세요’ |
| 보유 신발 (12열, 4+4+4) | `card/shoe` × 3 · White · 16 | 줄 머리: 왼쪽 ‘보유 신발’ + ‘3켤레’, 오른쪽 끝 `Button` Secondary Small ‘＋ 신발 추가하기’. 카드: 사진 96(radius/md, 사진 없으면 `surface/control/subtle` + `icon/20/shoes`) + 이름 `title/lg` + 사이즈·특징 `caption/lg`(간격 8). 선택 카드 = 선택 3종 세트 색(일상 운동화) |
| 왼쪽 4열 (두 행) | `card/sole-wear` ‘신발 손상 상태’ · White · 24 | Card Header(부제 ‘일상 운동화 · 마모 부위와 강도’) → 기록 출처 줄 [Meta Chip Source ‘점검 기록’] 마지막 점검일 2026.11.30 → 부위 선택 `Tab` Small ‘1 뒤꿈치 바깥쪽’(Selected)·‘2 앞꿈치 안쪽’·‘3 엄지 끝’ → 확대 보기 `wear-detail/뒤꿈치 바깥쪽`(`surface/panel/default`, 밑창 뒤꿈치 일러스트 + 주황 점선 원 + 흰 라벨 ‘뒤꿈치 바깥쪽 · 마모 높음’) → 마모 기록 목록 3줄(점 + 부위 `body/sm` / 강도 `caption/lg`, 높음만 `text/accent/default`) |
| 오른쪽 위 5열 | `card/cushion-change` ‘체감 쿠션 변화’ · **Warm** · 24 | 제목 줄: 제목 + 부제 ‘일상 운동화 · 처음 착용 대비’ / 오른쪽 `Tag` Light ‘쿠션 상태 · 보통’ → `−18%`(`num/hero-strong`, `text/primary/default`) + 아래 12 간격 설명 ‘처음 신었을 때보다 쿠션감이 18% 줄었어요’(`body/xl`, `text/secondary`) → (카드 아래쪽 고정) 비교 막대 2줄(처음 착용 · 2026.03 9.0/10 = `chart/line/strong`, 현재 · 2026.12 7.4/10 = 주황) → 맨 아래 줄: 왼쪽 ‘처음보다 1.6점 낮게 기록됐어요’(`body/md`) + ‘사용자가 기록한 체감 점수 · 10점 만점’(`caption/lg`), 오른쪽 ‘최근 기록 2026.12.05’(`caption/lg`, `text/secondary`) |
| 오른쪽 위 3열 | `card/cumulative-wear` ‘누적 착용’ · **Cool** · 24 | 제목 줄: 제목 + 오른쪽 Meta Chip Period ‘2026.03.02부터’(부제 없음) → 누적 착용 횟수 128회 · 누적 착용 시간 486h · 누적 이동 거리 612km 세로 3줄(라벨 `body/sm` + 수치 `num/md`, 간격 16) → (카드 아래 고정) 구분선 + `Stat` 2개 ‘회당 평균 착용 3.8h’ · ‘회당 평균 거리 4.8km’ |
| 오른쪽 아래 4열 | `card/activity-share` ‘활동 비중’ · White · 16 | Card Header(부제 ‘일상 운동화 · 이동 시간 기준 · 총 117h’) → 20 간격(2026-12-08, 24 → 20) → 비율 막대(걷기 84% `chart/line/strong` / 달리기 16% `surface/tag/light`, 간격 4) → 범례 2개(점 + `Stat` ‘걷기 · 98h / 84%’, ‘달리기 · 19h / 16%’, 점은 라벨 줄 가운데) |
| 오른쪽 아래 4열 | `card/next-inspection` ‘다음 점검’ · White · 16 | 제목 줄: 제목 + 오른쪽 `icon/30/calendar`(원 없이, `icon/neutral/strong`, 나중에 미니 캘린더) → 날짜 ‘12 월 14 일’(`num/lg` + `title/md`, BASELINE, 간격 8) + ‘14일마다 점검 · 지난 점검 11월 30일’(`body/sm`) → 맨 아래 ‘뒤꿈치 바깥쪽 마모 확인’(`body/xl`, ‘뒤꿈치 바깥쪽’만 `text/accent/default`) |

### 9-1′. 나의 신발 · 수정본 (306:6756, 2026-12-08, 로그 48) — 배치(F 열림)·카드 크기 그대로, 내용만 수정

| 영역 | 카드 | 구성 |
|---|---|---|
| 보유 신발 | card/shoe × 3 (372) | 이름 = **브랜드 · 모델명** `title/lg`(‘Nike Air Max 1 Ultra Moire’, 모델 모르면 ‘모델명 미등록’ `text/tertiary`) → 유형 · 사이즈 `body/sm` secondary(‘일상 운동화 · 235 mm’) → 주요 특성 `caption/lg`(‘쿠션 보통 · 앞볼 여유 · 임시 모델명’), 간격 4. 선택 신발에 따라 아래 카드·밑창 이미지가 바뀌는 구조(레이어 이름에 모델명) |
| 밑창 마모 기록 | card/sole-wear · White · 24 (372 × 568) | 제목 ‘밑창 마모 기록’ + ‘Nike Air Max 1 Ultra Moire · 왼쪽 신발’ → Meta Chip ‘사진 기반 추정’ + ‘최근 점검 2026.11.30’ → Option Text 왼쪽(선택)·오른쪽 + Button Secondary Small ‘이전 점검 비교’ → `wear-detail`(324 × 361): **회백색 3D 밑창 이미지 전체**(146 × 361, 원본 비율 유지 CROP, 앞꿈치 위 · 뒤꿈치 아래, 흰 카드 위에 바로) + `wear-heat` 그룹(밑창 모양 알파 마스크, 이미지와 분리된 편집 레이어): 뒤꿈치 바깥쪽 높음(glow + core, 투명도 1) · 앞꿈치 안쪽 보통(glow 0.7) · 엄지 끝 낮음(glow 0.4), 높음 부위만 점선 외곽선(`chart/highlight/default` 1.5, 4/4) → 오른쪽 라벨 열(x 184): 부위 `body/md-strong` + ‘마모 이전 → 최근’ `caption/lg`(높음만 accent), 부위와 라벨은 리드선 `chart/axis/default` α0.37 + 끝점 4 |
| 이전 점검 비교 (상태) | 309:7020 | 같은 카드 · 버튼 Primary ‘비교 닫기’ · 이전 점검 2026.11.16 / 최근 점검 2026.11.30 밑창 2장을 같은 크기(120 × 297)·같은 방향으로 나란히 → 부위별 ‘이전 → 최근’ 3줄. 카드 높이 592(기본 568보다 24 큼) |
| 체감 쿠션 변화 | card/cushion-change · **Warm** · 24 (467 × 377) | 제목 + ‘최초 착용 기록 대비’ → **‘−1.6 점’**(`num/hero-strong` + `title/md`) + ‘최초 기록 대비 체감 쿠션 점수가 / 1.6점 감소했어요’ → 추이 꺾은선(기록한 6개월만, 가로 = 실제 월 간격, 세로 7–9.5, 보조선 `chart/guide/default` α0.24, 선·점 `chart/line/strong`, 값 `num/sm` `text/data`) → 최초 기록 8.9점 2026.03 · 최근 기록 7.3점 2026.12 → ‘사용자 직접 기록 · 10점 만점 · 최근 기록 2026.12.05’. Tag ‘쿠션 상태 · 보통’과 −18% 삭제. **Warm 위 작은 글자는 모두 `text/primary`(대비 개선)** |
| 누적 착용 | card/cumulative-wear · Cool (277) | Meta Chip ‘2026.03.02부터 누적’ / 누적 착용 횟수 128회 · 누적 착용 시간 486h · **누적 보행 거리** 612km(주요) → 구분선 → ‘1회 평균 착용 시간 3.8h’ · ‘1회 평균 보행 거리 4.8km’(보조, Stat 폭 HUG) |
| 활동 비중 | card/activity-share · White · 16 (372 × 181) | ‘전체 착용 486h 기준’ → 막대 4칸(걷기 `chart/line/strong` · 달리기 `surface/tag/light` · 서 있기 `surface/tag/dark` · 기타 착용 `border/control/default`, 간격 4, 폭 66 · 13 · 101 · 148) → 2 × 2 범례(점 8 + 이름 `body/sm` + ‘98h · 20.2%’ `num/sm`) |
| 다음 점검 | card/next-inspection · White · 16 (372 × 181) | 제목 + Button Secondary Small ‘점검 기록하기’ → ‘12월 14일’ → ‘최근 점검 11월 30일 후 14일 · 직접 설정’ + ‘주기 변경 ›’ → ‘점검 항목 **뒤꿈치 바깥쪽** 마모 재확인’(부위만 accent). 캘린더 아이콘 삭제 |

### 9-2. 나의 발 프로필 (Foot Profile) (137:2682)

| 영역 | 카드 · Surface · 여백 | 구성 (위 → 아래) |
|---|---|---|
| Top Bar | — | 날짜 이동 없음. 알림 `icon/30/bell`, 프로필 |
| Page Header | — | ‘나의 발 프로필’ + ‘사진으로 추정한 발 특성을 확인하고 프로필에 저장하세요.’ |
| 왼쪽 5열 | `card/foot-photo` ‘발 사진’ · White · 24 | Card Header(부제 ‘2026.12.05 측정 · 다시 찍으면 AI 분석을 새로 해요’) + 오른쪽 `Button` Secondary Large ‘다시 측정하기’(사진 재촬영·재등록 → AI 재분석) → 대표 사진 `photo/top-view`(위에서 본 정면 탑뷰 고정: 위 발가락 → 발등 → 아래 발목·뒤꿈치, radius/md, 왼쪽 위 `Tag` Dark ‘대표 사진 · 위에서 본 모습’, 발볼 가장 넓은 곳에 측정 가이드선 + ‘발볼 측정 위치’) → 썸네일 72 × 2(‘위 · 대표 사진’ = `border/control/strong` 2px, ‘안쪽 옆’). 두 사진은 같은 발(성인 여성, 발볼 넓음·발등 높음·아치 낮음) |
| 오른쪽 7열 ① | `card/basic-info` ‘기본 정보’ · White · 24 | Card Header(부제 = ‘발에 가해지는 하중을 분석할 때 사용해요’) → Field 3칸 같은 폭: 체중 ‘55 kg’ · 발 사이즈 ‘235 mm’(직접 입력, 꺾쇠 숨김) · 발 질환 ‘족저근막염’(드롭다운, 꺾쇠 표시) |
| 오른쪽 7열 ② | `card/ai-foot-analysis` ‘AI 발 특성 분석’ · **Warm** · 24 | 제목 줄: 제목 + 부제 ‘등록한 위·안쪽 옆 사진으로 추정한 값이에요’ / 오른쪽 Meta Chip Source ‘사진 기반 추정’ + ‘마지막 분석 2026.12.05’ → 결과 행 3줄(발볼 너비 · 발등 높이 · 아치 높이, 2-2 ‘결과 행’, 행 간격 12). 저장 버튼 없음. Warm 위라 보조 글씨 `text/secondary`, 구분선 on-gradient 0.24 |
| 오른쪽 7열 ③ | `card/comfort-condition` ‘편하게 신었던 조건’ · White · 24 | 제목 줄: 제목 + 부제 ‘착용 기록 기반 · 보유 신발 3켤레에서 편안함을 남긴 조건이에요’ / 오른쪽 `icon/30/arrow-right` → 3칸 같은 폭: 위에 가로로 긴 신발 사진(높이 106 — 2026-12-08 114 → 106, radius/md, 사진 없으면 `surface/control/subtle` + `icon/30/shoes`) → 16 간격 → ‘신발 · 상황’(`body/sm` tertiary) + 편했던 조건(`title/md`) |

비교용 `나의 발 프로필 · 흰 카드`(150:2842)는 ‘AI 발 특성 분석’ 그라디언트를 입히기 직전 구성(모든 카드 White, 보조 글씨 tertiary, 기본 구분선)입니다. 이후 변경(기본 정보 높이, 편하게 신었던 조건 사진 114 등)은 반영되어 있지 않습니다.

### 9-3. 이전 버전 (참고)
- `나의 신발 (My Shoes)` 105:1400 — 첫 초안. 유형 C(보유 신발 + 착용 요약 Warm + 신발 상태 Cool).
- `나의 신발 · 일상 운동화` 126:2317 — 1차 확장(1149 높이). 유형 F의 첫 형태: 신발 손상 상태(당시 ‘밑창 마모’) 실루엣 도식, 체감 쿠션 Cool, 다음 점검 흰 카드. 1024 버전 이전 상태로 보관.

### 9-4. 활동 기록 (Activity History) (280:5009 · 닫힘 295:6098, 2026-12-08, 로그 38에서 간소화)

역할: 메인(오늘 상태)·핵심(요소별 분석)과 달리 **쌓인 기록을 걸러 보고, 반복되는 패턴과 기록 간 차이**를 봅니다. 발 상태 지도·오늘의 착화감 점수·오늘 신체 상태·요소별 그래프는 넣지 않습니다. 배치 유형 H. 상단 바 날짜 이동 없음(확인 필요). **원칙: 숫자·막대·표만 남기고 설명 문장·출처 칩·중복 수치는 뺌(사용자 피드백 — 화면을 보자마자 부담스럽지 않게).**

| 영역 | 카드 · Surface · 여백 | 구성 (위 → 아래) |
|---|---|---|
| Page Header | — | ‘활동 기록’ + ‘지난 활동 기록과 착화감 변화 추이를 확인하세요.’ (간격 16) → 32 → 본문 |
| A. 조회 조건 (12열, 높이 74) | `filter-panel` 패널(흰색, `radius/lg`, 여백 16, `shadow/card`) | 한 줄(간격 24, 가운데 정렬), 라벨 없음: 기간 Option Text 4개(최근 7일 · **최근 30일** · 전체 · 직접 선택, 76, 간격 4) · Select Large ‘신발 전체’ · ‘활동 전체’ · ‘환경 전체’(198 · 198 · 198) · Button Secondary Small ‘필터 초기화’ 98 |
| B. 기간 누적 요약 (12열, 높이 123) | `card/period-summary` · White · 24 | 왼쪽 248 ‘기간 누적 요약’ / 오른쪽 4칸 204: 총 활동 횟수 `24 회` · 총 착용 시간 `38h 20m` · 총 보행 거리 `86.4km` · 불편감 발생률 `37.5%` + ‘24회 중 9회’ |
| C. 활동 유형별 불편감 발생률 (7열 659) | `card/discomfort-by-activity` · **Warm**(이 화면의 핵심) · 16 | 제목 + ‘유형별 기록 중 불편감이 있었던 비율이에요’ → 가로 막대 4줄, 발생률 높은 순(이름 `title/md` + ‘n회 중 k회’ `body/sm`, 5회 미만은 ‘· 표본 적음’ / 트랙 `surface/card/default` 8, 채움 `chart/line/strong` / 값 `num/md` 오른쪽 88) |
| D. 불편감 처음 기록 시점 (5열 467) | `card/first-discomfort-time` · **Cool** · 16 | 제목 + ‘일상 운동화 · 보행 기록 5회’ → 수치 2칸(평균 처음 기록 42분 · 첫 기록 대비 −13분) → 꺾은선(가로 = 실제 날짜 간격, 세로 30–55분, 보조선 `chart/grid/default` α1 — Cool 카드 예외와 같게, 선·점 `chart/line/strong`, 평균 점선 α0.55) → ‘불편감 없음 7회 · 시점 미기록 1회는 제외했어요’ |
| E. 전체 활동 기록 (12열) | `card/activity-records` · White · 24 | 제목 ‘전체 활동 기록’ / 오른쪽 정렬 Select Small ‘최신순’ → 표 머리(날짜 · 시간 · 착용 신발 · 활동 · 환경 · 착용 시간 · 거리 · 불편감 · 상세) → `Activity Row` **5행**(날짜·시간 한 줄, 1행 Selected) → ‘24건 중 1–5 · 최신순’ + 이전/다음 ‘1 / 5’ |
| F. 개별 활동 상세 | 선택 행 아래 펼침 영역(테두리 `border/control/selected` 1px · `radius/md`), 높이 100 | 여백 위아래 16 · 좌우 24, 간격 16. **사실 줄 5칸**(간격 24, 160 × 4 + 나머지): 라벨 `caption/lg` secondary + 값 `body/md-strong` — 활동 시간 08:10 – 09:22 · 처음 불편감 기록 착용 후 35분 · 08:45 · 불편감 부위 앞꿈치 바깥쪽 (발볼) · 감각 강도 (0–10) 3 → 4 → 5 · 활동 전 발 상태(Status Item 2개 가로) → **메모 한 줄**(‘메모’ `caption/lg` + `body/md`). 그래프 없음(로그 42). 행에 이미 있는 신발·시간·거리·환경은 반복하지 않음 |

**데이터 출처 구분:** 간소화하며 출처 칩은 뺌. 측정(시간·거리·환경)은 표 열, 사용자 기록(불편감·강도·메모)은 상세의 ‘불편감 기록’·‘감각 강도 변화’ 묶음으로 구분.

**활동 24건 (최신순, 시안용 예시)** — 날짜 · 시작 · 신발 · 유형 · 분 · km · 환경 · 불편감(처음 기록 분)
12.08 08:10 일상 경사로 72 4.1 아스팔트 발생(35) / 12.07 13:20 슬립온 서 있기 210 0.9 매장 발생 / 12.06 18:40 일상 평지 64 3.9 보도블록 발생(39) / 12.05 07:00 러닝화 평지 48 5.6 트랙 없음 / 12.04 16:30 일상 비포장 70 3.4 흙길 발생(43) / 12.03 08:15 일상 경사로 66 3.8 보도블록 발생(45) / 12.02 19:00 일상 평지 75 4.5 보도블록 발생(48) / 12.01 12:30 슬립온 서 있기 220 0.7 매장 없음 / 11.29 10:00 러닝화 평지 52 6.1 트랙 없음 / 11.28 18:30 일상 평지 78 4.7 보도블록 없음 / 11.27 15:00 일상 비포장 68 3.2 흙길 발생(시점 미기록) / 11.26 08:20 일상 평지 55 3.7 아스팔트 없음 / 11.24 13:00 슬립온 서 있기 240 0.8 매장 발생 / 11.23 09:30 러닝화 평지 45 5.3 트랙 없음 / 11.21 18:00 일상 경사로 60 3.4 아스팔트 없음 / 11.20 12:00 일상 서 있기 230 0.8 사무실 발생 / 11.19 08:10 일상 평지 50 4.0 보도블록 없음 / 11.17 19:10 러닝화 경사로 55 3.9 아스팔트 없음 / 11.16 10:30 러닝화 비포장 62 4.2 잔디 없음 / 11.15 14:00 일상 평지 80 4.8 보도블록 없음 / 11.13 12:00 슬립온 서 있기 210 0.6 매장 없음 / 11.12 08:15 일상 평지 52 3.1 아스팔트 없음 / 11.11 07:10 러닝화 평지 46 5.3 트랙 없음 / 11.10 18:20 일상 평지 92 5.6 보도블록 없음 — 합계 2,300분 · 86.4km · 발생 9회

### 9-5. 설정 (Settings) (297:6004 · 닫힘 301:7297 · 상태 예시 300:6626, 2026-12-08, 로그 44에서 1024로 줄임)

역할: 분석 화면에서 쓰는 데이터가 **어떻게 수집·기록·알림·관리되는지**만 정함. 발 측정값·보유 신발·마모·누적 착용·활동 통계·발 상태 분석은 다시 보여 주지 않음. 배치 유형 I. 상단 바 날짜 이동 없음, 그라디언트 카드 없음. **원칙: 다른 페이지와 같은 1024 높이, 항목명과 현재 값만, 카드 설명 줄 없음(사용자 피드백 — 활동 기록만 길게 허용).** 설정 행 위아래 여백 8.

| 영역 | 카드 · 폭 · 높이 | 구성 |
|---|---|---|
| Page Header | — | ‘설정’ + ‘착화감 분석에 필요한 데이터와 기록 환경을 관리하세요.’ → 32 → 본문(y 215) |
| 1. 데이터 수집 및 연동 (1순위) | 12열 · 191 · 여백 24 | 제목 줄 왼쪽 제목 / 오른쪽 ‘연동 서비스 **미설정**’ · ‘마지막 동기화 없음’ · Button Primary Small ‘연동 서비스 연결하기’ → 2열 목록(각 532, 간격 24, 3행): 이름 88 · Collection Status 140 · 출처 FILL — 걸음 수 연동되지 않음 · 연동 서비스 필요 / 보행 거리·활동 시간 사용자 직접 기록 · 활동 기록 입력 / 활동 유형·보행 환경 사용자 직접 기록 · 활동 기록 선택 / 착용 시간 사용자 직접 기록 · 착용 신발 선택 |
| 2. 착화감 기록 설정 | 7열 659 · 271 · 여백 24 | 기본 기록 방식 Select Small ‘활동 종료 후’ / 기록 항목(‘피로감 · 압박감 · 쓸림은 필수’) Option Text 체감 쿠션 · 불편감 부위 / 불편감 처음 기록 시점 Select Small ‘착용 후 경과 시간’ + Toggle / 활동 후 추가 기록 Option Text 발 상태 · 환경 · 메모 |
| 3. 알림 및 점검 | 5열 467 · 271 · 여백 24 | 착화감 기록 알림 [‘활동 종료 직후’ · On] / 밑창 점검 알림(‘다음 점검 12월 14일’) [1주 · **2주** · 4주 · 직접 · On] / 발 재측정 알림 [‘3개월마다’ 흐림 · Off] / 미완료 기록 알림 [On] — 하위 설정은 같은 줄 오른쪽 |
| 4. 데이터 관리 | 7열 659 · 278 · 여백 16 | 데이터 내보내기 ‘형식 확정 전’ › / 저장된 사진 ‘발 측정 · 신발 · 밑창 점검’ › / 수집 데이터와 권한 ‘확인’ › / 기록 삭제 ‘골라서 삭제’ › / 전체 기록 초기화 Button Secondary Small ‘초기화’(확인 절차 — 상태 예시) |
| 5. 일반 설정 · 계정 | 5열 467 · 278 · 여백 16 | 거리 단위 km · 발 길이 단위 (측정값) mm · 체중 단위 kg · 시간 표시 24시간(모두 Select Small) / 마지막 행 계정 ‘example@email.com’ + Button Secondary Small ‘로그아웃’ |
| 상태 예시 | 별도 프레임 | 연동된 상태(서비스 이름 자리 · 자동 수집 · 마지막 동기화 2026.12.08 09:30 · ‘연결 해제’) / 전체 기록 초기화 확인(삭제 범위 안내 + 취소 · 초기화) / 설정 변경 실패(토글 이전 값 + ‘변경하지 못했어요. 잠시 후 다시 시도해 주세요.’) |

**단순화안 (302:6633, 로그 45, 검토용)** — 모든 설정 행을 한 가지 형식으로: 왼쪽 항목명 `body/md-strong` + 아래 현재 값 `body/sm` secondary(간격 4) / 오른쪽은 **Toggle 또는 `icon/20/chevron-right`(상세 진입) 하나만**. 행 여백 위아래 12. 드롭다운·옵션 버튼은 화면에서 빼고 상세 화면으로 넘김.
| 영역 | 구성 |
|---|---|
| 1. 데이터 수집 및 연동 (12열 · 160) | 제목 + ‘연동 서비스 미설정 · 지금은 직접 기록한 데이터로 분석해요’ / Button Primary Small ‘연동 서비스 연결하기’ → 데이터 6개 한 줄(각 181, 이름 `body/md-strong` + Collection Status). 출처 칸은 뺌 |
| 2. 착화감 기록 설정 (659 · 334) | 기본 기록 방식 ‘활동 종료 후’ › / 기록 항목 ‘피로감 · 압박감 · 쓸림(필수) · 체감 쿠션 · 불편감 부위’ › / 불편감 처음 기록 시점 ‘착용 후 경과 시간으로 기록’ Toggle / 활동 후 추가 기록 ‘발 상태 · 환경 · 메모’ › |
| 3. 알림 및 점검 (467 · 334) | 착화감 기록 알림 ‘활동 종료 직후’ On / 밑창 점검 알림 ‘2주마다 · 다음 점검 12월 14일’ On / 발 재측정 알림 ‘꺼짐’ Off / 미완료 기록 알림 ‘기록이 빠진 활동이 있을 때’ On |
| 4. 데이터 관리 (659 · 246, 여백 16) | 데이터 내보내기 › · 저장된 사진 › · 수집 데이터와 권한 › · 기록 삭제 · 전체 초기화 › (값 없음) |
| 5. 일반 설정 (467 · 246, 여백 16) | 단위 ‘km · mm · kg · 24시간’ › / 계정 ‘example@email.com’ + Button Secondary Small ‘로그아웃’ |

**데이터 연동 구조 (로그 46, 세 프레임 공통)** — 연동 = 휴대폰 건강 데이터 저장소(iPad·iPhone = **Apple 건강**, Android = **Health Connect**)에 한 번 연결해 여러 스마트워치 데이터를 받음. 시안 기본 상태 = Apple 건강 연결됨 · 마지막 동기화 오늘 09:30 · Button Secondary ‘연결 관리’. 언더아머 커넥티드 슈즈(칩)는 2023년 생산 중단 · 2025년 앱 지원 종료라 연동 대상에서 제외(기획 참고만).
| 데이터 | 수집 상태 | 출처 |
|---|---|---|
| 걸음 수 · 보행 거리 | 자동 수집 | Apple 건강 |
| 활동 시간 | 자동 수집 | Apple 건강 · 운동 기록 |
| 활동 유형 | 자동 추정 · 확인 | 운동 기록으로 추정(장시간 서 있기 = 걸음 적고 긴 기록) · 확인 |
| 보행 환경 | 자동 추정 · 확인 | 실내·실외는 경로 기록으로 추정 · 노면은 선택(지난 값 기본) |
| 착용 신발 | 사용자 직접 기록 | 활동 후 확인 · 기본값 제안(예: 달리기 → 러닝화) |
| 착화감(피로감·압박감·쓸림 등) | 사용자 직접 기록 | 착화감 기록 설정 카드 |
→ 사용자가 하는 일 = 신발 확인 · 노면 선택 · 감각 기록.
**화면 표시 (로그 47): 데이터를 수집 경로별 3묶음으로** — 데이터 카드 안 가로 3칸(`surface/panel/default`, `radius/md`, 여백 12, 칸 사이 12), 각 칸 = Collection Status → 묶인 데이터 `body/md-strong` → 어떻게 들어오는지 `body/sm` secondary(간격 8): ① 자동 수집 · ‘걸음 수 · 보행 거리 · 활동 시간’ · ‘Apple 건강 · 스마트워치와 아이폰 기록’ ② 자동 추정 · 확인 · ‘활동 유형 · 실내·실외’ · ‘Apple 건강 운동 기록으로 추정 · 활동 후 확인’ ③ 사용자 직접 기록 · ‘착용 신발 · 노면 · 착화감’ · ‘활동 후 직접 기록 · 지난 값 기본 제안’. 단순화안은 설명 줄 대신 제목 줄 오른쪽에 ‘Apple 건강 연결됨 · 마지막 동기화 오늘 09:30’ + 연결 관리, 설정 행 위아래 여백 8. 단순화안의 착화감 기록 알림 값 ‘활동 종료 직후 · 신발·노면 확인 포함’. 상태 예시 첫 카드는 ‘연동 전 상태’(미설정 · 연동되지 않음 · Button Primary ‘Apple 건강 · Health Connect 연결’)로 바꿈.

기존 기능 연결: 점검 주기 2주 = 나의 신발 ‘14일마다 점검 · 지난 점검 11월 30일 → 다음 점검 12월 14일’ / 재측정 = 나의 발 프로필 ‘다시 측정하기’(마지막 분석 2026.12.05) / 처음 기록 시점·미완료 = 활동 기록 D 카드·Record Status / 기록 항목 = 메인 지표 탭(피로감·압박감·쓸림)·나의 신발 체감 쿠션·활동 기록 불편감 부위 / 단위 = 지금 쓰는 km·mm·kg·24시간. 즉시 적용(토글·단위), 페이지 전체 저장 버튼 없음.

---

## 10. 작업 로그

새 작업을 할 때마다 위 1~9장의 해당 위치(토큰·컴포넌트·화면 표·결정 기록·화면별 구성)를 함께 고치고, 여기에는 날짜별로 무엇을 바꿨는지 짧게 남깁니다. 최신 항목이 위입니다.

### 2026-12-09 — 리뷰어 피드백 · 제목 옆 채움 · 칩 Glass (요약)
- 리뷰어(DEEMO Design Lab) 코멘트 검토 → 빨간 박스 안 사용자 복사본에서 제목 옆 채움 시안(나의 신발 A·B, 설정 카드/기기 알약 A~H) → 나의 신발 A, 설정 a(기기 알약 398×40) 선택
- 착화감: 활동 유형 선택지 높이 42 → 56, 패널+카드 y96 h685, 관찰 방향 다중 선택 드롭다운, 활동 유형 아이콘(Option Type=Icon + icon/20/walk·run·stand), 필터 초기화 아래 유지, 패널 간격 20
- 나의 신발: 신발 사진 3장(ASICS GEL-KAYANO 14, UGG Tasman — 예시 데이터), 쿠션 카드 반원 눈금 게이지, 신발 탭 시안(359:11595, 종류 · 브랜드)
- 나의 발 프로필: AI 카드 5열 Cool + 추천 신발 조건 3열, Meta Chip Source on Gradient, 편하게 신었던 조건 카드 시안 4종(선택 대기)
- 활동 기록 시안 D + 상세 드로어 상태(365:11819), 타임라인 → `Activity Timeline Item` 컴포넌트, 배지 → Tag Glass Alert/Muted
- 설정 a: 카드 여백 24, 행 36, 초기화·로그아웃 행 카드 하단 고정
- 변수 `border/divider/on-cool` 추가, Cool 카드 구분선 18곳 재연결
- 칩 Glass 변형 등록(Option · Chip · Meta Chip · Tag), Components 프레임 겹침 정리(Chip/Tag, Select/Legend, Option/Stat)
- 칩 C 복사본 2장 Glass 인스턴스 교체, 검증: 메인 B 4 · 착화감 12 · 나의 신발 탭 4 · 활동 D 14 · 드로어 16 · 설정 a 9 · C 착화감 12 · C 나의 신발 4 = Glass 인스턴스 75개, Default 0, 분리된 칩 프레임 0
- 신발 탭 Glass 시도 → 사용자 지시로 밑줄형 복원, 사용자가 탭 4개로 직접 수정, 많을 때 시안 보드 391:14007
- Shoe Tab 세트 밑줄형으로 다시 만듦(사용자 선택). 최종 점검: 빨간 박스 7장 칩 Glass 확인, 발 프로필 칩 2개 Glass로 교체, 활동 기록 D·드로어·Activity Timeline Item 글자 14개 스타일 연결(7-4 #20 남음)
- 03 시안 A 확정 / 05 통일안 모달 945로 좁힘 (7-5 #15)
- 01 A안 확정 → 원본·440 복사본 드로어 교체 / 02 AI 자동 입력 · 정보 못 찾음 두 상태 / 03 사진 영역 시안 A·B + 쿠션 슬라이더 / 새 아이콘 icon/20/camera (7-5 #15)
- 부가 페이지 6종 제작(7-5 #15): 착화감 기록 드로어, 신발 추가하기, 밑창 점검 기록, 이전 점검 비교, 발 다시 측정하기 2단계, 활동별 상세 분석
- 주의: `resetOverrides()`는 크기 설정도 지움 → 기준 인스턴스에서 크기를 다시 맞춰야 함
- 주의(실측): 카드 슬롯 안 노드를 숨기면 지워짐 / 슬롯 안 인스턴스는 `getMainComponentAsync`로만 메인을 읽을 수 있음 / 복제한 변형은 TEXT 속성 연결이 풀림 → 다시 연결 / 스크린샷은 paint 투명도를 표시하지 않음

### 2026-12-08 (52) — 활동 기록 채택안 시작 (중단) + MD 확인
- 사용자 요청: 교수님 시안 중 정보 전달이 가장 확실하고 깔끔한 것을 채택해 작업 → **시안 C(카드 목록 + 상세)** 선택(목록 탐색 + 상세 + 처음 기록 시점 차트가 한 화면, 결론은 인사이트 띠). 시안 B는 가장 깔끔하지만 상세·차트가 안 보이고 하단이 빔
- 시안 B · C · D 점검: 스타일 없는 글자 12 · 49 · 53, 변수 없는 색 11 · 60 · 64, 시안 C는 헤더 y 25 · 본문 1075로 1024를 넘음, 카드가 Card 인스턴스 아님, 목록 줄이 컴포넌트 아님
- 새 컴포넌트 **Activity Item**(325:8940, Components 섹션 x 40 y 4600) 생성
- 채택안 프레임 첫 단계 스크립트가 오류로 되돌려져 **프레임은 아직 없음** — 계획은 7-2 #19
- 크레딧 부족으로 여기서 멈춤

### 2026-12-08 (51) — 활동 기록 서브 톤다운 시도 (322:8582, 검토용)
- 사용자 선택: 강조 방식 ‘페이지마다 맞게’, 대상 ‘활동 기록을 간단히 시도’
- 280:5009를 복사(교수님 시안 아래 x 13460, y 4490) → 활동 유형별 불편감 발생률(핵심, 7열) Warm → **Cool**(이 화면의 유일한 그라디언트), 불편감 처음 기록 시점(5열) Cool → **White**. 나머지·크기·내용 그대로
- 이유: 활동 기록은 시각화 카드가 핵심이라 블루 카드 하나로 강조, 주황 그라디언트는 메인 전용으로 남김

### 2026-12-08 (50) — 서브 페이지 그라디언트 방향 결정 (문서만)
- 빨간 틀(258:11103) 아래 교수님 예시 시안 확인 → 7-2 #18에 목록·특징 기록
- 결정 7-1 #25: 서브 페이지는 강조를 줄이고(흰 카드 기본), 그라디언트는 블루만 또는 채도 낮은 띠 한 곳. Figma는 아직 변경 없음(7-2 #17)

### 2026-12-08 (49) — MD 검토 · Figma 대조
- 문서에 적힌 노드 ID 82개를 Figma와 대조: 없는 ID 8개는 모두 ‘삭제됨’으로 기록된 프레임(문제 없음)
- 사용자가 Page 4를 다시 정리해 위치가 모두 바뀜 → 「6. 최종 화면」 표를 현재 위치로 새로 씀(최종 줄 y −1158, 메인 8920 → 설정 단순화안 17976)
- 문서에 없던 것 추가: 사본 `289:6041`(핵심 11 아래), 메모 `291:11943`(7-2 #16), 큰 틀 `Rectangle 45`
- 대화로만 정해졌던 결정을 7-1에 명시: #21 페이지 높이(활동 기록만 길게), #22 내용 최소화 원칙, #23 Warm 넓은 쪽, #24 데이터 연동
- 7-2 #5(열림·닫힘 두 버전) 현황 갱신, 머리말 상태 줄 갱신
- DESIGN-VALUES.md 13·14장 위치값을 현재 위치로 고침

### 2026-12-08 (48) — 나의 신발 수정본 (306:6756 · 비교 상태 309:7020)
- 요청서(나의 신발 페이지 수정)에 따라 열림 버전 264:4815를 복사해 바로 아래에 작업 — 원본 수정 없음. 배치·카드 크기 그대로
- 보유 신발: 모델명 먼저(Nike Air Max 1 Ultra Moire, 임시) + 유형·사이즈 + 특성 3줄
- ‘신발 손상 상태’ → **‘밑창 마모 기록’**: 사진 기반 추정 표시, 왼쪽/오른쪽, 이전 점검 비교 버튼, 회백색 3D 밑창 전체(잘림 없음, 비율 유지), 마모 3단계 강도(투명도 1 · 0.7 · 0.4, 밑창 모양 마스크), 높음 부위 점선, 오른쪽 라벨 + 리드선, ‘이전 → 최근’ 변화. 부위 탭(Tab Small) 삭제(라벨이 대신함)
- 비교 상태 프레임: 이전·최근 밑창 같은 크기·방향 나란히
- 체감 쿠션: −18% → **−1.6점**, 막대 비교 → 기록 월 추이 꺾은선, 최초 8.9 · 최근 7.3, 기준 줄, 판단 문구 Tag 삭제, Warm 위 작은 글자 `text/primary`
- 누적 착용: ‘누적 이동 거리’ → ‘누적 보행 거리’, 평균 라벨 ‘1회 평균 …’, 칩 ‘2026.03.02부터 누적’
- 활동 비중: 이동 117h → 전체 착용 486h 기준 4칸(색은 기존 파랑 계열 변수만)
- 다음 점검: 점검 기준(최근 점검 후 14일 · 직접 설정) + 주기 변경 › + 점검 기록하기 버튼 + 점검 항목
- 계산 확인: 486 ÷ 128 = 3.8h, 612 ÷ 128 = 4.8km, 98 + 19 + 150 + 219 = 486, 8.9 − 7.3 = 1.6
- 새 컴포넌트 없음(Option Text · Button · Meta Chip · Stat · Card 재사용). 검수: 스타일 없는 글자 0, 변수 없는 단색 0(사진·마모 그림 제외), 정수 아닌 위치·폭 0. 확인 필요는 7-4 #16

### 2026-12-08 (47) — 설정 데이터를 수집 경로별로 묶음 (297:6004 · 301:7297 · 302:6633)
- 사용자 피드백: 자동 수집이 무엇을 통해 되는지 적고, 수집 매체가 같으면 묶기
- 데이터 6줄(이름 · 상태 · 출처) → **3묶음**(자동 수집 / 자동 추정 · 확인 / 사용자 직접 기록), 각 묶음에 ‘무엇을 통해’ 한 줄. 노면 · 착화감도 직접 기록 묶음에 함께 표시
- 데이터 카드 높이 변화는 가운데 행(기록 설정 · 알림)이 흡수 → 세 프레임 모두 본문 아래 끝 975
- 단순화안: 카드가 커져 가운데 행이 넘침(필요 330 > 286) → 설명 줄을 제목 줄 오른쪽 한 줄로, 설정 행 여백 12 → 8로 해결
- 검수: 스타일 없는 글자 0, 변수 없는 단색 0, 정수 아닌 위치·폭 0, 카드 넘침 0

### 2026-12-08 (46) — 설정 데이터 연동 구조 변경 (297:6004 · 301:7297 · 302:6633 · 상태 예시 300:6626)
- 사용자 기획: 언더아머 러닝 칩은 서비스 종료 → 스마트워치 데이터로 직접 입력 최소화
- 연동 대상 = Apple 건강(iOS) · Health Connect(Android). 세 프레임 데이터 수집 카드: ‘미설정’ → **Apple 건강 연결됨 · 오늘 09:30**, 버튼 Primary ‘연동 서비스 연결하기’ → Secondary ‘연결 관리’
- 데이터 6개 상태: 걸음 수·보행 거리·활동 시간 = 자동 수집 / 활동 유형·보행 환경 = **자동 추정 · 확인**(신규 변형) / 착용 시간 → **착용 신발** = 사용자 직접 기록(기본값 제안)
- `Collection Status`에 `Status=Estimated` 추가(테두리 점)
- 단순화안: 설명 문장 ‘Apple 건강 연결됨 · 마지막 동기화 오늘 09:30 · 감각과 신발만 직접 기록해요’, 착화감 기록 알림 값에 ‘신발·노면 확인 포함’
- 상태 예시 첫 카드 ‘연동됨’ → **‘연동 전 상태’**(기본 화면이 연동됨이 되어서)
- 높이 변화 없음(세 프레임 모두 본문 아래 끝 975)

### 2026-12-08 (45) — 설정 단순화안 (302:6633, 검토용)
- 사용자 요청: 설정 내용이 많음 → 프레임을 복사해 더 단순하게(원본 297:6004는 그대로)
- 모든 행을 ‘항목명 + 아래 현재 값 / 오른쪽 토글 또는 › 하나’로 통일. 드롭다운·옵션 버튼·설명 문장은 화면에서 빼고 상세(›)로 넘김
- 데이터 수집: 2열 × 3행 목록(출처 포함) → 데이터 6개 한 줄(이름 + 수집 상태), 상태는 제목 아래 한 문장
- 일반 설정: 단위 4행 → ‘단위’ 1행(km · mm · kg · 24시간 ›)
- 1024 유지(본문 975), 아래 행 여백 16, 남는 4는 가운데 행. 검수 0건. 닫힘 버전은 채택 후 만들 예정

### 2026-12-08 (44) — 설정 페이지 1024 높이로 줄임 (297:6004, 닫힘 301:7297)
- 사용자 피드백: 설정은 길 필요 없음 → 활동 기록만 길게 두고 설정은 다른 페이지와 같은 1024
- 1505 → **1024**(본문 아래 끝 975): 카드 설명 줄 모두 삭제 / 데이터 수집: 왼쪽 연동 상자 → 제목 줄 오른쪽 한 줄, 데이터 표 6행 → 2열 × 3행, 표 머리 삭제 / 기록 설정: 필수·선택 항목 2행 → 1행(‘피로감 · 압박감 · 쓸림은 필수’), 기본 기록 방식 Select Large → Small / 알림: 하위 설정을 아래 줄 → 같은 줄 오른쪽, 연결 안내 문장 → ‘다음 점검 12월 14일’ / 데이터 관리: 항목 설명 삭제, 초기화 상자 → 마지막 행 / 계정 카드 → 일반 설정 마지막 행 / 설정 행 위아래 여백 12 → 8
- 같은 행 카드 높이 맞춤, 아래 행은 여백 16(내용 많음), 남는 10은 기록·알림 행에
- 닫힘 버전 다시 만듦(299:6494 삭제 → 301:7297). 상태 예시(300:6626)는 그대로
- 검수: 스타일 없는 글자 0, 변수 없는 단색 0, 정수 아닌 위치·폭 0

### 2026-12-08 (43) — 설정(Settings) 페이지 신규 (297:6004 · 닫힘 301:7297 · 상태 예시 300:6626)
- 요청서(설정 페이지 제작)에 따라 작업 전 DESIGN.md·DESIGN-VALUES.md를 끝까지 읽음(로그 38 약속)
- 활동 기록 열림(280:5009)을 복제해 Menubar `Active=Settings`, 본문만 새로 — 원본·다른 페이지 수정 없음. 위치 Foot Profile 오른쪽(x −3330), 닫힘은 아래, 상태 예시는 오른쪽
- 구성·연결은 「9-5」, 배치 유형 I, 2-2 ‘설정 행’ 패턴 추가
- **새 컴포넌트 2개**: `Toggle`(켜기·끄기 + 비활성, 이전엔 없음), `Collection Status`(자동 수집 · 사용자 직접 기록 · 연동되지 않음 · 수집하지 않음 — Record Status는 불편감 상태라 의미가 달라 따로 만듦)
- 재사용: Menubar, Card White, Button Primary·Secondary Small, Select Large·Small, Option Text, icon/20/chevron-right
- 넣지 않은 것: 언어 설정(다국어 계획 없음), 서비스 로고·연동됨 표시(서비스 미정), 용량 수치·그래프, 마케팅 알림, 테마·다크모드, 발·신발 정보 재노출
- 검수: 스타일 없는 글자 0, 변수 없는 단색 0, 정수 아닌 위치·폭 0. 확인 필요는 7-4 #15

### 2026-12-08 (42) — 전체 활동 기록 단순화 (280:5009, 닫힘 295:6098)
- 사용자 피드백: 전체 활동 기록을 더 단순하게
- 표 열 8개 → **6개**: ‘활동 유형’ + ‘환경 · 노면’ → ‘활동 · 환경’(유형 옆에 작게 환경), ‘착용 시간’ + ‘보행 거리’ → ‘착용 시간 · 거리’. `Activity Row` 컴포넌트에서 칸을 합침(글자 속성은 그대로)
- 상세: 사실 4칸 + 구분선 + 그래프·메모 → **사실 5칸 한 줄 + 메모 한 줄**. 감각 강도 그래프는 ‘3 → 4 → 5’ 글자로 바꿈. 상세 238 → 100
- 카드 644 → 506, 페이지 1463 → **1325**. 닫힘 버전 다시 만듦(295:6098)

### 2026-12-08 (41) — 활동 기록 열림 버전 확인 + 정렬 드롭다운 글자
- 열림(280:5009)·닫힘(293:6152) 모두 로그 38~40 변경이 들어가 있음을 확인(사용자가 두 프레임을 x −6314로 옮김)
- 정렬 드롭다운이 ‘일상 운동화’로 보이던 문제: Select Small 글자가 Value 속성에 연결 안 됨(7-4 #14) → 두 프레임 모두 글자를 ‘최신순’으로 직접 지정

### 2026-12-08 (40) — 전체 활동 기록 정리 + 행 간격 줄임 (280:5009, 닫힘 293:6152)
- 사용자 피드백: 표 안 내용을 정리할 필요, 아래 행 간격이 너무 넓음 / 활동 기록은 스크롤 페이지로 길게 유지(1024에 맞추지 않음)
- `Activity Row`: 위아래 여백 12 → 8, 칸 높이를 내용에 맞춤 → 행 56 → **48**, 구분선 레이아웃 제외. 열 폭 줄임(신발 200 → 180, 유형 150 → 140, 시간·거리 110 → 96, 환경 FILL → 160, 불편감 140 → 120) + 남는 폭은 상세 칸(FILL)으로 → 열끼리 가까워짐. 표 머리도 같은 폭
- 상세: 라벨-값 목록 + 그래프 2칸 → **사실 줄 4칸(같은 형식) + 구분선 + 그래프 · 메모 반반**으로 정리
- 카드 684 → 644, 페이지 1503 → **1463**. 닫힘 버전 다시 만듦(293:6152)

### 2026-12-08 (39) — 전체 활동 기록 표 줄임 (280:5009, 닫힘 292:6212)
- 사용자 피드백: 표가 너무 김
- 한 화면 8행 → **5행**(최신 5건), 페이지 표시 ‘24건 중 1–5’ · ‘1 / 5’
- `Activity Row` 날짜 칸: 날짜와 시간을 위아래 → **한 줄**(‘12.08 화  08:10’, 간격 8)
- 상세의 감각 강도 그래프 높이 112 → 80
- 카드 높이 884 → 684, 페이지 높이 1703 → **1503**. 닫힘 버전은 290:6288을 지우고 다시 만듦(292:6212)

### 2026-12-08 (38) — 활동 기록 간소화 + Warm/Cool 바로잡음 (280:5009, 닫힘 290:6288)
- 사용자 피드백: ① 중요한 카드가 주황(Warm)이고 더 넓어야 하는데 반대로 됨 ② 글·내용이 너무 많아 부담
- C(7열) Cool → **Warm**, D(5열) Warm → **Cool**(D 보조선은 Cool 카드처럼 `chart/grid/default` α1). 규칙 4에 ‘같은 행이면 Warm이 넓은 쪽’ 추가
- 뺀 것: 조회 조건 제목·적용 안내 문장·항목 라벨(한 줄로, 142 → 74) / 요약 설명·기간 칩 / C 열 머리·전체 합계 줄(요약과 중복)·출처 칩·주의 문장 / D 비교 조건 두 줄·출처 칩·‘비교 기록 5회’ 칸·안내 두 줄 → 한 줄 / 표 상태별 건수·설명 줄·‘시작’ 글자(`Activity Row` Time 기본값 ‘08:10’) / 상세의 활동 정보 칸(행과 중복)·기록 방식·점수 설명·출처 칩 → 2칸
- 높이 1982 → 1703. 닫힘 버전은 287:8828을 지우고 간소화본에서 다시 만듦(290:6288)
- 검수: 스타일 없는 글자 0, 변수 없는 단색 0, 정수 아닌 위치·폭 0
- MD 읽기: 37 작업 때 DESIGN.md가 한 번에 읽는 크기를 넘어 나눠 읽었고, 작업 로그(520줄 이후)와 DESIGN-VALUES.md는 읽지 않았음 → 새 화면 작업 전에는 두 파일을 끝까지 나눠 읽기

### 2026-12-08 (37) — 활동 기록(Activity History) 페이지 신규 (280:5009 · 닫힘 287:8828)
- 요청서(활동 기록 페이지 디자인 확장)에 따라 메인 B안(216:4223)을 복제해 제작 — 원본·다른 페이지는 수정하지 않음. 위치 x −4833(Foot Profile 오른쪽), 닫힘 버전은 그 아래
- Menubar `Active=Activity Log`, 상단 바 날짜 이동 삭제(알림·프로필 유지, 오른쪽 끝 1408), Page Header 간격 16, 본문 시작 215(헤더 아래 + 32)
- 영역 A~F 구성과 값은 「9-4」, 배치 유형 H 추가(규칙 3)
- **새 컴포넌트 2개**: `Record Status`(발생·없음·미기록), `Activity Row`(Default·Selected, 글자 속성 7개) — 7-2 #1 목록 행 해결
- 재사용: Menubar, Card(White·Cool·Warm), Button Secondary Small, Option Text, Select Large·Small, Stat Large, Meta Chip(Source·Period), Status Item, Icon Button, icon/20/shoes·chevron-down·chevron-left·right, 텍스트 스타일·변수(검수: 스타일 없는 글자 0, 변수 없는 단색 0, 정수 아닌 위치·폭 0)
- 반응형: 통계 행 Wrap(좁아지면 D가 아래로), Activity Row의 환경·노면 열 FILL. 닫힘 버전 = 112 ~ 1408, C 752 · D 534, 조건 칸 316 + 292 × 3, 상세 3칸 384
- 문서와 시안이 다른 곳·판단한 곳은 7-4 #10~13과 아래 ‘판단 기록’
- 판단 기록: ① 날짜 이동 삭제(조회 기간과 중복) ② 기본 기간 ‘최근 30일’, 신발 ‘전체’ ③ D의 ‘같은 조건’ = 같은 신발 + 보행 활동 3종 묶음(요청 예시 5건이 한 유형의 발생 횟수 2~3회를 넘어서) ④ 표본 적음 기준 5회 미만 ⑤ 미기록 기록은 이번 기간 0건(요청서: 24회 모두 유효) — 상태 건수에 0건으로 표시 ⑥ 시간 표기 ‘38h 20m’(규칙 7, 요청서는 ‘38시간 20분’) ⑦ 상세는 모달 대신 펼침 영역(서비스에 모달 패턴 없음, My Shoes 부위 선택 → 확대 보기와 같은 흐름) ⑧ 발 시각화는 상세에서도 쓰지 않고 Status Item으로 대체 ⑨ 한 페이지 8행, 정렬은 Select Small

### 2026-12-08 (36) — 마모 번짐 흐림 값은 사용자가 직접 설정 (264:4815)
- 레이어 흐림(Layer blur)은 사용자가 임의로 추가·조정한 값: glow 14.7, core 24.7 → 이 값을 기준으로 유지(Claude가 바꾸지 않음)
- (35)에 적었던 흐림 12/8은 이 값으로 대체됨

### 2026-12-08 (35) — 마모 번짐 색 자연스럽게 + 변수 연결 (264:4815)
- glow: `chart/heat/level3` α0.8@0 → level3 α0.6@30% → `level2` α0.35@60% → `level1` α0.12@85% → level1 α0@100%, 레이어 흐림 12, 레이어 투명도 1
- core: `chart/heat/level4` α0.6@0 → level4 α0.4@35% → `level3` α0.18@70% → level3 α0@100%, 레이어 흐림 8
- 이전의 고정 색(#EB7750·#FFAA56·#FFC477, 변수 미연결) 대체. 메인 발 히트맵(Group 150)은 아직 고정 색

### 2026-12-08 (34) — 마모 번짐 모양 조정 + 부위 탭 번호 삭제 (264:4815)
- 번짐을 둥근 원 → 뒤꿈치 바깥 테두리를 따라 길쭉한 타원으로: glow 150 × 96, core 96 × 54, 둘 다 58° 회전, 중심 (218, 208) / (224, 210) (wear-detail 기준). 밑창 마스크는 그대로
- 마모 부위 탭(Tab Pill Small) 라벨의 앞 번호 삭제: ‘1 뒤꿈치 바깥쪽 / 2 앞꿈치 안쪽 / 3 엄지 끝’ → ‘뒤꿈치 바깥쪽 / 앞꿈치 안쪽 / 엄지 끝’. 한 줄 탭이라 세 개 모두 맞춤. 폭은 내용 맞춤(HUG)이라 110/100/79 → 100/89/69
- 닫힘 버전(130:2523)은 아직 미반영

### 2026-12-08 (33) — My Shoes 열린 버전 마모 표시를 히트맵 그라디언트로 (264:4815)
- 사용자가 `신발 손상 상태` 그림을 실제 밑창 사진(‘나이키풍 에어맥스 밑창 디테일 1’, 198 × 232)으로 교체한 뒤 요청
- 점선 원 `marker/뒤꿈치 바깥쪽` 삭제 → 그룹 `wear-heat/뒤꿈치 바깥쪽`: 맨 아래 밑창 사진 복제본(알파 마스크) + 바깥 번짐 `wear-heat/glow` 124 × 112 + 안쪽 중심 `wear-heat/core` 78 × 70. 색 단계는 메인 발 히트맵(Group 150)과 같음. 중심은 이전 점선 원 중심(wear-detail 기준 207.5, 191)
- 라벨 ‘뒤꿈치 바깥쪽 · 마모 높음’은 그대로(맨 위)
- 닫힘 버전(130:2523)은 아직 이전 일러스트 + 점선 원 — 같은 사진·표시로 맞출지 미정
- 2-2 ‘사진·도식 위 표시’ 패턴을 그라디언트 방식으로 갱신

### 2026-12-08 (32) — 카드 밑줄 탭 글자 크기 원래대로(13)
- 로그 30에서 Underline Medium을 16(`title/md`/`body/lg`)으로 만들어 원래 카드 필터 탭(13)보다 커짐 → 원래 크기로: 선택 **`body/sm-medium`**, 기본 **`body/sm`**(색 투명도 0.4 유지). 탭 34 × 20, 탭 사이 16 그대로
- 핵심 11 수정본 ‘착용 조건별 감각 비교’ 신발별·지면별·착지별에 바로 반영(이 변형을 쓰는 곳은 여기뿐)

### 2026-12-08 (31) — 핵심 11 수정본 카드 헤더 설명 줄 통일
- ‘시간별 감각 변화’ 설명 ‘오래 신으면 피로감이 빨리 쌓여요’ `body/sm-medium` → **`body/md`** `text/primary/default`(7-1 #19). 폭 184, 카드 안 여유 4
- 같은 카드의 지표 드롭다운은 규칙 확인 완료: Select Small 인스턴스, `icon/16/chevron-down`, 제목 줄 오른쪽(제목과 31), 폭 70, 스타일·색 덮어쓰기 없음
- 이로써 최종 4장의 카드 헤더 설명 줄이 모두 `body/md`로 통일(로그 26의 핵심 11 지적 해소)

### 2026-12-08 (30) — 카드용 작은 밑줄 탭 (Underline Size=Medium)
- 카드 안에서 Large(22) 밑줄 탭이 카드 제목(22)과 같은 크기라 커 보임 → Tab `Size=Medium, Style=Underline` 추가(선택 `title/md` 16 + 밑줄 2px, 기본 `body/lg` 16 색 투명도 0.4, 글자 ↔ 밑줄 4, 높이 23). 글자 조합은 기존 Pill Large와 같아 새 텍스트 스타일 없음
- 핵심 11 수정본 ‘착용 조건별 감각 비교’ 탭 3개를 Medium으로 교체, 탭 사이 20 → 16(`space/4`). 위계: 카드 제목 22 > 탭 16 > 본문 14
- 메인 B안 페이지 지표 탭은 Large 그대로

### 2026-12-08 (29) — 밑줄형 지표 탭 컴포넌트화 + B안·핵심 11 적용
- **Tab에 `Style` 속성 추가**: 기존 6개 = `Style=Pill`, 신규 `Size=Large, Style=Underline` 기본(268:5064)·선택(268:5066)
- 교수님 B안 디자인을 규칙대로 정리: 흐림 0.4를 레이어 투명도 → 글자 **색 투명도**(1-2 ‘paint 투명도’ 규칙), 탭 사이 20을 `space/5`에 연결, 숨겨진 채우기·테두리 잔여물 제거, 글자 ↔ 밑줄 4(`space/1`, 교수님 시안 약 4.5), 선택 밑줄 테두리를 레이아웃에서 제외해 두 상태 높이 30으로 같게
- **메인 B안(216:4223)**: 지표 탭 프레임 3개 → Tab Underline 인스턴스(피로감 선택 · 압박감 · 쓸림). 탭 높이 35 → 30으로 제목 영역 아래 끝 263 → 258 → ‘오늘의 착화감’ 295 → **290**(Page Header ↔ 본문 32 유지)
- **핵심 11 수정본(246:4402)**: ‘착용 조건별 감각 비교’ 카드 필터 탭 Pill Medium 3개 → Tab Underline 인스턴스(신발별 선택 · 지면별 · 착지별), 간격 8 → 20. 카드 높이 변경 없이 들어감(아래 여유 5)

### 2026-12-08 (28) — My Shoes 열린 사이드바 버전 (264:4815)
- 130:2523을 복사해 바로 아래(y 2559)에 배치, Menubar `Size=Expanded`(Active=My Shoes)
- 열림 12열(272~1408, 열 85.5) 정수 배치: 보유 신발 4 + 4 + 4 = **372 × 3** / 본문 왼쪽 4열 **372**(신발 손상 상태) + 오른쪽 8열 **754** — 위 5 + 3 = **467 + 277**(체감 쿠션 변화 · 누적 착용), 아래 4 + 4 = **372 + 372**(활동 비중 · 다음 점검). 높이·세로 위치는 닫힘 버전과 같음
- 안쪽 맞춤: 마모 일러스트 0.85배(357.7 → 304) + 점선 원 117×111 → 99×94·라벨을 같은 비율 위치로 / 체감 쿠션 막대 9.0 → 377, 7.4 → 310(트랙 419) / 걷기·달리기 비율 막대 282 + 54(84 : 16, 트랙 340)
- 점검: 스타일 없는 텍스트 0, 변수 없는 색 0, 토큰 밖 간격 0, 소수 위치·폭 0, 아이콘 크기 0, 카드 넘침 0

### 2026-12-08 (27) — 메인 B안 규칙 맞춤 + 컴포넌트 추가 (216:4223)
- **Stat → 변형 세트**(262:4799): `Size=Default`(기존) · `Size=Large`(라벨 `body/md`, 간격 8) · `Size=Large, Emphasis=On`(라벨 `body/md-strong`, 값 `text/accent/default`). 기존 Stat 인스턴스 연결 유지(속성 이름이 `Label#262:0`·`Value#262:1`로 바뀜)
- **Chip `Surface` 속성 추가**: `Surface=Gradient` 기본(흰색) · 선택(`surface/chip/strong` + `text/inverse/default`). 복제 때 빠진 Label 연결 복구
- B안 적용: 오늘의 활동 Stat 4개 덮어쓰기 제거 → Stat Large(‘서 있는 시간’만 Emphasis=On), 첫 칸 폭 120(인사이트와 같은 열) / 오늘의 인사이트 수치 2개(일반 프레임) → Stat Large 인스턴스(120 · 52) / 활동 타임라인 칩 4개 → `Surface=Gradient`(덮어쓰기 제거) / 분리돼 있던 ‘오늘의 활동’ 카드 → Card(White) 인스턴스(263:4793, 271×313, 여백 16) / 간격 인사이트 제목 영역 ↔ 수치 36 → **40**(`space/10`), 오늘의 활동 헤더 ↔ 수치 22 → **24**(`space/6`)
- 재점검: 스타일 없는 텍스트 0, 변수 없는 색 0, 토큰 밖 간격·여백 0, 소수 0, 분리된 카드 0, 스타일·색 덮어쓰기 0(남은 덮어쓰기는 Stat 칸 폭 고정뿐)

### 2026-12-08 (26) — 최종 4장 점검 (216:4223 · 246:4402 · 130:2523 · 137:2682)
- 공통 이상 없음: 스타일 없는 텍스트 0, 변수 없는 색(그림 제외) 0, 아이콘 크기 0, 카드 넘침 0, 상단 바 위 32 · 오른쪽 끝 1408(4장), Page Header 위 96 · 본문 첫 요소까지 32(4장), 그라디언트 카드 Warm·Cool 각 1장 이하(4장), Menubar Active 화면과 일치(4장)
- **메인 B안(216:4223)**: 토큰 밖 간격 4곳(인사이트 제목 영역 ↔ 수치 36, Stat 라벨 ↔ 값 6 × 2, 오늘의 활동 헤더 ↔ 수치 22 — 7-4 #4) / ‘오늘의 활동’ 카드가 Card 인스턴스가 아닌 분리 프레임(7-4 #8) / 활동 타임라인 칩 색 덮어쓰기(7-4 #3)
- **핵심 11 수정본(246:4402)**: ‘시간별 감각 변화’ 설명 줄이 `body/sm-medium` → 7-1 #19(카드 헤더 설명 `body/md`)와 다름(이 프레임은 통일 작업 전 교수님 사본에서 복사돼 빠짐) / 제목 아래 프로필 요약 줄은 교수님 코멘트상 삭제 후보(현재 `body/md`로 연결)
- **My Shoes(130:2523)**: 위반 없음. Tag ‘쿠션 상태 · 보통’ 모서리가 Tag 컴포넌트 변경으로 `radius/sm`(로그 17) — 유지 여부 미정
- **Foot Profile(137:2682)**: 위반 없음. 사진 위 발볼 측정 가이드 끝선(1.5 폭, x 284 · 472.5)은 사진·도식 위 표시 패턴의 선 두께라 정수 규칙 예외 / 페이지 보조 문구 ‘…프로필에 저장하세요’가 저장 버튼 제거(7-1 #15)와 맞지 않음
- 화면 간: 사이드바가 메인·핵심은 열림(Expanded), My Shoes·Foot Profile은 닫힘(Collapsed)으로 섞여 있음 — 규칙 9(열림·닫힘 두 버전)상 각 화면의 다른 버전이 없음

### 2026-12-08 (25) — 착지 유형 추천 문구 (246:4402)
- 착지 유형 선택지 아래(같은 항목 안, 간격 8)에 `landing-tip`(257:4793): ‘아치가 낮아 **발 중앙 착지**를 추천해요’ — 카드 설명 문단 규칙(`body/sm-relaxed` + 강조 `body/sm-relaxed-strong`, `text/primary/default`), 폭 FILL 245, 한 줄 21
- 근거: 예시 데이터의 발 특성(아치 낮음). 선택 상태(뒤꿈치)는 그대로 — ‘현재 선택 vs 추천’ 흐름
- 패널 빈 공간 해결: 내용 아래 끝 522 → 551(안쪽 553). 패널 항목 간격·Option 컴포넌트는 바꾸지 않음
- 2-2 Field 패턴에 ‘선택지 아래 한 줄 추천 문구’ 허용 추가

### 2026-12-08 (24) — 착용 조건별 감각 비교 선 되돌림
- 사용자 지시: 착용 조건별 감각 비교 그래프 선을 어둡게 바꾸지 말고 흰색 유지 → 246:4402의 격자선 19개 `chart/guide/default` α0.24 → **`chart/grid/default` α1**(원래 값)로 복구. 1-2 투명도 규칙에 예외로 명시
- 시간별 감각 변화(Warm) 보조선은 `chart/guide/default` α0.24 그대로

### 2026-12-08 (23) — 246:4402 패널 설명 삭제, 관찰 방향 Option, 12열 그리드(6 + 3 + 3)
- 패널 설명 ‘아스팔트에선 뒤꿈치 충격이 커요’ 삭제(사용자 요청)
- 관찰 방향: Tab Small(알약형) 2개 → **Option Text**(각진 `radius/sm`, 높이 28) ‘문제 지점’(선택) · ‘전체’ — 패널 안 선택지 모양 통일
- **12열 그리드(열림, 열 85.5)**: 일러스트 영역 6열 272~835 · Control Panel 3열 **845~1122(277)** · 카드 열 3열 **1132~1408(276)**, 사이 간격 10. 패널 280 → 277, 카드 291 → 276. 일러스트(534)는 크기 그대로
- 패널 선택지 줄 재맞춤(안쪽 245): 관찰 방향 120 · 121 / 활동·지면·착지 79 × 3(지면 썸네일 칸 79 × 79). 내용 아래 끝 522 / 안쪽 553
- 카드 좁아짐 대응: 착용 조건별 감각 비교 카드 필터 탭 사이 12 → **8**(`space/2`)로 3개(76 × 3)가 안쪽 244에 맞음. 그래프 폭 244, 그래프 안 라벨 12개 한 줄 자동 폭으로 복구(좁힐 때 줄바꿈 생김)
- 발 일러스트 숫자: `num/hero`(64)는 등록된 숫자 스타일이고 1-4에서 ‘일러스트 수치’ 단계로 정의 → 규칙에 맞아 그대로 둠(메인과 맞추려면 `num/lg`)
- 검토만(미적용, 사용자 확인 대기): 활동 유형 Option Radio 원 ↔ 글자 4 → 8(높이 42 → 46), 지면 유형 Option Thumbnail 일러스트 ↔ 글자 4 → 8(79 → 83) — 토큰 값이라 규칙에 맞음. 단 컴포넌트에서 바꾸면 Option Radio를 쓰는 다른 화면(핵심 원본 2장·사본)도 함께 바뀜
- 재점검: 스타일 없는 텍스트 0, 변수 없는 색 0, 토큰 밖 간격 0, 소수 위치·폭 0, 아이콘 크기 0

### 2026-12-08 (22) — 246:4402 간격 10(A안) + 패널 설명 + 규칙 맞춤
- Control Panel ↔ 카드 열 간격 33 → **10**: 패널 804~1084 → **827~1107**(크기 280 그대로), 카드 열 1117~1408 그대로
- A안 — 발 일러스트 확대: 왼쪽 272 유지, **505×459 → 534×486(1.058배, 약 6%)**, 위 285(제목 영역 아래 끝 253 + 32) · 아래 771. 일러스트 라벨은 원래 스타일(`caption/lg` + `num/hero`)로 다시 연결(확대 때 크기가 함께 변해서)
- 패널 설명(카드 설명 문단 규칙): 착지 유형 아래 ‘**아스팔트**에선 뒤꿈치 충격이 커요’(`body/sm-relaxed` + 강조 `body/sm-relaxed-strong`, `text/primary/default`, 폭 FILL 248). 패널 빈 공간 채움(내용 아래 끝 551 / 안쪽 553)
- 규칙대로 맞춘 것: 프로필 요약 줄 → `body/md`(Page Header 보조 문구 규칙) / 리드선 숫자 옆에서 시작 + 리드선·점 `chart/axis/default` α0.37(규칙 15) / 제목 영역 ↔ 일러스트 37 → 32 / 그라디언트 카드 그래프 격자·보조선 22개 → `chart/guide/default` α0.24 / 패널·카드 열 아래 끝 781로 통일(시간별 감각 변화 301.37 → 305, 착용 조건별 감각 비교 249.01 → 254, 정수)
- 그대로 둔 것(결정 필요): 일러스트 라벨 크기(메인은 `body/lg` + `num/lg`), 12열 그리드(패널 280·카드 291), 관찰 방향 알약형(Tab Small)
- 재점검: 스타일 없는 텍스트 0, 변수 없는 색 0, 토큰 밖 간격 0, 소수 위치·폭 0, 아이콘 크기 0, 카드 넘침 0

### 2026-12-08 (21) — 잔디 색·썸네일 높이 + 246:4402 점검
- 잔디 일러스트를 초록(#8CC46A 바탕, 풀잎 #4E8F3A·#6AAE4C·#A9D88A)으로 — 팔레트 밖 색이지만 그림 요소 예외로 허용(사용자 요청)
- 지면 썸네일 72×40 → **72×52**(6개 모두 새 높이로 다시 그림), Option Thumbnail 67 → **79**. 패널 내용 아래 끝 494 → 518(패널 안쪽 553 안)
- 점검 결과(수정 안 함, 사용자 결정 대기):
  - 연결 안 됨: 제목 아래 프로필 요약 줄(42dot Sans Medium 14, 맞는 스타일 없음), 발 일러스트 리드선·점 색(#626D70 변수 없음)
  - 규칙과 다름: Control Panel ↔ 카드 열 간격 33(규칙 10) / 패널 아래 끝 781 vs 카드 열 772.38 / 제목 영역(아래 끝 253) ↔ 발 일러스트(290) 37(규칙 32) / 그라디언트 카드 그래프 격자·보조선 `chart/grid/default`(규칙: `chart/guide/default` α0.24) 22개 / 리드선이 숫자 아래에서 시작(규칙 15) / 일러스트 라벨 `caption/lg` + `num/hero`(메인은 `body/lg` + `num/lg`) / 패널 280·카드 291·일러스트 505가 12열 그리드 밖
  - 관찰 방향: Tab Small(알약형) — 2-1 정의상 ‘패널 세그먼트’ 용도라 규칙 위반은 아님. 다만 같은 패널의 다른 선택지는 모두 각진 `radius/sm`이라 모양이 섞임
  - 이상 없음: 변수 없는 색(그림 제외) 0, 토큰 밖 간격·여백 0, 소수 위치·폭 0, 아이콘 크기 0, 카드 넘침 0

### 2026-12-08 (20) — 지면 유형 일러스트 칸 + Control Panel 선택지 폭 맞춤 (246:4402)
- 신규 컴포넌트 **`ground/*`** 6개(72×40, 처음 드롭다운 썸네일과 같은 평면 스타일) — Components 섹션 `Ground Thumbnails`
- **Option에 `Type=Thumbnail` 변형 추가**(Default 250:4688 · Selected 250:4717): 폭 80, 여백·간격 4(`space/1`), 위 썸네일(인스턴스 교체 속성 `Thumbnail`) + 아래 라벨 `caption/md`. 복제 때 빠진 Label 속성 연결 복구
- 지면 유형: Option Text 6개 → Option Thumbnail 6개, 3 × 2, 각 80 × 67(패널 안쪽 248 = 80 × 3 + 4 × 2)
- Control Panel 선택지 줄을 패널 안쪽 폭 248에 꽉 채움: 관찰 방향 122 · 122, 활동 유형·착지 유형 80 × 3. 패널 크기(280 × 569)는 그대로, 내용 아래 끝 494
- 검토만(미적용): Control Panel ↔ 카드 열 간격 33 → 10(`layout/gutter`) — 사용자 결정 대기

### 2026-12-08 (19) — 핵심 요소 페이지11 복사본에서 두 가지만 수정 (246:4402)
- 사용자 지시: **지면 유형 선택지 추가, 오늘의 발 상태 칩 변경만. 크기·배치 등 다른 요소는 건드리지 않음** (로그 17·18의 레이아웃·크기 변경은 채택되지 않음 — 앞으로 요청 범위 밖 수정 금지)
- `핵심 요소 페이지11`(200:3125)을 복사 → 246:4402, x −3784, y 48
- 지면 유형: Select(Thumbnail) 드롭다운 → Option(Text) 6개, 3개씩 2줄(`option-rows` 세로 간격 4, 각 줄 `segmented` 가로 간격 4). 폭은 같은 패널 착지 유형 선택지와 같게 56 · 56 · 57. 아스팔트 선택(Selected) · 보도블록 · 트랙 / 잔디 · 흙길 · 실내. 필드 높이 66 → 84(패널 569 안에서 아래 착지 유형만 18 내려감)
- 오늘의 발 상태: Tag 2개 → `Status Item` 인스턴스(‘약간의 부종’ Pressure 파랑 · ‘뒤꿈치 피로’ Fatigue 주황). 줄 간격(8)은 그대로
- 그대로 둔 것: 패널·카드·일러스트 크기와 위치, 제목 아래 프로필 요약 줄(스타일 없음 — 7-4 #9), 리드선·그래프 보조선

### 2026-12-08 (18) — 핵심 요소 페이지 - 수정용(200:4799)에서 다시 수정
- 작업 기준 프레임을 사용자가 지정한 `핵심 요소 페이지 - 수정용`(200:4799, 오늘의 착화감 없는 시안 기반)으로 변경. 로그 17의 수정 중 해당하는 것을 다시 적용: 풋 프로필 줄 삭제, 5 + 7 정수 레이아웃(Control Panel 749~1026 · 카드 열 1036~1408, 오른쪽 위 212 · 아래 771), 카드 372(4열)·그래프 340, 발 일러스트 0.925배(272~739, 제목 영역 아래 32 → y252), 일러스트 라벨 `body/lg` + `num/lg`, 리드선 규칙 15, 그라디언트 카드 그래프 격자·보조선 22개 `chart/guide/default` α0.24
- **오늘의 발 상태**: Tag 2개 → 신규 컴포넌트 **`Status Item`**(244:4589, 점 + 글자) 인스턴스 2개(‘약간의 부종’ Pressure 파랑, ‘뒤꿈치 피로’ Fatigue 주황), 간격 16. 탭·칩과 겹치지 않는 상태 표시 + ‘라운딩 과다’ 피드백 반영. 제목 영역 아래 끝 232 → 220
- **지면 유형**: Select(Thumbnail) 드롭다운 삭제 → Option(Text) 6개 3열 2줄 `option-grid`(아스팔트 선택 · 보도블록 · 트랙 · 잔디 · 흙길 · 실내), 각 79 폭, 가로·세로 간격 4
- Control Panel 선택지 줄을 패널 안쪽 폭 245에 꽉 채움: 관찰 방향 120 · 121, 활동 유형·착지 유형 79 × 3 (이전엔 56~87 고정 폭으로 왼쪽에 몰려 있었음)
- 연결 점검: 스타일 없는 텍스트 0, 변수 없는 색 0, 토큰 밖 간격·여백 0, 소수 위치 0, 아이콘 크기 0, 카드 넘침 0, 분리된 컴포넌트 0(묶음 프레임 4개는 인스턴스를 담는 컨테이너)
- 컴포넌트 추가 검토: Status Item만 새로 등록. Field·Control Panel은 패턴(스타일·변수 조립)으로 유지 — 반복이 더 늘면 컴포넌트화 후보
- 238:4402(로그 17 반영안)는 비교용으로 남김
- **이후 사용자가 200:4799·238:4402를 삭제** — 레이아웃·크기 변경은 채택되지 않음(로그 19)

### 2026-12-08 (17) — 핵심 요소 페이지 교수님 피드백 반영안 (238:4402, 검토용)
- 출발: 교수님 코멘트가 달린 재배치 시안 196:4624를 복사(원본 89:34670·시안은 그대로). 위치 x −5318, y 118
- 코멘트 ① 풋 프로필 줄 삭제: page-header의 ‘235mm · 55kg · 높은 발등 …’ 줄 삭제 → page-header 96~232
- 코멘트 ② 오늘의 착화감 위계를 오른쪽 카드와 맞춤: 제목 `heading/sm` → `heading/md`, ‘평균 피로감’ `body/sm` tertiary → `body/md` primary(카드 헤더 규칙, 간격 8), ‘5.8’ `num/hero` → ‘5.8 / 10’ `num/lg` + `num/sm`(오른쪽 ‘6.8 / 10’과 같은 형식), 제목 묶음 ↔ 수치 12. page-header 밖 왼쪽 열로 옮겨 제목 영역 아래 32(y 264)
- 코멘트 ③ 태그가 탭처럼 보임: **Tag 컴포넌트 모서리 `radius/full` → `radius/sm`**(전 화면 Tag에 적용 — My Shoes ‘쿠션 상태 · 보통’, Foot Profile ‘대표 사진 · 위에서 본 모습’ 포함). 탭(알약형 테두리)과 상태 태그(각진 채움) 구분 + ‘라운딩 과다’ 피드백
- 코멘트 ④ 레이아웃 통일: 메인과 같은 유형 A(5 + 7, 정수 맞춤). 왼쪽 272~739 = 오늘의 착화감 + 발 일러스트(0.845배, 272~699 · y 383~771), 오른쪽 Control Panel 749~1026(277) · 카드 열 1036~1408(372), 오른쪽 위 y212(제목 옆 영역), 아래 끝 771(보행 영역과 32). 카드 291 → 372(4열), 시간별 감각 변화 301.4 → 300, 그래프 폭 = 카드 안쪽 340
- 메인 피드백 적용: 발 일러스트 부위 수치를 메인 형식으로(‘뒤꿈치 피로감’ `body/lg` + ‘6.8’ `num/lg`, 일러스트를 줄이며 풀린 스타일 복구), 리드선은 숫자 오른쪽 8에서 시작해 짧게 꺾어 발뒤꿈치 점으로(규칙 15, `chart/axis/default` α0.37, 점 8×8 같은 색), 그라디언트 카드 그래프 격자·보조선 22개 `chart/grid/default` → `chart/guide/default` α0.24
- 점검: 스타일 없는 텍스트 0, 변수 없는 색 0, 토큰 밖 간격·여백 0, 소수 위치 0, 아이콘 크기 위반 0, 카드 넘침 0
- 남은 판단: Control Panel(높이 559)은 카드 열과 아래 끝을 맞춰 아래쪽이 비어 보임 / 카드 필터 탭·패널 세그먼트는 여전히 알약형(Tab 밑줄형 변형은 7-2 #11) / 닫힘 버전 미제작(규칙 9)

### 2026-12-08 (16) — 주황 강조 규칙 확장 (문서만)
- 7-4 #2 결정: 규칙 5에 ‘카드당 1곳의 핵심 수치 강조’ 추가(7-1 #20). Figma 변경 없음 — B안이 이미 이 방식, 다른 화면은 기존 사용(마모 높음·확인 문구)도 규칙에 맞음

### 2026-12-08 (15) — 카드 헤더 설명 줄을 메인 B안 형식으로 통일 (서브 페이지)
- 결정: 7-4 #1 → 메인 B안 형식(제목 `heading/md` + 설명 `body/md` `text/primary/default`, 간격 8)으로 통일 (7-1 #19)
- 핵심 2장: ‘시간별 감각 변화’ 설명(결론 문장) `body/sm-medium` → `body/md`. ‘착용 조건별 감각 비교’는 설명 없음(제목만)
- My Shoes 1024: 설명 줄은 이미 `body/md` `text/primary` → 제목-설명 간격 4 → 8(신발 손상 상태·체감 쿠션 변화·활동 비중). 누적 착용·다음 점검은 제목만
- Foot Profile: 4장 모두 설명 `body/sm` `text/secondary` → `body/md` `text/primary`, 간격 4 → 8
- 넘침 정리(본문 아래 끝 975 유지, 토큰 값만 사용): 활동 비중 헤더 ↔ 막대 24 → **20**(`space/5`) / Foot Profile 기본 정보 헤더 ↔ 입력칸 16 → **12**(`space/3`)·카드 176 → **177**, AI 발 특성 분석 289 → **290**, 편하게 신었던 조건 275 → **273**·신발 사진 칸 114 → **106**(아래 문구 잘림 해결)

### 2026-12-08 (14) — 통합 문서와 Figma 대조·정리
- 전 화면(원본 6장 + 검토용 3장) 규칙 점검: 토큰 밖 간격·여백, 소수 위치, 아이콘 크기, 변수 없는 색 — B안 간격 6·22·36과 핵심 Control Panel 구분선 외 위반 없음
- **텍스트 스타일 연결 복구**: 다른 작업 중 Pyeojin Semi-bold·Medium 스타일을 쓰던 글자의 연결이 풀려 있었음(오전 점검 0개 → 오후 77곳). 글꼴·크기·줄 높이가 정확히 같은 스타일에 다시 연결(화면 변화 없음): `title/md` 28 · `title/lg` 19 · `body/sm-medium` 9 · `body/md-strong` 6 · `heading/md-medium` 4 · `heading/md` 3 · `body/sm-relaxed(-strong)` 4 · `body/sm` 2 · `num/md` 2. 대상: 메인 2장, 핵심 2장, My Shoes 3장, Foot Profile 2장, 검토용, Components
- 같은 값 스타일이 2개(`body/md`·`nav/default`)라 자동 연결하지 않은 ‘발 앞부분의 피로감이 높아요’ 1곳 → `body/md`(카드 설명 줄)
- 핵심 Control Panel 구분선(#D5E3E5, 변수 없음) 4곳 → `border/control/default`(같은 값): 89:34918, 89:35764, 196:4684, 200:3190
- 사본 4장 확인: 메인 사본 2장 = B안 중간 단계, 핵심 사본 2장 = 교수님 코멘트(레이아웃 통일) 재배치 시안 → 화면 표·7-2 #13 갱신
- 새로 발견해 7-4에 추가: #8 B안 오늘의 활동 카드가 분리된 프레임, #9 핵심 재배치 시안 프로필 요약 줄 스타일 없음. #7은 재점검 결과로 갱신
- `DESIGN2.md`·`DESIGN-VALUES2.md`: 내용은 모두 통합됨(폴더에서 삭제 권장 — 이 세션에서는 파일 삭제 불가)

### 2026-12-08 (13) — 문서 통합 (DESIGN.md + DESIGN2.md)
- `DESIGN2.md`(교수님 피드백 작업 기록, 12-06 버전에서 갈라짐)를 이 파일로 합침. 원본 `DESIGN2.md`는 폴더에 그대로 둠
- Figma 현재 상태로 사실관계 확인: 텍스트 스타일 30개(`display`·`heading/*`·`title/md-strong`·`title/sm` = 42dot Sans), Semantic 48개(`surface/chip/strong`, `text/inverse/default`), 아이콘 실제 이름 `icon/{크기}/*`(DESIGN2의 `착화감/Icon/*` 표기는 옛 이름) + dashboard 20·30, Menubar 국문 라벨, B안 216:4223 외 사본 4장
- 반영 위치: 머리말, 1-2, 1-4, 2-1(Menubar·Nav Item·Tab·Chip·Stat·아이콘), 2-2(Card Header·지표 탭·카드 설명 문단), 3장 Sidebar 구성, 4장 규칙 6·14·15, 6장(변수·스타일·아이콘·화면 표), 7-2 #11~15, 7-3, 7-4(충돌 7건)

### 교수님 피드백 작업 (2026-12-08, 별도 작업 흐름 — 요약)
- `메인 · 위 행 카드 여백 16 (검토용)`에서 출발해 최종 검토안 `메인 · 오늘의 활동 B안 (검토용)`(216:4223) 제작. 상세 결정은 7-3, 실측값은 DESIGN-VALUES.md 8장

### 2026-12-08 (12) — 지표 선택 드롭다운을 제목 줄로 이동 (핵심 2장)
- Card Header (확장) 패턴(오른쪽 요소는 제목 줄)에 맞추기 위해 Select Small을 결론 문장 줄 → **제목 줄** 오른쪽으로 이동. 새 프레임 `title-row`(198:3457 열림, 198:3463 닫힘: 가로, SPACE_BETWEEN, 세로 가운데, FILL)
- 사전 검토: 기존 제목 ‘착용 시간별 감각 변화’(폭 187)로는 열림 간격 2 → 제목을 **‘시간별 감각 변화’**(폭 144)로 줄임 → 간격 열림 **45** · 닫힘 **62**
- 결론 문장 ‘오래 신으면 피로감이 빨리 쌓여요’는 `summary-row`에 단독으로 남음(줄 전체 폭 사용)
- 아래 카드 ‘착용 조건별 감각 비교’ 제목은 그대로(제목 형식 통일 여부 미정)
- 규칙 11 선택 컴포넌트에 Select 추가, 2-2 Card Header (확장) 오른쪽 요소에 ⑤ Select Small 추가

### 2026-12-08 (11) — 작은 드롭다운: icon/16 + Select Small
- 핵심 2장 ‘착용 시간별 감각 변화’의 지표 선택 ‘피로감 ⌄’은 `icon/20/chevron-down`을 14·15로 줄인 인스턴스였음(규칙 10 위반)
- 신규 **`icon/16/chevron-down`**(189:3461): `icon/20/chevron-down`을 0.8배, 선 굵기 1.6, 색 변수 유지. `Icons` 프레임에 `icon/16` 줄 추가(189:3454)
- **Select에 `Size` 속성 추가**: 기존 2개 = Large, 신규 `Leading=None, Size=Small`(189:3463) — 높이 24, 좌우 8, 간격 4, `caption/lg`, `icon/16/chevron-down`, radius/sm, 흰 바탕 + `border/control/default`
- 칩을 쓰지 않은 이유: Chip은 그라디언트 카드 위 선택지 전용이고 꺾쇠 자리가 없어, 꺾쇠를 붙이면 규칙 11(다른 용도로 빌려 쓰지 않음) 위반 → 드롭다운 = Select로 통일
- 핵심 2장 `metric-select`를 Select Small 인스턴스(‘피로감’, 폭 70)로 교체: 189:3474(열림), 189:3480(닫힘). 결론 문장 줄 높이 16 → 24
- 규칙 추가: 4장 규칙 10에 아이콘 크기 선택 기준(12·16·20·30), 2-1 Select·아이콘 행 갱신
- 열림 화면에서 결론 문장(193)과 드롭다운(70)이 4 겹침(줄 폭 259) → 글자 크기는 유지하고 문구를 줄여 해결: ‘오래 신을수록 피로감이 빠르게 쌓여요’ → **‘오래 신으면 피로감이 빨리 쌓여요’**(폭 171, 2글자 줄임). 간격 열림 **18** · 닫힘 **35**. 검토한 다른 안: 글자 스타일을 `caption/lg`로 낮춤(간격 11, 결론 문장 위계 약해져 제외), 드롭다운을 제목 줄로 이동(보류), 1글자만 줄임(간격 7, 최소 8 미만)
- 원칙: 한 줄에 문장 + 컨트롤이 함께 놓이면 둘 사이 최소 8(`space/2`)을 확보. 부족하면 글자 크기를 낮추기보다 문구를 먼저 줄임

### 2026-12-08 (10) — 위치·폭 정수 맞춤 (최신 화면 6장 + 검토용 2장)
- 규칙 추가: 3장 그리드 ‘정수 맞춤’, 4장 규칙 13, 7-1 #18
- My Shoes: 보유 신발 카드 425.33 × 3 → **425 · 425 · 426**, `card/sole-wear` 425.33 → **425**, `right-column` 860.67 → **861**, `card/cushion-change` 534.17 → **534**, `card/cumulative-wear` 316.5 → **317**, `card/activity-share` → **425**, `card/next-inspection` → **426**. 체감 쿠션 비교 막대 437.4 → 437, 359.64 → 360. 선택 카드 `card/shoe (selected)`는 1.5px 테두리를 레이아웃에서 제외(`strokesIncludedInLayout` 끔) → 내용 시작 129.5 → **128**, 폭 390 → **393**(다른 카드와 같음)
- Foot Profile: `card/foot-photo` 534.17 → **534**, `right-column` 751.83 → **752**, 기본 정보 입력칸 3칸·편하게 신었던 조건 3칸 223.94 → **224**
- 메인 (닫힘) · 그리드 검토용(182:3060): `dashboard-grid` x656.2 → **656**, 폭 **752**, `card/hourly-trend` **425**, 오른쪽 작은 카드 **317**, `card/7day-trend` **752**, 그래프 374 · 704, 히트맵 x **238** · 지시선 x **181**
- 메인 2장·검토용: 히트맵 범례 막대 5칸 78.1~78.4 → **78**, Daily Insight `stat` 69.74·61.77 → 70·62(열림) / 80.81·71.57 → 81·72(닫힘), 오늘의 활동 신발 사진 칸 56.1 → 56, 메인 (닫힘) 날짜 범위 134.94 → **135**(오른쪽 정렬 x 1249)
- 핵심 2장: Control Panel 세그먼트·옵션 칸 86.5 · 56.33 → **86 · 87**, **56 · 56 · 57**(열림) / 91.5 · 59.67 → **91 · 92**, **59 · 60 · 60**(닫힘), 카드 필터 탭 76.08 → **76**(열림) · 78.08 → **78**(닫힘), 지표 선택 `metric-select` 51.07 → 51, 꺾쇠 14.32 → 14 · 14.73 → 15
- 점검 결과 정수가 아닌 레이아웃 요소 0개(글자 폭 HUG와 그림 내부 제외)
- 발견(미수정): 핵심 2장 `metric-select`의 꺾쇠가 `icon/*` 인스턴스가 아닌 원본 벡터(14·15 크기) → 규칙 10 위반, `icon/20/chevron-down` 교체 후보

### 2026-12-08 (9) — 메인 판단 항목 진행 (원본 1건 + 검토용 복사본 2장)
- 원본 메인 2장: `heat-legend` y933 → **934.76**, 아래 끝 973.2 → **975**(본문 아래 끝과 맞춤)
- 검토용 **`메인 (닫힘) · 그리드 534/752`(182:3060)**, 메인 (닫힘) 바로 위(x1481, y−1073)
  - `dashboard-grid` x638 · 폭 770 → **x656.2 · 폭 751.8**(7열), 왼쪽 영역 516 → **534.2**(5열)
  - 오른쪽 안쪽도 열에 맞춤: `card/hourly-trend` 441 → **425.3**(4열), `card/daily-insight`·`card/today-activity` 319 → **316.5**(3열), `card/7day-trend` 770 → **751.8**
  - 그래프 폭: `chart/hourly-trend` 390 → 374.4, `chart/7day-trend` 727 → **703.8**(원본은 내용 폭 722보다 5 넘쳐 있던 것도 정리). 그래프 안 요소는 가로 SCALE 제약으로 비율 유지
  - 히트맵 `Group 150`·지시선 `Group 59`를 왼쪽 영역 가운데로 +9.1 이동
- 검토용 **`메인 · 위 행 카드 여백 16`(182:3248)**, 메인 바로 위(x0, y−1073)
  - 위 행 카드 3장(`card/hourly-trend` 24 → 16, `card/daily-insight`·`card/today-activity` 24·16 → 16) 네 변 모두 **16(`space/4`)**. 같은 행 같은 여백 + 내용 많은·좁은 카드 = 16(4장 규칙 4)
  - `chart/hourly-trend` 333 → 346(넓어진 내용 폭에 맞춤). 아래 `card/7day-trend`(별도 행)는 24 유지
- 두 복사본은 채택 시 원본에 반영하고 복사본은 삭제 예정. 5번 여백안을 채택하면 메인 (닫힘)에도 같은 여백 적용 필요

### 2026-12-08 (8) — 메인 2장 규칙 점검·수정 (89:35057, 89:35318)
- 점검 결과: 텍스트 스타일 누락 0, 토큰 밖 간격·여백 0, 변수 없는 모서리 0
- 수정 ① 아이콘 크기(규칙 10): 메인 카드 화살표 `icon/30/arrow-right` 27.9·27.8 → **30**, 날짜 범위 `icon/20/chevron-down` 메인 19 · 메인(닫힘) 20.5 → **20**
- 수정 ② 발 부위 지시선 3개 + 끝점 3개(화면당, `Group 59`) #888888 → **`icon/neutral/muted`** 연결(같은 값, 화면 변화 없음)
- 판단 항목 3개 → (9)에서 진행

### 2026-12-08 (7) — Page Header ↔ 본문 32를 메인·핵심에도 적용
- 메인·메인 (닫힘) `today-score`(오늘의 착화감 · 평균 피로감 · 5.8) y291 → **295** (간격 28 → 32)
- 핵심 요소 페이지 `control-panel` y294 → **297** (29 → 32), 핵심 (닫힘) y288 → **297** (23 → 32)
- 히트맵(Group 150)·발 일러스트(Group 160)·보행 영역과 겹침 없음을 캡처로 확인. 오른쪽 열(메인 dashboard-grid y98, 핵심 right-column y212)은 제목 옆 영역이라 그대로
- 4장 규칙 2에 적용 범위(같은 열 바로 아래 요소만) 명시

### 2026-12-08 (6) — 확인 사항
- 핵심 요소 페이지 2장의 `gait-force-section` 아래 끝 995(다른 화면 975)는 의도된 예외(인터랙션·보행 흐름 표현). 3장 「페이지 높이」에 기록, 정렬 대상 아님

### 2026-12-08 (5) — My Shoes 수정 ② Page Header ↔ 본문 간격 32 (130:2523, 137:2682)
- 분석: 화면별 간격 메인 28 · 핵심 29 · 초안 39 · 최신 35. 35는 작지 않으나 토큰 밖 값 → 32(`space/8`)로 통일하기로 결정(7-1 #17, 4장 규칙 2)
- My Shoes 1024: `section/owned-shoes` y218 → **215**, `body` y410 → **407** · 높이 565 → **568**, `row/top` 374 → **377**(위 행에 3 배분) → 카드 `card/cushion-change`·`card/cumulative-wear` 377, `card/sole-wear` 568. 아래 끝 975 유지
- Foot Profile: `body` y218 → **215** · 높이 757 → **760**, `card/ai-foot-analysis` 286 → **289**(우선순위 높은 Warm 카드에 배분), `card/foot-photo` 760. 아래 끝 975 유지
- 메인·핵심은 이번에 바꾸지 않음(7-2 #4 때 적용)

### 2026-12-08 (4) — My Shoes 수정 ① 그라디언트 카드 규칙 맞춤 (130:2523)
- 4장 규칙 4 ‘그라디언트 카드 위 가독성’ 위반 수정
  - `card/cushion-change` ‘사용자가 기록한 체감 점수 · 10점 만점’: text/tertiary → **text/secondary/default**
  - `card/cumulative-wear` › per-wear `Stat` 2개 라벨(‘회당 평균 착용’·‘회당 평균 거리’): text/tertiary → **text/secondary/default** (인스턴스에서 색 변수만 바꿈. Stat 원본은 흰 카드용 tertiary 유지)
  - `card/cumulative-wear` › per-wear 위 구분선: border/divider/default → **border/divider/on-gradient, 선 투명도 0.24**
- 발견: Foot Profile `card/ai-foot-analysis` 결과 행 구분선이 on-gradient 색이지만 투명도 1 → Foot Profile 수정 때 맞춤

### 2026-12-08 (3) — 프로필 사진 바탕 변수 연결
- 상단 바 프로필(`account › Mask group`) 바탕 Vector의 `#D5E3E5`를 `surface/control/subtle`(같은 값)에 연결. Page 4 화면 9장 모두(89:34861, 89:35125, 89:35372, 89:35742, 105:1431, 126:2328, 130:2534, 137:2693, 150:2849). 화면 변화 없음

### 2026-12-08 (2) — DESIGN-VALUES.md 최신화
- Figma에서 최신 화면 2장(130:2523, 137:2682)과 Button(162:3073)·Meta Chip(162:3078)의 실제 값을 읽어 DESIGN-VALUES.md **7장**으로 추가(색·글자·간격·여백·배치 위치·크기·모서리·그림자·컴포넌트 변형 스펙·일러스트 값·이전 대비 변경점). Figma는 읽기만 함
- 확인 결과: 두 화면 모두 스타일이 빠진 텍스트 0개, 변수 없는 값은 마모 일러스트·프로필 마스크 바탕(→ (3)에서 연결)·컴포넌트 세트 틀뿐. 본문 시작 y218(page-header 아래 끝 183), 본문 아래 끝 975로 두 화면이 같음
- 7-2 #9 완료 처리

### 2026-12-08 (1)
- 작업 재개. DESIGN.md · DESIGN-VALUES.md 숙지, Figma Page 4(67:20449) 프레임 목록이 6장 「화면」 표와 일치함을 확인(메인 2 · 핵심 2 · 나의 신발 3 · 나의 발 프로필 2 · Components 섹션 96:1157)
- 문서 정리: 머리말과 7-2 #9의 "DESIGN-VALUES.md 없음" 표기를 실제 상태(있음, 최신 화면 미반영)로 수정

### 2026-12-09 · Button 스타일 점검 + Glass 맞춤 시안
- 점검 결과: 부가 창 하단의 취소 / 기록 저장하기를 포함해 페이지의 Button 183개는 모두 Button 컴포넌트(162:3073)에 연결되어 있고 색 덮어쓰기도 없음. 칩을 버튼으로 쓴 곳도 없음. Button Primary의 원래 색(`surface/control/selected` + `border/control/selected` + `text/control/selected`)이 예전 Option 칩의 선택색과 같아서, 칩이 Glass로 바뀐 뒤 예전 칩처럼 보이는 것.
- 시안 보드 431:20823 'Button 스타일 시안 (Glass 맞춤)'(x24296 y20522), 드로어 하단 줄 복제 + Glass 칩 옆 비교 줄. 컴포넌트는 수정하지 않았고 시안용 버튼은 분리한 프레임.
  - 현재.
  - A 주황 솔리드: Primary `brand/primary/default` + `text/inverse/default` / Secondary `surface/card/default` + `border/control/default` + Glass 그림자 + `text/primary`.
  - B 잉크 솔리드: Primary `text/primary/default` 채움 + `text/inverse/default` / Secondary는 A와 같음.
  - C 글래스 + 점: Primary 흰색 + `border/control/default` + Glass 그림자 + 주황 점 8 + `text/primary` / Secondary는 테두리 없는 `text/secondary`.
- 고른 시안은 Button에 새 Style 값으로 추가할 예정(규칙 11, 원래 Primary는 유지).
- **확정(2026-12-09): 시안 A 주황 솔리드.** Button 세트(162:3073)에 새 속성 **`Tone`: Default · Solid**를 추가함. 기존 4개 variant는 Tone=Default로, 인스턴스 연결은 그대로 유지. 새 variant는 Primary Large 439:20841 / Primary Small 439:20844 / Secondary Large 439:20847 / Secondary Small 439:20850.
  - Solid Primary = `brand/primary/default` 채움 + `text/inverse/default` 글자, 테두리 없음.
  - Solid Secondary = `surface/card/default` + `border/control/default` 1px + Glass 그림자(Option Glass Selected와 같음) + `text/primary/default`.
  - 크기·여백·라벨 속성은 Default와 같음.
- 적용 범위: 페이지 안의 모든 drawer-footer / modal-footer(26개, 부가 창과 그 시안·이전 버전, 시안 보드 제외)에 있는 Button 45개를 Tone=Solid로 바꿈. 라벨은 그대로 유지. 부가 창 머리의 닫기, 사진 버튼, 제목 옆 버튼 등 footer 밖의 Button과 원래 화면은 Default 그대로.
- 규칙: 새로 만드는 창(드로어·모달)의 하단 주 행동은 Button Tone=Solid를 씀.

### 2026-12-09 · 스타일 정리 (부가 프레임 + 빨간 박스 원래 화면 32개)
- 스타일 없는 글자 69개를 가장 가까운 기존 텍스트 스타일에 연결함. 같은 굵기 계열에서 크기 차이 2 이하인 것을 골랐고, 42dot 글꼴은 Pyeojin으로 바뀜. 최종 매핑은 body/sm-medium 31, title/md 22, body/md 16. 내비가 아닌 곳에 nav/* 스타일은 쓰지 않음.
- 연결 안 된 색 185개를 Semantic 변수에 연결함. 같은 값이 있으면 그 변수를, 없으면 거리 24 이하인 가장 가까운 변수를 씀.
  - 107,115,120 → text/secondary
  - 219,97,41 · 227,107,51 → text/accent
  - 229,232,235 · 232,235,237 · 242,242,245 → chart/grid
  - 217,217,217 · 209,214,219 → border/divider
  - 247,247,250 → background/page
  - 어두운 사각형 23,28,33 → chart/axis
  - 어두운 글자 33,38,43 → icon/neutral/strong
- 남은 것(새 스타일·변수 없이는 맞는 게 없음, 사용자 판단 필요):
  - 315:7590 활동 기록 드로어 원본: Option 칩 4개가 Default 스타일, 글자 1개(‘12.08 화 · 활동’, Bold 22)
  - sep 사각형 6개(검정 α0.1)
  - subtitle 1개(115,120,128)
- **후속 정리 (2026-12-09 10:xx, 사용자 승인)**
  - **오버레이 통일**: 새 Semantic 변수 `surface/overlay/default`(444:20676, text/primary와 같은 Atomic 값, FRAME/SHAPE_FILL)와 새 Paint 스타일 **`overlay/modal`**을 만듦(→ 아래 2026-12-09 수정으로 미사용, 현재는 변수 직접 연결 30%). 이전의 α0.32와 사용자가 손으로 맞춘 50%를 대체함.
  - **칩**: 활동 기록 드로어 원본 315:7590의 Option 칩 4개를 Glass로 바꿈.
  - **구분선·회색 글자**: sep 사각형(검정 α0.1, 12개)은 `border/divider/default`, subtitle 1개(115,120,128)는 `text/secondary/default`에 연결함.
  - **텍스트 스타일**:
    - Activity Timeline Item 컴포넌트(388:13903)의 메인 글자를 스타일에 연결해서 모든 인스턴스에 반영됨. 42dot Bold 15 → title/md-strong, Bold 13 → title/sm, Medium 12·13 → body/sm-medium, Orbitron 13 → num/sm.
    - Card 슬롯 안의 Orbitron 16 ‘n/N회’ → body/lg(Pyeojin). Orbitron 16 스타일이 없어서 Pyeojin으로 대체함.
    - ‘12.08 화 · 활동’ → heading/md.
    - 01 단순화 시안 3개(408:*)의 글자 33개와 색 45개도 정리함.
  - **컴포넌트 검토(빨간 박스 14개 프레임)**: 새로 인스턴스로 바꾼 것은 없음.
    - stat/총 활동 횟수는 숫자와 단위가 분리된 구조라 Stat(한 줄 Value)과 맞지 않아 원래 프레임을 유지함. stat/불편감 발생률은 이미 Stat 인스턴스를 감싼 프레임임.
    - 컴포넌트가 없는 것: slider/*(기본 도형으로 조립), device-pill, 신발 탭(사용자 요청으로 분리된 상태 유지).
  - **남은 것**: 착화감 복사본(334:10176) 지면 유형 Option(Thumb) 일러스트 안의 색 156개. 컴포넌트 메인의 일러스트 색이라 그대로 둠.
- 2026-12-09 추가: 텍스트 스타일 `num/base`(Orbitron Regular 16) 신설, 'n / N회' 9곳 연결. 오버레이 40% 적용(→ 사용자 요청으로 30%로 변경, 아래).
- 2026-12-09 오버레이 수정: 스타일 overlay/modal을 적용하면 변수 연결 페인트의 불투명도가 1로 돌아가서(캔버스에서 투명도가 안 바뀐 원인), 21개 오버레이 모두 스타일 연결을 풀고 `surface/overlay/default` 변수 + 페인트 불투명도 0.4로 직접 지정. 레이어 불투명도 1. 노드별 값 확인 완료.
- **빨간 박스(258:11103) 현재 프레임 14장 (2026-12-09 재점검, #14 목록 대체)** — 메인 B 339:14459 · 착화감 334:10176 · 나의 신발 359:11595 · 활동 기록 D 339:13957 · 설정 a 339:16324 · 나의 발 프로필 339:19984 · 01 단순화 A 408:18961 · 01 단순화 B 408:19397 · 02 AI 자동 입력 407:17704 · 02 정보 못 찾음 413:19495 · 03 시안 A 414:19206 · 05-1 417:28312 · 05-2 417:28395 · 06 시안 A 421:20235. 05-1/05-2는 407:18706 · 407:18927의 같은 내용 복사본(문서 내용은 그 항목 참고). 상세 드로어 365:11819는 더 이상 없음(활동 드로어는 315:7590).
- 2026-12-09 오버레이 최종: **`surface/overlay/default` 30%** (사용자 선택). 21개 모두 변수 직접 연결 + 페인트 불투명도 0.3, 레이어 1, 스타일 연결 없음. 새 오버레이도 같은 방식으로 만들 것(스타일을 쓰면 불투명도가 1로 돌아감).
- 2026-12-09 왼발 윗면 사진 발볼 살짝 좁힘: 같은 이미지를 가로 94%로 표시(CROP 변환, 원본 이미지 교체 없음). 적용: 05-1 407:18761 · 417:28367, 05-2 407:18972 · 417:28440, 발 프로필 334:10843 · 339:19984(큰 사진 + 썸네일). 05-2 발볼 너비 측정선·핸들과 발 프로필 '발볼 측정 위치' 가이드를 사진 중심 기준 94%로 다시 맞춤. 원본 402:15910 · 402:16152는 다른 사진이라 그대로.

### 컴포넌트 영역 정리 (2026-12-09, Page 4 섹션 `Components` 96:1157)
이름·구조·변형은 그대로 두고 위치만 종류별로 다시 배치함(인스턴스 4,177개 연결 확인, 끊김 0). 다른 페이지(1~3)에는 이 파일 컴포넌트의 인스턴스가 없음.

| 그룹 | 컴포넌트(사용 인스턴스 수) |
|---|---|
| 01 · Icons · Illustrations | Icons 프레임(icon/12 · 16 · 20 · 30), Ground Thumbnails(ground/* 6종, 52) |
| 02 · Navigation | Nav Item(564) · Tab(71) · Shoe Tab(7) · Menubar(82) |
| 03 · Buttons · Inputs | Button(186) · Icon Button(157) · Toggle(41) · Select(208) · Option(622) |
| 04 · Chips · Tags · Legend | Chip(36) · Tag(82) · Meta Chip(87) · Legend Item(27) |
| 05 · Cards · Stats · Status | Card(313) · Stat(217) · Status Item(26) · Record Status(39) · Collection Status(26) |
| 06 · Activity · Timeline | Activity Row(35) · Activity Timeline Item(30) |

**`_archive (미사용)` 섹션 454:20679** (Components 오른쪽, 삭제 전 확인용):
- Activity Item 325:8940 (Activity Timeline Item으로 대체됨, 인스턴스 0)
- 아이콘 9개: icon/20/bell, icon/30/chart-line · chevron-down · chevron-left · chevron-right · foot · home · settings · dashboard

**사용 중인 세트 안의 미사용 변형**(세트 구조 때문에 옮기지 않음): Chip Glass Default·Selected(Surface=Default), Option Radio Glass Default·Selected, Menubar Expanded·Foot Profile, Button Primary/Secondary Small Solid, Record Status NotRecorded, Toggle Disabled On·Off, Collection Status Off.
- 2026-12-09 **Shoe Tab 388:14096 사용 시작** (사용자 확인): 아카이브에서 02 Navigation으로 되돌림. 새 속성 `Photo`(Image · None) 추가 — `State=Selected, Photo=Image` 388:14088 / `State=Default, Photo=Image` 388:14092 / `State=Default, Photo=None` 455:20739(사진 없음 자리: `surface` 채움 64 + icon/30/shoes). 나의 신발 탭 선택 화면 359:11595의 사용자 탭 줄 339:19737(스크롤·페이드·다음 버튼 구조 유지) 안 7개 탭을 인스턴스로 교체 — 라벨·정보 줄·사진은 오버라이드로 그대로, 너비 332/279/188/175/208/160/173 원래와 동일.

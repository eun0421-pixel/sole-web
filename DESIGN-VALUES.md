# DESIGN-VALUES.md — 착화감 시안 실제 사용값 조사

> 목적: AI가 착화감 화면을 재현할 수 있도록, **현재 Figma에 실제로 들어 있는 값**을 정리한 기록입니다. 통합 여부는 정하지 않았고, 비슷한 값은 원래 값 그대로 나란히 적었습니다.
>
> - 기준: Figma `장채은` › Page 4 (`67:20449`). **1~6장 + 참고** = 2026-12-06 17:5x 조회, **7장** = 2026-12-08 조회
> - 조사 대상 (1~6장): `메인`, `메인 (닫힘)`, `핵심 요소 페이지`, `핵심 요소 페이지 (닫힘)`, `나의 신발 (My Shoes)`(105:1400 초안), 컴포넌트 `Menubar`(펼침·접힘 각 1개 Variant), `Card`(3개 Variant)
> - 조사 대상 (7장, 2026-12-08 추가): **최신 화면** `나의 신발 (My Shoes) · 일상 운동화 · 1024`(130:2523), `나의 발 프로필 (Foot Profile)`(137:2682), 컴포넌트 `Button`(162:3073), `Meta Chip`(162:3078). 비교용 `흰 카드`(150:2842)와 1차 확장(126:2317)은 이전 버전이라 제외
> - 조사 대상 (8장, 2026-12-08 통합): 교수님 피드백 최종 검토안 `메인 · 오늘의 활동 B안 (검토용)`(216:4223)의 변경분 — `DESIGN-VALUES2.md`에서 옮김
> - **새 화면을 만들 때는 7장(최신 화면) 값을 우선 참고하고, 메인 B안 관련 값은 8장을 봅니다. 같은 항목이 다르면 7·8장이 1~6장보다 최신입니다.** 2026-12-08 이후 화면: 11장 핵심 11 수정본 · 12장 My Shoes 열림 · 13장 활동 기록 · 14장 설정 · 15장 My Shoes 수정본. 프레임 위치(x, y)는 사용자가 Page 4를 정리하며 바뀌므로 최신 위치는 DESIGN.md 「6. 최종 화면」을 봅니다.
> - **통합 (2026-12-08)**: `DESIGN-VALUES2.md`를 이 파일로 합쳤습니다(원본은 폴더에 그대로 둠). 텍스트 스타일 폰트는 Figma 재확인 결과로 고쳤습니다: `display`·`heading/*`·`title/md-strong`·`title/sm` = Pyeojin Gothic(2026-12-10 사용자 확정 — 이전 ‘42dot Sans’ 기록은 틀림), `nav/*` = Pyeojin Gothic.
> - **정정 (2026-12-10, 사용자 확정)**: 이 문서의 한글 텍스트 스타일 글꼴은 모두 Pyeojin Gothic입니다. 사이드바 개인 섹션 메뉴 이름은 ‘발 프로필’입니다(‘나의 발 프로필’ 아님). 프레임 이름과 ‘이전’ 값 기록은 그대로 둡니다.
> - 표기: **굵은 글씨** = 값이 쓰인 프레임/컴포넌트, 그 뒤 = 레이어 경로(최대 3곳). "외 (총 N곳)"은 전체 사용 횟수입니다. "변수/스타일"은 그 값에 현재 연결된 Figma 변수·스타일 이름입니다.
> - 비슷한 값 기준: 색상 RGB 거리 24 이하, 글자 같은 폰트에서 크기 ±2 또는 같은 크기·다른 굵기, 간격 ±2, 여백 각 변 ±4, 크기 가로·세로 각각 ±3, 모서리 ±3, 선 두께 ±0.6
>
> **제외한 것** (값을 기록하지 않음, 컨테이너 크기·배경·모서리만 기록)
> - 사진·썸네일 내부: 프로필 사진(`Mask group`), 신발 사진(`Rectangle 33`, `photo`), 지면 썸네일(`Thumbnail`)
> - 발 히트맵·일러스트 내부: `메인 › Group 150`, `핵심 › Group 160`(그 안의 layer blur 31.1 포함), `나의 신발 › sole-illustration`(마모 영역의 layer blur 14 포함). 이 안의 텍스트 라벨과 지시선은 UI로 보고 포함
> - 연출용 커서: Page 4에 해당 레이어 없음
> - Menubar 활성 메뉴 Variant 12개 중 10개(내용이 같고 활성 메뉴만 다름)
>
> 조사 후 변경: 메인·핵심 4장의 사이드바(`menubar`, `Group 149`)와 카드(`card/*`)를 `Menubar`·`Card` 인스턴스로 교체했습니다. 레이어 이름과 값(크기·여백·색·모서리·그림자)은 그대로이며, 카드 내용은 `Card › Content › content-root` 아래로 옮겨졌습니다.

---

## 1. Color

### 1-1. 채우기 (fill)

| 실제 값 | 사용 위치 | 비슷한 값 |
|---|---|---|
| `#FFFFFF` · 변수 background/sidebar/default, surface/card/default, chart/heat/level0, chart/point/outline | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar·Card** — menubar; metric-tabs › tab; heat-legend › scale 외 (총 52곳) | `#F8FAFA` |
| `#626D70` · 변수 icon/neutral/default, chart/timeline/default | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — nav-item › Icon; gait-force-section 외 (총 33곳) | — |
| `#303435` · 변수 text/primary/default, chart/axis/default | **메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — sidebar-content › logo; card/condition-compare › chart/condition-compare 외 (총 26곳) | `#232528` |
| `#D5E3E5` · 변수 surface/control/subtle | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — logo-row › left; date-nav › left; date-nav › right 외 (총 21곳) | `#DDDDDD` |
| `#518B98` · 변수 chart/metric/pressure, surface/tag/dark | **메인·메인(닫힘)·핵심·핵심(닫힘)** — legend-item › Dot; card/7day-trend › chart/7day-trend; status-tags › tag 외 (총 20곳) | — |
| `#E66A32` · 변수 chart/metric/fatigue | **메인·메인(닫힘)·나의 신발** — legend-item › Dot; card/7day-trend › chart/7day-trend; track › value 외 (총 19곳) | — |
| `#858B99` · 변수 chart/metric/friction | **메인·메인(닫힘)** — legend-item › Dot; card/7day-trend › chart/7day-trend 외 (총 18곳) | `#888888` |
| `#888888` · 변수 chart/shoe/slipon | **메인·메인(닫힘)·핵심·핵심(닫힘)** — Vector(위치 확인 필요); card/condition-compare › chart/condition-compare 외 (총 18곳) | `#858B99` |
| `#345F69` · 변수 chart/line/strong, chart/shoe/running | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — content › chart/hourly-trend; card/condition-compare › chart/condition-compare; track › value 외 (총 13곳) | — |
| `#FBE1CF` · 변수 surface/control/selected | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — metric-tabs › tab; segmented › chip; option-group › option 외 (총 11곳) | `#FDE8DC` |
| `#EEEEEE` · 변수 chart/grid/default | **메인·메인(닫힘)** — card/7day-trend › chart/7day-trend 외 (총 10곳) | `#F8FAFA` |
| `#DDDDDD` · 변수 border/divider/default | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — nav › nav-divider; card/today-activity › worn-shoe; menubar 외 (총 9곳) | `#D5E3E5` |
| `#F37942` · 변수 chart/heat/level4, chart/highlight/default, control/radio/selected | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — heat-legend › scale; gait-force-section › bx:run; option › Radio 외 (총 9곳) | — |
| `#A84923` · 변수 chart/shoe/daily | **핵심·핵심(닫힘)** — card/condition-compare › chart/condition-compare 외 (총 8곳) | — |
| `#F8FAFA` · 변수 background/page/default, surface/panel/default | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — 프레임 배경 Vector; control-panel 외 (총 7곳) | `#FFFFFF`, `#EEEEEE` |
| `#FDE8DC` · 변수 surface/nav/active | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — nav-list › nav-item (active); nav-list/workspace › nav-item (active) 외 (총 7곳) | `#FBE1CF` |
| `#F7BD90` · 변수 chart/grid/warm | **핵심·핵심(닫힘)** — card/time-trend › chart/time-trend 외 (총 6곳) | `#F5B38D`, `#F8B997` |
| `#232528` · 변수 icon/neutral/strong | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — header-actions › ant-design:bell-outlined 외 (총 5곳) | `#303435` |
| `#FBD2AF` · 변수 chart/heat/level2 | **메인·메인(닫힘)·나의 신발** — heat-legend › scale; wear-item › dot | `#FCE2A1` |
| `#F8B997` · 변수 chart/heat/level3 | **메인·메인(닫힘)·나의 신발** — heat-legend › scale; wear-item › dot | `#F5B38D`, `#F7BD90` |
| `#8CBAC2` · 변수 surface/tag/light | **핵심·핵심(닫힘)·나의 신발** — status-tags › tag; cushion-change › Tag | — |
| `#FCE2A1` · 변수 chart/heat/level1 | **메인·메인(닫힘)** — heat-legend › scale | `#FBD2AF` |

### 1-2. 선 (stroke)

| 실제 값 | 사용 위치 | 비슷한 값 |
|---|---|---|
| `#EEEEEE` · 변수 chart/grid/default | **메인·메인(닫힘)·핵심·핵심(닫힘)** — card/7day-trend › chart/7day-trend; card/time-trend › chart/time-trend; card/condition-compare › chart/condition-compare 외 (총 86곳) | `#F8FAFA` |
| `#626D70` · 변수 icon/neutral/default, chart/timeline/default | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — nav-item › Icon; nav-item › 착화감/Icon/home; gait-force-section 외 (총 34곳) | — |
| `#232528` · 변수 icon/neutral/strong | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — left › 착화감/Icon/chevron-left; card-header › arrow 아이콘 외 (총 23곳) | `#303435` |
| `#DDDDDD` · 변수 border/divider/default | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — nav › nav-divider; card/today-activity › worn-shoe; card/7day-trend › chart/7day-trend 외 (총 23곳) | `#D5E3E5` |
| `#888888` · 변수 icon/neutral/muted | **메인·메인(닫힘)·핵심·핵심(닫힘)** — date-range › chevron-down; Vector; option › Radio 외 (총 18곳) | `#858B99` |
| `#E66A32` · 변수 icon/brand/active, chart/metric/fatigue | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — nav-item (active) › 착화감/Icon/home; card/7day-trend › chart/7day-trend 외 (총 14곳) | — |
| `#D5E3E5` · 변수 border/control/default | **핵심·핵심(닫힘)** — segmented › chip; field/착용 신발 › dropdown; option-group › option 외 (총 14곳) | `#DDDDDD` |
| `#F5B38D` · 변수 border/control/selected | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — metric-tabs › tab; segmented › chip; option-group › option 외 (총 11곳) | `#F8B997`, `#F7BD90` |
| `#4D2020` **α0.24** · 변수 chart/guide/default | **메인·메인(닫힘)** — content › chart/hourly-trend 가로 보조선(점선) (총 8곳) | `#4D2020` α1 |
| `#4D2020` · 변수 border/divider/on-gradient | **메인·메인(닫힘)** — card/daily-insight › summary 구분선 (총 2곳) | `#4D2020` α0.24 |
| `#82A9B0` · 변수 border/control/strong | **메인·메인(닫힘)·핵심·핵심(닫힘)** — metric-tabs › tab; tabs › tab 외 (총 8곳) | — |
| `#345F69` · 변수 chart/line/strong, chart/shoe/running | **메인·메인(닫힘)·핵심·핵심(닫힘)** — content › chart/hourly-trend 추세선; card/time-trend › chart/time-trend 외 (총 6곳) | `#345F69` α0.55 |
| `#345F69` **α0.55** · 변수 chart/line/strong | **메인·메인(닫힘)** — content › chart/hourly-trend 14시 세로 점선 (총 2곳) | `#345F69` α1 |
| `#A84923` · 변수 chart/shoe/daily | **핵심·핵심(닫힘)** — chart/time-trend › Vector 1; card/time-trend › chart/time-trend; card/condition-compare › chart/condition-compare 외 (총 8곳) | — |
| `#FFFFFF` · 변수 chart/point/outline, control/radio/outline | **메인·메인(닫힘)·핵심·핵심(닫힘)** — content › chart/hourly-trend 포인트 외곽선; option › Radio 외 (총 4곳) | `#F8FAFA` |
| `#518B98` · 변수 chart/metric/pressure | **메인·메인(닫힘)** — card/7day-trend › chart/7day-trend | — |
| `#858B99` · 변수 chart/metric/friction | **메인·메인(닫힘)** — card/7day-trend › chart/7day-trend | `#888888` |
| `#F37942` · 변수 chart/highlight/default | **핵심·핵심(닫힘)** — gait-force-section 달리기 아이콘 원 | — |

### 1-3. 텍스트

| 실제 값 | 사용 위치 | 비슷한 값 |
|---|---|---|
| `#303435` · 변수 text/primary/default | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar·Card** — logo-row › LOGO; nav-item (active) › Overview; page-header › 오늘 내 발의 상태는 어떤가요? 외 (총 135곳) | `#232528` |
| `#888888` · 변수 text/tertiary/default | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar·Card** — section-label › WORKSPACE; section-label › PERSONAL; date-nav › 2026.12.05 외 (총 77곳) | `#858B99` |
| `#626D70` · 변수 text/secondary/default | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — nav-item › Overview; tab › 피로감; content › DAILY INSIGHT 외 (총 70곳) | — |
| `#4D2020` · 변수 text/data/default | **메인·메인(닫힘)·핵심·핵심(닫힘)** — stat › +1.2; chart/time-trend › 0; chart/time-trend › 5 외 (총 22곳) | — |
| `#A84923` · 변수 text/control/selected | **메인·메인(닫힘)·핵심·핵심(닫힘)** — tab › 피로감; chip › 피로감; option › 걷기 외 (총 10곳) | — |
| `#E66A32` · 변수 text/accent/default | **나의 신발** — text › 마모 높음; value › number(-18%) | — |

### 1-4. 그라디언트 (유형 · 스톱 색 · 스톱 투명도 · 스톱 위치)

| 실제 값 | 사용 위치 | 비슷한 값 |
|---|---|---|
| linear · `#F2F4F5` α1 @0% → `#F7BD90` α1 @54% → `#F37942` α1 @100% · 스타일 card/warm | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Card** — row-top › card/hourly-trend; right-column › card/time-trend; lower-row › card/wear-summary 외 (총 6곳) | — |
| linear · `#F2F4F5` α1 @0% → `#D5E3E5` α1 @44% → `#8CBAC2` α1 @100% · 스타일 card/cool | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Card** — right-column › card/daily-insight; right-column › card/condition-compare; lower-row › card/shoe-condition 외 (총 6곳) | — |
| linear · `#D5E3E5` α0.86 @0% → `#FFFFFF` α0.35 @100% · 스타일 없음 | **메인·메인(닫힘)** — content › chart/hourly-trend 선 아래 영역 | — |
| linear · `#82A9B0` α1 @0% → `#D5E3E5` α0 @100% · 스타일 없음 | **핵심·핵심(닫힘)** — gait-force-section 막대 (총 12곳) | — |
| linear · `#F7BD90` α1 @0% → `#82A9B0` α0.15 @100% · 스타일 없음 | **핵심·핵심(닫힘)** — gait-force-section 막대 (총 4곳) | — |
| linear · `#F37942` α1 @0% → `#F7BD90` α0 @100% · 스타일 없음 | **핵심·핵심(닫힘)** — gait-force-section 막대 (총 10곳) | — |
| linear · `#F7BD90` α1 @0% → `#F37942` α0.43 @100% · 스타일 없음 | **핵심·핵심(닫힘)** — gait-force-section 막대 | `#F7BD90` α1 → `#F37942` α0.69<br>`#F7BD90` α1 → `#F37942` α0.63 |
| linear · `#F7BD90` α1 @0% → `#F37942` α0.69 @100% · 스타일 없음 | **핵심** — gait-force-section 현재 단계 막대 | `#F7BD90` α1 → `#F37942` α0.43<br>`#F7BD90` α1 → `#F37942` α0.63 |
| linear · `#F7BD90` α1 @0% → `#F37942` α0.63 @100% · 스타일 없음 | **핵심(닫힘)** — gait-force-section 현재 단계 막대 | `#F7BD90` α1 → `#F37942` α0.43<br>`#F7BD90` α1 → `#F37942` α0.69 |

> 그라디언트 방향(각도)은 이번 조회에서 기록하지 않았습니다 — 확인 불가.

---

## 2. Typography

자간은 모든 텍스트에서 0%, 대소문자 변환 없음.

> 2026-12-08 갱신: 아래 표의 `display`·`heading/md`·`heading/sm`·`title/md-strong`·`title/sm`은 **Pyeojin Gothic**(2026-12-10 사용자 확정 — 12-08의 ‘42dot Sans’ 기록은 틀림), `nav/*`는 현재 **Pyeojin Gothic**(조사 당시 Manrope)입니다. 메뉴 라벨은 국문(대시보드·착화감 분석·나의 신발·활동 기록 / 발 프로필·설정, 섹션 메뉴·개인)으로 바뀌었습니다. 신규 스타일 `heading/md-medium`·`body/sm-relaxed`·`body/sm-relaxed-strong`은 8-2를 봅니다.

| 실제 값 (폰트 · 굵기 · 크기 · 줄 높이) | 사용 위치 | 비슷한 값 |
|---|---|---|
| Manrope · Bold · 40px · auto · 스타일 brand/logo | **메인·핵심·Menubar** — logo-row › LOGO "LOGO" | — |
| ~~Manrope · Bold · 15px · auto · 스타일 nav/active~~ → 12-08 Pyeojin Gothic Bold 15 (8-2) | **메인·핵심·Menubar** — nav-item (active) "Overview", "Fit Analysis" | — |
| ~~Manrope · Regular · 14px · auto · 스타일 nav/default~~ → 12-08 Pyeojin Gothic Regular 14 (8-2) | **메인·핵심·Menubar** — nav-item "Fit Analysis", "My Shoes", "Activity Log" 외 (총 15곳) | — |
| ~~Manrope · Regular · 11px · auto · 스타일 nav/section~~ → 12-08 Pyeojin Gothic Regular 11 (8-2) | **메인·핵심·Menubar** — section-label "WORKSPACE", "PERSONAL" 외 (총 6곳) | — |
| Orbitron · Regular · 64px · auto · 스타일 num/hero | **메인·메인(닫힘)·핵심·핵심(닫힘)** — today-score › 5.8; score-row › 5.8; 일러스트 수치 6.8 외 (총 6곳) | — |
| Orbitron · Regular · 40px · auto · 스타일 num/xl | **나의 신발** — value › number "128", "486h", "612km", "-18%" | — |
| Orbitron · Regular · 32px · auto · 스타일 num/lg | **메인·메인(닫힘)·핵심·핵심(닫힘)** — 발 수치 "3.0", "7.0", "6.0"; time-trend "6.8" 외 (총 8곳) | SemiBold 32 |
| Orbitron · SemiBold · 32px · auto · 스타일 num/lg-strong | **메인·메인(닫힘)** — stat › "+1.2" | Regular 32 |
| Orbitron · Regular · 24px · auto · 스타일 num/md | **메인·메인(닫힘)** — score-row › "/ 10"; stat › Value "8,420", "4.5h" 외 (총 10곳) | — |
| Orbitron · Regular · 12px · auto · 스타일 num/sm | **핵심·핵심(닫힘)·나의 신발** — score-row " / 10", "+5.8"; bar-label "9.0 / 10" 외 (총 6곳) | — |
| Pyeojin Gothic · Bold · 44px · 54px · 스타일 display | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — page-header "오늘 내 발의 상태는 어떤가요?"; title-block "나의 착화감 분석"; "나의 신발" | — |
| Pyeojin Gothic · Bold · 22px · auto · 스타일 heading/md | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Card** — card-header "시간대별 착화감 변화"; "발 앞부분의 피로감이 높아요."; stat "발볼" 외 (총 20곳) | Bold 20 |
| Pyeojin Gothic · Bold · 20px · auto · 스타일 heading/sm | **메인·메인(닫힘)·핵심·핵심(닫힘)** — score-header "오늘의 착화감"; section-header "보행 중 발에 가해지는 힘"; "Control Panel" 외 (총 6곳) | Bold 22, Regular 20 |
| Pyeojin Gothic · Regular · 20px · auto · 스타일 body/xl | **메인·메인(닫힘)·나의 신발** — date-nav "2026.12.05" | Bold 20 |
| Pyeojin Gothic · Semi-bold · 18px · auto · 스타일 title/lg | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — shoe-info "일상 운동화"; section-header "보통"; info › name 외 (총 7곳) | Semi-bold 16 |
| Pyeojin Gothic · Bold · 16px · auto · 스타일 title/md-strong | **메인·메인(닫힘)** — timeline-header "활동 타임라인" | Regular 16, Semi-bold 16, Bold 14 |
| Pyeojin Gothic · Semi-bold · 16px · auto · 스타일 title/md | **메인·메인(닫힘)·나의 신발** — tab "피로감"(선택); value › unit "회" | Semi-bold 18, Bold 16, Regular 16, Semi-bold 14 |
| Pyeojin Gothic · Regular · 16px · auto · 스타일 body/lg | **메인·메인(닫힘)·핵심·핵심(닫힘)** — tab "압박감", "쓸림"; 발 부위 라벨 "발볼" 외 (총 12곳) | Bold 16, Semi-bold 16, Regular 14 |
| Pyeojin Gothic · Bold · 14px · auto · 스타일 title/sm | **핵심·핵심(닫힘)·나의 신발** — title-block "MY FOOT PROFILE"; foot-status "오늘의 발 상태"; Select 값 "일상 운동화" 외 (총 10곳) | Bold 16, Regular 14, Semi-bold 14 |
| Pyeojin Gothic · Semi-bold · 14px · auto · 스타일 body/md-strong | **메인·메인(닫힘)** — date-range "11.29 — 12.05" | Semi-bold 16, Bold 14, Regular 14 |
| Pyeojin Gothic · Regular · 14px · auto · 스타일 body/md | **메인·메인(닫힘)·나의 신발** — card-header "14:00 체감 피로감"; page-header › subtitle 외 (총 8곳) | Regular 16, Bold 14, Semi-bold 14, Regular 13, Regular 12 |
| Pyeojin Gothic · Medium · 13px · auto · 스타일 body/sm-medium | **핵심·핵심(닫힘)** — summary-row "오래 신을수록 피로감이…"; tab "신발별"(선택) 외 (총 4곳) | Regular 13 |
| Pyeojin Gothic · Regular · 13px · auto · 스타일 body/sm | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Card** — score-header "평균 피로감"; chip "이동", "실내 활동" 외 (총 47곳) | Regular 14, Medium 13, Regular 12, Regular 11 |
| Pyeojin Gothic · Regular · 12px · auto · 스타일 caption/lg | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — scale-labels "통증 없음", "매우 강함"; chart 축 "08시" 외 (총 70곳) | Regular 14, Regular 13, Regular 11, Regular 10 |
| Pyeojin Gothic · Regular · 11px · auto · 스타일 caption/md | **메인·메인(닫힘)·핵심·핵심(닫힘)** — chart/7day-trend 축 "10", "7.5", "5" 외 (총 22곳) | Regular 13, Regular 12, Regular 10 |
| Pyeojin Gothic · Regular · 10px · auto · 스타일 caption/sm | **핵심·핵심(닫힘)** — gait-force-section "착지 전", "초기 접촉", "발바닥 접촉" 외 (총 40곳) | Regular 12, Regular 11 |

---

## 3. Spacing

### 3-1. 요소 사이 간격 (auto-layout gap)

| 실제 값 | 사용 위치 | 비슷한 값 |
|---|---|---|
| 4px (가로) · space/1 | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — heat-legend › scale; content › score-row; timeline-header › timeline-chips 외 (총 24곳) | — |
| 4px (세로) · space/1 | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — stats › stat; stats-row › stat; shoe-row › shoe-info 외 (총 28곳) | — |
| 8px (가로) · space/2 | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — header-actions › date-nav; chart-controls › date-range; foot-status › status-tags 외 (총 15곳) | 10px |
| 8px (세로) · space/2 | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — menubar › sidebar-content; nav-section › nav-list 외 (총 37곳) | 10px |
| 10px (가로) · layout/gutter | **메인·메인(닫힘)·나의 신발** — dashboard-grid › row-top; section/owned-shoes › shoe-cards; lower-row 외 (총 4곳) | 8px, 12px |
| 10px (세로) · layout/gutter | **메인·메인(닫힘)·핵심·핵심(닫힘)** — dashboard-grid; row-top › right-column; right-column 외 (총 6곳) | 8px, 12px |
| 12px (가로) · space/3 | **메인·메인(닫힘)·핵심·핵심(닫힘)·Menubar** — nav-item(아이콘-라벨); page-header › metric-tabs 외 (총 24곳) | 10px |
| 12px (세로) · space/3 | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar·Card** — nav › nav-section; card/hourly-trend › content 외 (총 43곳) | 10px |
| 16px (가로) · space/4 | **나의 신발** — card/shoe › Content › content(사진-정보) | — |
| 16px (세로) · space/4 | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — card/today-activity › worn-shoe; sidebar-content › nav(닫힘) 외 (총 19곳) | — |
| 20px (세로) · space/5 | **핵심·핵심(닫힘)** — gait-force-section | — |
| 24px (가로) · space/6 | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — header-actions; chart-controls › legend 외 (총 9곳) | — |
| 24px (세로) · space/6 | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — sidebar-content › nav; page-header; content › stats-grid 외 (총 11곳) | — |
| 40px (세로) · space/10 | **메인(닫힘)·핵심(닫힘)·나의 신발·Menubar** — 접힘형 menubar › sidebar-content 외 (총 4곳) | — |
| space-between (가로) | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — sidebar-content › logo-row; heat-legend › scale-labels; content › card-header 외 (총 21곳) | — |
| space-between (세로) | **메인·메인(닫힘)·나의 신발** — card/hourly-trend; card/daily-insight; card/today-activity 외 (총 7곳) | — |

### 3-2. 안쪽 여백 (padding: 위 / 오른쪽 / 아래 / 왼쪽)

| 실제 값 | 사용 위치 | 비슷한 값 |
|---|---|---|
| 0 / 12 / 0 / 12 · space/3 | **메인·핵심·핵심(닫힘)·Menubar** — section-label; nav-divider(펼침) 외 (총 13곳) | 0 / 16 / 0 / 16 |
| 0 / 16 / 0 / 16 · space/4 | **메인·메인(닫힘)·핵심·핵심(닫힘)·Menubar** — nav-item; timeline-chips › chip 외 (총 30곳) | 0 / 12 / 0 / 12, 0 / 20 / 0 / 20 |
| 0 / 20 / 0 / 20 · space/5 | **핵심·핵심(닫힘)** — card-header › tabs › tab 외 (총 6곳) | 0 / 16 / 0 / 16, 0 / 24 / 0 / 24 |
| 0 / 24 / 0 / 24 · space/6 | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — metric-tabs › tab; status-tags › tag; cushion-change › Tag 외 (총 11곳) | 0 / 20 / 0 / 20 |
| 0 / 4 / 0 / 4 · space/1 | **메인(닫힘)·핵심(닫힘)·나의 신발·Menubar** — nav-divider(접힘) (총 4곳) | — |
| 24 / 24 / 24 / 24 · space/6 | **메인·메인(닫힘)·나의 신발·Card** — card/hourly-trend; card/7day-trend; card/wear-summary 외 (총 9곳) | — |
| 24 / 16 / 24 / 16 · space/6, space/4 | **메인·메인(닫힘)** — card/daily-insight; card/today-activity (총 4곳) | 20 / 16 / 20 / 16 |
| 20 / 16 / 20 / 16 · space/5, space/4 | **핵심·핵심(닫힘)** — control-panel | 24 / 16 / 24 / 16, 16 / 16 / 16 / 16 |
| 16 / 16 / 16 / 16 · space/4 | **핵심·핵심(닫힘)·나의 신발** — card/time-trend; card/condition-compare; card/shoe 외 (총 7곳) | 20 / 16 / 20 / 16 |
| 0 / 0 / 16 / 0 · space/4 | **나의 신발** — stats › stat (구분선 위 여백) | — |
| 8 / 0 / 0 / 0 · space/2 | **나의 신발** — cushion-change › bars | — |

### 3-3. 프레임 안 배치 위치 (auto-layout 밖, 1440×1024 프레임 기준 px)

| 프레임 | 레이어 | 왼쪽 x | 위 y | 오른쪽 끝 | 아래 끝 |
|---|---|---|---|---|---|
| 메인 | menubar | 0 | 0 | 240 | 1024 |
| 메인 | header-actions | 1106 | 32 | 1408 | 72 |
| 메인 | page-header | 272 | 96 | 692 | 263 |
| 메인 | today-score | 272 | **295** | 393 | **423** |
| 메인 | heat-legend | 272 | **934.76** | 678.44 | **975** |
| 메인 | dashboard-grid | 749 | 98 | 1408 | 975 |
| 메인 | Group 150 (히트맵 일러스트) | 380 | 380 | 629.45 | 910 |
| 메인 | Group 59 (부위 수치·지시선) | 327 | 450.42 | 733 | 849 |
| 메인(닫힘) | Group 149 (사이드바) | 0 | 0 | 126 | 1024 |
| 메인(닫힘) | header-actions | 1106 | 32 | 1408 | 72 |
| 메인(닫힘) | page-header | 112 | 96 | 532 | 263 |
| 메인(닫힘) | today-score | 112 | **295** | 233 | **423** |
| 메인(닫힘) | heat-legend | 112 | **934.76** | 518.44 | **975** |
| 메인(닫힘) | dashboard-grid | 638 | 98 | 1408 | 975 |
| 메인(닫힘) | Group 150 | 229 | 382 | 491.16 | 910 |
| 메인(닫힘) | Group 59 | 172 | 450.42 | 578 | 849 |
| 핵심 | menubar | 0 | 0 | 240 | 1024 |
| 핵심 | header-actions | 1314 | 32 | 1408 | 72 |
| 핵심 | page-header | 272 | 96 | 781 | 265 |
| 핵심 | control-panel | 272 | **297** | 481 | **731** |
| 핵심 | right-column | 1117 | 212 | 1408 | 772.38 |
| 핵심 | gait-force-section | 272 | 803 | 1408 | 995.82 |
| 핵심 | Group 160 (발 일러스트) | 559 | 301 | 1023 | 723 |
| 핵심(닫힘) | Group 149 | 0 | 0 | 126 | 1024 |
| 핵심(닫힘) | header-actions | 1314 | 32 | 1408 | 72 |
| 핵심(닫힘) | page-header | 112 | 96 | 621 | 265 |
| 핵심(닫힘) | control-panel | 112 | **297** | 331 | **736** |
| 핵심(닫힘) | right-column | 1100 | 212 | 1408 | 772.38 |
| 핵심(닫힘) | gait-force-section | 112 | 803 | 1408 | 995.03 |
| 핵심(닫힘) | Group 160 | 399 | 255 | 999 | 751 |
| 나의 신발 | Menubar | 0 | 0 | 80 | 1024 |
| 나의 신발 | header-actions | 1106 | 32 | 1408 | 72 |
| 나의 신발 | page-header | 112 | 96 | 458 | 179 |
| 나의 신발 | section/owned-shoes | 112 | 218 | 1408 | 388 |
| 나의 신발 | lower-row | 112 | 410 | 1408 | 975 |

> 2026-12-08 갱신: 굵게 표시한 값은 Page Header ↔ 본문 32 규칙으로 옮긴 위치입니다(메인 today-score 291 → 295, 핵심 control-panel 294 → 297, 핵심(닫힘) 288 → 297). 조사 당시 다르던 핵심 2장의 header-actions 위 33과 핵심(닫힘) page-header 위 101은 이미 32 · 96으로 맞춰져 있음을 확인했습니다. 핵심 2장의 gait-force-section 아래 끝 995는 의도된 예외입니다.

---

## 4. Dimension (요소 자체 너비×높이, px)

| 실제 값 | 사용 위치 | 비슷한 값 |
|---|---|---|
| 1440×1024 | **모든 화면 프레임** | — |
| 1296×565 | **나의 신발** — lower-row | — |
| 770×877 | **메인(닫힘)** — dashboard-grid | — |
| 659×877 | **메인** — dashboard-grid | — |
| 770×565 | **나의 신발** — lower-row › card/shoe-condition | — |
| 770×546 | **메인(닫힘)** — dashboard-grid › row-top | — |
| 659×546 | **메인** — dashboard-grid › row-top | — |
| 600×496 | **핵심(닫힘)** — Group 160 (일러스트 영역, 내부 제외) | — |
| 516×565 | **나의 신발** — lower-row › card/wear-summary | — |
| 1296×192 | **핵심(닫힘)** — gait-force-section | — |
| 1136×192.8 | **핵심** — gait-force-section | — |
| 770×321 | **메인(닫힘)** — card/7day-trend | — |
| 659×321 | **메인** — card/7day-trend | — |
| 240×1024 | **메인·핵심·Menubar** — menubar (펼침) | — |
| 80×1024 | **메인(닫힘)·핵심(닫힘)·나의 신발·Menubar** — menubar (접힘) 외 (총 6곳) | — |
| 441×546 | **메인(닫힘)** — card/hourly-trend | — |
| 378×546 | **메인** — card/hourly-trend | — |
| 1296×170 | **나의 신발** — section/owned-shoes | — |
| 1296×128 | **나의 신발** — section/owned-shoes › shoe-cards | — |
| 464×422 | **핵심** — Group 160 (일러스트 영역, 내부 제외) | — |
| 319×546 | **메인(닫힘)** — row-top › right-column | — |
| 271×546 | **메인** — row-top › right-column | — |
| 308×560.4 | **핵심(닫힘)** — right-column | — |
| 291×560.4 | **핵심** — right-column | — |
| 262.2×528 | **메인(닫힘)** — Group 150 (일러스트 영역, 내부 제외) | — |
| 249.4×530 | **메인** — Group 150 (일러스트 영역, 내부 제외) | — |
| 530×249 / 528×248 | **메인·메인(닫힘)** — image 25 (히트맵 이미지 컨테이너) | — |
| 727×175 | **메인(닫힘)** — chart/7day-trend | — |
| 623×175 | **메인** — chart/7day-trend | — |
| 393×350.2 | **메인(닫힘)** — card/hourly-trend › content | — |
| 330×346 | **메인** — card/hourly-trend › content | — |
| 378×300 | **Card** — 원본 기본 크기 (White·Warm·Cool) | — |
| 319×313 | **메인(닫힘)** — card/today-activity | — |
| 271×313 | **메인** — card/today-activity | — |
| 308×301.4 | **핵심(닫힘)** — card/time-trend | — |
| 291×301.4 | **핵심** — card/time-trend | — |
| 308×249 | **핵심(닫힘)** — card/condition-compare | — |
| 291×249 | **핵심** — card/condition-compare | — |
| 319×223 | **메인(닫힘)** — card/daily-insight | — |
| 271×223 | **메인** — card/daily-insight | — |
| 219×439 | **핵심(닫힘)** — control-panel | — |
| 209×434 | **핵심** — control-panel | — |
| 509×169 | **핵심·핵심(닫힘)** — page-header | — |
| 420×167 | **메인·메인(닫힘)** — page-header | — |
| 346×83 | **나의 신발** — page-header | — |
| 390×192 | **메인(닫힘)** — chart/hourly-trend | — |
| 333×191 | **메인** — chart/hourly-trend | — |
| 276×154 | **핵심(닫힘)** — chart/time-trend | — |
| 261×154 | **핵심** — chart/time-trend | — |
| 278×141 | **핵심(닫힘)** — chart/condition-compare | — |
| 263×141 | **핵심** — chart/condition-compare | — |
| 176×455 | **메인·핵심·Menubar** — sidebar-content (펼침) | — |
| 48×448.5 | **메인(닫힘)·핵심(닫힘)·나의 신발·Menubar** — sidebar-content (접힘) 외 (총 4곳) | — |
| 176×55 | **메인·핵심·Menubar** — logo-row | 177×52 |
| 427.3×128 | **나의 신발** — card/shoe (selected) | 424.3×128 |
| 424.3×128 | **나의 신발** — card/shoe | 427.3×128 |
| 150×330 | **나의 신발** — sole-illustration (일러스트 영역, 내부 제외) | — |
| 468×87 / 468×86 | **나의 신발** — stats › stat | 서로 비슷 |
| 429×86 | **나의 신발** — cushion-change › bars | — |
| 429×8 | **나의 신발** — bar-row › track | — |
| 406.4×40.2 | **메인·메인(닫힘)** — heat-legend | — |
| 406.4×13.2 | **메인·메인(닫힘)** — heat-legend › scale | — |
| 121×128 | **메인·메인(닫힘)** — today-score | — |
| 420×35 | **메인·메인(닫힘)** — metric-tabs | — |
| 302×40 | **메인·메인(닫힘)·나의 신발** — header-actions (날짜 이동 포함) | — |
| 94×40 | **핵심·핵심(닫힘)** — header-actions (알림·프로필만) | — |
| 184×30 | **메인·메인(닫힘)·나의 신발** — date-nav | 187×28 |
| 214×58 | **핵심·핵심(닫힘)** — foot-status | — |
| 214×29 | **핵심·핵심(닫힘)** — status-tags | — |
| 187×67 / 177×66 | **핵심(닫힘) / 핵심** — control-panel › field (착용 신발·활동 유형·지면 유형) | 176.3×65 |
| 187×42 / 177×42 | **핵심(닫힘) / 핵심** — Select(dropdown), option-group | 176×43 |
| 187×28 / 177×28 | **핵심(닫힘) / 핵심** — field/착지 유형 › segmented | 184×30 |
| 187×24 / 177×24 | **핵심(닫힘) / 핵심** — field/관찰 방향 › segmented | — |
| 176×43 | **메인·핵심·Menubar** — Nav Item (펼침) 외 (총 18곳) | 177×42 |
| 48×48 | **메인(닫힘)·핵심(닫힘)·나의 신발·Menubar** — Nav Item (접힘) 외 (총 24곳) | — |
| 176×0 / 48×0 | **펼침 / 접힘 사이드바** — nav-divider (선 높이 0) | — |
| 132×35 | **메인·메인(닫힘)** — Tab Large 외 (총 6곳) | — |
| 78.1×24 / 76.1×24 | **핵심(닫힘) / 핵심** — Tab Medium (신발별·지면별·착지별) | 80.8×21.9 |
| 91.5×24 / 86.5×24 | **핵심(닫힘) / 핵심** — Tab Small (관찰 방향) | — |
| 59.7×42 / 56.3×42 | **핵심(닫힘) / 핵심** — Option Radio | — |
| 59.7×28 / 56.3×28 | **핵심(닫힘) / 핵심** — Option Text | — |
| 119×36 · 110×36 · 102×36 · 94×36 · 83×36 · 71×36 · 61×36 | **메인·메인(닫힘)** — Chip (활동 타임라인, 글자 길이에 따라 다름) | 110×36 ↔ 112×39 |
| 103×29 | **핵심·핵심(닫힘)** — Tag 외 (총 4곳) | — |
| 123×29 | **나의 신발** — cushion-change › Tag | — |
| 144×50 · 120×50 · 80.8×50 · 71.6×50 · 69.7×50 · 61.8×50 | **메인·메인(닫힘)** — Stat (오늘의 활동) | 147×50 ↔ 144×50, 123×50 ↔ 120×50 |
| 144×46.2 / 120×46.2 · 61×59.7 | **메인(닫힘) / 메인** — Daily Insight stat | — |
| 96×96 | **나의 신발** — card/shoe › photo (이미지 컨테이너·placeholder) | — |
| 65×65 | **메인(닫힘)** — Rectangle 33 (신발 이미지 컨테이너) | — |
| 56.1×65 | **메인** — Rectangle 33 (신발 이미지 컨테이너) | — |
| 40×40 | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발** — 프로필 Mask group (이미지 컨테이너) | — |
| 36×36 | **메인(닫힘)·핵심(닫힘)·나의 신발·Menubar** — 접힘형 토글 뒤 흰 원 `left` | — |
| 30×30 | **모든 화면·Menubar** — Icon Button, 알림 아이콘 외 (총 20곳) | 27.9×27.9, 27.8×27.8 |
| ~~27.9×27.9 / 27.8×27.8~~ → 30×30 | **메인** — card-header 화살표 아이콘 (2026-12-08 30으로 수정) | 30×30 |
| 20×20 | **모든 화면·Menubar** — 메뉴·꺾쇠 아이콘 외 (총 61곳) | 20.5×20.5, 19×19, 17×17 |
| ~~20.5×20.5 / 19×19~~ → 20×20 | **메인(닫힘) / 메인** — date-range 꺾쇠 (2026-12-08 20으로 수정) | 20×20 |
| 17×17 / 16×16 | **핵심(닫힘) / 핵심** — gait-force-section 달리기 아이콘 | 19×19, 20×20 |
| 14.7×14.7 / 14.3×14.3 | **핵심(닫힘) / 핵심** — metric-select 꺾쇠 | 12×12 |
| 12×12 | **핵심·핵심(닫힘)** — Option › Radio 아이콘 외 (총 6곳) | 10×10 |
| 10×10 | **나의 신발** — wear-item › dot | 12×12, 8×8 |
| 8×8 | **메인·메인(닫힘)** — Legend Item › Dot 외 (총 6곳) | 10×10 |
| 44×14 / 33×14 | **메인·메인(닫힘)** — Legend Item (피로감·압박감 / 쓸림) | — |
| 169×14 | **메인·메인(닫힘)** — chart-controls › legend | — |
| 135.5×20.5 / 126×19 | **메인(닫힘) / 메인** — date-range | — |

> 열림·닫힘 시안은 같은 요소라도 사이드바 폭 차이로 너비가 다릅니다 (예: card/hourly-trend 378 ↔ 441). 위 표의 "A / B"는 같은 요소의 두 버전입니다.

---

## 5. Radius

| 실제 값 | 사용 위치 | 비슷한 값 |
|---|---|---|
| 5px · radius/sm | **핵심·핵심(닫힘)** — Select(dropdown) 177×42; Option 56.3×42 외 (총 16곳) | — |
| 10px · radius/md | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — Rectangle 33 신발 이미지 컨테이너 56.1×65; Nav Item(접힘) 48×48; control-panel; photo 96×96 외 (총 31곳) | — |
| 20px · radius/lg | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Card** — card/hourly-trend 378×546; card/daily-insight 271×223; card/today-activity 271×313 외 (총 20곳) | — |
| 999px (완전 둥근 알약) · radius/full | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Menubar** — Icon Button 30×30; Nav Item(펼침) 176×43; Tab·Chip·Tag 외 (총 68곳) | — |
| 원형 (ellipse) | **메인·메인(닫힘)·나의 신발** — Legend Dot 8×8; wear-item dot 10×10 외 (총 9곳) | — |

> 프로필 이미지(40×40)는 `Mask group`으로 잘려 있어 radius 값이 따로 없습니다. 마스크 도형의 모양은 이번 조회에서 확인하지 않았습니다 — 확인 불가.

---

## 6. Elevation

| 실제 값 | 사용 위치 | 비슷한 값 |
|---|---|---|
| drop shadow · `#182A30` α0.04 · x 0 · y 4 · blur 20 · spread 0 · 스타일 shadow/card | **메인·메인(닫힘)·핵심·핵심(닫힘)·나의 신발·Card** — card/hourly-trend; card/daily-insight; card/today-activity; control-panel 외 (총 18곳) | — |

> 일러스트 내부 효과(핵심 `Group 160`의 layer blur 31.1, 나의 신발 마모 영역의 layer blur 14)는 제외했습니다.

---

## 참고: 선 두께 (Stroke)

| 실제 값 (두께 · 종류 · 정렬) | 사용 위치 | 비슷한 값 |
|---|---|---|
| 0.6px · 실선 · 가운데 | **핵심·핵심(닫힘)** — chart/condition-compare 격자 외 (총 24곳) | 1px |
| 1px · 실선 · 가운데 | **메인·메인(닫힘)·핵심·핵심(닫힘)·Menubar** — nav-divider; daily-insight 구분선; worn-shoe 구분선 외 (총 79곳) | 0.6px, 1.4px, 1.5px |
| 1px · 실선 · 안쪽 | **메인·메인(닫힘)·핵심·핵심(닫힘)** — Tab·Chip·Option·Select 테두리 외 (총 38곳) | 0.6px, 1.4px, 1.5px |
| 1px · 점선 4/4 · 가운데 | **메인·메인(닫힘)** — chart/hourly-trend·chart/7day-trend 보조선 (총 18곳) | 점선 3/4 |
| 1px · 점선 3/4 · 가운데 | **핵심·핵심(닫힘)** — chart/time-trend 보조선 (총 6곳) | 점선 4/4 |
| 1.4px · 실선 · 가운데 | **핵심·핵심(닫힘)** — chart/condition-compare 범위선 (총 8곳) | 1px, 1.5px, 1.6px |
| 1.5px · 실선 · 가운데 | **모든 화면·Menubar** — 꺾쇠·화살표·메뉴 아이콘 외 (총 37곳) | 1.4px, 1.6px, 2px |
| 1.5px · 점선 4/4 · 가운데 | **메인·메인(닫힘)** — chart/hourly-trend 14시 세로선 | — |
| 1.5px · 실선 · 안쪽 | **나의 신발** — card/shoe (selected) 테두리 | 1px 안쪽 |
| 1.6px · 실선 · 가운데 | **모든 화면·Menubar** — 메뉴 아이콘 일부 (총 7곳) | 1.5px, 2px |
| 1.6px · 점선 5/4 · 가운데 | **핵심·핵심(닫힘)** — chart/time-trend 러닝화 선 (총 4곳) | — |
| 2px · 실선 · 가운데 | **모든 화면·Menubar** — 메뉴 아이콘; chart/hourly-trend 외 (총 33곳) | 1.5px, 1.6px, 2.3px |
| 2.3px · 실선 · 가운데 | **메인·메인(닫힘)·핵심·핵심(닫힘)** — chart/7day-trend·chart/time-trend 데이터 선 (총 8곳) | 2px |
| 3px · 실선 · 가운데 | **메인·메인(닫힘)** — chart/hourly-trend 추세선 | — |
| 아래만 1px · 실선 · 안쪽 | **나의 신발** — stats › stat 구분선 | — |

---

> 2026-12-08: 메인 2장 `Group 59`의 발 부위 지시선·끝점(#888888, 선 1px)을 `icon/neutral/muted`에 연결했습니다(조사 당시 변수 없음). 핵심 Control Panel 안 구분선(`Vector`, #D5E3E5, 높이 0)은 `border/control/default`에 연결했습니다.

## 7. 최신 화면 추가 조사 (2026-12-08)

> 대상: **신발1024** = `나의 신발 · 일상 운동화 · 1024`(130:2523), **발프로필** = `나의 발 프로필`(137:2682), **Button**(162:3073), **Meta Chip**(162:3078). 표기 방식은 1~6장과 같습니다(굵은 글씨 = 쓰인 곳, 그 뒤 = 레이어 경로 최대 3곳, "총 N곳" = 전체 횟수, "변수/스타일" = 연결된 이름).
>
> **제외한 것**: 사진(`photo`, `photo/top-view`, 썸네일 `image`, 프로필 `Mask group`)의 이미지 내부, 아이콘 인스턴스(`icon/*`) 내부 벡터. 신발 손상 상태의 마모 일러스트 `illustration/heel-outer-wear`는 그림 요소라 7-8에 따로 적고 아래 표에서는 뺐습니다.

### 7-1. Color

**채우기 (fill)**

| 실제 값 | 사용 위치 | 비고 |
|---|---|---|
| `#FFFFFF` · surface/card/default | **신발1024·발프로필·Button·Meta Chip** — section-header › button/add-shoe; shoe-cards › card/shoe; body › card/sole-wear 외 (총 22곳) | |
| `#D5E3E5` · surface/control/subtle | **신발1024·발프로필·Meta Chip** — Menubar › left; date-nav › left·right; photo (placeholder); meta-chip Source 외 (총 11곳) | |
| `#FFFFFF` · background/sidebar/default | **신발1024·발프로필** — Menubar › menubar; Menubar › left (총 4곳) | |
| `#303435` · text/primary/default | **신발1024·발프로필** — sidebar-content › logo `S.` Vector (총 4곳) | |
| `#FBE1CF` · surface/control/selected | **신발1024·Button** — card/shoe (selected); wear-selector › wear-option/1; Button Primary (총 4곳) | |
| `#8CBAC2` · surface/tag/light | **신발1024** — title-row › Tag(쿠션 상태 · 보통); ratio-bar › run 16%; legend-item › dot | |
| `#345F69` · chart/line/strong | **신발1024** — bar-row › track › value(처음 착용); ratio-bar › walk 84%; legend-item › dot | |
| `#E66A32` · chart/metric/fatigue | **신발1024** — bar-row › track › value(현재) | |
| `#F8FAFA` · background/page/default | **신발1024·발프로필** — 프레임 배경 Vector | |
| `#F8FAFA` · surface/panel/default | **신발1024** — wear-detail/뒤꿈치 바깥쪽 | |
| `#DDDDDD` · border/divider/default | **신발1024·발프로필** — Menubar › menubar 경계 Vector | |
| `#FDE8DC` · surface/nav/active | **신발1024·발프로필** — nav-item (active) | |
| `#F37942` · chart/heat/level4 | **신발1024** — wear-record › dot(높음) | |
| `#F8B997` · chart/heat/level3 | **신발1024** — wear-record › dot(보통) | |
| `#FBD2AF` · chart/heat/level2 | **신발1024** — wear-record › dot(낮음) | |
| `#D5E3E5` · surface/control/subtle | **신발1024·발프로필** — account › Mask group 바탕 Vector | 프로필 사진 마스크 바탕. 2026-12-08 변수 연결(조사 당시 변수 없음) — Page 4 화면 9장 모두 |

**선 (stroke)**

| 실제 값 (색 · 두께 · 종류 · 정렬 · 변수) | 사용 위치 |
|---|---|
| `#82A9B0` · 1px 실선 · 안쪽 · border/control/strong | **신발1024·발프로필·Button·Meta Chip** — button/add-shoe; meta-chip/period; button/secondary 다시 측정하기 외 (총 6곳) |
| `#D5E3E5` · 1px 실선 · 안쪽 · border/control/default | **신발1024·발프로필** — wear-option/2·3; input/체중 외 (총 5곳) |
| `#F5B38D` · 1px 실선 · 안쪽 · border/control/selected | **신발1024·Button** — wear-option/1; marker-label; Button Primary (총 4곳) |
| `#F5B38D` · **1.5px** 실선 · 안쪽 · border/control/selected | **신발1024** — card/shoe (selected) |
| `#82A9B0` · **2px** 실선 · 안쪽 · border/control/strong | **발프로필** — thumbnails › thumb (selected) › image |
| `#F37942` · 2px 점선 6/4 · 안쪽 · chart/highlight/default | **신발1024** — wear-detail › marker/뒤꿈치 바깥쪽 (타원 117×111) |
| `#4D2020` · 아래만 1px · 안쪽 · border/divider/on-gradient · **α1** (규칙상 0.24인데 적용 안 됨 — Foot Profile 수정 때 맞출 예정) | **발프로필** — trait-rows › result/발볼 너비·발등 높이 |
| `#4D2020` · 위만 1px · 안쪽 · border/divider/on-gradient · 선 투명도 0.24 | **신발1024** — card/cumulative-wear › per-wear (2026-12-08 수정, 이전 border/divider/default) |
| `#DDDDDD` · 1px 점선 4/4 · 안쪽 · border/divider/default | **Button·Meta Chip** — 컴포넌트 세트 테두리(캔버스 표시용, 화면에 쓰이지 않음) |

**텍스트**

| 실제 값 | 사용 위치 |
|---|---|
| `#303435` · text/primary/default | **신발1024·발프로필·Meta Chip** — page-header › title; title-group › 보유 신발; info › name 외 (총 62곳) |
| `#626D70` · text/secondary/default | **신발1024·발프로필·Button·Meta Chip** — page-header › subtitle; button/add-shoe › Label; info › spec 외 (총 33곳) |
| `#888888` · text/tertiary/default | **신발1024·발프로필** — date-nav › 2026.12.05; title-group › 3켤레; info › spec 외 (총 11곳). 그라디언트 카드 위 3곳은 2026-12-08 text/secondary로 변경 |
| `#A84923` · text/control/selected | **신발1024·Button** — wear-option/1 라벨; Button Primary Label(Large·Small) |
| `#E66A32` · text/accent/default | **신발1024** — marker-label › ‘뒤꿈치 바깥쪽 · 마모 높음’; wear-record › level ‘높음’ (총 2곳). 발프로필에는 없음 |

**그라디언트** — 1-4와 같은 값만 사용

| 실제 값 | 사용 위치 |
|---|---|
| linear · `#F2F4F5` @0% → `#F7BD90` @54% → `#F37942` @100% · 스타일 card/warm | **신발1024** — row/top › card/cushion-change / **발프로필** — right-column › card/ai-foot-analysis |
| linear · `#F2F4F5` @0% → `#D5E3E5` @44% → `#8CBAC2` @100% · 스타일 card/cool | **신발1024** — row/top › card/cumulative-wear |

### 7-2. Typography

> 2026-12-08 오후 갱신: 아래 `heading/md`·`title/sm`·`display`는 Pyeojin Gothic입니다(2026-12-10 사용자 확정 — 이전 ‘42dot Sans’ 기록은 틀림). 오후 재점검에서 `title/lg`·`title/md`·`body/md-strong`·`body/sm-medium`을 쓰던 글자의 스타일 연결이 풀려 있어 다시 연결했습니다(값 변화 없음, DESIGN.md 로그 14).

새로 등장한 스타일: `num/hero-strong`. 최신 My Shoes에서는 `num/xl`(40)을 더 쓰지 않고 누적 수치를 `num/md`(24)로 표시합니다. 스타일이 연결되지 않은 텍스트 0개, 자간 0.

| 실제 값 (폰트 · 굵기 · 크기 · 줄 높이) | 사용 위치 |
|---|---|
| Pyeojin Gothic · Regular · 13px · auto · body/sm | **신발1024·발프로필** — record-source ‘마지막 점검일 2026.11.30’; wear-record 부위 ‘뒤꿈치 바깥쪽’ 외 (총 28곳) |
| Pyeojin Gothic · Regular · 12px · auto · caption/lg | **신발1024·발프로필·Meta Chip** — title-group ‘3켤레’; info ‘235 mm · 쿠션 보통 · 앞볼 여유’ 외 (총 27곳) |
| Pyeojin Gothic · Semi-bold · 16px · auto · title/md | **신발1024·발프로필·Button** — value ‘회’; date ‘월’·‘일’; Button Large Label 외 (총 15곳) |
| Pyeojin Gothic · Bold · 22px · auto · heading/md | **신발1024·발프로필** — ‘보유 신발’, ‘신발 손상 상태’, ‘체감 쿠션 변화’ 외 (총 10곳) |
| Orbitron · Regular · 24px · auto · num/md | **신발1024·발프로필** — ‘128’, ‘486h’, ‘612km’, 결과 행 수치 외 (총 10곳) |
| Pyeojin Gothic · Regular · 14px · auto · body/md | **신발1024·발프로필** — page-header subtitle; card-header 부제 외 (총 6곳) |
| Pyeojin Gothic · Bold · 14px · auto · title/sm | **신발1024·발프로필·Button** — ‘＋ 신발 추가하기’; Select 값 ‘55 kg’·‘235 mm’ 외 (총 6곳) |
| Pyeojin Gothic · Regular · 20px · auto · body/xl | **신발1024** — date-nav ‘2026.12.05’; ‘처음 신었을 때보다 쿠션감이 18% 줄었어요’; ‘뒤꿈치 바깥쪽 마모 확인’ |
| Pyeojin Gothic · Semi-bold · 18px · auto · title/lg | **신발1024** — card/shoe 이름 ‘일상 운동화’·‘러닝화’·‘슬립온’ |
| Pyeojin Gothic · Bold · 44px · 54px · display | **신발1024·발프로필** — ‘나의 신발’, ‘나의 발 프로필’ |
| Orbitron · Regular · 32px · auto · num/lg | **신발1024** — 다음 점검 ‘12’·‘14’ |
| Orbitron · Regular · 12px · auto · num/sm | **신발1024** — bar-label ‘9.0 / 10’·‘7.4 / 10’ |
| Orbitron · **Medium** · 64px · auto · num/hero-strong | **신발1024** — value ‘-18%’ |

### 7-3. Spacing

**요소 사이 간격 (auto-layout gap)**

| 실제 값 | 사용 위치 |
|---|---|
| 12px (세로) · space/3 | **신발1024·발프로필** — Card 슬롯 기본 간격(card/shoe › Content 등) (총 30곳) |
| 4px (세로) · space/1 | **신발1024·발프로필** — card-header(제목-부제); note-row › comparison-note 외 (총 27곳) |
| space-between (가로) | **신발1024·발프로필** — section-header; wear-record; title-row 외 (총 20곳) |
| 16px (세로) · space/4 | **신발1024·발프로필** — Menubar nav (총 19곳, 대부분 사이드바) |
| 8px (가로) · space/2 | **신발1024·발프로필·Button** — date-nav; title-group; Button 아이콘-라벨 외 (총 19곳) |
| 8px (세로) · space/2 | **신발1024·발프로필** — card/shoe › info; wear-records; bars › bar-row 외 (총 9곳) |
| BASELINE 정렬 (가로) | **신발1024** — title-group(보유 신발 + 3켤레); value(128 + 회); stat › value 외 (총 6곳) |
| 16px (가로) · space/4 | **신발1024·발프로필** — card/shoe 사진-정보; wear-detail 외 (총 6곳) |
| 10px (가로) · layout/gutter | **신발1024·발프로필** — shoe-cards; body; row/top 외 (총 5곳) |
| 10px (세로) · layout/gutter | **신발1024·발프로필** — body › right-column |
| 4px (가로) · space/1 | **신발1024** — value(숫자-단위); ratio-bar 외 (총 5곳) |
| 12px (가로) · space/3 | **신발1024·발프로필** — per-wear(Stat 2개); thumbnails; result › value 외 (총 5곳) |
| 24px (가로) · space/6 | **신발1024·발프로필** — header-actions; ratio-legend |
| 24px (세로) · space/6 | **신발1024·발프로필** — card/activity-share › content-root; traits-body |
| 40px (세로) · space/10 | **신발1024·발프로필** — Menubar › sidebar-content |
| space-between (세로) | **신발1024** — card/cumulative-wear, card/next-inspection의 content-root |
| 0px · 변수 없음 | nav-item, dot-wrap, photo/top-view 등 (총 39곳) — 자식이 하나이거나 겹침 배치 |

**안쪽 여백 (padding: 위 / 오른쪽 / 아래 / 왼쪽)**

| 실제 값 | 사용 위치 |
|---|---|
| 0 / 12 / 0 / 12 · space/3 | **신발1024·발프로필·Meta Chip** — meta-chip/점검 기록; meta-chip/period; input/체중 외 (총 8곳) |
| 24 / 24 / 24 / 24 · space/6 | **신발1024·발프로필** — card/sole-wear, card/cushion-change, card/cumulative-wear, 발프로필 카드 4장 (총 7곳) |
| 0 / 16 / 0 / 16 · space/4 | **신발1024·Button** — button/add-shoe(Small); wear-option/1·2·3(Tab Small) (총 6곳) |
| 16 / 16 / 16 / 16 · space/4 | **신발1024** — card/shoe × 3, card/activity-share, card/next-inspection (총 5곳) |
| 0 / 20 / 0 / 20 · space/5 | **발프로필·Button** — button/secondary 다시 측정하기; Button Large |
| 0 / 24 / 0 / 24 · space/6 | **신발1024** — title-row › Tag |
| 4 / 12 / 4 / 12 · space/1, space/3 | **신발1024** — wear-detail › marker-label |
| 8 / 0 / 0 / 0 · space/2 | **신발1024** — cushion-change › bars; per-wear(구분선 아래) |
| 0 / 0 / 12 / 0 · space/3 | **발프로필** — result/발볼 너비·발등 높이(구분선 위) |
| 0 / 4 / 0 / 4 · space/1 | **신발1024·발프로필** — nav-divider(접힘) |
| 24 / 24 / 24 / 24 · **변수 없음** | **Button·Meta Chip** — 컴포넌트 세트 틀(캔버스 표시용) |

**프레임 안 배치 위치 (1440×1024 기준 px)**

| 프레임 | 레이어 | 왼쪽 x | 위 y | 오른쪽 끝 | 아래 끝 |
|---|---|---|---|---|---|
| 신발1024 | Menubar | 0 | 0 | 80 | 1024 |
| 신발1024 | header-actions (날짜 이동 포함) | 1106 | 32 | 1408 | 72 |
| 신발1024 | page-header | 112 | 96 | 458 | 183 |
| 신발1024 | section/owned-shoes | 112 | **215** | 1408 | **391** |
| 신발1024 | body | 112 | **407** | 1408 | 975 |
| 발프로필 | Menubar | 0 | 0 | 80 | 1024 |
| 발프로필 | header-actions (알림·프로필만) | 1314 | 32 | 1408 | 72 |
| 발프로필 | page-header | 112 | 96 | 427 | 183 |
| 발프로필 | body | 112 | **215** | 1408 | 975 |

> 두 화면 모두 page-header 아래 끝 183 → 본문 시작 **215(간격 32, `space/8`)**, 본문 아래 끝 975로 같습니다. 신발1024는 보유 신발 섹션(391)과 body(407) 사이가 16입니다. (굵은 값 = 2026-12-08 수정. 조사 당시 본문 시작 218, 간격 35)

### 7-4. Dimension (너비×높이, px)

| 실제 값 | 사용 위치 |
|---|---|
| 1296×568 / 1296×760 | **신발1024 / 발프로필** — body (수정 전 565 / 757) |

> 2026-12-08 정수 맞춤 이후 값입니다(DESIGN.md 4장 규칙 13). 괄호 = 이전 소수 값.

| 1296×176 · 1296×128 · 1296×32 | **신발1024** — section/owned-shoes · shoe-cards · section-header |
| 425×128 · 425×128 · 426×128 (425.3) | **신발1024** — card/shoe × 3 (Card, 4열, 마지막 칸이 나머지 1px) |
| 425×568 (425.3) | **신발1024** — card/sole-wear (Card, 4열, 두 행) |
| 861×568 · 861×377 · 861×181 (860.7) | **신발1024** — right-column · row/top · row/bottom (위:아래 = 377:181) |
| 534×377 / 317×377 (534.2 / 316.5) | **신발1024** — card/cushion-change (5열) / card/cumulative-wear (3열) |
| 425×181 / 426×181 (425.3) | **신발1024** — card/activity-share / card/next-inspection (4열) |
| 534×760 (534.2) | **발프로필** — card/foot-photo (5열) |
| 752×760 · 752×177 · 752×290 · 752×273 (751.8 / 수정 전 176·289·275) | **발프로필** — right-column · card/basic-info · card/ai-foot-analysis · card/comfort-condition (7열) |
| 346×87 / 315×87 | **신발1024 / 발프로필** — page-header |
| 302×40 / 94×40 | **신발1024 / 발프로필** — header-actions |
| 184×30 | **신발1024** — date-nav |
| 96×96 | **신발1024** — card/shoe › photo, photo (placeholder) |
| 377.3×290 · 357.7×273 | **신발1024** — wear-detail/뒤꿈치 바깥쪽 · illustration/heel-outer-wear |
| 117×111 · 145×24 | **신발1024** — marker/뒤꿈치 바깥쪽(타원) · marker-label |
| 305×24 · 110×24 · 100×24 · 79×24 | **신발1024** — wear-selector · Tab Small ‘1 뒤꿈치 바깥쪽’ · ‘2 앞꿈치 안쪽’ · ‘3 엄지 끝’ |
| 377.3×64 · 377.3×16 | **신발1024** — wear-records · wear-record |
| 486.2×116 · 343×116 | **신발1024** — value-row · value-block(−18% + 설명) |
| 486.2×133 · 486.2×86 · 486.2×31 · 486.2×8 | **신발1024** — comparison · bars · bar-row · track |
| 268.5×182 · 268.5×50 · 268.5×59 · 128.3×50 | **신발1024** — stats · stat · per-wear · Stat(회당 평균) |
| 393.3×12 · 327×12 · 62.3×12 | **신발1024** — ratio-bar · walk 84% · run 16% |
| 77×50 / 83×50 · 61×50 / 67×50 | **신발1024** — legend-item · Stat (걷기 / 달리기) |
| 486×46 · 486×541 (486.2) | **발프로필** — foot-photo header-row · photo/top-view |
| 156×90 · 72×90 · 72×72 | **발프로필** — thumbnails · thumb · thumb › image |
| 704×66 · 224×66 · 224×42 (703.8 · 223.9) | **발프로필** — fields · field/체중·발 사이즈·발 질환 · Select(입력칸) |
| 703.8×46 · 123×46 | **발프로필** — AI 분석 header-row · analysis-meta |
| 703.8×167 · 703.8×52 · 703.8×39 | **발프로필** — trait-rows · result 행(구분선 있음) · 마지막 result 행 |
| 224×161 · 224×106 (223.9 / 수정 전 169·114) | **발프로필** — condition/일상 운동화·러닝화·슬립온 · image |
| 123×32 / 129×40 | **신발1024 / 발프로필** — Button Secondary Small ‘＋ 신발 추가하기’ / Secondary Large ‘다시 측정하기’ |
| 69×28 · 112×28 · 93×28 | Meta Chip ‘점검 기록’ · ‘2026.03.02부터’ · ‘사진 기반 추정’ |
| 123×29 | **신발1024** — Tag Light ‘쿠션 상태 · 보통’ |
| 8×8 | **신발1024** — wear-record dot, legend dot (8×16 dot-wrap 안) |
| 30×30 | icon/30/bell · calendar · arrow-right · shoes, Icon Button |
| 20×20 | icon/20/* (내비, 꺾쇠, Button 아이콘, 빈 사진 칸 shoes) |

### 7-5. Radius

| 실제 값 | 사용 위치 |
|---|---|
| 999 · radius/full | **신발1024·발프로필·Button·Meta Chip** — Icon Button, Button, Meta Chip, Tag, Tab, marker-label, bar track·value, ratio-bar (총 28곳) |
| 20 · radius/lg | **신발1024·발프로필** — Card 인스턴스 전부 (총 12곳) |
| 10 · radius/md | **신발1024·발프로필** — Nav Item(접힘) 48×48; photo 96; wear-detail; photo/top-view; 썸네일; condition image (총 22곳) |
| 5 · radius/sm | **발프로필** — Select(input/체중·발 사이즈, dropdown/발 질환) |
| 원형 (ellipse) | **신발1024** — marker, dot (총 6곳) |
| 5 · **변수 없음** | **Button·Meta Chip** — 컴포넌트 세트 틀(캔버스 표시용) |

### 7-6. Elevation

| 실제 값 | 사용 위치 |
|---|---|
| drop shadow · `#182A30` α0.04 · x0 y4 · blur20 · spread0 · shadow/card | **신발1024·발프로필** — Card 인스턴스 12장 전부 |

### 7-7. 컴포넌트 변형 스펙 (실측)

| 컴포넌트 · 변형 | 높이 | 여백(좌우) | 간격 | 채우기 | 테두리 1px | 텍스트 |
|---|---|---|---|---|---|---|
| Button · Primary · Large | 40 | 20 (space/5) | 8 | surface/control/selected `#FBE1CF` | border/control/selected `#F5B38D` | title/md · text/control/selected `#A84923` |
| Button · Primary · Small | 32 | 16 (space/4) | 8 | surface/control/selected | border/control/selected | title/sm · text/control/selected |
| Button · Secondary · Large | 40 | 20 | 8 | surface/card/default `#FFFFFF` | border/control/strong `#82A9B0` | title/md · text/secondary/default `#626D70` |
| Button · Secondary · Small | 32 | 16 | 8 | surface/card/default | border/control/strong | title/sm · text/secondary/default |
| Meta Chip · Source | 28 | 12 (space/3) | — | surface/control/subtle `#D5E3E5` | 없음 | caption/lg · text/primary/default `#303435` |
| Meta Chip · Period | 28 | 12 | — | surface/card/default | border/control/strong | caption/lg · text/secondary/default |

모서리는 모두 radius/full. Button 원본 아이콘은 `icon/20/arrow-right`(Show Icon). 원본 기본 너비 Button Large 70 · Small 59, Meta Chip 69 · 71(라벨에 따라 늘어남).

### 7-8. 일러스트 (변수 연결 제외 — 기록만)

`신발1024 › wear-detail › illustration/heel-outer-wear` (357.7×273) 안에서 쓰인 값입니다. 메인·핵심의 발 일러스트와 같은 이유로 변수에 연결하지 않았습니다.

| 값 | 쓰인 곳 |
|---|---|
| fill `#F2F4F5` (21곳), `#F8FAFA`, `#DDDDDD`, `#FBE1CF` | heel-outsole, crisp-tread, background, outer-heel-wear |
| fill linear `#FBE1CF` @0% → `#F7BD90` @100% | outer-heel-wear 마모 영역 |
| stroke `#B2B2B2` 0.8px (20곳), `#DDDDDD` 1.2·1.4px, `#626D70` 1.2px | 밑창 무늬, 마모 영역 외곽, 밑창 외곽선 |

### 7-9. 1~6장 대비 달라진 점

- `나의 신발` page-header가 346×83(초안) → **346×87**(최신)로, 보조 문구 간격 12 → 16 반영
- 보유 신발 섹션 1296×170 → **1296×176**, 아래 끝 388 → **394** (섹션 머리에 Button Small 32 높이가 들어감)
- 누적 착용 수치 `num/xl` 40 → **`num/md` 24**, 체감 쿠션 `−18%` = **`num/hero-strong`**(Orbitron Medium 64)
- 그라디언트 카드 위 규칙(보조 글씨 `text/secondary`, 구분선 on-gradient 0.24): 조사 당시 신발1024에서 3곳·1곳 어긋나 있었음 → 2026-12-08 수정. 발프로필 결과 행 구분선은 on-gradient지만 투명도 1(미적용)
- 선택 카드·썸네일만 굵은 테두리 사용: card/shoe (selected) 1.5px, thumb (selected) 2px — 다른 테두리는 1px
- 카드 헤더 설명 줄(2026-12-08 통일): 발프로필 설명 4곳 `body/sm` `text/secondary` → `body/md` `text/primary`, 제목-설명 간격 4 → 8(신발1024·발프로필), 핵심 결론 문장 `body/sm-medium` → `body/md`. 이에 따라 신발1024 card/activity-share 헤더 ↔ 막대 24 → 20, 발프로필 card/basic-info 176 → 177(헤더 ↔ 입력칸 16 → 12), card/ai-foot-analysis 289 → 290, card/comfort-condition 275 → 273, 조건 사진 칸 224×114 → 224×106
- Page Header ↔ 본문 간격: 조사 당시 35 → 2026-12-08 **32(`space/8`)** 로 변경, 본문 카드 높이 +3(신발1024 위 행, 발프로필 AI 발 특성 분석)
- 오렌지 포인트(`text/accent/default`)는 신발1024의 ‘마모 높음’ 2곳만, 발프로필에는 없음
- 변수 없는 값은 일러스트(7-8)와 컴포넌트 세트 틀뿐 (프로필 마스크 바탕은 2026-12-08 `surface/control/subtle`로 연결)

---

## 8. 메인 B안 변경분 (2026-12-08, 교수님 피드백 — `DESIGN-VALUES2.md`에서 옮김)

기준 프레임: Figma Page 4 `메인 · 오늘의 활동 B안 (검토용)`(216:4223, 최종 검토안). 컴포넌트 변경(`Menubar`, `Nav Item`, 아이콘)은 모든 화면에 적용됨.

### 8-1. Color
| 실제 값 · 변수 | 사용 위치 | 이전 |
|---|---|---|
| `#4D2020` · `surface/chip/strong` (신규) | **B안** — 활동 타임라인 chip "오래 서있기"(선택) 배경 | `#FFFFFF` + 테두리 `#9C421A` |
| `#FFFFFF` · `text/inverse/default` (신규) | **B안** — 선택 chip 글자 | `#303435` |
| `#FFFFFF` α0.41 · `surface/card/default` | **B안** — chip "이동", "실내 활동", "걷기" 배경 | 같은 값, 변수 미연결 |
| `#303435` α0.37 · `chart/axis/default` | **B안** — 발 일러스트 리드선·점 4개 | `#888888` α1 (메인 원본) / `#000000` α0.37 미연결 (교수님 시안) |
| `#DDDDDD` · `border/divider/default` | **B안** — 오늘의 활동 신발 위 구분선 | 미연결 |
| `#E66A32` · `text/accent/default` | **B안** — 오늘의 활동 Stat "4.5h" | `#303435` |
| `#E66A32` · `icon/brand/active` | **B안** — 지표 탭 선택 밑줄 (아래 2px) | (구) Tab Large 테두리 `#F5B38D` |
| `#303435` α0.75 · `text/primary/default` | **B안** — 활동 타임라인 설명 문단 기본 글자 (강조 구절은 α1) | — |

### 8-2. Typography
| 실제 값 · 스타일 | 사용 위치 | 이전 |
|---|---|---|
| Pyeojin Gothic · Bold · 15 · `nav/active` | **Menubar·Nav Item** — "대시보드" 등 활성 메뉴 | Manrope Bold 15 "Overview" |
| Pyeojin Gothic · Regular · 14 · `nav/default` | **Menubar·Nav Item** — "착화감 분석", "나의 신발", "활동 기록", "나의 발 프로필", "설정" | Manrope Regular 14 (영문) |
| Pyeojin Gothic · Regular · 11 · `nav/section` | **Menubar** — "메뉴", "개인" | Manrope Regular 11 "WORKSPACE", "PERSONAL" |
| Pyeojin Gothic · Bold · 22 · `heading/md` | **B안** — 지표 탭 "피로감"(선택); 카드 제목 "오늘의 인사이트" | Tab Large 선택 Pyeojin Semi-bold 16 / "발 앞부분의 피로감이 높아요." 두 줄 |
| Pyeojin Gothic · Medium · 22 · `heading/md-medium` (신규) | **B안** — 지표 탭 "압박감", "쓸림"(레이어 투명도 0.4) | Pyeojin Regular 16 |
| Pyeojin Gothic · Regular · 14 · `body/md` | **B안** — 카드 설명 "발 앞부분의 피로감이 높아요", "평소보다 서 있는 시간이 길었어요"; Stat 라벨 "걸음 수", "불편한 부위" 외 (총 7곳) | "DAILY INSIGHT" Pyeojin 13 / Stat 라벨 `body/sm` 13 |
| Pyeojin Gothic · Semi-bold · 14 · `body/md-strong` | **B안** — Stat 라벨 "서 있는 시간"(강조) | `body/sm` |
| Orbitron · Regular · 24 · `num/md` | **B안** — 인사이트 "발볼", "+1.2" | "발볼" Bold 22 / "+1.2" Orbitron SemiBold 32 |
| Pyeojin Gothic · Regular · 13 · 160% · `body/sm-relaxed` (신규) | **B안** — 활동 타임라인 설명 문단 | — ("선택 시간의 활동 · 오래 서 있기" 13 Regular 삭제) |
| Pyeojin Gothic · Semi-bold · 13 · 160% · `body/sm-relaxed-strong` (신규) | **B안** — 설명 속 "발볼이 넓은 편", "발볼 피로감이 가장 크게 올랐어요" | — |

참고: Figma 텍스트 스타일 `display`, `heading/md·sm`, `title/md-strong·sm`의 폰트는 Pyeojin Gothic입니다(2026-12-10 사용자 확정 — 2026-12-08 오후의 ‘42dot Sans’ 기록은 틀림).

### 8-3. Spacing · Dimension
| 값 | 사용 위치 | 이전 |
|---|---|---|
| gap 20 | **B안** — metric-tabs (밑줄 탭 사이) | 12 |
| gap 32 | **B안** — 시간대별 카드 content-root (차트 ↔ 활동 타임라인) | 12 |
| gap 16 | **B안** — activity-timeline (칩 ↔ 설명 문단) | 12 |
| gap 8 | **B안** — 오늘의 활동 title-group (제목 ↔ 설명) | — |
| gap 22 | **B안** — 오늘의 활동 content (헤더 ↔ 수치) | 12 |
| gap 16 | **B안** — 오늘의 활동 stats-grid (수치 두 줄 사이) | 24 |
| gap 6 | **B안** — Stat 라벨 ↔ 값 (오늘의 활동·인사이트) | 4 |
| gap 36, 위 정렬 | **B안** — 인사이트 content-root (제목 영역 ↔ 수치 묶음) | 12, 양끝 정렬 |
| gap 12 | **B안** — worn-shoe (구분선 ↔ 신발) | 16 |
| 52×52 | **B안** — 오늘의 활동 신발 이미지 | 79×79 |
| 450 | **B안** — page-header·metric-tabs 폭 | 420 |
| 2px 아래 선 | **B안** — 지표 탭 선택 밑줄 | — |

### 8-4. 삭제·이동
- 삭제: "선택 시간의 활동 · 오래 서 있기", "포장도로 · 실내", 신발 영역 테두리 박스(`#E8E8E8` 배경·`#DBDBDB` 선·radius 10)
- 이동: 7일 카드 날짜 범위 → 제목 아래 왼쪽, 범례 → 같은 줄 오른쪽(절대 위치 x439 y2) / 발 일러스트 `Group 150` x −13
- 아이콘 추가: `icon/20/dashboard`, `icon/30/dashboard` (2×2 그리드, 선 2 / 3, `icon/neutral/default`)

> **2026-12-08 로그 29**: 지표 탭 = Tab `Style=Underline` 인스턴스(높이 30, 간격 20 `space/5`, 기본 글자 색 투명도 0.4), page-header 아래 끝 258, today-score y 290.
> **2026-12-08 로그 27 이후**: 간격 36 → 40, 22 → 24, Stat 라벨-값 6 → 8(Stat Large), 칩은 Chip `Surface=Gradient` 변형, 오늘의 활동 카드는 Card(White) 인스턴스로 바뀌었습니다(아래 8-1~8-3의 해당 값은 이전 값). 이전 메모: 8장의 간격 6·22·36(토큰 밖), Chip 색 덮어쓰기, 리드선 색은 DESIGN.md 7-4에서 결정 대기 중이었습니다. 2026-12-08 오후 재점검: B안의 Page Header ↔ 본문 32(page-header 263 → today-score 295), 위치·폭 정수, 아이콘 크기는 규칙에 맞습니다. B안의 `card/today-activity`(271×313)는 Card 인스턴스가 아닌 분리된 프레임입니다(DESIGN.md 7-4 #8).

---

## 9. ~~핵심 요소 페이지 · 피드백 반영 (검토용) (238:4402)~~ — 사용자가 삭제(참고용 기록)

> 교수님 코멘트 반영안. 사이드바 열림(Expanded 240), 1440×1024. 상세 결정은 DESIGN.md 로그 17.

| 레이어 | 왼쪽 x | 위 y | 오른쪽 끝 | 아래 끝 | 비고 |
|---|---|---|---|---|---|
| page-header | 272 | 96 | 558 | 232 | 제목 + 오늘의 발 상태(태그 2개, `radius/sm`) |
| today-score | 272 | 264 | 391 | 367 | `heading/md` · `body/md` primary(간격 8) · ‘5.8 / 10’ `num/lg`+`num/sm`, 묶음 간격 12 |
| Group 160 (발 일러스트) | 272 | 383 | 699 | 771 | 0.845배. 라벨 ‘뒤꿈치 피로감’ `body/lg` + ‘6.8’ `num/lg`, 리드선·점 `chart/axis/default` α0.37 |
| control-panel | 749 | 212 | 1026 | 771 | 277×559(3열) |
| right-column | 1036 | 212 | 1408 | 771 | 372(4열), 간격 10 |
| card/time-trend (Warm) | 1036 | 212 | 1408 | 512 | 372×300, 여백 16, 그래프 340 |
| card/condition-compare (Cool) | 1036 | 522 | 1408 | 771 | 372×249, 여백 16, 그래프 340 |
| gait-force-section | 272 | 803 | 1408 | 996 | 그대로(의도된 예외) |

- 그라디언트 카드 그래프 격자·보조선: `#4D2020` `chart/guide/default` α0.24 (이전 `#EEEEEE` `chart/grid/default`) — 22개
- Tag 컴포넌트(97:1205) 모서리: `radius/sm` 5 (이전 `radius/full`) — 전 화면 Tag 공통

---

## 10. ~~핵심 요소 페이지 - 수정용 (200:4799)~~ — 사용자가 삭제(참고용 기록). 현재 작업본은 246:4402(11장)

| 레이어 | 왼쪽 x | 위 y | 오른쪽 끝 | 아래 끝 | 비고 |
|---|---|---|---|---|---|
| page-header | 272 | 96 | 558 | 220 | 제목 + 오늘의 발 상태(Status Item 2개, 간격 16) |
| Group 160 (발 일러스트) | 272 | 252 | 739 | 677 | 0.925배, 라벨 `body/lg` + `num/lg`, 리드선·점 `chart/axis/default` α0.37 |
| control-panel | 749 | 212 | 1026 | 771 | 277×559, 여백 16, 간격 12, 안쪽 폭 245 |
| right-column | 1036 | 212 | 1408 | 771 | 카드 372×300(Warm) + 372×249(Cool), 그래프 340 |
| gait-force-section | 272 | 803 | 1408 | 996 | 그대로 |

- Status Item: 점 8×8 Ellipse(`chart/metric/pressure` #518B98 / `chart/metric/fatigue` #E66A32) + `body/md` `text/primary/default`, 간격 8
- Control Panel 선택지: 관찰 방향 Tab Small 120·121×24 / 활동 유형 Option Radio 79×42 ×3 / 지면 유형 Option Text 79×28 ×6(3열, 간격 4·4) / 착지 유형 Option Text 79×28 ×3
- 그라디언트 카드 그래프 격자·보조선: `#4D2020` `chart/guide/default` α0.24

---

## 11. 핵심 요소 페이지11 · 지면 유형·발 상태 수정 (246:4402, 2026-12-08)

> 원본 `핵심 요소 페이지11`(200:3125)에서 바뀐 곳만 적습니다(로그 19~22).

| 위치 | 값 |
|---|---|
| control-panel › field/지면 유형 | 라벨 `body/sm` + `option-rows`(세로 간격 4) › `segmented` 2줄(가로 간격 4) › **Option Thumbnail 80 × 79 × 3**(썸네일 72×52 `ground/*` + `caption/md`). (12-08 1차: Option Text 56·56·57 × 28) |
| control-panel 선택지 줄 | 관찰 방향 Tab Small 122 · 122 × 24 / 활동 유형 Option Radio 80 × 3 × 42 / 착지 유형 Option Text 80 × 3 × 28. 패널 280×569(그대로), 안쪽 폭 248, 내용 아래 끝 518 |
| page-header › foot-status › status-tags | Status Item 2개(점 8 + `body/md` `text/primary`, 점-글자 8), 줄 간격 8 |
| page-header | 272~625 · 96~253. 프로필 요약 줄 `body/md`(이전 스타일 없음 42dot Medium 14) |
| control-panel | **845~1122** · 212~781 (277×569, 3열), 설명 없음(12-08 삭제). 관찰 방향 Option Text 120·121×28 / 활동 Option Radio 79×3×42 / 지면 Option Thumbnail 79×3×79 ×2줄 / 착지 Option Text 79×3×28 + 추천 문구 `landing-tip` 245×21(`body/sm-relaxed` + `-strong`), 내용 아래 끝 551 |
| right-column | **1132~1408** · 212~781 (3열), 카드 276×305(Warm) + 276×254(Cool), 그래프 244, 카드 필터 탭 = Tab Underline **Medium** 3개(34×20, 13 크기 `body/sm-medium`/`body/sm`, 간격 16 `space/4`), 패널과 간격 10 |
| Group 160 (발 일러스트) | 272~806 · 285~771 (534×486, 이전 505×459). 리드선·점 `chart/axis/default` α0.37, 라벨 `caption/lg` + `num/hero` |
| 그래프 격자·보조선 | 시간별 감각 변화(Warm) `#4D2020` `chart/guide/default` α0.24 (3개) / 착용 조건별 감각 비교(Cool) `#EEEEEE` `chart/grid/default` α1 (19개, 원래 값 유지) |

---

## 12. 나의 신발 · 일상 운동화 · 1024 (열림) (264:4815, 2026-12-08)

| 레이어 | 왼쪽 x | 위 y | 오른쪽 끝 | 아래 끝 | 비고 |
|---|---|---|---|---|---|
| Menubar | 0 | 0 | 240 | 1024 | Size=Expanded, Active=My Shoes |
| header-actions | 1106 | 32 | 1408 | 72 | 닫힘과 같음 |
| page-header | 272 | 96 | 618 | 183 | |
| section/owned-shoes | 272 | 215 | 1408 | 391 | card/shoe 372 × 3, 간격 10 |
| body | 272 | 407 | 1408 | 975 | card/sole-wear 372 · right-column 754 |
| row/top | — | — | — | — | card/cushion-change 467 × 377 · card/cumulative-wear 277 × 377 |
| row/bottom | — | — | — | — | card/activity-share 372 × 181 · card/next-inspection 372 × 181 |

- 안쪽: ~~마모 일러스트 304 × 232(0.85배), 점선 원 99 × 94~~ → **밑창 사진 198 × 232**(사용자 교체) + 마모 표시 `wear-heat` 그라디언트 두 겹(glow 150 × 96 · core 96 × 54, 58° 회전해 뒤꿈치 바깥 테두리를 따라 배치, 색 `chart/heat/level1~4` 연결 + 단계 투명도, 레이어 흐림 glow 14.7 · core 24.7(사용자 설정), 밑창 사진 알파 마스크) / 마모 부위 탭 라벨 번호 없음(100 · 89 · 69 폭) / 체감 쿠션 트랙 419, 막대 377 · 310 / 비율 막대 트랙 340, 282 + 54

---

## 13. 활동 기록 (Activity History) (280:5009 열림 · 295:6098 닫힘, 2026-12-08 간소화 후)

| 항목 | 열림 (280:5009) | 닫힘 (295:6098) |
|---|---|---|
| 프레임 | 1440 × 1325, x 13460 y −1158 | 1440 × 1325, x 13460 y 287 |
| Menubar | Expanded · Activity Log, 높이 = 프레임 | Collapsed · Activity Log |
| header-actions | 날짜 이동 삭제, 오른쪽 끝 1408, y 32 | 같음 |
| page-header | x 272 y 96, 제목 `display` + 설명 `body/md` secondary, 간격 16, 높이 87 | x 112 |
| content | x 272 y 215 폭 1136, 세로, 간격 10 | x 112 폭 1296 |
| A filter-panel | 1136 × 74, 흰색 `surface/card/default`, `radius/lg`, 여백 16, `shadow/card` / 한 줄 간격 24: 316 · 198 · 198 · 198 · 버튼 98 | 316 · 251 · 251 · 252 · 98 |
| B period-summary | Card White 여백 24, 높이 123 / 머리 248 / 수치 4 × 204 | 수치 4 × 244 |
| 통계 행 (y 432) | Wrap, 간격 10 / C 659 Warm · D 467 Cool, 높이 328 | C 752 · D 534 |
| C | 여백 16, 위아래 SPACE_BETWEEN / 행: 이름 168 · 트랙 FILL × 8 · 값 88, 행 간격 16 | |
| D | 여백 16 / 수치 2칸 217 · 218 / 차트 FILL × 176(왼쪽 40 · 오른쪽 12 · 위 20 · 높이 132, 세로 30–55분) / 보조선 `chart/grid/default` α1 | 수치 2칸, 차트 가로 비례 재배치 |
| E activity-records (y 770, 높이 506, 5행 × 48, 열 6개) | Card White 여백 24 / 표 머리 여백 12·8 `surface/panel/default` `radius/md` / Activity Row 1088 × 48 / 펼침 테두리 1 `border/control/selected` `radius/md`(레이아웃 제외) | 행 1248 |
| F detail | 높이 100, 여백 16 · 24, 간격 16 / 사실 줄 5칸 간격 24: 160 · 160 · 160 · 160 · 304(라벨-값 4) / 메모 한 줄 간격 8 | 사실 줄 220 × 4 · 320 |

컴포넌트 값: `Record Status` 점 8 · 간격 8 · `body/md` / `Activity Row` 여백 12 · 8, 높이 48, 열 120 · 180 · 300(유형 + 환경) · 176(시간 + 거리) · 120 · FILL, 썸네일 32 `radius/md`, Time 기본값 ‘08:10’.

## 14. 설정 (Settings) (297:6004 열림 · 301:7297 닫힘 · 300:6626 상태 예시, 2026-12-08, 1024로 줄인 뒤)

| 항목 | 열림 (297:6004) | 닫힘 (301:7297) |
|---|---|---|
| 프레임 | 1440 × 1024, x 16444 y −1158 | 1440 × 1024, x 16444 y −14 |
| Menubar | Expanded · Settings | Collapsed · Settings |
| header-actions | 날짜 이동 없음, 알림·프로필, 오른쪽 끝 1408 | 같음 |
| page-header | x 272 y 96, 높이 87 | x 112 |
| content | x 272 y 215 ~ 975, 폭 1136, 세로 간격 10 | x 112 폭 1296 |
| 1 데이터 수집 및 연동 | 1136 × 191, 여백 24, 간격 12 / 제목 줄 오른쪽 간격 16 / 2열 532 · 532(간격 24), 행 여백 위아래 8, 이름 88 · 상태 140 · 출처 FILL | 2열 612 · 612 |
| 2·3 행 | Wrap, 간격 10 / 659 × 271 · 467 × 271, 여백 24 | 752 · 534 |
| 4·5 행 | 659 × 278 · 467 × 278, **여백 16** | 752 · 534 |
| 설정 행 | 여백 위아래 8, 구분선 아래 1(레이아웃 제외), 항목명 `body/md-strong` + 설명 `caption/lg`(간격 4, 두 곳만), 오른쪽 컨트롤 간격 12 | |
| Option Text 폭 | 글자 + 24(최소 48) | |
| 비활성 하위 설정 | Select Small 레이어 투명도 0.4 | |
| 상태 예시 | 가로, 여백·간격 32, 카드 420 × 3 | |

**단순화안 (302:6633, x 17976 y −1158, 1440 × 1024)**: content 272 · 215 ~ 975 / 데이터 수집 1136 × 160(여백 24, 간격 20, 데이터 6칸 181 × 5 + 183) / 가운데 행 659 · 467 × 334(여백 24) / 아래 행 659 · 467 × 246(여백 16) / 설정 행 여백 위아래 12, 항목명 `body/md-strong` + 값 `body/sm` secondary 간격 4, 오른쪽 Toggle 40 × 24 또는 `icon/20/chevron-right`.

컴포넌트 값: `Toggle` 40 × 24, 여백 4, 손잡이 16 / `Collection Status` 점 8 · 간격 8 · `body/sm`.

## 15. 나의 신발 · 수정본 (306:6756, 2026-12-08) — 원본 264:4815와 다른 값만

| 위치 | 값 |
|---|---|
| 프레임 | 1440 × 1024, x 11968 y −14(원본 바로 아래). 비교 상태 309:7020: x 11968 y 1130, 여백·간격 32 · 12 |
| card/shoe › info | 세로 간격 4: 이름 `title/lg`(FILL, 줄바꿈 허용) · 유형·사이즈 `body/sm` secondary · 특성 `caption/lg` |
| 밑창 마모 기록 content-root | 간격 16: 헤더 51 · 출처 줄 28 · 컨트롤 줄(Option Text 56 × 2 간격 4 / Button Small) · wear-detail 324 × 361 |
| 밑창 이미지 | 146 × 361, x 8, CROP 변환 [[0.5824, 0, 0.2], [0, 0.96, 0.02]](원본 1024 × 1536, 비율 유지), 이미지 해시 615980e8… |
| 마모 표시 | 높음 glow 96 × 62 + core 60 × 36(60° 회전, 중심 123 · 316) · 보통 70 × 56(−70°, 33 · 105, 투명도 0.7) · 낮음 40 × 30(53 · 19, 0.4), 흐림 = 짧은 변 ÷ 6. 점선 92 × 58, 1.5, 4/4 |
| 라벨 · 리드선 | x 184, y 6 · 90 · 300 / 리드선 1px `chart/axis/default` α0.37, 끝점 4 × 4 |
| 비교 상태 | 밑창 120 × 297 × 2(간격 16), 위 캡션 `body/sm-medium` + `caption/lg` / 카드 372 × 592 |
| 체감 쿠션 | content 간격 12 / 값 `num/hero-strong` ‘−1.6’ + ‘점’ `title/md` (간격 4) · 문장 `body/md`(값과 간격 16) / 차트 FILL × 102(왼쪽 24 · 오른쪽 8 · 위 14 · 높이 62, 세로 7–9.5) / 최초·최근 `body/sm` + `num/md` + `title/md` + `caption/lg`(간격 24) |
| 누적 착용 | per-wear Stat 폭 HUG 97 × 2, SPACE_BETWEEN |
| 활동 비중 | 막대 66 · 13 · 101 · 148 × 12, 간격 4 / 범례 2 × 2(항목 170, 줄 간격 8), 이름 칸 52 |
| 다음 점검 | content 간격 12 / 헤더 줄 버튼 32 / 기준 줄 `body/sm` + ‘주기 변경’ `body/sm` + `icon/20/chevron-right` / 점검 항목 `body/sm` + `body/md-strong`(부위 accent) |

## 16. 2026-12-09 변경분 (빨간 박스 프레임 · 컴포넌트 실측)

### 16-1. Color
| 항목 | 값 |
|---|---|
| `border/divider/on-cool` | Blue900 `#1D343A`, 선 paint α0.24 — Cool 카드 구분선 18곳 (메인 daily-insight는 레이어 투명도 0.41 → 1, paint 0.24로 바꿈) |
| Glass 기본 (흰 카드 위) | 채움 `background/page/default` `#F8FAFA`, 선 1 `border/control/default` `#D5E3E5`, 글자 `text/secondary/default` |
| Glass 기본 (그라디언트 위) | 채움 `surface/card/default` α0.35 (Tag α0.45), 선 1 `surface/card/default` α0.9 |
| Glass 선택 | 채움 `surface/card/default`, 선 1 `border/control/default`, 그림자 DROP_SHADOW 0 · 1 · blur 4 · `#303435` α0.10, 점 6 `text/accent/default` `#E66A32`, 글자 `text/primary/default` |
| Tag Glass Alert / Muted | 점 `text/accent` / `text/tertiary`, 글자 `text/control/selected` `#A84923` / `text/secondary` |
| Activity Timeline Item | 점 12 (있음 `text/accent`, 없음 `text/tertiary`, 테두리 `surface/card/default` 3) · 카드 기본 `background/page/default` · 선택 `surface/card/default` + 그림자 · 메모 줄 `background/page/default` + 글자 `text/control/selected` · 날짜(선택) `text/accent` · 시간·장소 `text/tertiary` · 신발 `text/secondary` |
| 관찰 방향 열림 목록 | 선택 줄 `surface/control/selected`, 체크 상자 16 `control/radio/selected` + 체크 `surface/card/default` 1.75, 빈 상자 `border/control/strong` 1.25, 메뉴 `surface/card/default` + `border/control/default` + `shadow/card` |
| 활동 아이콘 | `icon/20/walk·run·stand` 선 `icon/neutral/default` 1.5 · Option Icon 기본 = 라벨 색, Glass 기본 `text/secondary` · 선택 `text/primary` |

### 16-2. Typography
| 항목 | 스타일 |
|---|---|
| Option Glass (Text·Icon·Thumbnail·Radio) | 기본·선택 모두 `caption/md` 11 (선택은 색 · 점으로만 구분) |
| Chip Glass | 기본 `body/sm` 13 · 선택 `body/sm-medium` 13 |
| 관찰 방향 ‘최대 3개’ | `caption/lg` `text/tertiary` |
| 신발 탭 | 선택 `heading/md` + 정보 줄 · 기본 `title/lg` |
| 쿠션 게이지 | 가운데 ‘-1.6’ `num/hero` + ‘점’, 캡션 흰 점 + 글자 |

### 16-3. Spacing · Dimension
| 항목 | 값 |
|---|---|
| Option Glass Text | 높이 28, 좌우 12, HUG 폭, 점-글자 6, radius/full |
| Option Glass Icon·Thumbnail | radius 12, 점 + 라벨은 `label-row`(가로, 간격 4) |
| Option Glass Thumbnail 선택 (2026-12-13, 22) | 채움 `background/page/default` `#F8FAFA` · 테두리 1.5 `border/control/selected` · 그림자 없음 · 점 6 주황 (웹 1px 테두리 + 안쪽 .5px 그림자) |
| 지면 그림 (2026-12-13, 22) | 썸네일 `ground/*` 72 × 52 이미지 FILL · 지면 띠 `fit/ground-strip` 818.78 × 35.29 (6종 같음), 트랙 띠 주황 `#D6612B`(그림 요소 예외) |
| 통증 기운 투명도 (2026-12-13, 23) | `fit/foot-stage` `glow` 레이어: Heel · Arch · Ball **55%**, All **45%** (예전 100% · 60%) · 흐림 32.9 그대로 |
| Tag Glass Alert·Muted | 위아래 4 · 좌우 10, 점-글자 6, radius/full |
| 착화감 Control Panel (334:10176) | 높이 685 유지, 여백 20, 항목 간격 **20**(`space/5`, 24에서), 필터 초기화 맨 아래 FILL, 내용 끝 647 |
| 활동 유형 Option Icon | 79 × 56, 아이콘 20 + 간격 4 + 라벨 |
| 착지 유형 세그먼트 (334:10176 · 385:12592) | 행 245, Option Glass Text 79 × 3 FIXED, 간격 4 |
| 설정 a (335:12915) | 카드 여백 24, 제목 → 목록 16, 행 36, 마지막(위험) 행 위 여백 16 · 카드 아래 끝 975 |
| 기기 알약 (373:12091) | x1010 y143, 398 × 40, 점 10, 오른쪽 끝 1408 |
| 나의 신발 탭 (360:11830) | y207, 높이 74, 탭 사이 32, 사진 64, 선택 밑줄 2px `icon/brand/active`, 본문 y313. 탭 4개(사용자 수정): 389:14020 · 389:14027 · 339:19655 · 389:14034 — 분리된 프레임(인스턴스 아님) |
| 신발 탭 줄 (339:19737, 사용자 적용) | 1136 × 74, 스크롤 줄 1707, 탭 사이 32, 7개, 사진 없음 = 64 회색 칸 + icon/30/shoes, 페이드 160, 다음 버튼 30 (x1106 y18) |
| 신발 많을 때 시안 (391:14007) | A: 페이드 + › Icon Button / B: 탭 간격 24 + ‘+3 더보기’, 메뉴 사진 40 |
| 발 프로필 (334:10843) | AI 카드 467(5열, Cool) + 추천 신발 조건 275(3열), 행 높이 352 |
| Activity Timeline Item | 폭 1080 FILL, 날짜 칸 88, 점 칸 16, 카드 여백 12 · 18, 간격 10, radius 14 |

### 16-4. 컴포넌트 ID
빨간 박스 프레임: 339:14459 · 334:10176 · 359:11595 · 339:13957 · 365:11819 · 339:16324 · 339:19984

Option 97:1218 (Glass 386:13732~13832, Icon 381:12584 · 381:12595) · Chip 97:1200 (Glass 386:13843~13850) · Meta Chip 162:3078 (Glass 386:13853 · 13855 · 13857) · Tag 97:1205 (Glass 386:13859 · Alert 388:13830 · Muted 388:13833) · Activity Timeline Item 388:13903 · icon/20/walk 381:12570 · run 381:12577 · stand 381:12563 · Shoe Tab 388:14096 (밑줄형, Selected 388:14088 · Default 388:14092, 화면엔 아직 안 쓰임) · 시안: 칩 보드 384:12592, C 복사본 385:12592 · 385:13233(Glass 인스턴스), D 복사본 385:13697 · 385:14338(덮어쓰기)

### 16-5. 부가 페이지 (2026-12-09)
| 화면 | 형태 · 크기 | 여백 · 간격 |
|---|---|---|
| 01 착화감 기록 396:14244 | 드로어 560 × 1024, x880 | 머리 40/32/24/32, 본문 24/32/32/32 · 구역 간격 32 · 구역 안 16 · 필드 라벨-입력 8, 하단 16/32/24/32 · 버튼 간격 8 |
| 02 신발 추가하기 397:15034 | 모달 960 × 869, radius/lg | 머리 32/32/24/32, 본문 좌우 32 · 열 간격 32 · 왼쪽 열 300, 사진 300 × 200, 밑창 칸 144 × 104(점선 `border/control/strong`) |
| 03 밑창 점검 기록 398:15343 | 모달 1160 × 833 | 열 280 / 296 / FILL, 점검 정보 띠 `background/page` 16/24, 사진 136 × 180 |
| 04 이전 점검 비교 399:15637 | 모달 1280 × 817 | 밑창 카드 `background/page` 16, 밑창 296 × 456 ×2, 오른쪽 열 512 |
| 05-1 / 05-2 402:15910 · 402:16152 | 모달 1160 | 단계 원 24(radius/full) + 연결선 32, 사진 252 × 280 · 330 × 280 / 300 × 333 · 496 × 333, 끌기 점 12(흰색 + `chart/line/strong` 2px) |
| 06 상세 분석 402:16786 | 페이지 1440 × 1024 | 본문 y182 ~ 975, 카드 간격 10, Warm 659 + Cool 467 (높이 328), 부위 막대 8 · radius 4 |
| 01 A안 적용 (413:20228 · 413:20146) | 드로어 560 / 440, 스크롤 없음 | 슬라이더 트랙 560: 370 · 440: 250, 채움 = 트랙 × 값/10, 손잡이 x = 채움 − 8 |
| 02 AI 자동 입력 (407:17704) · 못 찾음 (413:19495) | 모달 945 | 신발 특성 구역 머리: 제목 줄(제목 + 칩, 간격 8) → 설명 `caption/lg` 간격 4 |
| 03 시안 A 414:19206 (확정) · B 414:19831 | 모달 1136 × 833 | A 사진 280 × 269 + Icon Button 30 / B 사진 136 × 271 ×2, 사진 열 끝 509 · 쿠션 슬라이더 트랙 382, 이전 눈금 2 × 12 radius 1 |
| 05 통일안 407:18706 · 407:18927 | 모달 M 945, x248 | 05-1 사진 252 + 330 · 가이드 251(FILL) · 높이 663 / 05-2 사진 228 × 253 + 377 × 253(0.76배) · 측정값 228 · 높이 547 |

## 확인 불가 / 기록하지 않은 값

- 그라디언트 방향(각도·핸들 위치)
- 아이콘 벡터의 세부 형태(경로 좌표)
- 차트 데이터 점·선의 좌표 등 그래프 수치
- 프로필·신발 사진, 지면 썸네일, 발 히트맵 이미지 내부 색

### 16-6. 2026-12-09 추가 확정분

| 항목 | 값 | 비고 |
|---|---|---|
| 01 착화감 기록 | 시안 A(요약 + 접기) 확정 · 드로어 560(413:20228) / 너비 통일안 440(413:20146) | 슬라이더 = rail `surface/control/subtle` + fill `text/accent` + knob 16 흰색 + accent 테두리, 지면은 경로 기반 자동 추정(Meta Chip Glass) |
| 02 신발 추가 | AI 자동 입력 상태 407:17704 / 정보 못 찾음 413:19495 | Meta Chip Glass Source ‘AI 자동 입력’, Tag Glass Muted ‘제품 정보 없음’ |
| 03 밑창 점검 | 시안 A 414:19206 확정(사용자 수정본 유지) | icon/20/camera 414:19202, 이전 사진 280 × 269 |
| 05-1 · 05-2 | 모달 M 945(x248) · 발 사진 = 왼발 · 여성 235 mm · 발볼 넓음(A4 위). **윗면 사진 가로 94%로 살짝 좁힘(2026-12-09)**: 이미지 채우기 CROP, 가로 표시 비율 0.957~0.959(원본 FILL 0.90 ÷ 0.94), 정사각 썸네일 72은 세로 0.94. 05-2 발볼 너비 측정선 x76.5 · 길이 72.5, 핸들 70.5 / 143 | 측정선 · 핸들 · 라벨 `brand/primary/default`, 값/차이 열 56/48 오른쪽 정렬, 기준 물체 배치 y181 |
| 발 프로필 사진 | 334:10843 · 339:19984 사진/썸네일 = 05와 같은 왼발 이미지(같은 94% 좁힘) | guide/발볼 측정 위치 x157 · 너비 160(사진 중심 기준 94%) |
| 06 상세 분석 | 시안 A · 흰 카드 421:20235 최종 | Cool 카드: 제목 ‘불편해지기까지 걸린 시간’ + 보조 문구 + 35분(숫자·단위 간격 `space/1` 4) + ‘처음보다 13분 빨라졌어요’(간격 `space/3` 12), 제목 묶음과 숫자 줄 사이 `space/2` 8 |
| Button Tone=Solid | 162:3073 새 속성 Tone(Default · Solid): Primary L 439:20841 · S 439:20844 / Secondary L 439:20847 · S 439:20850 | Primary = `brand/primary/default` + `text/inverse/default`(테두리 없음) · Secondary = `surface/card/default` + `border/control/default` 1 + Glass 그림자 + `text/primary/default`. drawer-/modal-footer 45개 적용 |
| 텍스트 스타일 num/base | 새 스타일: Orbitron Regular 16, 줄 높이 AUTO (num/sm에서 크기만 16) | 'n / N회' 숫자 9곳 연결(활동 드로어 315:7590, 06 402:16786 · 421:20235) |
| 모달·드로어 오버레이 | `surface/overlay/default`(어두운 잉크) **30%** (2026-12-09 사용자 확정, 40%에서 변경) — 각 오버레이 채우기에 변수를 직접 연결하고 페인트 불투명도 0.3, 레이어 불투명도 1. **페인트 스타일은 쓰지 않음**: overlay/modal 스타일(변수 연결)을 적용하면 Figma가 페인트 불투명도를 1로 되돌림. 스타일 overlay/modal은 파일에 남아 있으나 미사용 | 참고 범위: Material scrim 32%, 밝은 UI 일반 32~40%. 사용자가 더 가벼운 30%를 선택. 오버레이 21개(노드별 값 확인) |
| 빨간 박스 안 05 | 05-1 417:28312 · 05-2 417:28395 = 407:18706 · 407:18927의 같은 내용 복사본(글자·레이어 수 동일, 1440 × 1024 화면 + 모달 M 945) | 값은 위 05-1 · 05-2 행과 같음 |

### 16-7. 메뉴바 열림 · 닫힘 화면 (2026-12-10)
| 항목 | 값 | 근거 |
|---|---|---|
| 본문 영역 | 열림 272~1408 (열 85.5) / 닫힘 112~1408 (열 98.83), 12열 · 거터 10 | §3 · §4 |
| 변환 비율 | K = 108.83 / 95.5 ≈ 1.1396 (닫힘 방향), 1/K (열림 방향) | 열 + 거터 너비 비 |
| 배치 | 열림 줄 = 기준 화면 y + 5122, 닫힘 줄 = y + 8822, x 동일 | 기준 화면 묶음 아래. 노드 ID는 DESIGN.md 6장 「메뉴바 열림 · 닫힘 화면 목록」 |
| 발 프로필 AI 카드 머리 줄 (열림) | 간격 12, card-header 채움, subtitle 높이 자동 줄바꿈 | 카드 너비 419 → 361로 줄어 겹침 방지 |

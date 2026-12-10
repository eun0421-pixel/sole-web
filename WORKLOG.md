# WORKLOG — 단계별 프롬프트 · 결과

| 단계 | 날짜 | 프롬프트 | 결과 | 요약 |
|---|---|---|---|---|
| 01 | 2026-12-10 | `PROMPT-figma-research.md` | `RESEARCH-figma-504-39699.md` | Figma 페이지 `최종 프레임`(504:39699) · 폴더 조사. 사용자 결정 6건(제목 글꼴 Pyeojin Gothic, GitHub 웹폰트, 사진 · 복잡한 그림은 이미지, 복사본 페이지, 메뉴 ‘발 프로필’) → `DESIGN.md` · `DESIGN-VALUES.md` 정정 |
| 02 | 2026-12-10 | `PROMPT-02-setup.md` | `RESULT-02-setup.md` | 작업 환경(Node · git 없음), 구현 기준 화면 13종, 토큰 · 이미지 · 아이콘 · 폰트, PC 기준 확정 · 모바일 제안, 인터랙션 명세. 구현 범위 · 스택 · 모바일 기준 대기 |
| 03 | 2026-12-10 | `PROMPT-03-main.md` | `RESULT-03-main.md` | 메인 화면 구현(HTML · CSS · JS). 1440 열림 · 닫힘을 Figma 좌표와 대조, 1024 · 768 · 390 반응형 확인. 예시값 · 폰트 파일 · 모바일 안 확정 대기 |
| 04 | 2026-12-10 | `PROMPT-04-fit.md` | `RESULT-04-fit.md` | 착화감 분석 화면 구현(`fit.html` · `css/fit.css` · `js/fit.js`), 공통 JS를 `js/common.js`로 분리. 1440 열림 · 닫힘 Figma 대조, 1024 · 768 · 390 반응형 확인. 예시값(감각 3종 · 비교 탭 2종) · 필터 결과 시안 확정 대기 |
| 05 | 2026-12-10 | `PROMPT-05-shoes.md` | `RESULT-05-shoes.md` | 나의 신발 화면 구현(`shoes.html` · `css/shoes.css` · `js/shoes.js`), 보조 버튼을 `main.css` 공통으로 이동, 메인 · 착화감 분석 메뉴에서 연결. 1440 열림 · 닫힘 Figma 대조, 1024 · 768 · 375 반응형 확인. 나머지 신발 6켤레 · 오른쪽 신발 예시값, ‘3켤레’ 문구 · 추가 · 비교 · 달력 시안 확정 대기 |
| 06 | 2026-12-10 | `PROMPT-06-activity.md` | `RESULT-06-activity.md` | 활동 기록 화면 구현(`activity.html` · `css/activity.css` · `js/activity.js`), 활동 24건으로 조회 조건 · 요약 · 인사이트 · 타임라인(정렬 · 더 보기 · 선택) 계산. Select · 알약 선택을 `main.css` 공통으로 이동, 세 화면 메뉴와 메인 ‘오늘의 활동’에서 연결. 1440 열림 · 닫힘 Figma 대조, 1024 · 768 · 375 반응형 확인. 직접 선택 달력 · 상세 보기 시안, 23건 부위 · 강도 값 확정 대기 |
| 07 | 2026-12-10 | `PROMPT-07-profile.md` | `RESULT-07-profile.md` | 발 프로필 화면 구현(`profile.html` · `css/profile.css` · `js/profile.js`), 발 사진 2장 · 신발 사진 3장 에셋. 사진은 비율을 지키고 측정선을 사진 기준으로(Figma는 늘림). 기본 정보 입력 확인 · 브라우저 저장, 썸네일 전환. Tag · Meta Chip · 카드 부제를 `main.css` 공통으로 이동, 네 화면 메뉴에서 연결. 1440 열림 · 닫힘 Figma 대조, 1024 · 768 · 375 반응형 확인. 다시 측정하기 시안, 저장 방식 · 입력 범위 · 질환 목록 확정 대기 |
| 08 | 2026-12-10 | `PROMPT-08-settings.md` | `RESULT-08-settings.md` | 설정 화면 구현(`settings.html` · `css/settings.css` · `js/settings.js`). Toggle · Select Small · Collection Status · 기기 알약을 CSS로, 바꾸면 즉시 적용 · 브라우저 저장, 꺼진 토글의 하위 설정 잠금, 저장 실패 시 되돌림, 전체 기록 초기화 확인 대화상자. 다섯 화면 메뉴에서 연결(구현 전 메뉴 0). 1440 열림 · 닫힘 Figma 대조, 1280 · 1024 · 768 · 375 반응형 확인. 두 번째 수집 칸 상태 · 목록 값 · 단위 반영 · 상세 화면 시안 확정 대기 |

규칙: 새 단계마다 `PROMPT-NN-*.md`(원문 + 빈칸 처리 + 제약)와 `RESULT-NN-*.md`를 만들고 이 표에 한 줄 추가합니다. GitHub 연결 · 업로드는 지시가 있을 때만.

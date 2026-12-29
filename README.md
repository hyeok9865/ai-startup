# 라운드 (ROUND) — 로테이션 소개팅 서비스

> 차분하게, 한 사람씩 마주하는 저녁

**라이브 데모**: https://ai-startup-omega.vercel.app

인공지능기반창업 수업 프로젝트로 만든 **로테이션 소개팅(6:6 스피드 미팅) 웹 서비스 프로토타입**입니다.
참가 신청부터 현장의 1:1 로테이션 타이머, 참가자 메모, 최종 선택과 쌍방 매칭 결과, 테이블 배치표와 호스트 콘솔까지 한 페이지에서 다룹니다.

- 순수 정적 웹 앱: `index.html` + `styles.css` + `app.js` (별도 빌드 과정 없음)
- 백엔드: **Supabase** (Postgres + RLS + RPC + Realtime). 연결이 없거나 실패하면 브라우저 `localStorage` 로컬 데모로 자동 폴백합니다.
- 공개 앱에는 **publishable(anon) 키만** 사용합니다. `service_role`/secret 키는 저장소에 없습니다.

## 데모 영상

[![라운드 (ROUND) 데모 미리보기](demo/preview.png)](demo/round-demo.mp4)

- 영상 파일: [`demo/round-demo.mp4`](./demo/round-demo.mp4) (1280×720, H.264, 21초, 약 2.3MB)
- GitHub에서 바로 보기: https://github.com/hyeok9865/ai-startup/blob/main/demo/round-demo.mp4
- 실제 배포된 앱 화면으로 4개 탭(신청·로테이션/메모·선택/매칭·배치표/호스트)을 순서대로 담았습니다.

## Supabase 연동

- 프로젝트: `round-dating` (`https://vovajxknvomtdkcjqlnp.supabase.co`, 리전 Northeast Asia (Seoul))
- 스키마/RLS/RPC/시드: [`db/schema.sql`](./db/schema.sql) — Supabase SQL Editor에서 실행
- 프런트 설정: [`config.js`](./config.js) (SUPABASE_URL + publishable 키)

| 기능 | 구현 |
|---|---|
| 라운드·타이머·결과 공개 상태 실시간 동기화 | `round_sessions` 테이블 + Realtime(`postgres_changes`) 구독, 호스트 조작은 `host_update_session` RPC |
| 참가 신청·참석 확정 | `submit_round_application` / `update_round_rsvp` RPC (연락처는 공개 뷰 `round_applications_public`에서 제외) |
| 라운드별 개인 메모 | `save_round_note` / `get_my_round_notes` RPC (작성자별 비공개, 테이블 직접 접근 불가) |
| 최종 선택 | `submit_round_selections` RPC (테이블 직접 SELECT 불가) |
| 쌍방 매칭 결과 | `get_my_mutual_matches` RPC — `matching_published = true`이고 **서로 선택한 경우에만** 상대 연락처/안심 링크 반환 |
| 현장 신고 | `round_safety_reports` insert만 허용(익명), 열람은 호스트(대시보드)만 |
| 세션 요약 | `get_session_summary` RPC — 인원·제출 수·성사 커플 수 등 집계만 반환 |

데모 시드: `seongsu-sat` 세션이 기본 생성되며, 데모 참가자 3명(F-01, F-02, F-05)이 현재 사용자(남3 민준)를 선택해 둔 상태입니다.

## 화면 구성 (4개 탭)

### 1. 신청페이지
- 테마별(와인·라운지, 티타임, 뮤직·캐주얼, 진지한 만남, 돌싱) 행사 목록과 잔여 좌석 확인
- 참가 신청 폼: 기본 정보, 관심사 선택, 자기소개
- 본인인증·직장인증 단계와 중복 회피 설정(과거에 만난 사람/회사 제외)
- 신청 완료 시 번호·QR이 담긴 참가 티켓 발급, 참석 확정/불참 의사 전달

### 2. 로테이션 · 메모
- 라운드별 1:1 대화 타이머(시작/일시정지/다음 라운드)
- 상대 참가자 프로필, 공통 관심사, 대화 질문(아이스브레이커) 추천
- 대화 직후 평가·빠른 태그·메모 기록, 불편사항 신고

### 3. 선택 · 매칭 결과
- 호감도와 메모를 보며 최종 선택(1순위·2순위, 최대 2명) 제출
- 쌍방 선택이 맞을 때만 공개되는 매칭 결과와 연락처 교환 방식 선택

### 4. 그외 (배치표 · 가이드 · 호스트)
- 라운드별 테이블 이동 배치표 (매 라운드 남성 참가자가 시계 방향으로 이동)
- 로테이션 에티켓·대화 팁, 대화 카드 덱, 2시간 타임테이블, 환불·지각·노쇼 운영 정책
- 호스트 콘솔: 신청자 승인·참석 확정·인증 관리, 제출 현황, 매칭 결과 공개 전환

## 로컬에서 실행하기

```bash
# 저장소를 내려받은 뒤
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

또는 `index.html`을 브라우저로 직접 열어도 동작합니다.
상단의 **초기화** 버튼으로 샘플 데이터를 되돌릴 수 있습니다.

## 백엔드 연동 (Supabase)

- **행사·신청·참가자 메모·선택 데이터 저장**: Postgres 테이블 + Row Level Security
- **실시간 동기화**: `round_sessions`의 라운드·타이머·결과 공개 상태를 Realtime 채널로 전 참가자·호스트에게 동기화
- **비밀 관리**: `service_role` 키 등 비밀 값은 저장소에 포함하지 않으며 서버/환경 변수로만 다룹니다.

## 폴더 구조

```
.
├── index.html        # 앱 셸(헤더, 탭 내비게이션, 모달 컨테이너)
├── styles.css        # 라이트/다크 테마, 레이아웃, 컴포넌트 스타일
├── app.js            # 상태 관리, 4개 탭 렌더링, 타이머·매칭 로직, Supabase 동기화
├── config.js         # Supabase URL + publishable(anon) 키
├── db/
│   └── schema.sql    # 테이블·RLS·RPC·Realtime·시드
├── demo/
│   ├── round-demo.mp4   # 실제 배포 화면으로 만든 21초 워크스루 영상
│   └── preview.png      # 영상 미리보기
└── README.md
```

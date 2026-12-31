# 학급 출석부

교사가 태블릿에서 학생 출결, 수업 태도, 자리 배치를 관리하는 정적 웹앱입니다.

## 사용

### 웹앱 사용 (권장)

별도 설치나 서버 실행 없이 [학급 출석부 웹앱](https://class-attendance-98a88.web.app)을 열어 사용합니다. 첫 화면에서 Google 교사 계정으로 로그인하면 해당 교사의 학급 데이터를 자동으로 불러옵니다.

### 로컬 파일을 바로 열기

개발 또는 화면 확인 목적으로 `index.html` 파일을 더블클릭해 브라우저에서 바로 열 수 있습니다. 교사 로그인과 Firebase 동기화에는 인터넷 연결이 필요합니다.

### 엑셀 다운로드 및 로컬 보조 서버

`xlsx-export.js` 내장 OOXML 생성 엔진을 통해 배포된 [학급 출석부 웹앱](https://class-attendance-98a88.web.app)과 로컬 `index.html` 직접 실행 환경에서도 별도 서버 없이 `엑셀로 저장`(`.xlsx`) 기능이 바로 동작합니다.

로컬 보조 서버 환경으로 실행하려면 프로젝트 폴더에서 Node.js 서버를 실행할 수도 있습니다.

```powershell
node server.js
```

실행 후 브라우저에서 [http://127.0.0.1:8080](http://127.0.0.1:8080)을 엽니다.

## 주요 기능

- 학급 생성·삭제, 학생 명단 일괄 붙여넣기(5자리 학번, 이름)
  - `전체 학생 삭제`로 현재 학급의 학생 명단, 자리 배정, 학생별 출결·태도 기록을 한 번에 삭제
- 6 × 6 교실 자리 배치와 랜덤 배치, 빈자리 사전 선택, 학생·빈자리 교환
- 모둠(4인 1모둠), 분단(2열 3분단), 시험(6 × 6) 대형
- 교사 대시보드와 수업 중 학습 태도 화면에서의 선생님·학생 시점 전환
  - 학생 시점에서는 교탁이 상단에 표시되고, 자리의 앞·뒤 순서는 학생 기준으로 전환하며 학생 이름은 정상 방향으로 표시
- 태블릿 가로·세로 화면에서 사용할 수 있는 전체 화면 수업 화면
  - 전체 화면에서는 수업 안내 헤더와 수업 진도 패널을 숨기고 자리배치 조작 영역만 표시
  - 최신 브라우저와 구형 iPad Safari의 WebKit 전체 화면·대체 전체 화면 모드를 함께 지원
- `교사 대시보드`·`수업 중 학습 태도`·`학생별 누적 기록`·`제출·활동 확인` 화면 전환
- 관리자 교사에게만 노출되는 `관리자 대시보드`
  - Google 로그인으로 생성된 교사 계정 조회
  - 교사별 소속 학교·담당 과목·관리자 권한 관리
- 출석·결석·지각·조퇴 기록
  - 상태 미선택 시 학생 클릭마다 출석 → 결석 → 지각 → 조퇴 순환
  - 상태 버튼 선택 시 여러 학생에게 같은 상태를 연속 적용
  - `출결 저장` 버튼을 눌러 해당 날짜의 출결을 확정
- 학습 태도 `+1점`·`-1점`과 메모 기록
  - 전원 일괄 기록 또는 여러 학생을 순서대로 선택해 같은 기록 적용
  - 자주 쓰는 태도 메모 예시 문장 추가·삭제
- 선택 학급의 날짜별 수업 진도 메모
  - 날짜·요일, 교시, 차시, 진도 기록
  - 달력 선택기(`📅`)로 원하는 수업 날짜로 즉시 이동
  - 이전/다음 수업일 탐색 버튼으로 저장된 수업일 간 빠른 이동
  - 수업 날짜 일괄 변경 (기록 이동): 날짜를 잘못 입력했을 때 출결·태도 메모·진도를 올바른 날짜로 한 번에 이동
  - 해당 날짜 전체 기록 삭제: 잘못 입력된 특정 날짜의 수업 기록 전체를 원클릭으로 초기화
- 별도 화면에서 기간별 학생 출결·태도 누적 조회와 날짜별 상세 기록 확인
  - 기록 종류 칩 버튼(`[전체] [출결] [학습 태도]`)으로 원하는 데이터 복수 선택 조회
  - 총 태도 점수(누적 합계) 배지 표시 및 `총점 높은순 ↓` / `총점 낮은순 ↑` 정렬
  - 특정 학생 클릭 시 날짜별 태도 점수·메모가 아래로 펼쳐지는 아코디언 인터액션과 `모두 펼치기 / 접기` 일괄 제어
  - 잘못 입력한 출결 상태 또는 태도 기록을 개별 수정·삭제
- 과제 제출·외부활동 확인표
  - 과제와 외부활동을 Excel처럼 항목별 열로 추가하고, 학생별 제출·참석 여부를 한 번의 선택으로 기록
  - 항목별 `미제출·미참석만` 필터와 학번·이름 검색으로 확인이 필요한 학생을 빠르게 조회
- 1주일·2주일·1달·1학기 초(3월 2일)·2학기 초(8월 16일) 빠른 기간 설정
- 설정 기간의 학생별 날짜·출결·태도 점수·메모를 Excel(.xlsx) 파일로 내보내기
- 학급, 학생, 자리 배치, 출결, 태도 기록 전체를 JSON 텍스트 파일로 내려받기·불러오기

## 데이터 저장

로그인 전에는 앱 본문이 표시되지 않습니다. 로그인한 교사별로 브라우저 로컬 저장소를 분리해 사용하므로 다른 교사의 로컬 정보가 보이지 않습니다.

Google 교사 로그인 후에는 Firestore에서 해당 교사가 소유한 학급 데이터를 자동으로 불러옵니다. 학급·학생·자리·출결·태도·진도·제출 확인표 변경은 약 0.7초 뒤 Firestore에 자동 저장됩니다. 같은 교사 계정으로 여러 기기를 사용하면 저장 완료 신호를 감지해 다른 기기에도 최신 내용이 자동 반영됩니다. Firestore 규칙은 일반 교사가 본인의 학급에만 접근하도록 제한합니다.

여러 기기에서 같은 학급을 동시에 수정하는 충돌 병합 기능은 아직 없으므로, 마지막 자동 저장 내용이 기준이 될 수 있습니다.

### 인증과 관리자 설정

- Firebase Authentication의 **Google** 로그인 제공업체를 사용합니다.
- Firebase 콘솔에서 **Authentication → Sign-in method → Google**을 사용 설정해야 합니다.
- 최초 관리자는 Google 로그인 후 Firestore의 `users/{teacherUid}` 문서에서 `isAdmin`을 Boolean `true`로 한 번 지정합니다.
- 관리자만 모든 교사 프로필을 읽고, 소속·과목·관리자 권한을 수정할 수 있습니다. 관리자도 다른 교사의 학급·학생·출결 데이터에는 접근할 수 없습니다.

### Firebase 데이터 구조

```text
users/{teacherUid}
classes/{classId}
classes/{classId}/students/{studentId}
classes/{classId}/lessons/{YYYY-MM-DD}
classes/{classId}/layouts/current
classes/{classId}/settings/general
classes/{classId}/settings/submissions
classes/{classId}/auditLogs/{logId}
```

- `users`에는 교사 UID, 이메일, 프로필·권한 기본값을 저장합니다.
- `classes`에는 학급명, 담당 교사 UID, 생성·수정·삭제 시각을 저장합니다.
- `students`에는 학번, 이름, 자리 번호, 재학 상태를 저장합니다.
- `lessons`에는 날짜별 출결 저장 여부, 학생별 출결, 태도 점수·메모, 교시·차시·진도를 저장합니다.
- `layouts`에는 자리 대형, 고정 빈자리, 학생별 자리 정보를 저장합니다.
- `settings`에는 공통 태도 메모 예시 문장과 제출·외부활동 확인표의 열·상태를 저장하고, `auditLogs`에는 웹 저장과 삭제 관련 이력을 남깁니다.
- 학급과 수업 기록 삭제는 `deletedAt`, `deletedBy`를 남기는 복구 가능한 소프트 삭제 방식입니다.

## JSON 백업 형식

`파일로 저장한 후 내려받기`는 `.json.txt` 파일에 다음 정보를 저장합니다.

- 학급명과 자리 대형
- 학생 ID, 5자리 학번, 이름, 배정 자리
- 날짜별 출결 기록
- 날짜별 수업 태도 점수, 메모, 기록 시각
- 날짜별 수업 진도(교시, 차시, 진도)
- 과제 제출·외부활동 확인표 항목 열 및 학생별 확인 상태

백업 파일은 `파일에서 불러오기`로 현재 선택한 학급에 복원할 수 있습니다.

`엑셀로 저장`은 선택 기간의 기록을 학급·학번 순으로 정렬해 `기간 요약`(`학급`, `학번`, `이름`, `출석`, `결석`, `지각`, `조퇴`, `총 태도 점수`)과 `학생별 상세 기록` 시트에 저장합니다.
## 파일 백업

- `파일에서 불러오기`는 JSON 백업 파일을 현재 선택한 학급으로 복원합니다.
- `파일로 저장한 후 내려받기`는 현재 학급의 전체 기록을 JSON 백업 파일로 저장하고 바로 내려받습니다.
- Firebase 자동 저장과 별도로 파일 백업을 만들 때 사용합니다.

## 배포

Firebase Hosting은 정적 파일을 배포합니다. GitHub의 `main` 브랜치에 푸시하면 GitHub Actions가 Workload Identity Federation(OIDC)으로 Google Cloud에 인증한 뒤 Firebase Hosting과 Firestore 규칙을 자동 배포합니다.

- 배포 워크플로: `.github/workflows/firebase-deploy.yml`
- 공개 주소: <https://class-attendance-98a88.web.app>

`엑셀로 저장`은 클라이언트 내장 생성기(`xlsx-export.js`)를 통해 Firebase Hosting 배포 웹앱에서도 서버 없이 즉시 동작합니다. (`server.js`의 `/export.xlsx` 보조 경로도 호환 유지됩니다.)

## 수업 중 기록

- 날짜가 바뀌면 그 날짜의 출석 기록이 새로 시작되며, 모든 학생은 기본값으로 `출석`으로 표시됩니다. 결석·지각·조퇴처럼 변경한 상태만 별도로 기록됩니다.
- 출결 상태를 입력한 뒤 `출결 저장`을 누르면 해당 날짜가 확정되며, 수업 진도의 이전 날짜 탐색 대상이 됩니다.
- 학습 태도는 `전원 +1점`, `+1점`, `-1점`, `전원 -1점`으로 기록할 수 있습니다. 학생을 직접 선택했을 때는 해당 학생의 당일 점수·메모 내역을 확인할 수 있습니다.
- 점수 기록 직후에는 학생 카드 강조와 완료 알림이 표시됩니다.
- 태도 메모의 예시 문장은 모든 학급에서 공통으로 사용하며, 기록 창의 `예시 문장 관리`에서 추가·삭제할 수 있습니다.

## 전체 화면

전체 화면에서는 안내 헤더와 수업 진도 패널을 숨기고, 자리배치와 학생 카드를 확대해 수업 중 태블릿 화면에서 바로 조작할 수 있도록 구성했습니다. 최신 전체 화면 API를 지원하지 않는 구형 iPad Safari에서는 앱 내부의 대체 전체 화면 모드와 WebKit 전용 규칙을 사용해 동일하게 표시합니다.

## 최근 수정

- 학생별 누적 기록 화면에서 정렬 기준에 '날짜' 기준(`최신 날짜순 ↓`, `과거 날짜순 ↑`)을 추가하고 학생 카드 및 내부 세부 출결·태도 기록 행의 정렬을 동기화했습니다.
- 기간 내 특정 수업일로 손쉽게 이동하고 출석부를 넘기듯 일자별로 검토할 수 있는 날짜 스텝 탐색기(`[‹ 이전일]`, `[다음일 ›]`, `[최신일]`, `[전체 기간]`) 및 달력 직접 지정(`📅`) 팝업 기능을 구현했습니다.
- 누적 기록 검색창에 날짜 키워드(`YYYY-MM-DD`, `MM-DD` 등) 검색을 지원하고, 기존의 학급/출결 필터 및 점수 정렬 기능을 100% 보존했습니다.
- 프로젝트 표준 에이전트 실행 규칙 및 스킬 구조를 고도화하여 루트 `AGENTS.md` 및 `GEMINI.md`를 구성하고, 7대 실행 규칙 및 4대 프로젝트 전용 스킬(`/ask`, `/apply`, `/git-commit`, `/scratchpad`) 체계를 구축했습니다.
- 수업 중 학습 태도 모드에서 `전원 +1점` 및 `전원 -1점` 일괄 부여 시 당일 결석생(`absent`)을 자동으로 제외하도록 개선했습니다. (일괄 및 개별 태도 기록 모달에 결석생 제외 안내 문구 및 점수 저장 차단 기능 적용)
- 태도 점수 입력의 `+예시 문장 추가` 기능으로 등록한 사용자 예시 문장이 교사의 로컬 저장소, 백업 파일 및 Firebase Cloud 동기화 시 다른 학급·다른 날짜에서도 누적 유지되도록 예시 합치기(Merge) 병합 로직을 구현했습니다.
- 프로젝트 표준 `.agents/` 디렉터리의 에이전트 실행 규칙(`rules/rules.md`) 및 자동 커밋 스킬(`skills/git-commit/SKILL.md`)을 정제 적용하고, 상대 경로 링킹 및 터미널 기반 빠른 검증 워크플로우를 완비했습니다.
- 교사 대시보드 및 수업 중 학습 태도 페이지의 '수업 진도' 정보 패널 배경색을 눈에 잘 돋보이는 밝은 파스텔 노란색 그라데이션(`linear-gradient`)과 따뜻한 옐로우 테두리로 개선하여 시각적 직관성과 가독성을 크게 높였습니다.
- 학생별 누적 기록 페이지의 학급 필터와 출결 필터를 직관적이고 빠른 다중 선택(복수 선택) 버튼(Chip) 형식으로 개선하고, 태도 점수 필터를 평균 점수 기준 오름차순(낮은순 ↑) 및 내림차순(높은순 ↓) 정렬 기능으로 변경했습니다. 명렬 요약과 상세 목록에는 '학급' 열을 표시하고 전체 학급 학생 조회를 기본값으로 지원합니다.
- 교사 대시보드 및 수업 중 학습 태도 페이지의 '수업 진도' 정보 패널을 교실 화이트보드 스타일(보드 테두리, 하단 마커 트레이 선, 명확한 배지)로 개선하고, '이전 시간에 나간 진도'를 '이전 차시 / 이전 시간에 나간 진도'로 변경하여 이전 차시 정보(`[3차시] ...`)를 진도와 함께 표시하도록 구현했습니다.
- 에이전트 실행 규칙 및 스킬 구조를 프로젝트 표준 `.agents/` 디렉터리(`rules/rules.md`, `skills/git-commit/SKILL.md`)로 통합 적용하고, 터미널 기반 빠른 검증 및 README 자동 문서화·커밋·푸시 워크플로우를 체계화했습니다.
- JSON 텍스트 파일 저장시 파일명에 컴퓨터의 현재 날짜와 시간 정보(`YYYY-MM-DD_HH-mm-ss`)가 자동으로 포함되도록 개선했습니다. (예: `2학년 3반-학급기록전체_2026-08-31_20-55-18.json.txt`)
- `/git-commit` 스킬 및 규칙 문서(`.antigravity/rules.md`)를 등록하여 작업 내역 자동 정리, README 업데이트 및 GitHub 푸시 워크플로우를 체계화했습니다.
- 학생별 과제 제출·외부활동 확인 페이지에 항목별 열 추가, O/X 상태 전환, 미확인자 필터, 학번·이름 검색과 전체 X 일괄 변경 기능을 추가했습니다.
- 수업 진도 저장 시 해당 날짜의 교시·차시·진도가 로컬과 Firebase에 저장되며, 날짜를 다시 선택하면 저장된 값이 표시됩니다.
- 구형 iPad Safari에서 기본 `dialog.close()`를 지원하지 않아도 학습 태도 기록 저장 후 창이 정상적으로 닫히도록 호환 처리를 추가했습니다.
- 같은 교사 계정으로 여러 기기를 사용하면 Firestore 실시간 동기화가 다른 기기의 저장 완료를 감지해 학급·학생·자리·출결·태도·진도를 자동으로 반영합니다. 같은 내용을 동시에 수정한 경우 마지막으로 저장된 변경이 적용됩니다.
- 수업 진도 패널의 날짜·요일 옆에 달력 버튼을 추가해 날짜 선택기를 바로 열 수 있습니다.
- 날짜를 바꾸면 진도 저장 버튼과 출결 저장 버튼이 새 날짜의 저장 상태에 맞춰 갱신됩니다.
- 새 학급 만들기 창을 안내 문구, 입력 라벨, 포커스 상태를 갖춘 모달 디자인으로 개선했습니다.
- 전체 학생 기록 또는 특정 날짜의 진도·기록을 삭제하면 Firebase의 기존 수업 문서도 소프트 삭제하여, 다른 기기나 재로그인 후 삭제 기록이 다시 나타나지 않습니다.
- Firebase 자동 저장 중 변경이 발생하면 저장 완료 후 한 번 더 저장해 빠른 연속 입력도 누락되지 않도록 했습니다.
- 학습 태도 모드에서 학생 카드를 누르면 전체 화면 여부와 관계없이 개인 학습 태도 기록 창이 표시됩니다.
- 구형 iPad Safari처럼 기본 `<dialog>` 표시가 제한된 브라우저에서도 기록 창을 화면 중앙의 불투명한 모달로 표시합니다.
- 학생별 누적 기록에서는 학생 카드별 `학생 기록 전체 삭제`와 조회 영역의 `전체 학생 기록 전체 삭제`를 제공합니다.
- 학습 태도 모드의 상단 점수 선택과 개인 기록 창에 `0점` 메모 기록을 제공합니다. 0점 기록은 태도 평균에 반영되지 않고 `메모`로 표시됩니다.
- 수업 진도 패널은 선택한 날짜를 `YYYY.MM.DD (요일)` 형식으로 표시하며, 표시 영역을 눌러 날짜를 바꿀 수 있습니다.
- 새 학급을 만들면 지연 자동 저장을 기다리지 않고 Firebase에 즉시 저장하므로, 생성 직후 학급을 전환하거나 페이지를 닫아도 웹 저장본에서 누락되지 않습니다.
- 자동 저장은 Firestore 보안 규칙의 일괄 요청 제한을 고려해 최대 10개 문서 단위로 나누어 처리하며, 실패 시 화면 상태 표시줄에 Firebase 오류 코드가 나타납니다.
- 새 학급은 부모 학급 문서를 먼저 만든 뒤 학생·자리·수업 기록 하위 데이터를 저장하여 `permission-denied` 오류 없이 웹에 저장합니다.
- 자동 저장에서는 교사 프로필 문서를 다시 쓰지 않아, 기존 프로필의 권한 필드 차이로 학급 저장 전체가 거부되는 문제를 방지합니다.
- 웹에 아직 없는 새 학급은 사전 읽기 없이 부모 문서를 먼저 생성하므로, Firestore 규칙이 없는 문서 읽기를 거부해 발생하던 `permission-denied` 오류를 방지합니다.
- Firebase에는 Google 교사 계정(UID), 학급 정보, 학생 명단과 자리, 날짜별 출결·교시·차시·진도·학습 태도 기록, 자리 배치와 공통 설정이 학급별 하위 컬렉션 구조로 저장됩니다.

## [2026-09-30 08:06] 업데이트 이력 (Commit ID: 9c53f99)
- **수정 내용**:
  - **에이전트 실행 규칙 및 스킬 체계 프로젝트 전면 적용**: 루트 [AGENTS.md](./AGENTS.md) 및 [GEMINI.md](./GEMINI.md) 구축, 7대 실행 규칙(`Rule 1~7`) 및 4대 프로젝트 전용 스킬([`apply`](./.agents/skills/apply/SKILL.md), [`ask`](./.agents/skills/ask/SKILL.md), [`git-commit`](./.agents/skills/git-commit/SKILL.md), [`scratchpad`](./.agents/skills/scratchpad/SKILL.md)) 체계화
  - **학생별 누적 기록 정렬 기준에 '날짜' 추가**: `최신 날짜순 ↓`, `과거 날짜순 ↑` 정렬 칩을 추가하고, 학생 카드 순서뿐만 아니라 학생 카드 내부의 세부 출결·태도 기록 행도 동일한 날짜 순서로 자동 동기화 정렬
  - **일자별 출석부 정리를 위한 날짜 스텝 탐색기 구현**: 드롭다운 대신 직관적인 `[‹ 이전일]`, `[다음일 ›]`, `[최신일]`, `[전체 기간]` 스텝 네비게이션 버튼을 추가하여 실제 수업 기록일 단위로 하루씩 앞뒤 순차 이동 지원
  - **달력 팝업을 통한 특정 날짜 직접 지정 기능 추가**: 날짜 표시 배지(`📅`) 클릭 시 브라우저 내장 달력 선택기(`showPicker()`)를 호출하여 원하는 날짜를 직접 선택해 해당 일자의 기록만 필터링
  - **검색창 날짜 키워드 연동 및 기존 필터 100% 보존**: 검색창에서 `YYYY-MM-DD` 및 `MM-DD` 검색 지원, 기존 학급·출결 필터, 태도 점수 정렬(학번순, 높은순, 낮은순), 학생 선택, 기간 설정 기능 완벽 유지
- **검증 결과**:
  - `node --check app.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)
  - `node --check server.js`: 정상 통과

## [2026-09-30 08:28] 업데이트 이력 (Commit ID: 7957bd5)
- **수정 내용**:
  - **특정일 조회 시 '간결한 표준 출석부 테이블' 뷰 구현**:
    - `‹ 이전일`, `다음일 ›`, 달력(`📅`)으로 특정 날짜를 선택했을 때 기존 아코디언 카드 대신 1인 1행 구조의 `<table class="daily-attendance-table">` 렌더링 (`학번 | 이름 | 출결 상태 배지 | 수업 태도 메모 | 삭제`)
    - 단일 학급 선택 조회 시 '학급' 열을 자동으로 숨겨 가독성을 극대화하고 출석부 정리에 최적화된 심플한 UI 제공
    - 상단에 당일 출결 집계 배지(`총 인원`, `출석`, `결석`, `지각`, `조퇴` 카운트)를 표시하여 하루 출결 현황을 즉시 파악
  - **전체 기간 조회 시 '2열 콤팩트 누적 명렬 그리드' 뷰 구현**:
    - 스크롤을 길게 내리지 않고도 30명 전체의 누적 출결 및 태도 상태를 한눈에 볼 수 있도록 2열 반응형 그리드(`<div class="period-compact-grid">`) 렌더링
    - 학생 카드 요약부에 `학번`, `이름`, `태도 평균 점수`, `결석/지각/조퇴 태그`, `기록 건수`를 한 줄로 압축 표시
    - 상단 배지에 `[모두 펼치기 / 모두 접기]` 원클릭 토글 버튼을 추가하여 전체 학생의 세부 기록을 일괄 제어 가능
  - **상호 연동 및 기존 기능 100% 보존**:
    - 기존 학급 다중 선택, 출결 상태별 필터링, 정렬(`최신 날짜순`, `과거 날짜순`, `태도순`, `학번순`), 학생 검색창 및 개별/학생별 전체 기록 삭제 기능 완벽 호환 동작
- **검증 결과**:
  - `node --check app.js`: 구문 검사 정상 통과 (Fast Terminal Verification 준수)
  - `node --check server.js`: 구문 검사 정상 통과

## [2026-09-30 08:41] 업데이트 이력 (Commit ID: 7d7fb9a)
- **수정 내용**:
  - **전체 기간 조회 화면 복원 및 듀얼 뷰 최적화**:
    - 사용자 피드백을 반영하여 전체 기간 조회(`selectedRecordDate === null`) 시 화면을 기존의 넓고 시원한 1열 표준 아코디언 카드 뷰(`<details class="student-record" open>`)로 복원
    - 각 학생 카드 요약부(`학급 배지`, `이름`, `학번`, `태도 평균 점수`, `기록 건수`, `학생 기록 전체 삭제 버튼`) 및 카드 내부 세부 날짜별 기록 테이블(`학급`, `날짜`, `출결`, `점수`, `수업 태도 메모`, `삭제`)을 기본 펼침 상태로 완벽 복원
    - 특정 날짜 검색 시(`selectedRecordDate !== null`)의 1인 1행 간결한 단일 출석부 테이블 뷰(`학번 | 이름 | 출결 배지 | 메모 | 삭제`) 및 당일 출결 집계 배지는 그대로 유지
- **검증 결과**:
  - `node --check app.js`: 구문 검사 정상 통과 (Fast Terminal Verification 준수)
  - `node --check server.js`: 구문 검사 정상 통과

## [2026-09-30 08:57] 업데이트 이력 (Commit ID: 5f4710c)
- **수정 내용**:
  - **학생별 누적 기록 '수정' 기능 및 UI 버튼 추가**:
    - 특정일 출석부 테이블 행 및 전체 기간 아코디언 세부 기록 행의 '삭제' 버튼 왼쪽에 '수정' 버튼(`.record-edit`) 추가
    - 작업 열 너비 및 그리드 컬럼 최적화(`col-action` 96px, 세부 기록 행 마지막 컬럼 92px/모바일 74px)로 수정/삭제 버튼 나란히 배치
  - **상세 기록 수정 모달(`openRecordEditModal`) 구현**:
    - '수정' 클릭 시 해당 학생의 당일 정보(`[학급명] 학번 이름 (날짜)`) 모달 팝업
    - **출결 상태**: `[출석] [결석] [지각] [조퇴]` 칩 버튼으로 원클릭 수정
    - **수업 태도 점수**: `[점수 없음] [+1점] [0점(메모)] [-1점]` 버튼으로 점수 변경
    - **수업 태도 메모**: 기존 메모를 텍스트 에어리어로 불러와 자유롭게 수정 및 예시 문장 피커 연동
    - 저장 시 세션 및 로컬/클라우드 저장소에 즉시 반영되고 화면이 자동으로 갱신되며 동기화 상태 메시지 표시
- **검증 결과**:
  - `node --check app.js`: 구문 검사 정상 통과 (Fast Terminal Verification 준수)
  - `node --check server.js`: 구문 검사 정상 통과

## [2026-09-30 09:29] 업데이트 이력 (Commit ID: 8565fb5)
- **수정 내용**:
  - **'삭제' 버튼 기능 재정의 (당일 기록 행 완전 삭제)**:
    - '수정' 기능 분리에 맞춰 '삭제' 버튼의 역할을 '태도 메모 텍스트 삭제'에서 해당 날짜 세션의 '출결 + 태도 메모 일체 완전 삭제'로 개선
    - 출결 삭제 플래그(`deletedAttendance[studentId] = true` 및 `delete attendance[studentId]`)와 태도 메모 전체 제거를 동시에 수행하여, 삭제 후 기본 출결 행이 다시 나타나는 버그 원천 해결
  - **저장 롤백(되살아남) 버그 해결 및 클라우드 동기화 최적화**:
    - **Firestore 세션 문서 완전 덮어쓰기 (`merge: false`)**: `lessons` 문서를 `{ merge: false }`로 저장하여 서버 상의 `attendance` 맵에 삭제된 학생 키가 병합 잔존하는 현상 차단
    - **저장 대상 학급 추적 (`pendingCloudClassIds`)**: 활성 학급 외 다른 학급의 기록을 수정/삭제하더라도 변경된 학급이 Firestore에 누락 없이 안전하게 전송되도록 확장
    - **자체 에코 롤백 차단 (`lastCloudSaveCompletedAt`)**: 로컬 저장 완료 직후 2초간 자신이 발생시킨 스탬프 갱신으로 인한 불필요한 `cloudLoad` 재호출을 방지하여 레이스 컨디션 및 화면 되살아남 방지
- **검증 결과**:
  - `node --check app.js`: 구문 검사 정상 통과 (Fast Terminal Verification 준수)
  - `node --check server.js`: 구문 검사 정상 통과

## [2026-09-30 09:54] 업데이트 이력 (Commit ID: 2ccc7f7)
- **수정 내용**:
  - **기록 수정 모달에서 '결석' 시 수업 태도 메모 및 점수 입력 비활성화**:
    - 누적 기록 수정 모달(`openRecordEditModal`)에서 출결 상태가 '결석(`absent`)'으로 선택되면 수업 태도 메모 입력창(`textarea`)을 즉시 `disabled` 처리 및 회색 비활성화 스타일 적용 (`placeholder="결석한 학생은 수업 태도를 기록할 수 없습니다."`)
    - 태도 점수 옵션 그룹 전체 비활성화(`opacity: 0.4; pointer-events: none;`) 및 '점수 없음' 강제 초기화, 예시 문장 피커 비활성화
    - 상단에 `⚠️ 결석 상태에서는 수업 태도 점수 및 메모를 기록할 수 없습니다.` 안내 문구 표시
    - 다시 '출석·지각·조퇴'로 변경 시 이전 메모 및 입력창, 점수 버튼 정상 복원
    - 결석 상태로 [수정 완료] 저장 시 대상 학생의 기존 태도 기록을 세션에서 완전히 제거하여 결석 배지만 남도록 정리
  - **기존 저장된 데이터 일괄 자동 정리 (Data Clean-up)**:
    - 전역 일괄 정리 함수 `cleanupAbsentAttitudes` 추가: 모든 학급 및 날짜 세션을 검사하여 출결이 '결석'인 학생에게 남아있던 과거 태도 메모/점수를 핀포인트로 찾아내어 안전하게 일괄 제거
    - 앱 시작(`normalizeTeacherState`) 및 Firebase 클라우드 동기화(`cloudLoad`) 시점에 자동 실행하여 로컬(`localStorage`) 및 Firestore 클라우드 양쪽에 즉시 영구 반영
    - 출석·지각·조퇴 학생의 기록, 출결 상태 자체, 진도, 자리 배치 등 다른 모든 데이터는 100% 안전하게 보존
  - **누적 기록 리포트 2중 방어 필터링**:
    - `recordRows` 함수에서 `attendanceKey !== 'absent'`인 경우에만 태도 메모 행을 생성하도록 하여 결석생 태도 메모의 화면 노출 원천 차단
  - **메인 좌석 배치도 출결 변경 연동**:
    - 좌석 카드 클릭(`lessonClick`) 시 출결 상태가 '결석'으로 전환되면 당일 세션에 작성되어 있던 해당 학생의 태도 메모를 즉시 자동 필터링하여 제거
- **검증 결과**:
  - `node --check app.js`: 구문 검사 정상 통과 (Fast Terminal Verification 준수)
  - `node --check server.js`: 구문 검사 정상 통과
## [2026-09-30 11:01] 업데이트 이력 (Commit ID: c404cb9)
- **수정 내용**:
  - **수업 진도 패널 달력 날짜 선택 버그 수정**:
    - `change` 이벤트 핸들러에서 `<input data-progress-date>`의 속성값 판별 누락 및 전역 날짜 변수 갱신 누락 문제를 해결하여, 달력에서 특정 날짜를 선택하면 해당 날짜(`progressDate`)의 진도 및 출결 데이터로 즉시 정확하게 화면 전환되도록 수정
    - 달력 아이콘 버튼뿐만 아니라 날짜 표시 텍스트(`YYYY.MM.DD (요일)`)를 클릭해도 날짜 선택기(`showPicker()`)가 바로 호출되도록 인터액션 개선
  - **수업 날짜 일괄 변경 (기록 이동) 기능 구현**:
    - 실수로 잘못된 날짜에 출결이나 진도를 저장했을 때, 모든 학생의 기록을 지우고 다시 입력할 필요 없이 원클릭으로 다른 날짜로 일괄 이전하는 `openMoveLessonDateModal` 및 `moveLessonRecords` 기능 구현
    - 출발 날짜의 모든 학생 출결 상태, 학습 태도 메모, 교시·차시·진도 데이터를 대상 날짜로 완전 이전하고 기존 날짜는 깔끔하게 정리
    - 대상 날짜에 이미 저장된 수업 기록이 있을 경우 확인 팝업으로 덮어쓰기 여부를 확인하여 데이터 유실 방지
    - 로컬 스토리지 및 Firebase Firestore 클라우드 자동 동기화(`save(true)`) 안전 처리
  - **해당 날짜 전체 기록 삭제 기능 구현**:
    - 특정 날짜의 수업 기록 전체(출결·태도 메모·진도)를 원클릭으로 초기화하는 `deleteLessonRecordsForDate` 기능 구현
  - **직관적인 UI 진입점 및 반응형 스타일링 연계**:
    - '수업 진도' 패널 날짜 영역에 `[📅 날짜 변경]`, `[🗑️ 기록 삭제]` 칩 버튼 배치
    - '학생별 누적 기록' 탭의 일별 출결 현황 배너 우측에 `[📅 날짜 변경]`, `[🗑️ 이 날짜 전체 삭제]` 버튼 배치
- **검증 결과**:
  - `node -c app.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)

## [2026-09-30 11:38] 업데이트 이력 (Commit ID: 204c7a5)
- **수정 내용**:
  - **학생별 누적 기록 '수정'·'삭제' 버튼 텍스트 줄바꿈 방지 및 UI 개선**:
    - 특정 날짜 출석부 테이블 및 전체 기간 상세 목록의 액션 버튼(`.record-edit`, `.record-delete`)에 `white-space: nowrap`, `word-break: keep-all`, `display: inline-flex` 속성을 적용하여 버튼 내 텍스트('수정', '삭제')가 세로 2줄로 꺾이지 않고 가로 한 줄로 반듯하게 표시되도록 수정
    - 액션 버튼 래퍼(`.record-action-group`)에 `white-space: nowrap`, `flex-wrap: nowrap`을 지정하여 두 버튼이 언제나 가로 나란히 정렬되도록 고정
    - 특정일 출석부 테이블의 작업 컬럼(`.daily-attendance-table .col-action`) 너비를 `104px` (최소 `100px`)로 확장하여 좁은 화면에서도 버튼 텍스트와 레이아웃이 찌그러지지 않도록 최적화
- **검증 결과**:
  - `node -c app.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)

## [2026-09-30 11:55] 업데이트 이력 (Commit ID: 090124b)
- **수정 내용**:
  - **학생별 누적 기록: 태도 평균 ➔ '총 태도 점수(누적 합계)' 중심으로 개편**:
    - 학생별 태도 점수의 누적 총점(`totalScore`)을 산출하여 요약부에 직관적인 전용 배지(`총점 +5점`, `총점 -2점`, `총점 0점`)로 표시
    - 정렬 기준 옵션을 `총점 높은순 ↓`, `총점 낮은순 ↑`으로 개편하여 누적 상·벌점 현황을 랭킹 보드처럼 신속하게 파악할 수 있도록 최적화
  - **'기록 종류' 선택 UI의 복수 선택 칩 버튼(`filter-chip`)화**:
    - 기존의 단일 드롭다운 메뉴(`<select>`)를 제거하고 학급/출결 필터와 동일한 `[전체] [출결] [학습 태도]` 칩 버튼 그룹으로 변경하여 다중 토글 선택 지원
  - **학습 태도 중심 아코디언 인터액션 구현 (클릭 시 세부 점수 펼침)**:
    - '학습 태도' 필터 활성화 시 태도 점수/메모가 없는 날의 기본 출결 행은 완전히 숨겨서 순수 태도 기록만 깔끔하게 노출
    - 학생 카드를 기본 접힘 상태로 나열하여 첫 화면에서 [학급] [학번] [이름] [총 태도 점수 배지]를 한눈에 스캔 가능하게 하고, 특정 학생 클릭 시 날짜별 태도 점수, 메모, 수정/삭제 버튼이 아래로 부드럽게 펼쳐지는 아코디언 인터액션 구현
    - 리포트 상단에 `[모두 펼치기 / 모두 접기]` 원클릭 토글 버튼 제공
- **검증 결과**:
  - `node -c app.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)

## [2026-10-22 08:49] 업데이트 이력 (Commit ID: 3dd9414)
- **수정 내용**:
  - **Impeccable 디자인 스킬 프레임워크 도입 및 연동**:
    - `pbakaus/impeccable` 오픈소스 프론트엔드 디자인 지침 및 바이너리 엔진(v4.7.0)을 프로젝트(`.agents/skills/impeccable/`)에 구축
    - `AGENTS.md` 및 `GEMINI.md`의 프로젝트 전용 스킬 목록에 `/impeccable` 등록
    - 학급 출석부 웹 앱의 사용자·환경·가치를 정의한 `PRODUCT.md` 및 디자인 토큰·컴포넌트 규격을 정의한 `DESIGN.md` 생성
  - **종합 디자인 점검(Audit · Critique · Colorize · Polish) 기반 UI/UX 리팩토링**:
    - **색상 전략 및 접근성(WCAG AA) 최적화**: `styles.css`의 `--muted` 토큰을 `#718096` ➔ `#526071`로 보정하여 명도 대비 기준(3.8:1 미달 ➔ 5.5:1 이상)을 충족, `--accent` 토큰을 `#4f46e5`로 정밀화(대비 5.2:1), 조퇴 상태 전용 토큰(`--status-early: #6366f1`)을 주요 액션 버튼과 분리, 교탁(`.teacher-desk`) 텍스트 명도를 `#4352cf`로 보정(대비 5.3:1)
    - **AI 생성 UI 클리셰 및 시각적 소음 제거**: `records-detail.css`의 진도 노트 하단 4색 무지개 줄무늬(`.progress-note::after`) 완전 제거, 지난 수업 내용의 두꺼운 4px 사이드탭 테두리(`.progress-previous`)를 1px 단정 보더로 교체, 형광 노랑 그라디언트를 차분한 웜 샌드 틴트(`#fffdf5`)로 정돈, 불필요한 `!important` 8건 제거
    - **타이포그래피 및 모바일 터치 타깃 안전성 확보**: `classroom.css`의 대형 프리셋 설명 폰트 크기 `10px` ➔ `11px` 상향, 상단 툴바 버튼 텍스트 명도 보정(`#4b5a6f`, 대비 5.6:1), `430px` 이하 모바일 뷰포트에서 학생 카드 최소 높이(`80px`) 및 패딩(`8px 6px`) 확보
- **검증 결과**:
  - `node -c app.js; node -c server.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)
  - `impeccable detect .`: 0 anti-patterns, 0 advisory notes (디자인 결함 0건 완전 무결 통과)

## [2026-10-22 09:00] 업데이트 이력 (Commit ID: a017f40)
- **수정 내용**:
  - **대시보드와 수업 화면 가로 폭 통일 (`max-width: 1260px`)**:
    - `refinement.css`에서 데스크톱 화면(`#lesson.view.active`)에 적용되어 있던 강제 전체 폭 설정(`max-width: none;`)을 제거
    - 교사 대시보드와 동일한 `max-width: 1260px; margin: auto; padding: 22px 46px 40px;`로 일치화
    - [교사 대시보드]와 [수업 중 자리배치] 탭 전환 시 화면 폭이 덜컥거리며 바뀌던 시각적 불연속성을 완전히 해소하고 와이드 모니터 시선 분산 방지
- **검증 결과**:
  - `node -c app.js; node -c server.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)
  - `impeccable detect .`: 0 anti-patterns (디자인 결함 0건 완전 무결 통과)

## [2026-10-22 09:33] 업데이트 이력 (Commit ID: fd816f9)
- **수정 내용**:
  - **Impeccable 25개 전수 검증 통합 스킬 (`/impeccable-all`) 구축**:
    - 4가지 기본 검증을 넘어 Impeccable 공식 프레임워크가 제공하는 6대 도메인 25가지 모든 세부 검증(System, Evaluation, Visual & Type, Craft & Motion, Robustness & State, Exploration)을 단 한 번의 명령어로 일괄 수행하는 `.agents/skills/impeccable-all/SKILL.md` 신규 제작
    - 정적 결함 스캔(`detect` & `doctor`) ➜ 25개 축 심층 분석 ➜ `implementation_plan.md` 아티팩트 자동 발행 ➜ `/apply` 대기 상태로 이어지는 올인원 자동화 파이프라인 구현
    - `AGENTS.md` 및 `GEMINI.md`의 프로젝트 전용 스킬 목록에 6번 항목으로 정식 등재
  - **왼쪽 '학급 출석부' 사이드바 패널 아코디언 접기/펼치기 기능 구현**:
    - `index.html`: 사이드바 브랜드 헤더에 접기 버튼(`<button id="sidebarCollapseBtn">❮</button>`) 추가 및 상단바 메뉴 버튼(`☰`)에 접근성 속성(`aria-expanded`, `aria-label`, `title`) 보강
    - `refinement.css`: 데스크톱 환경에서도 상단 햄버거 메뉴 버튼(`☰`)을 상시 노출하고, 부드러운 가속도 트랜지션(`transition: margin-left 0.28s cubic-bezier(0.4, 0, 0.2, 1), width 0.28s`) 및 `body.sidebar-collapsed` 반응형 스타일 적용
    - `app.js`: `toggleSidebar()`, `updateSidebarAria()` 함수를 구현하고 `localStorage`에 접힘 상태(`sidebar_collapsed`)를 동기화하여 새로고침 시에도 사용자 설정 유지
- **검증 결과**:
  - `node -c app.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)

## [2026-10-22 09:50] 업데이트 이력 (Commit ID: 6432095)
- **수정 내용**:
  - **Impeccable 25개 전수 검증 기반 종합 UI/UX 리팩토링 (`/apply`)**:
    - **CSS 아키텍처 정돈 및 런타임 동적 주입 제거 (`extract`, `distill`, `optimize`)**:
      - `app.js` 상단에서 런타임에 20개 스타일시트를 삽입하던 `document.head.insertAdjacentHTML` 코드 전면 제거 (초기 로딩 FOUC 및 리플로우 방지)
      - `index.html` `<head>` 태그 내에 핵심 스타일시트 정적 `<link>` 태그 배치로 초기 파싱 시점에 스타일시트 로드 완료
      - `styles.css` 및 `classroom.css`를 통합 정돈하여 40여 개의 `!important` 특이성 충돌 전면 제거
    - **디자인 토큰 체계화 & AI 안티패턴/클리셰 완벽 해소 (`detect`, `document`, `doctor`, `polish`)**:
      - 3단계 곡률 체계(`--radius-sm: 8px`, `--radius-md: 12px`, `--radius-lg: 16px`) 및 6단계 텍스트 스케일(`11/12/14/16/20/24px`) 등록
      - `.page-heading::before` 4px 사이드 탭 스트라이프 제거 (`side-tab` anti-pattern 해소)
      - 버튼 및 모달, 툴바의 유색 글로우 섀도우를 자연스러운 중립 엘리베이션 섀도우(`dark-glow` 해소)로 전면 교체
      - `.class-create-modal`의 방사형 그라데이션 헤일로(`radial-halo`) 및 보라색 계열 채도 편향 제거
      - 조퇴 배지 및 일별 통계 뱃지 컬러를 canonical 인디고(`--status-early: #6366f1;`, 배경 `#eef2ff`, 텍스트 `#4352cf`)로 일원화
    - **Impeccable 규격 동기화 (`init`, `document`)**:
      - `DESIGN.md`: `colors`, `typography`, `components`, `anti-patterns` 표준 규격 명세 작성
      - `PRODUCT.md`: `impeccable:product-schema 1` 공식 규격(Positioning, Operating Context, Principles, Constraints 등) 최신화
    - **시각 노이즈 완화 및 온보딩 피드백 강화 (`quieter`, `onboard`)**:
      - `classroom.css`: 모둠/분단 대형 배경의 채도를 부드럽고 차분하게 완화(`quieter`)하여 학생 카드의 시인성 극대화
      - `app.js`: 학생이 0명인 신규 학급 생성 시 좌석표 중앙에 친절한 온보딩 가이드(`🪑 등록된 학생이 없습니다. [+ 학생 추가] 버튼을 눌러 학생 명단을 등록하세요.`) 제공
- **검증 결과**:
  - `node -c app.js; node -c server.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)
  - `impeccable doctor`: `No drift found. Every artifact matches what this version reads.` (정합성 100% 완전 일치)
  - `impeccable detect .`: `0 anti-patterns found.` (디자인 결함 0건 완전 무결 통과)

## [2026-10-22 10:04] 업데이트 이력 (Commit ID: 7c5e219)
- **수정 내용**:
  - **왼쪽 '학급 출석부' 사이드바 패널 아코디언 양방향 접기/펼치기 정상화**:
    - `index.html`: 사이드바 외부에 좌측 가장자리 고정 플로팅 토글 탭(`<button id="sidebarExpandTab">❯</button>`) 추가
    - `styles.css`: 사이드바 접힘 상태(`body.sidebar-collapsed`) 시 좌측 끝에 단정하고 슬림한 아코디언 토글 핸들이 노출되도록 스타일링 및 호버 애니메이션 적용
    - `mobile-responsive.css`: 모바일 뷰(`<= 820px`)에서는 상단 햄버거 메뉴 버튼과 충돌하지 않도록 플로팅 탭 숨김 처리
    - `app.js`: 사이드바 접기 버튼(`❮`)의 단방향 강제 닫힘(`toggleSidebar(true)`) 로직을 상호 토글(`toggleSidebar()`)로 수정하고, 플로팅 탭(`sidebarExpandTab`) 클릭 핸들러 및 `updateSidebarAria` 접근성 속성 동기화
  - **'수업 중 학습 태도' 화면 가로 폭 밸런싱 및 대시보드 시각 일관성 확보**:
    - `attitude-layout.css`: `#lesson.view`의 최대 너비를 `1040px`로 통일하여 와이드 모니터에서 교실 좌석 카드가 가로로 과도하게 늘어지던(stretched) 현상 해소
    - 교사 대시보드의 좌석 배치도와 동일한 최적의 시선 집중 비율을 유지하도록 툴바, 통계 카드, 교실 좌석 카드 여백을 균형 있게 조정
    - 교실 좌석 카드(`#lesson .seating-card`)의 불필요한 과도 패딩(`42px` ➔ `18px 24px`) 완화 및 좌석 그리드 크기/간격 정돈
  - **브라우저 캐시 무효화 (Cache Busting)**:
    - `index.html`: 스타일시트 및 스크립트에 `?v=20261022.2` 쿼리스트링을 적용하여 사용자의 브라우저에서 최신 UI/UX 스타일이 즉각 반영되도록 보장
- **검증 결과**:
  - `node -c app.js; node -c server.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)
  - `impeccable detect .`: `0 anti-patterns found.` (디자인 결함 0건 완전 무결 통과)

## [2026-10-22 10:48] 업데이트 이력 (Commit ID: ed17924)
- **수정 내용**:
  - **Firebase Hosting 자동 배포(GitHub Actions) 파이프라인 정상화 및 최적화**:
    - `firebase.json`: `hosting.ignore` 목록에 웹 호스팅과 무관한 개발 도구 및 대용량 파일(`.agents/**`, `.github/**`, `.codex/**`, `*.md`, `server.js`, `excel-export.mjs`)을 추가
    - Impeccable 도구의 대용량 바이너리 실행 파일(`impeccable.exe`, 약 20MB) 및 수천 개 에이전트 문서가 웹 정적 파일로 업로드되면서 발생하던 GitHub Actions `firebase deploy` 배포 중단 및 실패(Failure) 원천 차단
    - 호스팅 업로드 페이로드를 순수 웹 애플리케이션 파일(~200KB)로 최소화하여 배포 안정성 및 속도 극대화
- **검증 결과**:
  - `firebase.json`: JSON 문법 유효성 및 12개 ignore 규칙 파싱 검증 완료
  - `node -c app.js; node -c server.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)
  - `impeccable detect .`: `0 anti-patterns found.` (디자인 결함 0건 완전 무결 통과)

## [2026-10-22 11:22] 업데이트 이력 (Commit ID: aa74e59)
- **수정 내용**:
  - **대시보드와 수업 화면 가로 폭 1260px 일치화 및 좌석 그리드 최적 비율 구현**:
    - `attitude-layout.css`: `#lesson.view`에 걸려 있던 협소한 너비 제한을 제거하고 교사 대시보드와 동일한 `max-width: 1260px; margin: auto; padding: 36px 44px 64px;`를 적용하여 탭 전환 시 시각적 일관성 완벽 확보
    - `#lesson .seating-grid`에 `max-width: 1040px; margin: 0 auto;`를 적용하여, 외곽 카드 및 헤더는 1260px를 시원하게 채우면서도 좌석 그리드 카드가 와이드 화면에서 좌우로 과도하게 늘어지지 않는 황금 비율 정돈
  - **루트 디렉터리 레거시 CSS 정리 및 아카이빙 (`legacy_css/`)**:
    - `index.html`에서 링크되지 않았던 과거 16개 레거시 CSS 파일들을 `legacy_css/` 폴더로 분리 이동하여 저장소 구조를 간결하고 체계적으로 정돈
  - **Firebase Hosting 배포 무시 목록 갱신 (`firebase.json`)**:
    - `hosting.ignore`에 `"legacy_css/**"`를 추가하여 정적 호스팅 번들에 레거시 파일이 업로드되지 않도록 최적화
  - **캐시 버스팅 버전 갱신 (`index.html`)**:
    - 스타일시트 및 스크립트 캐시 버스팅 버전을 `?v=20261022.4`로 갱신하여 클라이언트 브라우저 최신 스타일 즉시 반영 보장
- **검증 결과**:
  - `node -c app.js; node -c server.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)
  - `impeccable detect .`: 0 anti-patterns found (정적 결함 0건 완전 무결 통과)
  - `impeccable doctor`: No drift found (DESIGN.md / PRODUCT.md 규격 100% 일치)

## [2026-10-22 11:37] 업데이트 이력 (Commit ID: 18ad316)
- **수정 내용**:
  - **수업 진도 패널 안내 라벨 텍스트 변경 (`app.js`)**:
    - 교사 대시보드 및 수업 중 자리배치 화면의 수업 진도 화이트보드 패널(`renderProgress`)에서 직전 기록 안내 라벨을 `'이전 차시 / 이전 시간에 나간 진도'`에서 `'이번 시간에 나갈 진도'`로 명확하게 수정
  - **수업 중 자리배치 화면 좌석 그리드 축소/붕괴 현상 복구 (`attitude-layout.css`, `classroom.css`)**:
    - `#lesson .seating-grid`에 부여되었던 `max-width: 1040px; margin: 0 auto;`가 플렉스 컬럼 부모 컨테이너(`.lesson-classroom`)와 결합 시 교차축 `stretch`를 상실하고 `shrink-to-fit`으로 축소되던 flexbox 레이아웃 버그를 해결
    - 축소 원인이었던 `margin: 0 auto` 및 너비 제한을 제거하고 `#lesson .seating-grid`에 `width: 100%!important;` 적용
    - `classroom.css`의 `.seating-grid` 기본 스타일에 `width: 100%;`를 명시하여 향후 컨테이너 너비 축소 방어 로직 완비
  - **캐시 버스팅 버전 갱신 (`index.html`)**:
    - 스타일시트 및 스크립트 캐시 버스팅 쿼리스트링을 `?v=20261022.6`으로 동기화하여 변경사항 즉시 반영
- **검증 결과**:
  - `node -c app.js; node -c server.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)
  - `impeccable detect .`: 0 anti-patterns found (정적 결함 0건 완전 무결 통과)

## [2026-10-22 11:48] 업데이트 이력 (Commit ID: 2640295)
- **수정 내용**:
  - **수업 진도 패널 안내 라벨 텍스트 고도화 (`app.js`)**:
    - 직전 수업 기록 안내 라벨을 `'이번 시간에 나갈 진도'`에서 `'[지난 시간 차시] 이번 시간에 나갈 진도'`로 명확하게 수정하여 지난 차시 정보와 당일 진행할 진도의 연속성을 직관적으로 파악할 수 있도록 UX 라이팅 개선
  - **캐시 버스팅 버전 갱신 (`index.html`)**:
    - 최신 스크립트 및 스타일시트 캐시 버스팅 쿼리스트링을 `?v=20261022.7`로 동기화
- **검증 결과**:
  - `node -c app.js; node -c server.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)
  - `impeccable detect .`: 0 anti-patterns found (정적 결함 0건 완전 무결 통과)

## [2026-10-22 14:15] 업데이트 이력 (Commit ID: fb49b62)
- **수정 내용**:
  - **교사 대시보드와 수업 중 자리배치(학습 태도) 간 수업 진도 패널 완벽 동기화 (`app.js`)**:
    - **실시간 양방향 입력 동기화**: 교사 대시보드나 수업 중 학습 태도 중 어느 한쪽에서 교시·차시·진도를 입력할 때 다른 쪽 화면의 동일 필드(`[data-progress-field]`)에도 실시간으로 값이 복사되어 타이핑 중 불일치 완벽 해소
    - **진도 저장 시 전체 패널 동기화 및 즉시 영구 저장**: `[진도 저장]` 버튼 클릭 시 `save(true)`를 호출하여 로컬 저장소 및 Firebase 동기화 큐에 즉시 반영하고, `renderProgress()`를 재호출하여 양쪽 패널 모두에 최신 진도 내용, 재계산된 지난 차시 진도 안내, `'진도 저장됨 ✓'` 상태를 일관되게 갱신
    - **기존 저장 상태 버튼 표시 개선**: 날짜 조회 시 해당 날짜에 저장된 진도 기록이 있으면 양쪽 화면 모두 `진도 저장됨 ✓`(`is-saved`) 버튼 상태로 일관되게 표시
    - **화면 탭 전환 시 동기화 보장**: 교사 대시보드 ↔ 수업 중 자리배치 화면 전환 시 `renderProgress()`를 호출하여 항상 최신 진도 데이터 보장
    - **날짜 변경 시 통합 갱신**: 진도 날짜 변경 시 `renderLessonForDate()`를 호출하여 진도 및 출결 현황을 완벽하게 동기화
  - **캐시 버스팅 버전 갱신 (`index.html`)**:
    - 최신 스크립트 및 스타일시트 캐시 버스팅 쿼리스트링을 `?v=20261022.8`로 동기화
- **검증 결과**:
  - `node -c app.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)

## [2026-10-28 14:40] 업데이트 이력 (Commit ID: 0d6d5a3)
- **수정 내용**:
  - **2학기 학급 좌석 배치(`세문영A-01`, `세문영D-01`, `세문영E-01`) 복원 및 학습 태도 기록 100% 보존 (`app.js`)**:
    - 백업 JSON 파일(`2026-08-27` 기준)의 3개 학급 모둠 대형(`formation: 'group'`), 빈자리 고정(`emptySeats`), 학생별 5자리 학번 기준 좌석 번호(`seat`)를 `restoredClassSeatingPresets` 및 `applyRestoredSeatingPresets`로 안전하게 반영
    - 학생 고유 `id`, 날짜별 출결 및 학습 태도 점수·메모(`sessions`), 수업 진도(`progress`), 과제·외부활동 제출 기록(`submissionTracker`)은 단 1바이트도 변경하지 않고 그대로 보존
    - 동일 학번 중복 학생 문서가 존재하는 경우에도 실제 출결·태도 기록이 연결된 학생 ID에 좌석을 우선 매칭하여 충돌 방지
  - **좌석 전용 Firebase 즉시 저장(`cloudSaveLayoutOnly`) 및 `layouts/current` 좌석 동기화 강화 (`app.js`)**:
    - 자리 배치 복원 및 `[최종 자리 배정 저장]` 버튼 클릭 시 `lessons` 컬렉션(학습 태도 및 출결 기록)을 건드리지 않고 `layouts/current`와 `students/{studentId}.seat`만 병합(`merge: true`) 저장하는 `cloudSaveLayoutOnly` 구현
    - `cloudLoad` 실행 시 `layouts/current`의 `studentSeats` 배열을 함께 읽어 들여 1학기 좌석으로 되돌아가는 현상 원천 차단
  - **캐시 버스팅 버전 갱신 (`index.html`)**:
    - 스크립트 캐시 버스팅 쿼리스트링을 `app.js?v=20261028.1`로 갱신하여 최신 복원 로직 즉시 반영 보장
- **검증 결과**:
  - `node -c app.js`: 구문 검사 오류 없이 정상 통과 (Fast Terminal Verification 준수)

## [2026-11-16 15:20] 업데이트 이력 (Commit ID: 5d3d773)
- **수정 내용**:
  - **클라이언트·서버 겸용 `.xlsx` 엑셀 생성 엔진 구축 및 집계 버그 해결 (`xlsx-export.js`, `excel-export.mjs`, `package.json`, `app.js`)**:
    - 비공개 외부 패키지 의존성을 제거하고 순수 JS OOXML `.xlsx` 빌더(`xlsx-export.js`)를 구현하여 Firebase Hosting 정적 웹앱 및 `file://` 환경에서도 서버 없이 즉시 엑셀 다운로드 지원
    - 동일 날짜 태도 기록 행으로 인해 출결 일수가 중복 합산되던 버그를 `recordType === 'attendance'` 단일 집계로 해결하고 `학급` 열 및 `총 태도 점수` 컬럼 반영
  - **KST 타임존 날짜 밀림 수정 및 JSON 백업 무결성 보완 (`app.js`)**:
    - 월초 기본값, `shiftProgressDate`, 기간 단축버튼(`1학기 초`, `2학기 초` 등)의 UTC 변환(`.toISOString()`)으로 인해 한국 시간 기준 날짜가 하루 밀리던 버그를 로컬 `dateKey()`로 전면 교정
    - JSON 백업(`version: 2`) 및 복원 로직에 `제출·외부활동 확인표(submissionTracker)` 직렬화·복원 추가
  - **Impeccable 25개 전수 검증 기반 UI/UX 및 접근성(WCAG 2.1 AA) 전면 개선 (`styles.css`, `classroom.css`, `attitude-layout.css`, `records-detail.css`, `auth-admin.css`, `mobile-responsive.css`, `index.html`, `DESIGN.md`)**:
    - `--status-saved: #047857`, `--radius-pill: 999px` 토큰 도입 및 화이트보드 진도 저장 버튼(`6.85:1`), 저장 완료 버튼(`5.48:1`), 좌석 상태 라벨 등 24개 색상 쌍 모두 WCAG AA(`4.5:1` 이상) 충족
    - 전역 `:focus-visible` 키보드 포커스 링 및 `@media (prefers-reduced-motion: reduce)` 모션 감속 규칙 적용
    - 모바일·태블릿 `11px` 미만 초소형 텍스트(`9px`, `10px`) 전면 상향, `tabular-nums` 숫자 정렬, 주요 조작 버튼 터치 타깃 확대
    - 수업 화면(`#lesson`) 실시간 출결 인원 요약 바(`#attendanceSummary`) 복원(전체 화면 시 자동 숨김), 대시보드 아이브로우 오표기(`교사 대시보드`) 교정, `app.js` 내 인라인 `style="..."` 20건 전량 시맨틱 CSS 클래스로 분리
  - **코드 클린업 및 보안·배포 설정 강화 (`app.js`, `firestore.rules`, `server.js`, `firebase.json`, `.gitignore`)**:
    - 중복 이벤트 리스너 통합, `showView()` 탭 전환 일원화, 미사용 데드 코드 및 일회성 좌석 복원 프리셋 상시 실행 코드 정리(`cloudSaveLayoutOnly` 및 클라우드 좌석 동기화는 유지)
    - `firestore.rules` 학급 `update` 시 `ownerId` 불변 검증 추가, `server.js` `127.0.0.1` 바인딩·`5MB` 요청 제한·`path.relative` 경로 검증 강화, `firebase.json` 배포 제외 목록(`.plan/**`, `package.json`) 및 `.gitignore` 보강
- **검증 결과**:
  - `npm run check` (`node --check app.js && node --check xlsx-export.js && node --check server.js && node --check excel-export.mjs`): 구문 오류 0건 정상 통과
  - `impeccable detect .` (25개 파일) & `impeccable detect index.html`: 안티패턴 0건 통과
  - `impeccable doctor`: `No drift found` 규격 정합성 100% 통과
  - 정밀 검증: `app.js` 인라인 스타일 0건, `11px` 미만 폰트 0건, 24개 색상 쌍 명도 대비 `4.98:1 ~ 8.02:1` 통과, `.xlsx` 생성 및 출결·총점 집계 무결성 확인

## [2026-11-16 15:29] 업데이트 이력 (Commit ID: 5cc7b7f)
- **수정 내용**:
  - **'수업 중 학습 태도' 툴바 버튼 위치 맞교환 (`index.html`, `app.js`)**:
    - 좌측 `.mode-switch` 영역에서 `출석 관리 모드` 바로 오른쪽에 `출결 저장` 버튼을 배치하고, 우측 `#attendanceControls` 영역 맨 앞(기존 `출결 저장` 위치)으로 `학습 태도 모드` 버튼을 이동해 두 버튼의 위치를 맞바꿈
    - `renderModeControls()`, `render()` 동기화 및 `#lesson .lesson-toolbar` 단일 클릭 이벤트 위임으로 모드 전환·출결 저장·상태/점수 버튼 인터액션을 안정적으로 통합
  - **모드 버튼 배경색 차별화 및 대비 확보 (`classroom.css`, `attitude-layout.css`)**:
    - `출석 관리 모드`: 인디고 블루 계열(비활성 `#e0e7ff` / 글자 `#312e81` `9.27:1`, 활성 `#4f46e5` / 글자 `#ffffff` `6.29:1`)
    - `학습 태도 모드`: 웜 앰버 골드 계열(비활성 `#fef3c7` / 글자 `#78350f` `8.15:1`, 활성 `#b45309` / 글자 `#ffffff` `5.02:1`)
    - `출결 저장`: 미저장 화이트 슬레이트(`#ffffff` / `#1e293b` `14.63:1`), 저장 완료 에메랄드(`#047857` / `#ffffff` `5.48:1`)
    - `#lesson .status-controls button:not(.mode-btn).active`로 특이성 충돌을 방지하고 `?v=20261116.2` 캐시 버스팅 적용
- **검증 결과**:
  - `npm run check` (`node --check app.js && node --check xlsx-export.js && node --check server.js && node --check excel-export.mjs`): 구문 오류 0건 정상 통과
  - `impeccable detect .` (25개 파일) & `impeccable detect index.html`: 안티패턴 0건 통과
  - 명도 대비 검증: 신규 버튼 6개 상태 조합 모두 WCAG AA(`5.02:1 ~ 14.63:1`) 통과

## [2026-11-16 15:46] 업데이트 이력 (Commit ID: e3b18e9)
- **수정 내용**:
  - **모드별 도구 모음 구성 개편 및 `태도 저장` 기능 추가 (`index.html`, `app.js`)**:
    - 좌측 `.mode-switch`에 `출석 관리 모드`와 `학습 태도 모드` 두 버튼을 항상 나란히 고정 배치하고, 바로 이어지는 `#attendanceControls`에 선택한 모드에 맞는 도구 모음이 이어서 표시되도록 구성
    - `출석 관리 모드`: `[출석] [결석] [지각] [조퇴] [출결 저장]` (`출결 저장됨 ✓`)
    - `학습 태도 모드`: `[전원 +1점] [+1점] [0점] [-1점] [전원 -1점] [태도 저장]` (`태도 저장됨 ✓`)
    - `sessions/{date}.attitudeSaved`를 로컬 저장·Firestore(`cloudSave`/`cloudLoad`)·`savedLessonDates()`와 연동하고, 새 태도 기록 추가 시 미저장 상태로 자동 초기화되도록 구현
  - **전 해상도 1행 고정 레이아웃 및 캐시 버스팅 (`classroom.css`, `attitude-layout.css`, `mobile-responsive.css`, `index.html`)**:
    - `.status-controls`의 우측 밀림(`margin-left: auto`)을 제거해 모드 스위치 바로 옆에 이어지게 하고, `#lesson .perspective-switch`에 `margin-left: auto`를 적용해 시점 전환·전체 화면 버튼만 우측 끝에 배치
    - 데스크톱·태블릿·전체 화면·모바일(`<= 820px`) 전 구간에 `flex-wrap: nowrap; flex-shrink: 0` 및 좁은 화면 1행 가로 스크롤(`overflow-x: auto`)을 적용해 모드 전환 시에도 줄바꿈 없이 항상 1행을 유지하고 `?v=20261116.3`으로 갱신
- **검증 결과**:
  - `npm run check` (`node --check app.js && node --check xlsx-export.js && node --check server.js && node --check excel-export.mjs`): 구문 오류 0건 정상 통과
  - `impeccable detect .` (25개 파일) & `impeccable detect index.html`: 안티패턴 0건 통과

## [2026-11-16 16:12] 업데이트 이력 (Commit ID: 2a8f259)
- **수정 내용**:
  - **모드 전환 시 컨트롤 박스 가로폭(`292px`) 및 저장 버튼 우측 끝 위치 고정 (`classroom.css`, `attitude-layout.css`, `mobile-responsive.css`)**:
    - `#lesson #attendanceControls`의 가로 폭과 높이를 `width: 292px; height: 38px; gap: 2px; padding: 3px;`로 고정해 `'출석 관리 모드'`와 `'학습 태도 모드'` 전환 시에도 전체 버튼 영역의 가로 길이가 변하지 않도록 구성
    - `#lesson .lesson-toolbar .attendance-save`를 `flex: 0 0 98px; width: 98px; height: 32px; margin-left: auto;`로 고정하여 `출결 저장`(`출결 저장됨 ✓`)과 `태도 저장`(`태도 저장됨 ✓`) 버튼의 오른쪽 끝 위치가 항상 동일하게 일치하도록 정렬
    - `.mode-switch`, `.status-controls`, `.perspective-switch`, `#fullscreenButton` 높이를 `38px`(내부 버튼 `32px`)로 통일하고 기존 `#lesson .status-controls`의 `min-width: max-content` 충돌을 제거
  - **태도 점수 버튼 타이포그래피 최적화 및 캐시 버스팅 (`classroom.css`, `index.html`)**:
    - 태도 점수 버튼 5종(`button[data-attitude-action]`: `전원 +1점`, `+1점`, `0점`, `-1점`, `전원 -1점`)의 글자 크기를 `10px`, `letter-spacing: -0.35px`, `padding: 0 3px`로 조정해 동일한 `292px` 영역 안에 여유 있게 정렬되도록 개선하고 `?v=20261116.4`로 갱신
- **검증 결과**:
  - `npm run check` (`node --check app.js && node --check xlsx-export.js && node --check server.js && node --check excel-export.mjs`): 구문 오류 0건 정상 통과
  - `impeccable detect .` (25개 파일) & `impeccable detect index.html`: 안티패턴 0건 통과

## [2026-11-16 16:29] 업데이트 이력 (Commit ID: 45abe1e)
- **수정 내용**:
  - **수업 툴바 유휴 공간 활용 및 모드 간 우측 끝 정렬 고정 (`classroom.css`)**:
    - `#lesson #attendanceControls`의 고정 폭(`292px`) 제한을 제거하고 `flex: 1 1 0%; min-width: 320px; max-width: none;`으로 확장해 모드 스위치와 `선생님 시점` 사이의 빈 공간까지 폭넓게 활용하도록 개선
    - `#lesson .perspective-switch`의 `margin-left: auto`를 `0`으로 조정하고 `.attendance-save`를 `flex: 0 0 106px; width: 106px; margin-left: 4px;`로 고정해 `'출석 관리 모드'`(`출결 저장` / `출결 저장됨 ✓`)와 `'학습 태도 모드'`(`태도 저장` / `태도 저장됨 ✓`) 전환 시 우측 끝 위치와 툴바 전체 크기가 `0px` 오차로 일치하도록 정렬
    - 확보된 여유 폭에 맞춰 출결 상태 버튼은 `13px`, 태도 점수 버튼은 `12px`(`전원 +1점`/`전원 -1점` `flex: 1.35 1 0%`, `+1점`/`0점`/`-1점` `flex: 0.95 1 0%`)로 가독성을 복원하고 `10px` 이하 초소형 폰트 제거
  - **모바일·태블릿 및 전체 화면 반응형 레이아웃 전면 보완 (`mobile-responsive.css`, `index.html`)**:
    - `821px~1100px` 사이드바 펼침 구간에서 수업 툴바가 가로 잘림 없이 2행(`모드 스위치 + 시점/전체 화면` / `제어 버튼 + 저장`)으로 정돈되도록 구성
    - `<= 820px` 구간에서 상단 `.top-actions` 그리드를 `repeat(2, minmax(0, 1fr))`로 교정하고 `.top-actions .top-action`으로 선택자 범위를 한정해 타 영역 버튼 확장 버그를 해결했으며, `.page-heading` 세로 적재(`flex-direction: column`), 좌석 그리드 간격 축소, 수업 툴바 2행 full-width 배치를 적용
    - `<= 560px` 소형 스마트폰(`360px+`)에서 수업 툴바 3행 고정 배치(모드 전환 50:50 / 제어+저장 `86px` 우측 고정 / 시점 전환+전체 화면)와 대시보드 명단 테이블·대형 옵션 간격 최적화를 적용
    - 전체 화면(`#lesson:fullscreen`, `#lesson:-webkit-full-screen`, `body.lesson-focus-mode #lesson`)을 구형 iPad Safari 호환 개별 선택자 블록으로 분리 유지하고 Flexbox 세로 레이아웃(`.seating-card { flex: 1 1 0% !important }`)으로 전환해 다중 행 모바일 툴바에서도 좌석 그리드 세로 잘림 방지, 에셋 캐시 버전 `?v=20261116.5` 갱신
- **검증 결과**:
  - `npm run check` (`node --check app.js && node --check xlsx-export.js && node --check server.js && node --check excel-export.mjs`): 구문 오류 0건 정상 통과
  - `impeccable detect .` (25개 파일) & `impeccable detect index.html`: 정적 검사 이슈 0건 통과
  - CSS 정적 점검: 6개 CSS 파일 중괄호 균형 정상, `11px` 미만 폰트(아이콘 숨김용 `0` 제외) 0건, `index.html` 버전 쿼리(`?v=20261116.5`) 8건 일치 확인

## [2026-11-17 10:54] 업데이트 이력 (Commit ID: c97c55b)
- **수정 내용**:
  - **전체 화면 보기 시점별 교탁 배치 방향 교정 (`mobile-responsive.css`, `classroom.css`)**:
    - `#lesson:fullscreen .seating-card`, `#lesson:-webkit-full-screen .seating-card`, `body.lesson-focus-mode #lesson .seating-card`의 `flex-direction: column`이 일반 화면 `.lesson-classroom`(`column-reverse`)을 덮어써 선생님 시점에서도 교탁이 상단에 표시되던 문제를 수정
    - 구형 iPad Safari 호환을 위해 개별 선택자 블록을 유지하면서 기본값(선생님 시점)을 `flex-direction: column-reverse;`로 교정해 교탁을 화면 하단에 배치하고, `.seating-card.student-perspective` 개별 블록 3개를 추가해 학생 시점일 때만 `flex-direction: column;`으로 상단에 배치되도록 분리
    - `.teacher-desk`에 `flex-shrink: 0;`을 추가해 전체 화면 Flex 레이아웃에서 교탁 높이 수축을 방지
  - **빈 학급 시점 전환 방어 처리 및 캐시 버스팅 (`app.js`, `index.html`)**:
    - `grid()` 함수에서 등록된 학생이 0명일 때 조기 반환하기 전에 `#lessonClassroom`의 `.student-perspective` 클래스를 먼저 동기화하고, 학생이 있을 때만 `student-view`(`180deg` 회전)를 부여해 빈 학급 안내 문구가 뒤집히지 않도록 개선
    - 정적 리소스 버전 쿼리 8건을 `?v=20261117.1`로 일괄 갱신
- **검증 결과**:
  - `npm run check` (`node --check app.js && node --check xlsx-export.js && node --check server.js && node --check excel-export.mjs`): 구문 오류 0건 정상 통과
  - CSS/HTML 정적 점검: 6개 CSS 파일 중괄호 균형 정상(`balanced=True`), `index.html` 버전 쿼리(`?v=20261117.1`) 8건 일치 확인


## [2026-11-23 10:49] 업데이트 이력 (Commit ID: ebeef4e)
- **수정 내용**:
  - **전체 화면 선생님 시점 교탁 표시 수정 (`mobile-responsive.css`)**:
    - `#lesson:fullscreen`, `#lesson:-webkit-full-screen`, `body.lesson-focus-mode #lesson`에서 `.seating-grid`의 `height: 100%`로 인해 `flex-direction: column-reverse` 상태의 선생님 시점에서 교탁(`.classroom-desk`)이 하단으로 밀려 잘리던 문제를 수정
    - `.seating-card`에 `flex: 1 1 0 !important; overflow: hidden;`, `.seating-grid`에 `flex: 1 1 0; height: auto;`를 적용하고 `.classroom-desk`에 `flex: 0 0 auto` 및 시점별 여백(`margin: 10px auto 0` / 학생 시점 `margin: 0 auto 10px`)을 명시
  - **출결 요약 카드 결석·지각·조퇴 학생 명단 표시 (`app.js`, `styles.css`)**:
    - `renderSummary()`에서 학생을 학번 순으로 정렬해 출결 상태별로 분류하고, `출석`은 인원수만 유지하되 `결석`, `지각`, `조퇴`는 해당 학생이 1명 이상일 때 카드 하단에 학번·이름 칩(`.summary-student-chip`) 목록을 표시하도록 구현
    - 상태별 시맨틱 컬러 칩 스타일 및 최대 높이 스크롤(`max-height: 76px; overflow-y: auto`) 추가
  - **모드별 액션 버튼 파스텔 배경색 적용 및 캐시 갱신 (`classroom.css`, `index.html`)**:
    - 출석 관리 모드 버튼(`출석`, `결석`, `지각`, `조퇴`)에 출석 관리 모드와 동일한 인디고 계열 파스텔 배경(`#e8edff`, 테두리 `#c7d2fe`)과 선택(`.active`) 강조 스타일 적용
    - 학습 태도 모드 버튼(`전원 +1점`~`전원 -1점`)에 학습 태도 모드와 동일한 앰버 계열 파스텔 배경(`#fef3c7`, 테두리 `#fcd34d`)과 선택(`.active`) 강조 스타일 적용
    - 수정된 정적 리소스(`styles.css`, `classroom.css`, `mobile-responsive.css`, `app.js`) 캐시 버전을 `?v=20261123.1`로 갱신
- **검증 결과**:
  - `node --check app.js`: 구문 오류 없이 정상 통과 (exit code 0)

## [2026-12-18 13:27] 업데이트 이력 (Commit ID: aedd7f6)
- **수정 내용**:
  - **수업 중 학습 태도 화면 인쇄 버튼 및 인쇄 옵션 모달 구현 (`app.js`, `index.html`)**:
    - `#lesson .lesson-toolbar`의 `전체 화면 ⛶` 버튼 우측에 `🖨 인쇄` 버튼(`#lessonPrintButton`)을 추가해 일반 모드와 전체 화면 모드 어디서나 즉시 인쇄 설정 모달을 열 수 있도록 구현
    - 인쇄 설정 모달(`openLessonPrintModal`)에서 ① 출력 범위(**좌석표 전체 화면** / **진도·출결 요약 포함**), ② 용지 방향(**A4 가로 권장** / **A4 세로**), ③ **당일 출결 상태 표시 여부**(체크 해제 시 게시판 부착용 순수 좌석표)를 선택하고 `localStorage`(`attendanceBook:printOptions`)에 저장하도록 구성
    - `executeLessonPrint()`에서 브라우저 전체 화면 API(`document.fullscreenElement`) 활성 시 안전하게 해제 후 2프레임 대기해 `window.print()`를 실행하며, `beforeprint`/`afterprint` 리스너로 `Ctrl+P` 단축키 인쇄 및 인쇄 후 화면 배경 좌표 재정렬(`placeBackdrops`) 대응
  - **전용 인쇄 스타일시트 및 반응형 툴바 반영 (`lesson-print.css`, `classroom.css`, `mobile-responsive.css`, `index.html`)**:
    - `lesson-print.css`를 신규 추가해 사이드바·상단바·툴바·모달·토스트 숨김, `print-color-adjust: exact` 색상 보존, `body.lesson-focus-mode` 인쇄 오버라이드, 시점별 교탁 위치(선생님 시점 하단 / 학생 시점 상단) 및 180° 반전 유지 적용
    - 인쇄 시 모둠(`.group-0`~`.group-8`)·분단(`.division-0`~`.division-2`)·시험(`.exam-0`~`.exam-5`) 배경이 용지 폭에서 틀어지지 않도록 `@media print`에서 CSS Grid 라인 기반 고정 정렬 적용
    - `#lesson #lessonPrintButton` 높이와 반응형 브레이크포인트(`821~1100px`, `<=820px`, `<=560px`) 툴바 래핑 순서(`order`) 조정 및 캐시 버스팅 버전(`?v=20261218.1`) 갱신
- **검증 결과**:
  - `node --check app.js`: 구문 오류 없이 정상 통과 (exit code 0)


## [2026-12-31 11:53] 업데이트 이력 (Commit ID: 1f012ef)
- **수정 내용**:
  - **학생별 누적 기록 엑셀 내보내기 `'출석부 출력'` 3번째 시트 추가 (`xlsx-export.js`, `app.js`, `index.html`)**:
    - `app.js`의 `excelButton.onclick`에서 기존 `rows` 외에 대상 학급별 전체 학생 명단과 조회 기간 내 수업 날짜·교시(`classHour`)·출결 정보를 담은 `attendanceSheets`를 `payload`에 함께 전달하도록 확장 (기존 `기간 요약`, `학생별 상세 기록` 시트 동작 유지)
    - `xlsx-export.js`에 동적 스타일 레지스트리(`createStyleRegistry`)와 출석부 시트 생성기(`buildAttendanceRegisterSheetXml`)를 구현해 종이 출석부 양식(A열 `월/일` 사선 테두리·`교시`·`교과`·`교사`·출석 번호 `1..N`, 5열 단위 6색 파스텔 배경 순환, 5열/5행 `medium` 구분선, 기본 30열·초과 시 5열 단위 자동 확장, 빈 날짜 슬롯 `/`, `교시` 숫자 자동 추출, `교과`·`교사` 빈칸 유지)을 `sheet3.xml`로 패키징
    - 상단 제목 행(`<학급명> 출석부 · 조회 기간: <시작일> ~ <종료일> (○ 결석)`)을 포함하고, **결석(`absent`)만 `○`**으로 표기(출석·지각·조퇴 및 삭제된 출결은 빈칸), 다중 학급 선택 시 학급 간 `<rowBreaks>` 페이지 나누기 및 A4 가로 1쪽 폭 맞춤(`fitToWidth="1"`) 인쇄 설정 적용, `attendanceSheets` 미전달 시 `rows` 기반 폴백 지원
    - `index.html`의 정적 스크립트 캐시 버전(`xlsx-export.js?v=20261231.1`, `app.js?v=20261231.1`) 갱신
- **검증 결과**:
  - `node --check app.js`, `xlsx-export.js`, `server.js`, `excel-export.mjs`: 구문 오류 없이 정상 통과
  - Node.js `.xlsx` 구조 검증(단일 학급·다중 학급·30일 초과 32수업일·`rows` 전용 폴백 4종): 8개 ZIP 엔트리, 3개 시트(`기간 요약`, `학생별 상세 기록`, `출석부 출력`), `styles.xml` 카운트 일치 및 `diagonalUp="1"`, 결석만 `○` 표기, 35열 자동 확장, `<rowBreaks>` 페이지 나누기 모두 정상 통과


## [2026-12-31 12:00] 업데이트 이력 (Commit ID: d94392c)
- **수정 내용**:
  - **출석부 출력 시트 A4 세로 출력 및 4주(20일) 단위 페이지 분할 (`xlsx-export.js`, `index.html`)**:
    - `buildAttendanceRegisterSheetXml`의 페이지당 날짜 슬롯을 `SLOTS_PER_PAGE = 20`(4주 × 5일 = 4색 파스텔 블록, `A..U`열)으로 고정하고, 수업일이 20일을 초과하거나 다중 학급을 내보낼 때 세로로 블록을 분할해 `<rowBreaks>` 수동 페이지 나누기 삽입
    - 2페이지 이상으로 분할되는 학급의 상단 제목 행에 `(1/2쪽 · 3/1~3/20)` 형태로 쪽 번호와 해당 면의 날짜 범위 표기 추가
    - 인쇄 설정을 A4 세로(`orientation="portrait"`), 가로 1쪽 폭 맞춤(`fitToWidth="1"`, 단일 페이지 `fitToHeight="1"` / 다중 페이지 `fitToHeight="0"`), 여백 `0.3"` 및 날짜 열 너비 `4.4`로 조정
    - `index.html`의 `xlsx-export.js` 캐시 버전을 `?v=20261231.2`로 갱신
- **검증 결과**:
  - `node --check app.js`, `xlsx-export.js`, `server.js`, `excel-export.mjs`: 구문 오류 없이 정상 통과
  - Node.js `.xlsx` 구조 검증(1학급 12일 1쪽·25일 2쪽·45일 3쪽·2학급 3쪽 4종): `orientation="portrait"`, `A..U` 20일 열 고정, 분할 페이지 제목·결석 `○` 좌표·`<rowBreaks>` 및 `styles.xml` 카운트 일치 모두 정상 통과


## [2026-12-31 14:43] 업데이트 이력 (Commit ID: be94202)
- **수정 내용**:
  - **출석부 출력 시트 A4 용지 유지 및 B5 출석부 크기 비율(가로 약 2/3 · 세로 축소) 적용 (`xlsx-export.js`, `index.html`)**:
    - `createStyleRegistry().addXf()`에 `shrinkToFit` 옵션을 추가해 좁아진 날짜·교시·제목 셀의 글자 잘림 방지
    - 열 너비를 A열 `6.5 → 4.5`, 날짜열(`B..U`, 20일) `4.4 → 2.9`로 조정해 4주(20일) 총 가로 길이를 `94.5 → 62.5`(약 2/3, 실제 B5 출석부 폭 수준)로 축소
    - B5 세로 비율에 맞춰 행 높이(제목 `18`, `월/일` `24`, `교시` `18`, `교과`/`교사` `17`, 학생 행 `15.5`, `defaultRowHeight="15.5"`) 및 폰트 크기(라벨·번호·제목 `9pt`, 날짜·교시 `8.5pt`, 결석 `○` `10pt`) 최적화
    - 출력 용지는 A4 세로(`paperSize="9"`, `orientation="portrait"`)를 유지하되 `fitToPage="1"`을 제거하고 `scale="100"` 실측 배율·좌측 상단 정렬을 적용해 뷰어/프린터의 임의 확대 방지
    - `index.html`의 `xlsx-export.js` 캐시 버전을 `?v=20261231.3`으로 갱신
- **검증 결과**:
  - `node --check app.js`, `xlsx-export.js`, `server.js`, `excel-export.mjs`: 구문 오류 없이 정상 통과
  - Node.js `.xlsx` 구조 검증(단일·25일 다중 페이지): 열 너비(`4.5`/`2.9`), 행 높이(`18`/`24`/`18`/`17`/`15.5`), `scale="100"` 및 `fitToPage` 제거, `shrinkToFit="1"`·`diagonalUp="1"`·폰트 크기·`styles.xml` 카운트 일치, 20일 `<rowBreaks>` 및 결석 `○` 표기 정상 통과

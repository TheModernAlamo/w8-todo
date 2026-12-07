
# To-Do 리스트 PRD

> 이 파일은 비어 있는 틀입니다. `guide.md`의 2단계를 따라 각 항목을 직접 채우세요.
> `<!-- -->` 안의 안내문은 다 채운 뒤 지워도 됩니다.
> ⚠️ **CSS 프레임워크(Bootstrap/Tailwind)는 이 문서에 쓰지 않습니다.** 같은 PRD로 두 버전을 만들어 비교하기 때문입니다.

## 1. 목표 (Product Overview)

### 1.1 제품 목적

개인 업무 관리와 데일리 체크리스트를 하나의 인터페이스에서 관리할 수 있는 미니멀한 Todo List 웹 애플리케이션을 개발한다.

사용자는 일상적인 할 일과 업무를 생성하고, 중요도와 마감일을 설정하며, 카테고리 및 반복 주기를 통해 체계적으로 관리할 수 있다.

복잡한 프로젝트 관리 도구가 아닌, 빠르고 직관적으로 할 일을 기록하고 완료하는 경험을 제공하는 것이 핵심이다.

### 1.2 타깃 사용자

- 개인 업무와 일상적인 할 일을 함께 관리하고 싶은 사용자
- 매일 반복되는 작업을 체크리스트 형태로 관리하고 싶은 사용자
- 중요도와 마감일을 기준으로 우선순위를 관리하고 싶은 사용자
- 복잡한 기능보다 심플하고 빠른 Todo 앱을 선호하는 사용자

### 1.3 핵심 제품 원칙

- **Simple:** 불필요한 UI와 기능을 최소화한다.
- **Fast:** 할 일 추가 및 완료 처리가 빠르게 이루어져야 한다.
- **Flexible:** 사용자가 원하는 방식으로 정렬하고 필터링할 수 있어야 한다.
- **Persistent:** 새로고침하거나 브라우저를 다시 열어도 데이터가 유지되어야 한다.
- **Accessible:** 영어와 한국어를 모두 지원한다.

## 2. 기능 요구사항

### 2.1 기능 목록

| ID | 기능 | 설명 | 우선순위 |
|:---|:---|:---|:---:|
| FR-001 | Add Task | 새로운 할 일 추가 | P0 |
| FR-002 | Edit Task | 기존 할 일 수정 | P0 |
| FR-003 | Delete Task | 할 일 삭제 | P0 |
| FR-004 | Complete Task | 완료 상태로 변경 | P0 |
| FR-005 | Reopen Task | 완료된 할 일을 미완료로 변경 | P0 |
| FR-006 | Set Priority | 중요도 0~100 설정 | P0 |
| FR-007 | Set Due Date | 마감 날짜 및 시간 설정 | P0 |
| FR-008 | Set Category | 카테고리 지정 | P0 |
| FR-009 | Repeat Task | 반복 주기 설정 | P1 |
| FR-010 | Reorder Task | 드래그 앤 드롭으로 순서 변경 | P1 |
| FR-011 | Search Task | 제목 기반 검색 | P0 |

#### 할 일 추가 시 기본값

| 항목 | 기본값 |
|:---|:---|
| Priority | 50 |
| Status | Active |
| Category | None |
| Due Date | None |
| Repeat | None |
| Created At | 현재 시각 |
| Sort Order | 현재 목록의 마지막 순서 |

### 2.2 중요도 설정 (Priority)

중요도는 0~100 사이의 정수로 설정한다.

| 범위 | 의미 | UI 표현 |
|:---:|:---|:---|
| 0~20 | Very Low | Gray |
| 21~40 | Low | Blue |
| 41~60 | Medium | Yellow |
| 61~80 | High | Orange |
| 81~100 | Critical | Red |

**요구사항:**

- 기본값은 50이다.
- 숫자를 직접 입력하거나 Slider로 설정할 수 있다.
- 소수점은 허용하지 않는다.
- 0 미만 또는 100 초과 값은 허용하지 않는다.
- 중요도에 따른 자동 정렬을 지원한다.

### 2.3 카테고리 관리 (Category Management)

사용자는 카테고리를 직접 생성하고 관리할 수 있다.

**지원 기능:**

- 카테고리 생성
- 카테고리 이름 수정
- 카테고리 삭제
- 카테고리별 필터링
- 카테고리 색상 지정

**기본 카테고리 예시:**

- Personal
- Work
- Study
- Health
- Others

**카테고리 삭제 규칙:**

- 카테고리 삭제 시 기존 할 일의 카테고리 값은 비워진 상태로 변경한다.
- 할 일 자체는 삭제하지 않는다.
- 카테고리 이름은 중복 생성할 수 없다.
- 대소문자 및 앞뒤 공백을 정규화하여 중복 여부를 검사한다.

### 2.4 반복 할 일 (Recurring Tasks)

다음 반복 주기를 지원한다.

| 반복 유형 | 설명 |
|:---|:---|
| None | 반복 없음 |
| Daily | 매일 |
| Weekly | 매주 |
| Monthly | 매월 |
| Custom | 사용자 지정 반복 |

**Custom 반복 설정:**

- Every N days
- Every N weeks
- Every N months

**반복 규칙:**

- 반복 할 일을 완료하면 다음 회차의 할 일을 생성한다.
- 다음 회차는 기존 마감일을 기준으로 계산한다.
- 반복 설정은 다음 회차에도 유지한다.
- 완료된 기존 항목은 기록으로 보존한다.
- 완료된 항목을 다시 미완료로 변경해도 이미 생성된 다음 회차를 중복 생성하지 않는다.
- 마감일이 없는 반복 할 일은 완료 시점을 기준으로 다음 회차를 생성한다.
- 반복 일정은 사용자 로컬 시간대를 기준으로 계산한다.
- 월별 반복에서 해당 날짜가 존재하지 않으면 해당 월의 마지막 날짜를 사용한다.

**예시:**

| 반복 유형 | 완료 시점 | 다음 회차 |
|:---|:---|:---|
| 매일 반복 | 12/07 완료 | 12/08 생성 |
| 매주 반복 | 12/07 완료 | 다음 주 동일 요일 |
| 매월 반복 | 1/31 완료 | 다음 달 말일 |
| Custom | Every 3 days | 3일 후 생성 |

### 2.5 필터 기능 (Filtering)

사용자는 다음 기준으로 할 일을 필터링할 수 있다.

| Filter | 설명 |
|:---|:---|
| All | 모든 할 일 |
| Active | 미완료 할 일 |
| Completed | 완료된 할 일 |
| Today | 오늘 마감인 할 일 |
| Upcoming | 오늘 이후 마감인 할 일 |
| Overdue | 마감일이 지났으며 미완료인 할 일 |
| Category | 특정 카테고리 |
| Priority | 중요도 범위 |

**요구사항:**

- 필터는 조합할 수 있어야 한다.

**예시:**

- Active + Work
- Overdue + High Priority
- Today + Personal

기본 필터는 All이다.

### 2.6 정렬 기능 (Sorting)

정렬은 단일 정렬 기준을 사용하며, 정렬 기준과 방향을 사용자가 직접 선택할 수 있어야 한다.

**지원하는 정렬 기준:**

| sortKey | 설명 |
|:---|:---|
| createdAt | 생성일 |
| updatedAt | 수정일 |
| dueDate | 마감일 |
| priority | 중요도 |
| title | 제목 |
| completedAt | 완료일 |
| manualOrder | 사용자 지정 순서 |

**정렬 방향:**

- **ASC:** 오름차순
- **DESC:** 내림차순

**기본 정렬:**

| 항목 | 기본값 |
|:---|:---|
| sortKey | createdAt |
| sortDirection | DESC |

**정렬 정책:**

- 한 번에 하나의 정렬 기준을 선택한다.
- 정렬 설정은 LocalStorage에 저장한다.
- 마감일이 없는 항목은 날짜가 있는 항목 뒤에 표시한다.
- 동일한 정렬 값은 생성일을 기준으로 보조 정렬한다.
- Manual Order 선택 시 드래그 앤 드롭을 활성화한다.

### 2.7 드래그 앤 드롭 (Drag & Drop)

- Manual Order에서만 드래그 앤 드롭을 허용한다.
- 사용자가 순서를 변경하면 즉시 저장한다.
- 새로고침 이후에도 변경된 순서를 유지한다.
- 모바일에서는 터치 기반으로 순서를 변경할 수 있어야 한다.
- 완료된 항목은 완료 목록 내에서 별도의 순서를 유지한다.

### 2.8 날짜 및 시간 설정 (Date & Time)

미국식 날짜 및 시간 체계를 기본으로 사용한다.

**기본 설정:**

| 항목 | 기본값 |
|:---|:---|
| Locale | en-US |
| Date Format | MM/DD/YYYY |
| Time Format | 12-hour |
| Time Display | AM / PM |
| Week Start | Sunday |
| Timezone | Device Local Timezone |

**지원 날짜 형식:**

- MM/DD/YYYY
- DD/MM/YYYY
- YYYY-MM-DD
- YYYY.MM.DD

**지원 기능:**

- Date Picker
- 직접 날짜 입력
- 자연어 날짜 입력
- 시간 입력
- 12시간제 / 24시간제 변경
- 날짜 표시 형식 변경

**자연어 입력 예시:**

- Today
- Tomorrow
- Next Monday
- December 25
- 12/25/2026

**날짜 해석 규칙:**

- 날짜 입력은 사용자가 설정한 날짜 형식을 기준으로 해석한다.
- MM/DD/YYYY 설정에서 03/04/2026은 March 4, 2026으로 해석한다.
- 유효하지 않은 날짜는 저장하지 않는다.
- 모호한 자연어 입력은 임의로 해석하지 않고 사용자에게 확인을 요청한다.
- 연도가 생략된 날짜는 다음으로 도래하는 날짜를 기본값으로 해석한다.
- 내부 저장은 ISO 8601 형식을 사용한다.
- 날짜 표시 형식을 변경해도 저장된 날짜 데이터는 변경되지 않는다.

### 2.9 검색 (Search)

- 제목을 기준으로 할 일을 검색할 수 있다.
- 대소문자를 구분하지 않는다.
- 검색 결과는 현재 필터 및 정렬 설정과 함께 적용된다.
- 검색어를 지우면 기존 목록으로 돌아간다.

### 2.10 언어 설정 (Localization)

기본 언어는 영어이며 한국어를 추가 지원한다.

| 항목 | 기본값 |
|:---|:---|
| Language | English |
| Locale | en-US |
| Secondary Language | Korean |
| Language Code | en / ko |

**요구사항:**

- 최초 실행 시 English를 기본 언어로 사용한다.
- 사용자는 설정에서 한국어로 전환할 수 있다.
- 언어 변경 시 모든 UI 텍스트가 변경된다.
- 할 일 제목과 설명 등 사용자가 입력한 데이터는 번역하지 않는다.
- 언어 설정은 LocalStorage에 저장한다.
- 날짜와 숫자는 사용자의 설정에 따라 표시한다.
- 언어 변경이 기존 Task 데이터에 영향을 주어서는 안 된다.

## 3. 데이터 구조

### 3.1 Task Object

할 일 항목은 다음 정보를 가진다.

| Field | Type | Description |
|:---|:---|:---|
| id | String | 고유 ID |
| title | String | 할 일 제목 |
| description | String | 상세 설명 |
| priority | Number | 중요도 0~100 |
| status | String | active / completed |
| categoryId | String / null | 카테고리 ID |
| dueDate | String / null | ISO 8601 날짜 및 시간 |
| createdAt | String | 생성 시간 |
| updatedAt | String | 수정 시간 |
| completedAt | String / null | 완료 시간 |
| repeat | Object | 반복 설정 |
| sortOrder | Number | 수동 정렬 순서 |
| recurrenceParentId | String / null | 반복 원본 ID |
| nextOccurrenceId | String / null | 다음 회차 ID |

**데이터 규칙:**

- Task ID는 고유한 UUID를 사용한다.
- 제목은 필수 항목이다.
- Description은 선택 사항이다.
- Priority는 정수만 허용한다.
- Status는 active 또는 completed만 허용한다.
- Due Date는 설정하지 않을 수 있다.

### 3.2 Category Object

| Field | Type | Description |
|:---|:---|:---|
| id | String | 고유 ID |
| name | String | 카테고리 이름 |
| color | String | 카테고리 색상 |
| createdAt | String | 생성 시간 |

### 3.3 Settings Object

| Field | Type | Description |
|:---|:---|:---|
| language | String | en / ko |
| locale | String | en-US / ko-KR |
| dateFormat | String | 날짜 표시 형식 |
| timeFormat | String | 12h / 24h |
| weekStart | String | sunday / monday |
| defaultPriority | Number | 기본 중요도 |
| sortKey | String | 기본 정렬 기준 |
| sortDirection | String | ASC / DESC |
| theme | String | light / dark |

### 3.4 LocalStorage Schema

저장 데이터는 다음 영역으로 구분한다.

| Key | Description |
|:---|:---|
| todo_app_tasks | 할 일 데이터 |
| todo_app_categories | 카테고리 데이터 |
| todo_app_settings | 사용자 설정 |
| todo_app_version | 데이터 스키마 버전 |

**저장 규칙:**

- 데이터 변경 시 자동 저장한다.
- 새로고침 후 데이터를 복원한다.
- LocalStorage에 데이터가 없으면 기본 상태로 초기화한다.
- JSON 파싱 오류가 발생해도 앱이 중단되지 않아야 한다.
- 데이터 구조 변경에 대비해 Schema Version을 관리한다.



## 4. 상태 정의 (State Definition)


## 4. 상태 정의 (State Definition)

### 4.1 할 일 항목의 상태 (Task Status)

**Active**

- 아직 완료하지 않은 할 일
- 기본 상태
- 완료 체크박스가 비활성 상태

**Completed**

- 완료 처리된 할 일
- 완료 날짜 및 시간 기록
- 제목에 취소선 적용
- 완료 목록에서 조회 가능

**상태 전이:**

```text
Active → Completed
Completed → Active
```

완료 상태를 변경할 때 원본 Task 데이터를 유지하고 상태 및 완료 시각만 갱신한다.

### 4.2 필터 상태 (Filter State)

지원하는 필터 상태:

- All
- Active
- Completed
- Today
- Upcoming
- Overdue
- Category
- Priority Range

필터 변경 시 원본 데이터는 변경하지 않고 화면에 표시되는 결과만 변경한다.

### 4.3 진행률 (Progress)

진행률은 현재 조회 범위의 완료 항목 비율로 계산한다.

**Progress = (Completed Tasks / Total Tasks) × 100**

**예시:**

| 항목 | 값 |
|:---|:---|
| 전체 할 일 | 10개 |
| 완료된 할 일 | 4개 |
| 진행률 | 40% |

**예외 처리:**

- 전체 할 일이 0개이면 진행률은 0%로 표시한다.
- 필터 적용 시 현재 필터 결과를 기준으로 진행률을 계산한다.
- 완료된 할 일도 전체 개수에 포함한다.

### 4.4 빈 상태 (Empty State)

다음 상황을 구분하여 표시한다.

| 상황 | English | 한국어 |
|:---|:---|:---|
| 전체 목록이 비어 있음 | No tasks yet | 아직 할 일이 없습니다 |
| Active 목록이 비어 있음 | All caught up! | 모든 할 일을 완료했습니다 |
| 검색 결과 없음 | No matching tasks | 일치하는 할 일이 없습니다 |
| 필터 결과 없음 | No tasks found | 해당하는 할 일이 없습니다 |
| 카테고리 없음 | No categories yet | 아직 카테고리가 없습니다 |

### 4.5 UI 상태 (UI State)

관리해야 할 UI 상태:

| UI 요소 | 상태 |
|:---|:---|
| Task Creation Modal | Open / Closed |
| Edit Modal | Open / Closed |
| Delete Confirmation | Open / Closed |
| Settings Panel | Open / Closed |
| Search | Empty / Active |
| Sort | ASC / DESC |
| Drag & Drop | Idle / Dragging |
| Storage | Saved / Error |

## 5. 예외 처리

### 5.1 입력 검증 (Input Validation)

| 상황 | 처리 |
|:---|:---|
| 제목이 빈 문자열 | 추가 불가 |
| 공백만 입력 | 추가 불가 |
| 제목이 200자 초과 | 추가 불가 |
| 설명이 2,000자 초과 | 추가 불가 |
| Priority가 100 초과 | 입력 제한 및 오류 표시 |
| Priority가 0 미만 | 입력 제한 및 오류 표시 |
| Priority가 소수점 | 정수로 입력하도록 제한 |
| 잘못된 날짜 | 저장 불가 |
| 잘못된 반복 주기 | 저장 불가 |
| 중복 카테고리 | 생성 불가 |

제목과 설명은 저장 전에 앞뒤 공백을 제거한다.

### 5.6 입력 보안 및 악의적인 입력 방지 (Input Security)

#### 5.6.1 기본 원칙

- 모든 사용자 입력은 신뢰할 수 없는 데이터로 취급한다.
- 입력값을 통한 코드 실행을 허용하지 않는다.
- 사용자 입력을 애플리케이션 명령이나 코드로 해석하지 않는다.
- 모든 입력 필드에 동일한 보안 정책을 적용한다.
- 정상적인 텍스트와 특수문자는 허용하되 실행 가능한 코드로 처리하지 않는다.

#### 5.6.2 방어 대상

| 공격 유형 | 설명 | 처리 정책 |
|:---|:---|:---|
| XSS | HTML 및 JavaScript 삽입 | 실행 차단 |
| HTML Injection | HTML 태그 삽입 | 일반 텍스트로 표시 |
| JavaScript Injection | JavaScript 코드 삽입 | 실행 차단 |
| Command Injection | 시스템 명령어 삽입 시도 | 명령어로 실행하지 않음 |
| SQL Injection | SQL 구문 삽입 시도 | SQL 실행 환경을 사용하지 않으며 입력을 코드로 해석하지 않음 |
| Event Handler Injection | HTML 이벤트 핸들러 삽입 | 실행 차단 |
| URL Injection | 악의적인 URL 입력 | 자동 링크 실행 금지 |
| Prototype Pollution | 객체 속성 변조 시도 | 안전한 데이터 처리 |

#### 5.6.3 입력 필드별 보안 정책

다음 모든 필드에 적용한다.

- Task Title
- Task Description
- Category Name
- Search Input
- Date Input
- Custom Repeat Input

**요구사항:**

- HTML 및 JavaScript 코드를 실행하지 않는다.
- 사용자 입력을 HTML로 직접 렌더링하지 않는다.
- 입력값을 동적으로 실행 가능한 코드로 변환하지 않는다.
- 특수문자가 포함된 정상적인 텍스트는 허용한다.
- 사용자 입력을 통해 앱 내부 상태나 설정을 임의로 변경할 수 없어야 한다.
- 입력값 검증은 저장 전과 데이터 복원 시 모두 수행한다.

#### 5.6.4 악의적인 입력 테스트

| 테스트 입력 유형 | 기대 결과 |
|:---|:---|
| HTML 태그 | 일반 텍스트로 표시 |
| JavaScript 코드 | 실행되지 않음 |
| Script 태그 | 실행되지 않음 |
| HTML Event Handler | 실행되지 않음 |
| 악의적인 URL | 자동 실행되지 않음 |
| 시스템 명령어 형태의 문자열 | 명령어로 실행되지 않음 |
| SQL 구문 형태의 문자열 | 일반 텍스트로 취급 |
| Prototype 관련 특수 속성 | 앱 객체에 영향을 주지 않음 |
| 일반 특수문자 | 정상적으로 저장 및 표시 |

#### 5.6.5 보안 관련 완료 기준

- [ ] 모든 사용자 입력 필드에 입력 검증이 적용된다.
- [ ] HTML 태그를 입력해도 코드가 실행되지 않는다.
- [ ] JavaScript 삽입으로 앱을 조작할 수 없다.
- [ ] 이벤트 핸들러 삽입으로 임의 코드가 실행되지 않는다.
- [ ] 사용자 입력으로 LocalStorage의 다른 데이터를 임의 변경할 수 없다.
- [ ] 특수문자가 포함된 정상적인 텍스트는 저장할 수 있다.
- [ ] 저장된 데이터 복원 과정에서도 유효성 검사가 수행된다.
- [ ] 악의적인 입력으로 앱이 중단되거나 비정상 동작하지 않는다.


## 6. 저장

### 6.1 저장 방식

MVP에서는 LocalStorage만 사용한다.

- 별도의 서버를 사용하지 않는다.
- 별도의 데이터베이스를 사용하지 않는다.
- 사용자 계정 및 로그인 기능은 포함하지 않는다.

### 6.2 자동 저장

다음 작업이 발생하면 자동 저장한다.

- 할 일 추가
- 할 일 수정
- 할 일 삭제
- 완료 상태 변경
- 중요도 변경
- 카테고리 변경
- 반복 설정 변경
- 정렬 순서 변경
- 언어 및 날짜 설정 변경

### 6.3 데이터 유지

- 브라우저 새로고침 후 데이터 유지
- 브라우저 재실행 후 데이터 유지
- 설정값 유지
- 필터 및 정렬 설정 유지

단, 브라우저 데이터 또는 LocalStorage를 삭제하면 저장된 데이터가 사라질 수 있다.

## 7. 화면 구성

### 7.1 디자인 방향

참고 스타일은 Todoist이며, 미니멀하고 직관적인 디자인을 지향한다.

**디자인 원칙:**

- 불필요한 UI 최소화
- 명확한 정보 계층
- 과도한 색상 사용 금지
- 충분한 여백
- 직관적인 아이콘
- 빠른 할 일 추가
- Desktop 및 Mobile 반응형 지원

### 7.2 Desktop Layout

화면은 크게 다음 영역으로 구성한다.

**1. Header**

- 앱 로고
- 검색 기능
- 언어 설정
- Settings 진입

**2. Sidebar**

- All Tasks
- Today
- Upcoming
- Completed
- Categories

**3. Main Content**

- 현재 목록 제목
- 진행률 표시
- 할 일 추가 영역
- Filter 및 Sort
- Task List

**4. Task Item**

- 완료 체크박스
- 할 일 제목
- 중요도
- 마감일
- 카테고리
- 수정 버튼
- 삭제 버튼

### 7.3 Mobile Layout

모바일 환경에서는 Sidebar 대신 하단 네비게이션을 사용한다.

**요구사항:**

- Task 추가 버튼에 쉽게 접근할 수 있어야 한다.
- 터치 기반 Drag & Drop을 지원한다.
- 화면 크기에 맞춰 목록 레이아웃을 조정한다.
- 모달은 전체 화면 또는 Bottom Sheet 형태로 표시한다.
- 주요 기능은 Desktop과 동일하게 사용할 수 있어야 한다.

### 7.4 Settings 화면

설정 화면에서 다음 항목을 관리할 수 있다.

| Setting | Default |
|:---|:---|
| Language | English |
| Date Format | MM/DD/YYYY |
| Time Format | 12-hour |
| Week Starts On | Sunday |
| Default Priority | 50 |
| Theme | Light |

Theme은 MVP에서 Light를 기본으로 사용하며 Dark Mode는 향후 확장 기능으로 고려한다.

## 8. 기술 조건

프로젝트는 다음 세 파일로 구성한다.

- `index.html`
- `style.css`
- `script.js`

별도의 라이브러리나 프레임워크 없이 동작해야 한다.


## 9. 완료 기준

아래 항목을 모두 만족하면 MVP 개발이 완료된 것으로 판단한다.

### 9.1 Task Management

- [ ] 새로운 할 일을 추가할 수 있다.
- [ ] 할 일을 수정할 수 있다.
- [ ] 할 일을 삭제할 수 있다.
- [ ] 완료 및 미완료 상태를 변경할 수 있다.
- [ ] 기본 중요도가 50으로 설정된다.
- [ ] 중요도를 0~100 사이에서 설정할 수 있다.
- [ ] 마감일과 시간을 설정할 수 있다.
- [ ] 카테고리를 지정할 수 있다.

### 9.2 Recurring Tasks

- [ ] 매일 반복 설정이 가능하다.
- [ ] 매주 반복 설정이 가능하다.
- [ ] 매월 반복 설정이 가능하다.
- [ ] 사용자 지정 반복 설정이 가능하다.
- [ ] 반복 할 일 완료 시 다음 회차가 생성된다.
- [ ] 중복 회차가 생성되지 않는다.
- [ ] 월말 및 윤년 계산이 정상적으로 처리된다.

### 9.3 Filtering & Sorting

- [ ] 전체 할 일 조회가 가능하다.
- [ ] Active / Completed 필터가 동작한다.
- [ ] Today / Upcoming / Overdue 필터가 동작한다.
- [ ] 카테고리별 필터링이 가능하다.
- [ ] 여러 필터를 조합할 수 있다.
- [ ] 제목 검색이 가능하다.
- [ ] 생성일 기준 정렬이 가능하다.
- [ ] 수정일 기준 정렬이 가능하다.
- [ ] 마감일 기준 정렬이 가능하다.
- [ ] 중요도 기준 정렬이 가능하다.
- [ ] 오름차순 및 내림차순 변경이 가능하다.
- [ ] 수동 정렬이 가능하다.
- [ ] 드래그 앤 드롭 결과가 저장된다.

### 9.4 Date & Localization

- [ ] 기본 언어가 영어다.
- [ ] 한국어 전환이 가능하다.
- [ ] 기본 날짜 형식이 MM/DD/YYYY다.
- [ ] 날짜 형식 변경이 가능하다.
- [ ] 12시간제 및 24시간제 변경이 가능하다.
- [ ] Date Picker가 동작한다.
- [ ] 직접 날짜 입력이 가능하다.
- [ ] 자연어 날짜 입력이 가능하다.
- [ ] 날짜 입력 시 잘못된 값이 검증된다.
- [ ] 언어 전환 후 기존 Task 데이터가 유지된다.
- [ ] 기본 주 시작 요일이 Sunday다.

### 9.5 Storage

- [ ] LocalStorage에 데이터가 자동 저장된다.
- [ ] 새로고침 후 데이터가 유지된다.
- [ ] 브라우저 재실행 후 데이터가 유지된다.
- [ ] 사용자 설정이 저장된다.
- [ ] 데이터가 없는 경우 정상적으로 초기화된다.
- [ ] 잘못된 JSON 데이터로 앱이 중단되지 않는다.
- [ ] 저장 실패 시 사용자에게 오류가 표시된다.

### 9.6 UI / UX

- [ ] Todoist 스타일의 미니멀 UI가 적용된다.
- [ ] Desktop에서 정상적으로 표시된다.
- [ ] Mobile에서 정상적으로 표시된다.
- [ ] Empty State가 구분되어 표시된다.
- [ ] 삭제 전 확인이 가능하다.
- [ ] HTML 태그가 실행되지 않는다.
- [ ] 모든 UI 텍스트가 영어 및 한국어를 지원한다.
- [ ] 저장 성공 및 오류 상태가 표시된다.
- [ ] 드래그 앤 드롭이 모바일에서도 동작한다.

## 10. 핵심 구현 원칙 (Implementation Guidelines)

### Date Handling

미국식 날짜 입력과 한국어 전환이 서로 충돌하지 않아야 한다. 내부 데이터는 명확한 날짜 및 시간 기준으로 저장하고 표시 형식과 분리한다.

### Recurring Tasks

완료된 원본과 다음 회차를 별개로 관리하여 중복 생성 및 완료 기록 유실을 방지한다.

### Filtering & Sorting

원본 Task 배열을 직접 변경하지 않고 화면에 표시할 데이터를 별도로 계산한다.

### LocalStorage

저장 로직과 화면 렌더링 로직을 분리하여 향후 서버 DB로 전환하기 쉽게 설계한다.

### Localization

모든 UI 텍스트는 언어 리소스를 통해 관리한다.

### Security

사용자 입력은 항상 일반 텍스트로 안전하게 처리한다.

### Responsive Design

Desktop과 Mobile에서 동일한 핵심 기능을 제공한다.

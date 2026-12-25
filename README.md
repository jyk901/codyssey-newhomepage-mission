# 책갈피: React + Supabase 독서 노트

읽은 책과 마음에 남은 문장, 짧은 감상을 등록·조회·수정·삭제하는 SPA입니다.
"사용자 이벤트 → 상태 변화 → 렌더링 변화"가 코드에서 또렷이 보이도록 만들었습니다.

- **배포 URL**: (배포 후 기입)
- **저장소**: https://github.com/jyk901/codyssey-newhomepage-mission

| 목록 | 작성 + 미리보기 |
|---|---|
| ![목록](docs/list.png) | ![작성](docs/form-preview.png) |

## 기술 스택

| 구분 | 사용 |
|---|---|
| UI | React 19, 순수 CSS |
| 라우팅 | React Router 8 |
| 백엔드 | Supabase (Postgres, Auth) |
| 빌드 / 배포 | Vite 8 / Vercel |

## 실행 방법

Node.js 22.22 이상이 필요합니다.

```bash
git clone https://github.com/jyk901/codyssey-newhomepage-mission.git
cd codyssey-newhomepage-mission
npm install
cp .env.example .env   # 값을 채운 뒤 저장
npm run dev            # http://localhost:5173
```

| 명령 | 내용 |
|---|---|
| `npm run build` | 배포용 빌드 (`dist/`) |
| `npm run preview` | 빌드 결과 확인 |
| `npm run lint` | 코드 검사 |

### Supabase 준비

1. [supabase.com](https://supabase.com)에서 프로젝트를 만듭니다.
2. **SQL Editor**에 [`supabase/schema.sql`](supabase/schema.sql)을 붙여넣고 실행합니다.
3. **Authentication → Sign In / Providers → Email**에서 *Confirm email*을 끕니다. 켜 두면 가입할 때 인증 메일을 확인해야 합니다.
4. 프로젝트 URL과 anon(publishable) 키를 `.env`에 넣습니다.

### Vercel 배포

1. Vercel에서 이 저장소를 Import합니다. Vite 설정은 자동으로 잡힙니다.
2. **Environment Variables**에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 등록하고 배포합니다.
3. `vercel.json`이 모든 주소를 `index.html`로 보내므로 `/items/1`에서 새로고침해도 열립니다.

Vite는 환경변수를 **빌드할 때** 코드에 넣으므로, 값을 바꾸면 다시 배포해야 합니다.

## 라우트

| 주소 | 화면 | 로그인 |
|---|---|---|
| `/` | 홈, 최근 기록 3건 | |
| `/login` | 로그인, 회원가입 | |
| `/items` | 목록, 상태 필터, 검색 | |
| `/items/:id` | 상세, 삭제 | |
| `/items/new` | 등록 | 필요 |
| `/items/:id/edit` | 수정 | 필요 |
| `/profile` | 내 서재, 로그아웃 | 필요 |
| 그 밖의 주소 | Not Found | |

## 폴더 구조

```
src/
├─ pages/       라우트 단위 화면. 데이터를 불러오고 저장 후 이동을 정한다
├─ components/  재사용 UI. props로 받은 것을 그린다
├─ hooks/       useItems, useItemDetail, useAsync, useAuth, useToast
├─ context/     전역 상태 Provider (로그인 사용자, 알림)
├─ lib/         Supabase 호출, 검증, 오류 문구 (React와 무관한 함수)
└─ router.jsx   라우트 표
```

## 설계 설명

### 1. 컴포넌트를 나눈 기준

- **두 곳 이상에서 쓰는가**: `ItemCard`는 목록·홈·내 서재·작성 미리보기에서, `ItemForm`은 등록과 수정에서 함께 씁니다.
- **혼자 바뀌는 이유가 있는가**: 로딩·에러·빈 상태의 모양은 `AsyncView` 하나만 고치면 모든 화면에 반영됩니다.
- **페이지와 UI의 경계**: 데이터를 불러오고 저장하고 이동하는 일은 `pages`가, 표시하는 일은 `components`가 맡습니다. 그래서 `ItemForm`은 Supabase를 모르고 `onSubmit`만 부릅니다.

### 2. props와 state, 상태를 둔 위치

`state`는 컴포넌트가 직접 갖고 바꾸는 값이고, `props`는 부모가 내려 준 읽기 전용 값입니다.
**그 값을 쓰는 컴포넌트들의 가장 가까운 공통 부모**에 상태를 두었습니다.

| 상태 | 위치 | 이유 |
|---|---|---|
| 입력값, 검증 오류, 제출 중 | `ItemForm` | 폼과 그 안의 미리보기만 쓴다 |
| 필터, 검색어 | `ItemsPage` | `ItemFilter`가 바꾸고 `ItemList`가 쓴다 |
| 목록/상세, 로딩, 에러 | `useAsync` | 조회 화면마다 같은 흐름이다 |
| 로그인 사용자, 알림 | Context | 헤더와 여러 페이지가 함께 쓴다 |

값은 아래로, 이벤트는 위로 흐릅니다. `ItemsPage`가 `status`를 `ItemFilter`에 내려 주면, `ItemFilter`는 클릭될 때 `onStatusChange`로 알리기만 합니다. 걸러진 목록은 따로 저장하지 않고 `items`, `status`, `keyword`로 계산합니다.

### 3. useEffect와 데이터 요청

`useEffect`는 화면이 그려진 **뒤에** 실행되고, 의존성 배열의 값이 바뀌면 다시 실행됩니다. 데이터 요청은 렌더링 밖의 일이라 여기에 둡니다([`useAsync.js`](src/hooks/useAsync.js)).

- 의존성은 `[fetcher, attempt]`입니다. `id`가 바뀌면 `useCallback`이 새 `fetcher`를 만들어 다시 불러오고, "다시 시도"를 누르면 `attempt`가 늘어 다시 불러옵니다.
- `fetcher`를 `useCallback`으로 고정하지 않으면 렌더링마다 새 함수가 되어 요청이 끝없이 반복됩니다.
- 정리 함수에서 `ignore = true`로 바꿔, 늦게 도착한 이전 요청이 최신 화면을 덮어쓰지 못하게 합니다.

개발 모드에서는 `StrictMode`가 effect를 일부러 두 번 실행하므로 요청도 두 번 보입니다. 배포본에서는 한 번입니다.

### 4. 로딩 / 성공 / 실패 / 빈 상태

```jsx
if (loading) return <Loading />
if (error) return <ErrorState message={toMessage(error)} onRetry={onRetry} />
if (isEmpty) return empty ?? <EmptyState />
return children()
```

| 로딩 | 에러 | 빈 상태 |
|---|---|---|
| ![로딩](docs/state-loading.png) | ![에러](docs/state-error.png) | ![빈 상태](docs/state-empty.png) |

저장 실패는 입력한 내용을 그대로 둔 채 저장 버튼 바로 위에 표시합니다.

| 필수값 검증 | 제출 중 | 저장 실패 |
|---|---|---|
| ![검증](docs/form-validation.png) | ![제출 중](docs/form-submitting.png) | ![저장 실패](docs/form-error.png) |

### 5. 한 기능의 연결: 기록 등록

1. **라우팅**: `/items/new` 접속. `ProtectedRoute`가 로그인을 확인한 뒤 `ItemNewPage`를 그린다.
2. **컴포넌트**: `ItemNewPage`가 `ItemForm`에 `onSubmit`을 넘긴다.
3. **상태**: 입력하면 `values`가 바뀌고, 입력칸과 미리보기 카드가 함께 다시 그려진다.
4. **이벤트**: 제출하면 검증하고, 통과하면 `submitting`이 `true`가 되어 버튼이 잠기고 스피너가 보인다.
5. **렌더링**: 저장에 성공하면 알림을 띄우고 `/items/:id`로 이동한다. `useItemDetail(id)`가 새 기록을 불러온다.

### 이벤트 → 상태 → 렌더링 지점

| 이벤트 | 바뀌는 상태 | 화면 변화 |
|---|---|---|
| 필터 클릭, 검색어 입력 | `status`, `keyword` | 목록과 건수 |
| 폼 입력 | `values` | 미리보기 카드 |
| 빈 폼 제출 | `errors` | 입력칸 아래 오류 문구 |
| 저장 성공 | `toast` | 알림 표시 |
| 삭제 클릭 | `confirming` | 확인 대화상자 |
| 로그인 | `user` | 헤더 메뉴, 보호 라우트 |

## 보너스 과제

- **전역 상태**: 로그인 사용자와 알림을 Context로 관리 (`src/context`)
- **성능 최적화**: 필터 계산에 `useMemo`, 조회 함수에 `useCallback`, `ItemCard`에 `React.memo`를 썼습니다. 검색어를 입력해도 props가 그대로인 카드는 다시 그리지 않습니다.
- **인증**: Supabase Auth 이메일 로그인과 보호 라우트. 로그인하면 원래 가려던 주소로 돌아갑니다.

## 보안

- 키는 `.env`에만 두고 `.gitignore`로 제외했습니다. 저장소에는 빈 `.env.example`만 있습니다.
- anon 키는 브라우저에 전달되는 공개용 키입니다. 실제 보호는 데이터베이스의 RLS 정책이 합니다. 조회는 누구나, 등록·수정·삭제는 본인 기록만 할 수 있습니다.
- `service_role` 키는 쓰지 않습니다.

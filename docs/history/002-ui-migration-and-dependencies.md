---
title: UI Migration & Dependencies (v0 UI → Union)
date: 2026-01-28
authors:
  - Senior Developer
  - AI Partner
---

## 1) 설치 날짜 및 작업자

- **Date**: 2026-01-28
- **Owner**: Senior Developer
- **AI Partner**: Cursor AI (GPT-based coding agent)

## 2) 설치된 라이브러리 목록 (pnpm add 기준)

UI 마이그레이션(Shadcn/v0 스타일 컴포넌트 이식) 및 유틸리티/라우팅 안정화 목적의 의존성들.

- **아이콘**
  - `lucide-react`

- **클래스/스타일 유틸리티**
  - `clsx`
  - `tailwind-merge`
  - `class-variance-authority`
  - `tailwindcss-animate`

- **Radix UI (기초 UI 컴포넌트 기반)**
  - `@radix-ui/react-slot`
  - `@radix-ui/react-checkbox`
  - `@radix-ui/react-avatar`
  - `@radix-ui/react-dialog`
  - `@radix-ui/react-dropdown-menu`
  - `@radix-ui/react-label`
  - `@radix-ui/react-progress`
  - `@radix-ui/react-scroll-area`
  - `@radix-ui/react-select`
  - `@radix-ui/react-separator`
  - `@radix-ui/react-tabs`

- **(tmp-v0 백업 코드 참조용) 상태관리**
  - `zustand`

## 3) 각 라이브러리를 설치한 이유

### `lucide-react`

- **목적**: 아이콘 시스템을 하나로 통일.
- **배경**: UI 컴포넌트 및 대시보드/헤더 등에서 아이콘을 다수 사용.

### `clsx` + `tailwind-merge` + `class-variance-authority`

- **목적**: Tailwind 기반 UI를 “재사용 가능한 컴포넌트”로 만들기 위한 표준 조합.
  - `clsx`: 조건부 className 조합
  - `tailwind-merge`: 중복/충돌 Tailwind 클래스 병합
  - `class-variance-authority`: Button/Badge 등 variant/size 규격화
- **적용 예**: `components/ui/button.tsx`, `components/ui/badge.tsx`, `lib/utils/cn.ts`

### `tailwindcss-animate`

- **목적**: Dialog/Dropdown/Select 등 Radix UI 기반 컴포넌트에 필요한 애니메이션 유틸리티 지원.
- **적용 예**: `tailwind.config.js`에서 plugin 사용

### `@radix-ui/*`

- **목적**: v0(UI)에서 사용하던 Shadcn 스타일 컴포넌트(Checkbox, Dialog, Select 등) 이식을 위해 접근성/상호작용 프리미티브를 제공.
- **적용 예**: `components/ui/*` (checkbox, dialog, select, dropdown-menu, tabs, scroll-area 등)

### `zustand`

- **목적**: `tmp-v0/` 백업 코드(예: `tmp-v0/lib/store.ts`)가 `zustand`를 import.
- **주의**: `tmp-v0/`는 백업용이므로 **프로덕션 코드에서 의존하지 않도록** 유지.

## 4) 발생했던 에러와 해결 과정 요약

### (1) `tmp-v0/app`가 Next.js App Router로 인식되어 빌드/타입체크에 포함됨

- **증상**: `pnpm build` 시 `./tmp-v0/app/page.tsx` 등에서 에러 발생.
  - 예: `Cannot find module '@/lib/store'` (tmp-v0 기준으로 alias/파일이 맞지 않아 정상적으로 깨짐)
- **원인**: Next.js는 `tsconfig.exclude`는 타입체크에는 반영하지만,
  **라우트 후보 디렉터리 탐색은 별도 로직**이라 `tmp-v0/app`를 추가 App Router로 간주.
- **해결**:
  - `tmp-v0/app` → `tmp-v0/_app` 로 폴더명 변경 (라우트 후보에서 제외)
  - `tsconfig.json`에 `tmp-v0` exclude 유지
  - Cursor 규칙에 “tmp-v0는 백업이며 app 폴더명을 두지 말 것” 명시 (`.cursor/rules/050-ignore-backup-tmp-v0.mdc`)

### (2) PowerShell에서 `&&` 체이닝 불가로 쉘 명령 실패

- **증상**: 여러 명령을 `&&`로 연결한 커맨드가 파워쉘에서 파싱 에러.
- **해결**: PowerShell에서는 `;`로 구분하거나 명령을 분리 실행.

### (3) UI 이식 중 “import는 있는데 dependencies에 없음” 문제

- **증상**: `components/ui/*`에서 Radix 패키지 import가 존재하나 `package.json`에 누락되면 빌드 실패.
- **해결**: 코드베이스 스캔 후 누락 패키지를 `pnpm add`로 보강하여 `package.json`에 반영.


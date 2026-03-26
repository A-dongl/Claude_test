# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 언어 규칙

- **모든 응답**: 한국어
- **코드 주석**: 한국어
- **문서 및 계획서**: 한국어
- **변수명/함수명**: 영어 (코드 표준 준수)

---

## 작업 시작 전 필수 규칙: 플랜 먼저

**모든 요청에 대해 작업 착수 전에 반드시 계획(Plan)을 수립하고 MD 파일로 저장한다.**

### 플랜 작성 절차

1. 요청 분석 → 작업 범위와 목표 파악
2. `PLAN.md` 파일을 해당 프로젝트 폴더에 생성 (아래 형식 준수)
3. 사용자에게 플랜 확인 요청 후 승인이 나면 구현 시작

### PLAN.md 형식

```markdown
# [작업명] 플랜

## 목표
(이 작업에서 달성하려는 것)

## 작업 범위
- 변경/추가할 파일 목록
- 제외 범위

## 구현 단계
1. 단계 1
2. 단계 2
...

## 고려 사항
(의존성, 잠재적 위험, 결정 필요 사항)
```

---

## 새 프로젝트 규칙

**새로운 프로젝트라고 판단되면, 반드시 별도 폴더를 먼저 생성하고 그 하위에 파일을 만든다.**

### 판단 기준 (새 프로젝트인 경우)
- 기존 폴더(`bucket-list-main/`, `CLAUDE-CODE-MASTERY/`, `todo-app/`, `portfolio/`, `HR test/`, `inflearn/`)와 무관한 새로운 주제/기능
- 독립적인 기술 스택 또는 목적

### 새 프로젝트 생성 절차

```
/Users/adongl/Claude_test/
└── [프로젝트명]/          ← 새 폴더 생성 (영어 소문자, 하이픈 구분)
    ├── PLAN.md            ← 최초 계획서
    ├── index.html
    └── ...
```

폴더명 예시: `weather-app/`, `quiz-game/`, `expense-tracker/`

---

## 로컬 개발 서버 실행

이 워크스페이스의 프로젝트들은 빌드 도구 없는 정적 사이트다.

```bash
# 특정 프로젝트 폴더 내에서 실행
python3 -m http.server 8080
# 브라우저: http://localhost:8080

# Node.js 사용 시
npx serve .
```

---

## 기존 프로젝트 현황

| 폴더 | 설명 | 스택 |
|------|------|------|
| `bucket-list-main/` | 버킷 리스트 관리 앱 | Vanilla JS, Tailwind CSS, LocalStorage |
| `CLAUDE-CODE-MASTERY/` | 개발자 포트폴리오 사이트 | Vanilla JS, Tailwind CSS |
| `todo-app/` | 할 일 관리 앱 | Vanilla JS, Tailwind CSS |
| `portfolio/` | 포트폴리오 | HTML/CSS/JS |
| `HR test/` | HR 관련 테스트 | - |
| `inflearn/` | 인프런 강의 실습 | - |

---

## 공통 아키텍처 패턴

이 워크스페이스의 프로젝트들은 공통된 패턴을 따른다:

- **Tailwind CSS**: CDN 방식. 커스텀 설정은 `<script>` 블록 내 `tailwind.config`로 인라인 정의
- **스타일 분리**: 구조·레이아웃은 Tailwind 클래스 → HTML에, 애니메이션·오버라이드는 별도 `css/styles.css`에
- **데이터 저장**: LocalStorage 사용 시 싱글턴 Storage 모듈로 분리 (`js/storage.js`)
- **이벤트 바인딩**: 리스트 아이템은 inline `onclick="app.method()"` 패턴 사용 (전역 `app` 객체 필요)
- **다크모드**: `<html class="dark">` 토글 방식

---

## 배포

GitHub Pages 또는 Netlify 정적 호스팅. 각 프로젝트 폴더를 루트로 배포한다.

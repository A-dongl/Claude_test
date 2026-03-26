# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 및 커뮤니케이션 규칙
- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

---

## 프로젝트 개요

개발자 웹 이력서(포트폴리오) 사이트. 단일 HTML 파일 기반의 SPA 구조로, 빌드 도구 없이 Tailwind CSS CDN + Vanilla JS를 사용한다.

**기술 스택**: HTML5, CSS3, Vanilla JavaScript, Tailwind CSS, Google Fonts, Font Awesome

## 프로젝트 구조

```
resume/
├── index.html       # 메인 진입점 (모든 섹션 포함)
├── style.css        # Tailwind로 커버되지 않는 커스텀 스타일
├── script.js        # 인터랙션 로직 (Intersection Observer, 다크모드 등)
└── assets/
    ├── images/      # 프로필 사진, 프로젝트 썸네일
    └── icons/       # 커스텀 아이콘
```

## 개발 명령어

빌드 도구가 없는 순수 정적 사이트이므로 별도의 빌드 명령어가 없다. 로컬 개발은 브라우저에서 `index.html`을 직접 열거나, 아래 방법으로 로컬 서버를 실행한다.

```bash
# Python으로 로컬 서버 실행 (resume/ 폴더 내에서)
python3 -m http.server 8080

# Node.js가 있을 경우
npx serve .
```

## 아키텍처 핵심 사항

- **Tailwind CSS**: CDN 방식 사용 시 커스텀 설정은 `tailwind.config` 스크립트 블록으로 `index.html` 내에 인라인 정의한다.
- **다크모드**: Tailwind의 `dark:` 클래스를 활용하며, `<html>` 태그에 `class="dark"` 토글로 제어한다.
- **스크롤 스파이 네비게이션**: `Intersection Observer API`로 현재 뷰포트의 섹션을 감지하여 네비게이션 활성 상태를 업데이트한다.
- **반응형 브레이크포인트**: Tailwind 기본값 (`sm:640px`, `md:768px`, `lg:1024px`) 준수.

## 배포

GitHub Pages 또는 Netlify를 통한 정적 호스팅. `resume/` 폴더 자체를 루트로 배포한다.

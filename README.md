# Dohyun Kim — Portfolio

개인 포트폴리오 사이트. **React 19 + Vite + TypeScript + Tailwind CSS v4**로 제작했으며, 한국어/영어 전환을 지원합니다.

## Features

- ⚡️ Vite + React 19 + TypeScript (strict)
- 🎨 Tailwind CSS v4 (`@tailwindcss/vite`) — 다크 테마, 그린 액센트
- 🌐 한국어 / 영어 토글 (`localStorage` 저장 + 브라우저 언어 자동 감지)
- 📱 반응형 레이아웃, 스크롤 리빌 애니메이션
- 🐳 Docker Compose 원커맨드 실행 (멀티스테이지 빌드 → nginx 정적 서빙)

## 프로젝트 구성

| 영역 | 내용 |
|------|------|
| `src/i18n.tsx` | 언어 컨텍스트 · `useLang` 훅 · `t()` 헬퍼 |
| `src/data/content.ts` | 프로젝트 · 스킬 · 경력 · UI 문자열 (모두 이중 언어) |
| `src/components/` | Nav · Hero · About · Projects · Skills · Experience · Contact |

## 로컬 개발

```bash
npm install
npm run dev      # http://localhost:5173
```

## 프로덕션 빌드

```bash
npm run build    # dist/ 생성
npm run preview  # 빌드 결과 미리보기
```

## Docker Compose 로 실행

```bash
docker network create proxy  # 최초 1회
docker compose up -d --build
```

→ http://localhost:8080 에서 확인.

종료:

```bash
docker compose down
```

## 수록 프로젝트

- **Infoteam Account** — GIST 통합 인증(SSO), OAuth 2.1 / OIDC (Infoteam)
- **Ziggle** — 공지 통합 플랫폼, 크롤러 + FCM (Infoteam)
- **stemify** — AI 음원 stem 분리, Web Audio 실시간 믹싱 (개인)
- **House Move-Out** — 기숙사 퇴사 점검, 서버리스 (Infoteam)
- **AunionAI Dub** — AI 자동 더빙 파이프라인 (AunionAI)
- **News** — 학보사 발행 플랫폼 백엔드 (Infoteam)

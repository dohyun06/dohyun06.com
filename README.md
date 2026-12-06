# Dohyun Kim — Portfolio

개인 포트폴리오 사이트. **React 19 + Vite + TypeScript + Tailwind CSS v4**로 제작했으며, 한국어/영어 전환을 지원합니다.

## Features

- ⚡️ Vite + React 19 + TypeScript (strict)
- 🎨 Tailwind CSS v4 (`@tailwindcss/vite`) — 라이트 테마, 지하철 노선도 그래픽
- 🌐 한국어 / 영어 토글 (`localStorage` 저장 + 브라우저 언어 자동 감지)
- 📱 반응형 레이아웃, 스크롤을 따라 채워지는 노선 내비게이션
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
docker compose up -d --build
```

→ http://localhost:8080 에서 확인.

종료:

```bash
docker compose down
```

## 배포

GitHub에서 release를 publish하면 `.github/workflows/deploy.yml`이 빌드를 확인한 뒤 SSH로 서버의 `~/Portfolio`를 그 release의 커밋으로 맞추고 `docker compose up -d --build`를 실행합니다. 컨테이너가 새로 만들어지면 `proxy` 네트워크(Caddy, `../infra`)에 다시 연결합니다.

저장소 시크릿 `SSH_KEY`, `SSH_KNOWN_HOSTS`, `SSH_TARGET`이 필요합니다(blog, infra와 같은 값).

## 수록 프로젝트

- **Ziggle** — 공지 통합 플랫폼, 백엔드·웹·Flutter 앱, 크롤러 + FCM (Infoteam)
- **Infoteam Account** — GIST 통합 인증(SSO), OAuth 2.1 / OIDC (Infoteam)
- **Icarus** — 인포팀 인프라 팀, k3s + Argo CD GitOps + Terraform (Infoteam)
- **AunionAI Dub** — AI 자동 더빙 파이프라인 (AunionAI)
- **House Move-Out** — 기숙사 퇴사 검사 관리, 서버리스 (Infoteam)
- **stemify** — AI 음원 stem 분리, Web Audio 실시간 믹싱 (개인)
- **News** — 신문사 웹사이트 백엔드 (Infoteam)
- **quilleaf** — Obsidian 볼트를 여는 Tauri 노트 앱, 실시간 동기화 + MCP (개인)

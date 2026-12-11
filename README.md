# Dohyun Kim Portfolio

개인 포트폴리오 사이트와 CV입니다. React 19, Vite, TypeScript, Tailwind CSS v4로 만들었고 한국어와 영어를 지원합니다.

## 기능

- 프로젝트를 지하철 노선으로, 기술을 역으로 그린 노선도. 같은 기술을 쓰는 프로젝트는 환승역에서 만납니다.
- 프로젝트마다 소개와 "원인 → 해결 → 결과" 항목
- 한국어/영어 전환. 브라우저 언어를 따르고 선택은 `localStorage`에 저장합니다.
- 라이트/다크 테마. 시스템 설정을 따르고 직접 바꿀 수도 있습니다.
- `cv.dohyun06.com`의 인쇄용 CV(`cv.html`, 같은 컨테이너에서 Caddy가 `/`를 `cv.html`로 넘김). 브라우저 인쇄로 PDF를 만듭니다.
- 반응형 레이아웃, 스크롤을 따라 채워지는 노선 내비게이션
- Docker Compose로 빌드 후 nginx 정적 서빙

## 구성

| 경로 | 내용 |
|------|------|
| `src/data/content.ts` | 프로젝트, 기술, 경력, UI 문구 (모두 한국어/영어) |
| `src/i18n.tsx` | 언어 컨텍스트, `useLang` 훅, `t()` 헬퍼 |
| `src/components/` | Nav, Hero, About, Projects, StackMap, Skills, Experience, Contact, Cv |
| `index.html`, `cv.html` | 포트폴리오와 CV 두 페이지의 진입점 |

글을 바꿀 때는 `src/data/content.ts`만 고치면 포트폴리오와 CV에 같이 반영됩니다.

## 로컬 개발

```bash
npm install
npm run dev      # http://localhost:5173
```

## 프로덕션 빌드

```bash
npm run build    # 타입 체크 후 dist/ 생성
npm run preview  # 빌드 결과 미리보기
```

## Docker Compose로 실행

```bash
docker compose up -d --build   # http://localhost:8080
docker compose down
```

## 배포

GitHub에서 release를 publish하면 `.github/workflows/deploy.yml`이 빌드를 확인한 뒤 SSH로 서버의 `~/dohyun06.com`를 그 release의 커밋으로 맞추고 `docker compose up -d --build`를 실행합니다. 컨테이너가 새로 만들어지면 `proxy` 네트워크(Caddy, `../infra`)에 다시 연결합니다.

저장소 시크릿 `SSH_KEY`, `SSH_KNOWN_HOSTS`, `SSH_TARGET`이 필요합니다(blog, infra와 같은 값).

Actions를 쓸 수 없을 때는 서버에서 같은 명령(`git merge --ff-only <커밋>`, `docker compose up -d --build`, `proxy` 네트워크 연결)을 직접 실행하면 됩니다.

## 수록 프로젝트

- **Ziggle**: 앱에 올라오는 공지와 크롤링한 학교 공지를 모아 보는 GIST 공지 앱. 백엔드, 웹, Flutter 앱 (Infoteam)
- **Infoteam Account**: GIST 통합 로그인. OAuth 2.1 / OIDC, 패스키, SDK (Infoteam)
- **Icarus**: 인포팀 안의 인프라 팀. k3s, Argo CD, Terraform (Infoteam)
- **AunionAI Dub**: AI 자동 더빙 서비스의 백엔드. 크레딧 정산, 보안, 서비스 간 인증 (AunionAI)
- **House Move-Out**: 기숙사 퇴사 검사 관리 서비스. 개인정보 암호화, 동시 예약 처리 (Infoteam)
- **stemify**: 노래를 악기별 트랙으로 나눠 연습하는 웹앱. Web Audio 실시간 믹싱 (개인)
- **News**: GIST 신문사 웹사이트 백엔드. WordPress 이전 (Infoteam)
- **quilleaf**: Obsidian을 개선한 데스크톱·안드로이드 노트 앱. 실시간 동기화, MCP (개인)

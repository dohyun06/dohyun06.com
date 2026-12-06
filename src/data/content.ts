import type { L } from "../i18n";

export type Org = "Infoteam" | "AunionAI" | "Personal";

export interface Project {
  title: string;
  url?: string;
  org: Org;
  /** What the service is, for someone who has never used it. */
  summary: L;
  description: L;
  /** Problems I hit and how I fixed them, one sentence each. */
  highlights?: L[];
  tags: string[];
  note: L;
}

export const projects: Project[] = [
  {
    title: "Ziggle",
    url: "https://ziggle.gistory.me",
    org: "Infoteam",
    summary: {
      en: "GIST's notice board. Every campus announcement lands in one app, with push alerts.",
      ko: "GIST 공지 모아보기 앱입니다. 여기저기 흩어진 교내 공지를 한곳에서 보고 푸시 알림으로 받습니다.",
    },
    description: {
      en: "A crawler service collects official notices automatically. Users tag, filter, and react to them, and get FCM push alerts, DeepL translations, and OpenTelemetry tracing behind it all. I work on the NestJS backend, the React web app, and the Flutter app.",
      ko: "크롤러 서비스가 공식 공지를 자동으로 모으고, 사용자는 공지에 태그를 달거나 걸러 보고 반응을 남깁니다. FCM 푸시와 DeepL 번역, OpenTelemetry 추적이 붙어 있습니다. NestJS 백엔드와 React 웹, Flutter 앱을 같이 맡고 있습니다.",
    },
    highlights: [
      {
        en: "Searching \"hi\" returned 1,322 notices because the query matched raw HTML and URLs. I moved search onto an HTML-stripped column with a pg_trgm GIN index.",
        ko: "\"hi\"를 검색하면 원본 HTML과 URL까지 걸려서 1,322건이 나왔습니다. HTML을 걷어낸 검색 전용 컬럼을 만들고 pg_trgm GIN 인덱스를 걸어 검색을 새로 짰습니다.",
      },
      {
        en: "Notice lists loaded every full body. They now read only stored titles and previews.",
        ko: "공지 목록을 불러올 때마다 본문 전체를 읽고 있어서, 미리 저장해 둔 제목과 미리보기만 읽게 바꿨습니다.",
      },
      {
        en: "Switching login to authorization codes would have locked out older app versions, so the backend still accepts the IdP tokens they send.",
        ko: "로그인을 authorization code 방식으로 바꾸면 구버전 앱은 로그인을 못 하게 됩니다. 그래서 구버전이 보내는 IdP 토큰도 계속 받도록 호환을 남겼습니다.",
      },
    ],
    tags: ["NestJS", "React", "Flutter", "BullMQ", "Prisma", "FCM"],
    note: { en: "Web + Mobile · Crawler · Queues", ko: "웹 + 모바일 · 크롤러 · 큐" },
  },
  {
    title: "Infoteam Account",
    url: "https://account.gistory.me",
    org: "Infoteam",
    summary: {
      en: "GIST's single sign-on: one account for every campus service.",
      ko: "GIST 통합 로그인 서비스입니다. 계정 하나로 모든 교내 서비스에 로그인합니다.",
    },
    description: {
      en: "OAuth 2.1 and OpenID Connect with PKCE, refresh, and client-credentials flows, plus WebAuthn passkeys and phone verification. It ships with an SDK for React, Flutter, and NestJS so campus services can add the login quickly.",
      ko: "PKCE, 리프레시, 클라이언트 자격증명 플로우를 갖춘 OAuth 2.1 + OpenID Connect 서버에 WebAuthn 패스키와 휴대폰 인증을 붙였습니다. 교내 서비스가 로그인을 바로 붙일 수 있게 React, Flutter, NestJS용 SDK도 만들었습니다.",
    },
    highlights: [
      {
        en: "Passkey login still asked for an email first. I made it usernameless with discoverable credentials and single-use challenges stored in Redis.",
        ko: "패스키로 로그인할 때도 이메일을 먼저 입력해야 했습니다. discoverable credential을 써서 이메일 없이 로그인되게 했고, 챌린지는 Redis에 두고 한 번 쓰면 지웁니다.",
      },
      {
        en: "In the SDK, a login or token refresh that finished after logout could bring the session back. I fixed the race in the web and Flutter clients.",
        ko: "SDK에서는 로그아웃한 뒤에 늦게 끝난 로그인이나 토큰 갱신이 세션을 되살리는 경쟁 상태가 있었습니다. 웹과 Flutter 클라이언트 양쪽에서 고쳤습니다.",
      },
      {
        en: "Anyone could request SMS verification codes without limit, so I added throttling.",
        ko: "인증 SMS를 횟수 제한 없이 보낼 수 있어서 요청 횟수 제한을 걸었습니다.",
      },
    ],
    tags: ["NestJS", "Fastify", "Prisma", "PostgreSQL", "Redis", "WebAuthn", "Bun", "Flutter"],
    note: { en: "OAuth 2.1 · OIDC · Passkeys", ko: "OAuth 2.1 · OIDC · 패스키" },
  },
  {
    title: "Icarus",
    org: "Infoteam",
    summary: {
      en: "The infrastructure team within Infoteam. It runs the Kubernetes cluster behind 13 campus services with GitOps.",
      ko: "인포팀 안의 인프라 팀입니다. 교내 서비스 13개가 올라가 있는 쿠버네티스 클러스터를 GitOps로 운영합니다.",
    },
    description: {
      en: "The k3s cluster spans AWS and on-campus servers and deploys through Argo CD, while Terraform manages DNS and S3. I brought House Move-Out and News onto the cluster myself, from deployments and certificates to Infisical secrets, Argo CD apps, and DNS, and I handle operations such as rollbacks and secret rotation.",
      ko: "AWS와 교내 서버를 묶은 k3s 클러스터에 Argo CD로 배포하고, DNS와 S3는 Terraform으로 관리합니다. House Move-Out과 News는 배포 설정부터 인증서, Infisical 시크릿, Argo CD 앱, DNS까지 직접 클러스터에 올렸습니다. 롤백이나 시크릿 교체 같은 운영 일도 맡고 있습니다.",
    },
    tags: ["Kubernetes", "Argo CD", "Terraform", "Cloudflare", "Infisical", "cert-manager"],
    note: { en: "K8s · GitOps · IaC", ko: "K8s · GitOps · IaC" },
  },
  {
    title: "AunionAI Dub",
    url: "https://app.aunionai.ai",
    org: "AunionAI",
    summary: {
      en: "Automatic AI dubbing. Upload a video and get it back in another language, in the same voice.",
      ko: "AI 자동 더빙 서비스입니다. 영상을 올리면 같은 목소리로 다른 언어 더빙을 입혀 돌려줍니다.",
    },
    description: {
      en: "GPU microservices handle each stage of the dubbing pipeline (source separation, ASR, translation, TTS, voice conversion), and a Spring Boot backend coordinates them. I work on that backend: credit settlement, security, per-user API keys, live WebSocket progress, and service-to-service auth.",
      ko: "음원 분리, 음성 인식, 번역, 음성 합성, 음성 변환을 GPU 마이크로서비스가 단계별로 처리하고 Spring Boot 백엔드가 전체를 조율합니다. 저는 이 백엔드에서 크레딧 정산과 보안, 사용자별 API 키, WebSocket 실시간 진행률, 서비스 간 인증을 맡고 있습니다.",
    },
    highlights: [
      {
        en: "Two requests could pass the balance check at the same time and push credits below zero, and a short balance only showed up after the GPU job had run. Credits are now reserved with one conditional UPDATE before the job starts and refunded if it fails. The balance is checked as soon as the media length is known, and TTS reserves against a predicted duration, then settles on the real one.",
        ko: "요청 두 개가 동시에 잔액 확인을 통과하면 크레딧이 음수가 될 수 있었고, 잔액이 모자란 것도 GPU 작업이 다 돈 다음에야 알 수 있었습니다. 지금은 작업 전에 조건부 UPDATE 한 번으로 크레딧을 예약하고 실패하면 돌려줍니다. 영상 길이가 나오면 바로 잔액을 확인하고, TTS는 예측 길이만큼 예약했다가 실제 길이로 정산합니다.",
      },
      {
        en: "A security pass closed four holes. Concurrent refreshes could both rotate the same token, so tokens are now consumed atomically with Redis GETDEL. Old JWTs kept a role after it changed, so a role change now invalidates them. Encoded %2e%2e slipped past path checks, so traversal and rate-limit checks run on the decoded path. Calling /signup directly skipped email verification, so signup now needs a single-use token issued by the server.",
        ko: "보안 점검에서 구멍 네 개를 막았습니다. 리프레시 요청이 동시에 오면 같은 토큰이 두 번 교체될 수 있어서 Redis GETDEL로 토큰을 원자적으로 소비하게 했습니다. 권한이 바뀌어도 기존 JWT에는 옛 권한이 남아 있어서 권한을 바꾸면 토큰을 무효화합니다. 인코딩된 %2e%2e가 경로 검사를 빠져나가서 경로 조작과 요청 제한 검사를 디코딩한 경로 기준으로 바꿨습니다. /signup을 직접 부르면 이메일 인증을 건너뛸 수 있어서 서버가 발급한 1회용 토큰이 있어야 가입되게 했습니다.",
      },
      {
        en: "The services shared one bearer secret, some calls had no auth at all, and the backend passed its own key to the engines. Each service now has its own Ed25519 key and signs 60-second JWTs that the receiver checks for issuer and audience. Requests are refused when the keys are not configured, and completion webhooks are signed too.",
        ko: "서비스들이 Bearer 비밀값 하나를 같이 쓰고 있었고, 인증 없이 오가는 호출도 있었고, 백엔드는 자기 키를 엔진에 그대로 넘기고 있었습니다. 이제 서비스마다 Ed25519 키를 따로 두고 60초짜리 JWT에 서명하며, 받는 쪽은 발급자(iss)와 대상(aud)을 확인합니다. 키 설정이 없으면 요청을 막고, 작업 완료 웹훅에도 서명합니다.",
      },
    ],
    tags: ["Spring Boot", "Java 21", "FastAPI", "Whisper", "vLLM", "MinIO", "GPU"],
    note: { en: "Credits · Security · Service auth", ko: "크레딧 정산 · 보안 · 서비스 인증" },
  },
  {
    title: "House Move-Out",
    url: "https://moving-out.gistory.me",
    org: "Infoteam",
    summary: {
      en: "Online booking for GIST dorm move-out inspections.",
      ko: "GIST 기숙사 퇴사 점검 예약 서비스입니다. 퇴사 전 점검 시간을 온라인으로 잡습니다.",
    },
    description: {
      en: "Students book inspection slots, inspectors set their availability, and admins run the whole process. It runs serverless on AWS Lambda, with KMS-encrypted personal data, audit logs, and Excel and PDF exports.",
      ko: "학생은 점검 시간을 예약하고 점검관은 가능한 시간을 정하며 관리자가 전체를 관리합니다. AWS Lambda에서 서버리스로 돌고, 개인정보는 KMS로 암호화하며 감사 로그와 Excel/PDF 내보내기를 지원합니다.",
    },
    highlights: [
      {
        en: "Encrypting personal data meant students could no longer be looked up by ID. Each field is encrypted with KMS and bound to its row through an encryption context, and lookups go through an HMAC blind index.",
        ko: "개인정보를 암호화하면 학번으로 학생을 찾을 수 없게 됩니다. 필드마다 KMS로 암호화하면서 암호화 컨텍스트로 해당 행에 묶었고, 조회는 HMAC 블라인드 인덱스로 하게 했습니다.",
      },
      {
        en: "Concurrent bookings could overfill a slot or pile onto one inspector. Bookings run in a transaction that rolls back once a slot is full, and inspectors are assigned least-loaded first under SELECT … FOR UPDATE.",
        ko: "예약이 동시에 들어오면 정원을 넘기거나 한 점검관에게 배정이 몰릴 수 있었습니다. 예약을 트랜잭션으로 처리해 정원이 차면 롤백하고, SELECT … FOR UPDATE로 잠근 상태에서 배정이 가장 적은 점검관부터 배정합니다.",
      },
      {
        en: "Moving a booking between two slots could deadlock, so both slot rows are always locked in UUID order.",
        ko: "예약을 다른 슬롯으로 옮길 때 데드락이 날 수 있어서, 두 슬롯 행을 항상 UUID 순서대로 잠그게 했습니다.",
      },
    ],
    tags: ["NestJS", "AWS Lambda", "Prisma", "KMS", "k6", "PostgreSQL"],
    note: { en: "PII encryption · Concurrent booking", ko: "개인정보 암호화 · 동시 예약" },
  },
  {
    title: "stemify",
    org: "Personal",
    summary: {
      en: "Split any song into instrument tracks and practice along, soloing or muting any instrument.",
      ko: "노래를 악기별 트랙으로 나눠 연습하는 웹앱입니다. 원하는 악기만 골라 듣거나 뺄 수 있습니다.",
    },
    description: {
      en: "AI separation runs once at upload. After that, soloing, muting, and mixing all happen in the browser with the Web Audio API, so nothing goes back to the server. A Demucs worker produces six stems and a karaoke backing track.",
      ko: "AI 분리는 업로드할 때 한 번만 돌리고, 그 뒤의 솔로·뮤트·믹스는 브라우저의 Web Audio API가 처리해서 서버에 다시 요청하지 않습니다. Demucs 워커가 6개 트랙과 노래방 MR을 만듭니다.",
    },
    tags: ["React 19", "Web Audio", "NestJS", "FastAPI", "Demucs", "Caddy", "Docker"],
    note: { en: "AI audio · Real-time mixing", ko: "AI 오디오 · 실시간 믹싱" },
  },
  {
    title: "News",
    url: "https://gistnews.co.kr",
    org: "Infoteam",
    summary: {
      en: "The GIST student newspaper's website, where editors publish and readers browse articles.",
      ko: "GIST 학보사 웹사이트입니다. 편집자가 기사를 올리고 독자가 읽습니다.",
    },
    description: {
      en: "I built the backend by myself. Editors manage categorized articles behind role-based access, readers subscribe to categories for email alerts, and images upload through presigned S3 URLs.",
      ko: "백엔드는 혼자 만들었습니다. 편집자는 역할별 권한 아래에서 카테고리별로 기사를 관리하고, 독자는 카테고리를 구독해 메일 알림을 받습니다. 이미지는 presigned URL로 S3에 바로 올립니다.",
    },
    highlights: [
      {
        en: "Moving off WordPress meant carrying over every article, file, and PDF. I wrote a migration script that moved them to S3 with retries and a cap on concurrent transfers.",
        ko: "WordPress에 있던 기사와 파일, PDF를 전부 옮겨야 했습니다. 재시도와 동시 전송 제한을 넣은 마이그레이션 스크립트를 짜서 S3로 옮겼습니다.",
      },
      {
        en: "The static frontend had to be rebuilt by hand after every edit. Content changes now trigger the rebuild through a GitHub App.",
        ko: "글을 고칠 때마다 정적 프론트엔드를 손으로 다시 빌드해야 했는데, 이제는 내용이 바뀌면 GitHub App이 빌드를 돌립니다.",
      },
    ],
    tags: ["NestJS", "Drizzle", "PostgreSQL", "JWT", "AWS S3", "Bun"],
    note: { en: "Solo backend · WordPress migration", ko: "단독 백엔드 · WordPress 이전" },
  },
  {
    title: "quilleaf",
    url: "https://dohyun06.is-a.dev/quilleaf/",
    org: "Personal",
    summary: {
      en: "A note app that opens your Obsidian vault as it is, on desktop and Android.",
      ko: "Obsidian 볼트를 그대로 여는 노트 앱입니다. 데스크톱과 안드로이드에서 씁니다.",
    },
    description: {
      en: "A Tauri 2 app with a Rust core for the vault and its index, and a CodeMirror live-preview editor. Desktop and phone edit the same notes in real time through a Yjs / Hocuspocus sync server I host, and Claude or Codex can work in the vault over MCP.",
      ko: "볼트와 인덱스를 다루는 코어는 Rust로, 편집기는 CodeMirror 라이브 프리뷰로 만든 Tauri 2 앱입니다. 직접 운영하는 Yjs / Hocuspocus 동기화 서버를 거쳐 데스크톱과 폰에서 같은 노트를 실시간으로 함께 고치고, Claude나 Codex가 MCP로 볼트를 읽고 씁니다.",
    },
    highlights: [
      {
        en: "Autosave could silently overwrite changes another program had made to the same note. Each save now carries the text the editor last saw, and under a per-vault lock the backend refuses it if the file changed, showing a conflict banner and keeping a conflict copy with a name Windows accepts.",
        ko: "다른 프로그램이 같은 노트를 고친 걸 자동 저장이 모르고 덮어쓸 수 있었습니다. 이제는 에디터가 마지막으로 본 내용을 같이 보내고, 백엔드가 볼트 단위로 잠근 뒤 파일이 바뀌었으면 저장을 거부합니다. 그러면 충돌 배너가 뜨고, Windows에서도 쓸 수 있는 이름으로 충돌 사본을 남깁니다.",
      },
      {
        en: "Opening a vault waited for the file watcher to scan everything. The watcher now starts in the background and a rescan catches what changed in the meantime, which cut cold start to the first note from 1.05 to 1.42 s down to 0.70 to 0.81 s.",
        ko: "볼트를 열면 파일 감시기가 전체를 다 훑을 때까지 기다려야 했습니다. 감시기를 백그라운드에서 띄우고 그사이 바뀐 파일은 다시 훑어 잡게 해서, 첫 노트가 뜨기까지의 콜드 스타트가 1.05~1.42초에서 0.70~0.81초로 줄었습니다.",
      },
      {
        en: "The graph view stalled on a 900-node vault. Batching layout updates per frame and switching to state-based styling cut opening time from 3.4 s to 0.8 s and a zoom from 2.2 s to 0.3 s.",
        ko: "노드 900개짜리 볼트에서 그래프 뷰가 버벅였습니다. 레이아웃 갱신을 프레임 단위로 묶고 상태 기반 스타일로 바꿔서, 여는 데 3.4초 걸리던 게 0.8초, 줌은 2.2초에서 0.3초가 됐습니다.",
      },
    ],
    tags: ["Tauri 2", "Rust", "React", "CodeMirror", "Yjs", "MCP"],
    note: { en: "Desktop + Android · Real-time sync · MCP", ko: "데스크톱 + 안드로이드 · 실시간 동기화 · MCP" },
  },
];

export const orgLabels: Record<Org, L> = {
  Infoteam: { en: "Infoteam", ko: "인포팀" },
  AunionAI: { en: "AunionAI", ko: "AunionAI" },
  Personal: { en: "Personal", ko: "개인" },
};

/** Seoul metro colour of line N for project N, and the number colour readable on it. */
export const lineColors = ["var(--line-1)", "#00a84d", "#ef7c1c", "#00a5de", "#996cac", "#cd7c2f", "#747f00", "#e6186c"];
export const lineInk = ["var(--line-1-ink)", "#111827", "#111827", "#111827", "#000", "#111827", "#fff", "#fff"];

export interface SkillGroup {
  title: L;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: { en: "Languages", ko: "언어" },
    items: ["C", "C++", "C#", "Java", "TypeScript", "JavaScript", "Python", "Rust", "Dart", "HTML", "CSS"],
  },
  {
    title: { en: "Frontend", ko: "프론트엔드" },
    items: ["React", "React Native", "Expo", "Flutter", "Tauri", "CodeMirror", "Preact", "Quartz", "Tailwind CSS", "Sass", "D3.js", "Vite"],
  },
  {
    title: { en: "Backend", ko: "백엔드" },
    items: [
      "NestJS", "Node.js", "Express", "Spring", "FastAPI", "Socket.io",
      "Prisma", "Drizzle", "PostgreSQL", "MySQL", "SQLite", "Yjs", "OAuth", "WebAuthn", "JWT", "Flyway",
    ],
  },
  {
    title: { en: "DevOps", ko: "DevOps" },
    items: [
      "Docker", "Kubernetes", "AWS", "Oracle Cloud", "Vercel", "Cloudflare",
      "Redis", "ArgoCD", "Terraform", "GitHub Actions", "Nginx", "Caddy",
    ],
  },
  {
    title: { en: "ML / Data", ko: "ML / 데이터" },
    items: ["NumPy", "Pandas", "TensorFlow", "Keras", "Jupyter", "Qiskit"],
  },
  {
    title: { en: "Tools", ko: "도구" },
    items: ["Git", "GitHub", "Linear", "Figma", "Postman", "Swagger", "Notion", "PostHog"],
  },
];

export interface TimelineItem {
  date: string;
  /** Section the entry belongs to on the CV. */
  kind: "work" | "award" | "education";
  title: L;
  org: L;
  dim?: boolean;
}

export const timeline: TimelineItem[] = [
  {
    date: "2025.09 — present",
    kind: "work",
    title: { en: "Researcher", ko: "연구원" },
    org: { en: "AunionAI — AI auto-dubbing platform", ko: "AunionAI — AI 자동 더빙 플랫폼" },
  },
  {
    date: "2025.08",
    kind: "award",
    title: {
      en: "Honam IS Hackathon — Encouragement Award",
      ko: "호남 IS 해커톤 — 장려상",
    },
    org: {
      en: "& University Student Startup Idea Competition — Special Award (Shimter)",
      ko: "& 대학생 창업 아이디어 경진대회 — 특별상 (Shimter)",
    },
  },
  {
    date: "2025.06 — 2025.07",
    kind: "award",
    title: {
      en: "Quantum Computation Hackathon — 2nd Place (Mentor Award)",
      ko: "양자컴퓨팅 해커톤 — 2위 (멘토상)",
    },
    org: {
      en: "Problem 3 · 2025 Quantum Computing Hackathon",
      ko: "Problem 3 · 2025 양자컴퓨팅 해커톤",
    },
  },
  {
    date: "2025.03 — present",
    kind: "work",
    title: { en: "Developer", ko: "개발자" },
    org: { en: "Infoteam — GIST in-house development team", ko: "인포팀 — GIST 교내 개발팀" },
  },
  {
    date: "2025.03 — present",
    kind: "education",
    title: { en: "Undergraduate", ko: "학부생" },
    org: {
      en: "Gwangju Institute of Science and Technology (GIST)",
      ko: "광주과학기술원 (GIST)",
    },
    dim: true,
  },
];

export interface Stat {
  num: string;
  label: L;
}

export const stats: Stat[] = [
  { num: "8", label: { en: "Featured projects", ko: "대표 프로젝트" } },
  { num: "2", label: { en: "Teams — Infoteam & AunionAI", ko: "소속 팀 — 인포팀 & AunionAI" } },
  { num: "3+", label: { en: "Hackathon awards", ko: "해커톤 수상" } },
];

/** Static UI strings keyed by section. */
export const ui = {
  nav: {
    about: { en: "About", ko: "소개" },
    projects: { en: "Projects", ko: "프로젝트" },
    skills: { en: "Skills", ko: "기술" },
    experience: { en: "Experience", ko: "경력" },
    contact: { en: "Contact", ko: "연락처" },
  },
  hero: {
    badge: { en: "Available for collaboration", ko: "협업 가능" },
    title1: { en: "Hi, I'm Dohyun.", ko: "안녕하세요, 김도현입니다." },
    sub: {
      en: "GIST student building campus services at Infoteam and AI audio systems at AunionAI.",
      ko: "GIST에서 공부하며 Infoteam과 AunionAI에서 교내 서비스와 AI 오디오 시스템을 만듭니다.",
    },
    cta: { en: "View Projects", ko: "프로젝트 보기" },
  },
  about: {
    title: { en: "A developer who ships full systems.", ko: "완성된 시스템을 만드는 개발자." },
    p1: {
      en: "I'm an undergraduate at GIST on two teams. I'm a developer at Infoteam, GIST's in-house dev group, and a researcher at AunionAI, where I build production AI systems.",
      ko: "GIST 학부생이고 두 팀에서 일합니다. 교내 개발팀 Infoteam에서는 개발자로, AunionAI에서는 프로덕션 AI 시스템을 만드는 연구원으로 있습니다.",
    },
    p2: {
      en: "My work spans OAuth 2.1 / OpenID Connect identity providers, crawler-driven notice platforms, dormitory logistics on serverless infrastructure, GPU-heavy AI dubbing & stem-separation pipelines, and a cross-platform note app with real-time sync. I care about type-safe contracts, clean queues, and infrastructure that just works.",
      ko: "제 작업은 OAuth 2.1 / OpenID Connect 인증 서버, 크롤러 기반 공지 플랫폼, 서버리스 기숙사 물류 시스템, GPU 집약적인 AI 더빙·음원 분리 파이프라인, 그리고 실시간 동기화되는 크로스플랫폼 노트 앱까지 아우릅니다. 타입 안전한 계약, 깔끔한 큐, 그리고 문제없이 돌아가는 인프라를 중요하게 생각합니다.",
    },
    p3: {
      en: "I work across C/C++, Java, TypeScript, Python, and Rust, and I like moving between the browser, the server, and the model.",
      ko: "C/C++, Java, TypeScript, Python, Rust를 다루며, 브라우저·서버·모델 사이를 오가는 일을 좋아합니다.",
    },
  },
  projects: {
    title: { en: "Things I've built.", ko: "제가 만든 것들." },
    highlights: { en: "Problems I solved", ko: "해결한 문제" },
    desc: {
      en: "Services, apps, and tools I build and run, from GIST-wide SSO to AI media pipelines and a note app.",
      ko: "GIST 통합 로그인부터 AI 미디어 파이프라인, 노트 앱까지 직접 만들고 운영하는 서비스와 도구입니다.",
    },
  },
  map: {
    title: { en: "How the systems connect.", ko: "시스템은 이렇게 이어집니다." },
    desc: {
      en: "Each line is a project and each station a technology. Projects sharing a technology meet at an interchange.",
      ko: "노선은 프로젝트, 역은 기술입니다. 같은 기술을 쓰는 프로젝트는 환승역에서 만납니다.",
    },
  },
  skills: {
    title: { en: "Tools of the trade.", ko: "사용하는 도구들." },
  },
  experience: {
    title: { en: "Experience & awards.", ko: "경력 & 수상." },
    present: { en: "present", ko: "현재" },
  },
  contact: {
    title: { en: "Let's build something.", ko: "함께 만들어요." },
    desc: {
      en: "Open to collaboration, interesting problems, and good conversations about software, systems, and AI.",
      ko: "협업, 흥미로운 문제, 그리고 소프트웨어·시스템·AI에 대한 좋은 대화를 언제나 환영합니다.",
    },
    github: { en: "GitHub", ko: "GitHub" },
    email: { en: "Email me", ko: "이메일 보내기" },
    infoteam: { en: "Infoteam", ko: "Infoteam" },
  },
  cv: {
    back: { en: "Portfolio", ko: "포트폴리오" },
    print: { en: "Print / PDF", ko: "인쇄 / PDF" },
    role: {
      en: "Developer · AI Researcher · GIST undergraduate",
      ko: "개발자 · AI 연구원 · GIST 학부생",
    },
    work: { en: "Experience", ko: "경력" },
    projects: { en: "Projects", ko: "프로젝트" },
    skills: { en: "Skills", ko: "기술" },
    awards: { en: "Awards", ko: "수상" },
    education: { en: "Education", ko: "학력" },
  },
  footer: {
    text: {
      en: "© 2026 Dohyun Kim — built from scratch with React, Vite & Tailwind.",
      ko: "© 2026 김도현 — React · Vite · Tailwind로 직접 제작.",
    },
  },
} satisfies Record<string, Record<string, L>>;

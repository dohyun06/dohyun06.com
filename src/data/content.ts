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
      en: "A crawler collects official notices, and users filter, tag, and get FCM push alerts. I work on the NestJS backend, the React web app, and the Flutter app.",
      ko: "크롤러가 공식 공지를 모으고, 사용자는 걸러 보고 태그를 달고 FCM 푸시로 받습니다. NestJS 백엔드와 React 웹, Flutter 앱을 같이 맡고 있습니다.",
    },
    highlights: [
      {
        en: "Rebuilt search, which matched raw HTML and URLs, on a cleaned text column with a pg_trgm index.",
        ko: "원본 HTML·URL까지 걸리던 검색을 정제 텍스트 컬럼과 pg_trgm 인덱스로 다시 만들었습니다.",
      },
      {
        en: "Stored titles and previews so notice lists no longer load full bodies.",
        ko: "공지 목록이 본문 전체를 읽지 않도록 제목·미리보기를 따로 저장했습니다.",
      },
      {
        en: "Changed the login flow without locking out older app versions.",
        ko: "로그인 방식을 바꾸면서도 구버전 앱이 계속 로그인되게 했습니다.",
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
      en: "OAuth 2.1 and OpenID Connect with passkeys and phone verification, plus an SDK for React, Flutter, and NestJS.",
      ko: "패스키와 휴대폰 인증을 갖춘 OAuth 2.1 + OpenID Connect 서버와 React·Flutter·NestJS용 SDK를 만들었습니다.",
    },
    highlights: [
      {
        en: "Built usernameless passkey login with single-use challenges.",
        ko: "이메일 입력 없이 로그인하는 패스키를 1회용 챌린지로 구현했습니다.",
      },
      {
        en: "Fixed an SDK race that revived sessions after logout, on web and Flutter.",
        ko: "로그아웃 뒤 세션이 되살아나던 SDK 경쟁 상태를 웹·Flutter에서 고쳤습니다.",
      },
      {
        en: "Rate-limited SMS verification requests.",
        ko: "인증 SMS 요청 횟수를 제한했습니다.",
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
      en: "A k3s cluster across AWS and campus servers, deployed with Argo CD and managed with Terraform. I onboarded House Move-Out and News and handle rollbacks and secret rotation.",
      ko: "AWS와 교내 서버를 묶은 k3s 클러스터를 Argo CD와 Terraform으로 운영합니다. House Move-Out과 News를 클러스터에 올렸고, 롤백과 시크릿 교체 같은 운영을 맡고 있습니다.",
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
      en: "GPU microservices run the dubbing pipeline behind a Spring Boot backend. I work on the backend: credits, security, API keys, and service-to-service auth.",
      ko: "GPU 마이크로서비스가 더빙 파이프라인을 돌리고 Spring Boot 백엔드가 이를 조율합니다. 저는 백엔드에서 크레딧, 보안, API 키, 서비스 간 인증을 맡고 있습니다.",
    },
    highlights: [
      {
        en: "Reserved credits atomically before each job and refunded failures, so concurrent requests can't overdraw a balance.",
        ko: "크레딧을 작업 전에 원자적으로 예약하고 실패하면 환불해, 동시 요청으로 잔액이 음수가 되던 문제를 막았습니다.",
      },
      {
        en: "Closed security holes: refresh-token races, stale roles in JWTs, encoded path traversal, and a signup that skipped email verification.",
        ko: "리프레시 토큰 경쟁, 권한 변경 후 남는 JWT, 경로 조작, 이메일 인증 우회 같은 보안 구멍을 막았습니다.",
      },
      {
        en: "Replaced a shared API key with per-service Ed25519-signed JWTs and signed webhooks.",
        ko: "서비스끼리 공유하던 API 키를 서비스별 Ed25519 서명 JWT와 서명된 웹훅으로 바꿨습니다.",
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
      en: "Students book slots, inspectors set availability, and admins manage it all, on serverless AWS Lambda.",
      ko: "학생은 점검 시간을 예약하고 점검관은 가능한 시간을 정하며 관리자가 전체를 관리합니다. AWS Lambda에서 서버리스로 돕니다.",
    },
    highlights: [
      {
        en: "Encrypted personal data per field with KMS, keeping student-ID lookups through an HMAC blind index.",
        ko: "개인정보를 필드별로 KMS 암호화하고, 학번 조회는 HMAC 블라인드 인덱스로 유지했습니다.",
      },
      {
        en: "Used transactions and row locks so concurrent bookings can't overfill a slot or pile onto one inspector.",
        ko: "트랜잭션과 행 잠금으로 동시 예약 때 정원 초과와 점검관 쏠림을 막았습니다.",
      },
      {
        en: "Fixed the lock order to remove a deadlock when moving bookings between slots.",
        ko: "슬롯을 옮길 때 잠금 순서를 고정해 데드락을 없앴습니다.",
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
      en: "Separation runs once at upload; soloing, muting, and mixing then happen in the browser with the Web Audio API.",
      ko: "AI 분리는 업로드할 때 한 번만 하고, 솔로·뮤트·믹스는 브라우저의 Web Audio API로 처리합니다.",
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
      en: "I built the backend alone: role-based editing, category subscriptions with email alerts, and S3 uploads.",
      ko: "백엔드를 혼자 만들었습니다. 역할별 편집 권한, 카테고리 구독 메일, S3 업로드를 갖췄습니다.",
    },
    highlights: [
      {
        en: "Migrated WordPress articles, files, and PDFs to S3 with retries and bounded concurrency.",
        ko: "WordPress의 기사·파일·PDF를 재시도와 동시성 제한을 둔 스크립트로 S3에 옮겼습니다.",
      },
      {
        en: "Content changes now trigger a frontend rebuild through a GitHub App.",
        ko: "글이 바뀌면 GitHub App으로 프론트엔드가 자동으로 다시 빌드되게 했습니다.",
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
      en: "A Tauri 2 app with a Rust core and a CodeMirror editor. Desktop and phone sync in real time through my Yjs server, and Claude or Codex can edit the vault over MCP.",
      ko: "Rust 코어와 CodeMirror 에디터로 만든 Tauri 2 앱입니다. 직접 운영하는 Yjs 서버로 데스크톱과 폰이 실시간 동기화되고, Claude나 Codex가 MCP로 볼트를 다룹니다.",
    },
    highlights: [
      {
        en: "Autosave detects outside edits instead of overwriting them, and keeps a conflict copy.",
        ko: "다른 프로그램이 고친 내용을 자동 저장이 덮어쓰지 않도록 충돌을 감지하고 사본을 남깁니다.",
      },
      {
        en: "Moved the file watcher off the startup path, cutting cold start to the first note from 1.05-1.42 s to 0.70-0.81 s.",
        ko: "파일 감시를 시작 경로에서 빼서 첫 노트까지 콜드 스타트를 1.05~1.42초에서 0.70~0.81초로 줄였습니다.",
      },
      {
        en: "Cut graph view open time on a 900-node vault from 3.4 s to 0.8 s.",
        ko: "노드 900개 볼트에서 그래프 뷰 여는 시간을 3.4초에서 0.8초로 줄였습니다.",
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

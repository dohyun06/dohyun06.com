import type { L } from "../i18n";

export type Org = "Infoteam" | "AunionAI" | "Personal";

export interface Project {
  title: string;
  url?: string;
  org: Org;
  /** What the service is, for someone who has never used it. */
  summary: L;
  description: L;
  tags: string[];
  note: L;
}

export const projects: Project[] = [
  {
    title: "Ziggle",
    url: "https://ziggle.gistory.me",
    org: "Infoteam",
    summary: {
      en: "GIST's notice board — every campus announcement in one app, with push alerts.",
      ko: "GIST 공지 모아보기 앱 — 흩어진 교내 공지를 한곳에서 보고 푸시 알림으로 받습니다.",
    },
    description: {
      en: "A dedicated crawler microservice auto-ingests official notices; users tag, filter, and react, with real-time FCM push, DeepL translation, and full OpenTelemetry observability. I rebuilt search on an HTML-stripped search column with a pg_trgm GIN index, replacing ILIKE across joins over raw HTML that matched URLs and markup. I work across the NestJS backend, the React web app, and the Flutter mobile app.",
      ko: "전용 크롤러 마이크로서비스가 공식 공지를 자동 수집하고, 사용자는 태그·필터·반응을 남깁니다. 실시간 FCM 푸시, DeepL 번역, OpenTelemetry 기반 관측성을 갖췄습니다. 검색은 HTML을 걷어낸 검색 전용 컬럼과 pg_trgm GIN 인덱스로 다시 만들어, 원본 HTML의 URL·마크업까지 걸리던 다중 조인 ILIKE 검색을 대체했습니다. NestJS 백엔드, React 웹, Flutter 모바일 앱을 함께 맡고 있습니다.",
    },
    tags: ["NestJS", "React", "Flutter", "BullMQ", "Prisma", "FCM"],
    note: { en: "Web + Mobile · Crawler · Queues", ko: "웹 + 모바일 · 크롤러 · 큐" },
  },
  {
    title: "Infoteam Account",
    url: "https://account.gistory.me",
    org: "Infoteam",
    summary: {
      en: "GIST's single sign-on — one account to log in to every campus service.",
      ko: "GIST 통합 로그인 서비스 — 계정 하나로 모든 교내 서비스에 로그인합니다.",
    },
    description: {
      en: "Full OAuth 2.1 + OpenID Connect with PKCE, refresh & client-credentials flows, and phone verification. I added usernameless passkey login (WebAuthn discoverable credentials, single-use Redis challenges, user verification required) with passkey management, plus an SDK (React, Flutter, NestJS) that lets any campus service add the login.",
      ko: "PKCE·리프레시·클라이언트 자격증명 플로우를 포함한 OAuth 2.1 + OpenID Connect와 휴대폰 인증을 갖췄습니다. 이메일 입력 없이 로그인하는 패스키(WebAuthn discoverable credential, 1회용 Redis 챌린지, 사용자 인증 필수)와 패스키 관리 기능을 추가했고, 교내 서비스가 로그인을 바로 붙이는 SDK(React, Flutter, NestJS)도 만들었습니다.",
    },
    tags: ["NestJS", "Fastify", "Prisma", "PostgreSQL", "Redis", "WebAuthn", "Bun", "Flutter"],
    note: { en: "OAuth 2.1 · OIDC · Passkeys", ko: "OAuth 2.1 · OIDC · 패스키" },
  },
  {
    title: "Icarus",
    org: "Infoteam",
    summary: {
      en: "The infrastructure team within Infoteam — runs the Kubernetes cluster behind 13 campus services with GitOps.",
      ko: "인포팀 내 인프라 팀 — 교내 서비스 13개가 올라가는 쿠버네티스 클러스터를 GitOps로 운영합니다.",
    },
    description: {
      en: "A k3s cluster spanning AWS and on-campus servers, deployed with Argo CD, with DNS and S3 managed in Terraform. I brought House Move-Out and News onto the cluster end to end — deployments, certificates, Infisical secrets, Argo CD apps, and DNS — and handle operations like rollbacks and secret rotation.",
      ko: "AWS와 교내 서버를 묶은 k3s 클러스터를 Argo CD로 배포하고, DNS와 S3는 Terraform으로 관리합니다. House Move-Out과 News를 배포 설정·인증서·Infisical 시크릿·Argo CD 앱·DNS까지 처음부터 클러스터에 붙였고, 롤백과 시크릿 교체 같은 운영도 맡고 있습니다.",
    },
    tags: ["Kubernetes", "Argo CD", "Terraform", "Cloudflare", "Infisical", "cert-manager"],
    note: { en: "K8s · GitOps · IaC", ko: "K8s · GitOps · IaC" },
  },
  {
    title: "AunionAI Dub",
    url: "https://app.aunionai.ai",
    org: "AunionAI",
    summary: {
      en: "Automatic AI dubbing — upload a video and get it back in another language, in the same voice.",
      ko: "AI 자동 더빙 서비스 — 영상을 올리면 같은 목소리로 다른 언어로 더빙해 돌려줍니다.",
    },
    description: {
      en: "Pipeline: source separation → ASR → translation → TTS → voice conversion → re-mux. 10+ specialized GPU microservices with scene-based parallelism, a Spring Boot backend, payments, per-user API keys, and real-time WebSocket progress — plus a QA service that scores the output of every pipeline stage.",
      ko: "파이프라인: 음원 분리 → 음성 인식 → 번역 → 음성 합성 → 음성 변환 → 재합성. 장면 단위 병렬 처리를 하는 10개 이상의 GPU 마이크로서비스, Spring Boot 백엔드, 결제, 사용자별 API 키, 실시간 WebSocket 진행률을 갖췄고, 파이프라인 단계마다 결과물을 채점하는 QA 서비스도 만들었습니다.",
    },
    tags: ["Spring Boot", "Java 21", "FastAPI", "Whisper", "vLLM", "MinIO", "GPU"],
    note: { en: "AI pipeline · Orchestration · Production", ko: "AI 파이프라인 · 오케스트레이션 · 프로덕션" },
  },
  {
    title: "House Move-Out",
    url: "https://moving-out.gistory.me",
    org: "Infoteam",
    summary: {
      en: "Online booking for GIST dorm move-out inspections.",
      ko: "GIST 기숙사 퇴사 점검 예약 서비스 — 퇴사 전 점검 시간을 온라인으로 잡습니다.",
    },
    description: {
      en: "Students book inspection slots, inspectors manage availability, admins oversee it all. I encrypted every personal field with AWS KMS, bound to its row by encryption context, with an HMAC blind index for lookups, and kept booking fair under concurrency with transactions and row locks: capacity checks that roll back on overflow, and least-loaded inspector assignment via SELECT … FOR UPDATE. Runs serverless on AWS Lambda, with audit logs and Excel / PDF exports.",
      ko: "학생은 점검 시간을 예약하고, 점검관은 가능 시간을 관리하며, 관리자는 전체를 관장합니다. 개인정보는 필드마다 AWS KMS로 암호화해 암호화 컨텍스트로 각 행에 묶고, 조회는 HMAC 블라인드 인덱스로 처리했습니다. 동시에 예약이 몰려도 공정하도록 트랜잭션과 행 잠금을 썼습니다 — 정원을 넘으면 롤백하고, SELECT … FOR UPDATE로 배정이 가장 적은 점검관에게 배정합니다. AWS Lambda 위 서버리스로 동작하며 감사 로그, Excel/PDF 내보내기를 지원합니다.",
    },
    tags: ["NestJS", "AWS Lambda", "Prisma", "KMS", "k6", "PostgreSQL"],
    note: { en: "PII encryption · Concurrent booking", ko: "개인정보 암호화 · 동시 예약" },
  },
  {
    title: "stemify",
    org: "Personal",
    summary: {
      en: "Split any song into instrument tracks and practice along — solo or mute any instrument.",
      ko: "노래를 악기별 트랙으로 나눠 연습하는 웹앱 — 원하는 악기만 골라 듣거나 뺄 수 있습니다.",
    },
    description: {
      en: "AI separation runs once at upload; all solo / mute / mix happens client-side via the Web Audio API — no server round-trips. Demucs 6-stem + karaoke-MR worker.",
      ko: "AI 분리는 업로드 시 한 번만 수행하고, 이후 솔로·뮤트·믹스는 모두 브라우저의 Web Audio API로 처리해 서버 재요청이 없습니다. Demucs 6분리 + 노래방 MR 워커.",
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
      ko: "GIST 학보사 웹사이트 — 편집자가 기사를 올리고 독자가 읽는 곳입니다.",
    },
    description: {
      en: "I built the backend solo: editors manage categorized articles behind role-based access, readers subscribe to categories for email alerts, and presigned S3 uploads handle images. A migration script moved the old WordPress site's articles, files, and PDFs to S3 with retries and bounded concurrency.",
      ko: "백엔드를 혼자 만들었습니다. 에디터는 역할 기반 접근제어 뒤에서 카테고리별 기사를 관리하고, 독자는 카테고리를 구독해 메일 알림을 받으며, 이미지는 presigned S3로 업로드합니다. 기존 WordPress 사이트의 기사·파일·PDF는 재시도와 동시성 제한을 둔 마이그레이션 스크립트로 S3에 옮겼습니다.",
    },
    tags: ["NestJS", "Drizzle", "PostgreSQL", "JWT", "AWS S3", "Bun"],
    note: { en: "Solo backend · WordPress migration", ko: "단독 백엔드 · WordPress 이전" },
  },
  {
    title: "quilleaf",
    url: "https://dohyun06.is-a.dev/quilleaf/",
    org: "Personal",
    summary: {
      en: "A note app that opens your Obsidian vault as-is, on desktop and Android.",
      ko: "Obsidian 볼트를 그대로 여는 노트 앱 — 데스크톱과 안드로이드에서 씁니다.",
    },
    description: {
      en: "Tauri 2 app with a Rust vault and index core and a CodeMirror live-preview editor. Desktop and phone edit the same notes in real time through a self-hosted Yjs / Hocuspocus sync server, and Claude or Codex work in the vault over MCP.",
      ko: "Rust로 만든 볼트·인덱스 코어와 CodeMirror 라이브 프리뷰 에디터를 갖춘 Tauri 2 앱입니다. 직접 운영하는 Yjs / Hocuspocus 동기화 서버로 데스크톱과 폰이 같은 노트를 실시간으로 함께 편집하고, Claude·Codex가 MCP로 볼트를 읽고 씁니다.",
    },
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
      en: "I'm an undergraduate at GIST working across two teams — a developer at Infoteam, GIST's in-house dev group, and a researcher at AunionAI, where I build production AI systems.",
      ko: "저는 두 팀에서 활동하는 GIST 학부생입니다 — GIST 교내 개발팀 Infoteam의 개발자이자, 프로덕션 AI 시스템을 만드는 AunionAI의 연구원입니다.",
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
    desc: {
      en: "Production services, apps, and tools — from GIST-wide SSO to AI media pipelines and a note app.",
      ko: "GIST 전역 SSO부터 AI 미디어 파이프라인, 노트 앱까지 — 직접 만들어 운영하는 서비스와 도구입니다.",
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

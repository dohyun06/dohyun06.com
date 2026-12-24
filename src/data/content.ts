import type { L } from "../i18n";

export type Org = "Infoteam" | "AunionAI" | "Personal";

export interface Project {
  title: string;
  url?: string;
  org: Org;
  /** What the service is and what I did on it. */
  summary: L;
  /** Problems I hit and how I fixed them, one sentence each, with inline marks (see src/rich.ts). */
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
      en: "GIST's notice app: notices posted directly in the app and official ones gathered by a crawler, in one place with FCM push alerts. I work on the NestJS backend, the React web app, and the Flutter app.",
      ko: "앱에 직접 올라오는 공지와 크롤러로 모은 학교 공식 공지를 한곳에서 보고 FCM 푸시로 받는 GIST 공지 앱입니다. NestJS 백엔드와 React 웹, Flutter 앱을 맡고 있습니다.",
    },
    highlights: [
      {
        en: "Search scanned raw HTML, so it was slow and matched markup. I stored plain text in its own column and added a pg_trgm GIN index. In production, searches that took {{5 to 30+ seconds}} now finish within [[800 ms]].",
        ko: "HTML 원문을 그대로 훑던 검색이 느리고 마크업에도 걸려서, 평문을 따로 저장하고 pg_trgm GIN 인덱스를 적용했습니다. 운영 환경에서 {{5초에서 30초}} 넘게 걸리던 검색이 [[800ms]] 안으로 감소했습니다.",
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
      en: "GIST's single sign-on for every campus service: an OAuth 2.1 and OpenID Connect server with passkeys and phone verification, plus an SDK for React, Flutter, and NestJS.",
      ko: "계정 하나로 모든 교내 서비스에 로그인하는 GIST 통합 로그인입니다. 패스키와 휴대폰 인증을 갖춘 OAuth 2.1 + OpenID Connect 서버와 React·Flutter·NestJS용 SDK를 만들었습니다.",
    },
    highlights: [
      {
        en: "Passkey login still required an email first, so I switched to **discoverable credentials** for usernameless login.",
        ko: "패스키로 로그인해도 이메일을 먼저 입력해야 해서, **discoverable credential**로 이메일 없이 바로 로그인하게 했습니다.",
      },
      {
        en: "A login or token refresh still in flight at logout could bring the session back, so the web and Flutter SDKs now **discard results that arrive after logout**.",
        ko: "로그아웃 직전에 시작된 로그인·토큰 갱신이 끝나면서 세션이 되살아나서, 웹·Flutter SDK가 **로그아웃 이후 도착한 결과를 버리게** 했습니다.",
      },
    ],
    tags: ["NestJS", "Fastify", "Prisma", "PostgreSQL", "Redis", "WebAuthn", "Bun", "Flutter"],
    note: { en: "OAuth 2.1 · OIDC · Passkeys", ko: "OAuth 2.1 · OIDC · 패스키" },
  },
  {
    title: "Icarus",
    org: "Infoteam",
    summary: {
      en: "The infrastructure team within Infoteam, running the k3s cluster behind {{13}} campus services.\nArgo CD keeps the cluster in sync with the configuration in Git and watches its health, and Terraform manages the infrastructure.\nGrafana monitors the services, and Amplitude shows how people use them.\nI onboarded House Move-Out and News and handle rollbacks and secret rotation.",
      ko: "Infoteam 안의 인프라 팀으로, 교내 서비스 {{13개}}가 올라간 k3s 클러스터를 운영합니다.\nGit 저장소에 적힌 설정을 Argo CD가 클러스터에 그대로 맞추고 그 상태를 지켜보며, 인프라는 Terraform으로 관리합니다.\nGrafana로 서비스를 모니터링하고 Amplitude로 사용자 경험을 분석합니다.\nHouse Move-Out과 News를 클러스터에 올렸고 롤백과 시크릿 교체 같은 운영을 맡고 있습니다.",
    },
    tags: ["Kubernetes", "Argo CD", "Terraform", "Grafana", "Amplitude", "Cloudflare", "Infisical", "cert-manager"],
    note: { en: "K8s · GitOps · IaC", ko: "K8s · GitOps · IaC" },
  },
  {
    title: "AunionAI Dub",
    url: "https://app.aunionai.ai",
    org: "AunionAI",
    summary: {
      en: "AI dubbing that returns your video in another language, in the same voice, with a Spring Boot backend coordinating GPU microservices.",
      ko: "영상을 올리면 같은 목소리로 다른 언어 더빙을 입혀 주는 AI 더빙 서비스로, Spring Boot 백엔드가 GPU 마이크로서비스를 조율합니다.",
    },
    highlights: [
      {
        en: "Concurrent requests could both pass the balance check and overdraw credits, so credits are now reserved atomically with a **conditional UPDATE** before each job and refunded on failure.",
        ko: "동시 요청이 잔액 확인을 함께 통과해 크레딧이 음수가 될 수 있어서, 작업 전에 **조건부 UPDATE**로 크레딧을 원자적으로 예약하고 실패하면 환불하게 했습니다.",
      },
      {
        en: "Two refresh requests arriving together could each mint a new token from the same one, so tokens are now taken out of Redis and deleted in one step (**GETDEL**) and only one request wins.",
        ko: "refresh 요청이 동시에 오면 같은 토큰으로 새 토큰이 두 번 발급돼서, Redis에서 토큰을 불러오는 동시에 삭제하도록 하여(**GETDEL**) 한 요청만 통과시켰습니다.",
      },
      {
        en: "Sending ../ encoded as %2e%2e got past the path check and could reach files outside the allowed folder, so **encoded paths are now rejected** outright.",
        ko: "../를 %2e%2e처럼 인코딩해 보내면 경로 검사를 통과해 허용된 폴더 밖의 파일에 접근할 수 있어서, **인코딩된 경로는 아예 거부**하게 했습니다.",
      },
      {
        en: "All services shared one secret, so a single exposure weakened every service. Each service now uses **its own Ed25519 key** to sign JWTs and webhooks.",
        ko: "서비스들이 secret 하나를 같이 써서 하나만 노출돼도 전체 보안이 취약해져서, **서비스별 Ed25519 키**로 서명한 JWT와 웹훅을 사용했습니다.",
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
      en: "A management service for GIST dorm move-out inspections: students book slots and inspectors set availability, running serverless on AWS Lambda.",
      ko: "GIST 기숙사 퇴사 검사 관리 서비스입니다. 학생은 시간을 예약하고 검사자는 가능한 시간을 정하며, AWS Lambda에서 서버리스로 돕니다.",
    },
    highlights: [
      {
        en: "Personal data had to be encrypted yet still findable by student ID, so each field is encrypted with KMS and lookups go through an **HMAC blind index**.",
        ko: "개인정보를 암호화하면서도 학번으로 학생을 찾을 수 있어야 해서, 필드별 KMS 암호화에 **HMAC 블라인드 인덱스**를 함께 두었습니다.",
      },
      {
        en: "Simultaneous bookings could overfill a slot, so the capacity check and the booking share **one transaction** that rolls back on overflow, and inspectors are assigned least-loaded first while their rows are locked (SELECT … FOR UPDATE).",
        ko: "예약이 동시에 몰리면 정원을 넘길 수 있어서, 정원 확인과 예약을 **한 트랜잭션**으로 묶어 넘치면 롤백하고, 검사자는 행을 잠근 채(SELECT … FOR UPDATE) 배정이 가장 적은 사람에게 배정했습니다.",
      },
      {
        en: "Moving a booking locked two slot rows in varying order and could deadlock, so the rows are always locked **in UUID order**.",
        ko: "예약을 다른 슬롯으로 옮길 때 두 행을 잠그는 순서가 달라 데드락이 일어날 수 있어서, 항상 **UUID 순서로** 잠그게 했습니다.",
      },
    ],
    tags: ["NestJS", "AWS Lambda", "Prisma", "KMS", "k6", "PostgreSQL"],
    note: { en: "PII encryption · Concurrent booking", ko: "개인정보 암호화 · 동시 예약" },
  },
  {
    title: "Stemify",
    org: "Personal",
    summary: {
      en: "Split a song into instrument tracks and practice by soloing or muting any of them. Separation runs once at upload, and mixing happens in the browser with the Web Audio API.",
      ko: "노래를 악기별 트랙으로 나눠 원하는 악기만 선택하거나 제외하며 들을 수 있는 웹앱입니다. 분리는 업로드할 때 한 번만 하고, 믹싱은 브라우저의 Web Audio API로 처리합니다.",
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
      ko: "편집자가 기사를 올리고 독자가 읽는 GIST 신문사 웹사이트입니다.",
    },
    highlights: [
      {
        en: "Every article, file, and PDF had to leave WordPress, so I wrote a migration into the database and S3 with **retries and capped concurrency**.",
        ko: "WordPress의 기사·파일·PDF를 모두 옮겨야 해서, **재시도와 동시 전송 제한**을 둔 마이그레이션 스크립트로 DB와 S3에 이전했습니다.",
      },
      {
        en: "The static frontend needed a manual rebuild after every edit, so content changes now **trigger the build through a GitHub App**.",
        ko: "글을 고칠 때마다 정적 프론트엔드를 손으로 다시 빌드해야 해서, 내용이 바뀌면 **GitHub App으로 빌드**가 돌게 했습니다.",
      },
    ],
    tags: ["NestJS", "Drizzle", "PostgreSQL", "JWT", "AWS S3", "Bun"],
    note: { en: "Solo backend · WordPress migration", ko: "단독 백엔드 · WordPress 이전" },
  },
  {
    title: "Quilleaf",
    url: "https://quilleaf.app/",
    org: "Personal",
    summary: {
      en: "An improved, Obsidian-compatible note app: the features you need built in without plugins, real-time sync across devices through my own server, and AI agents working in the vault over MCP.",
      ko: "Obsidian과 호환되면서 더 개선한 노트 앱입니다. 플러그인 없이 필요한 기능을 기본으로 넣었고, 직접 운영하는 서버로 기기들이 실시간 동기화되며, AI 에이전트가 MCP로 볼트를 함께 다룹니다.",
    },
    highlights: [
      {
        en: "Autosave could overwrite edits another program made to the same note, so saves now check whether the file changed and keep a **conflict copy** if it did.",
        ko: "다른 프로그램이 고친 노트를 자동 저장이 덮어쓸 수 있어서, 저장 전에 파일이 변경되었는지 확인하고 변경되었으면 **충돌 사본**을 남기게 했습니다.",
      },
      {
        en: "Obsidian took {{14.5 s}} to open the same {{776-file}} vault while loading {{20}} plugins, so Quilleaf builds those features in and loads them only when needed. The first note appears in [[0.65-0.76 s]].",
        ko: "Obsidian은 플러그인 {{20개}}를 불러오느라 같은 볼트(파일 {{776개}})를 여는 데 {{14.5초}}가 걸려서, 그 기능들을 내장하고 필요할 때만 불러오게 했습니다. 첫 노트가 [[0.65~0.76초]]에 뜹니다.",
      },
      {
        en: "The graph view restyled every node on each layout update and stuttered, so updates now apply once per frame. Opening a {{900-node}} graph dropped from {{3.4 s}} to {{0.8 s}}.",
        ko: "그래프 뷰가 레이아웃이 바뀔 때마다 모든 노드 스타일을 다시 계산해 버벅여서, 프레임당 한 번만 반영하게 했습니다. 노드 {{900개}} 기준 여는 시간이 {{3.4초}}에서 {{0.8초}}로 감소했습니다.",
      },
    ],
    tags: ["Tauri 2", "Rust", "React", "CodeMirror", "Yjs", "MCP"],
    note: { en: "Desktop + Android · Real-time sync · MCP", ko: "데스크톱 + 안드로이드 · 실시간 동기화 · MCP" },
  },
];

/** Anchor of a project row; the hero cards link to it. */
export const projectId = (title: string) => `project-${title.toLowerCase().replace(/\s+/g, "-")}`;

export const orgLabels: Record<Org, L> = {
  Infoteam: { en: "Infoteam", ko: "Infoteam" },
  AunionAI: { en: "AunionAI", ko: "AunionAI" },
  Personal: { en: "Personal", ko: "개인" },
};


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
      "Redis", "ArgoCD", "Terraform", "Grafana", "GitHub Actions", "Nginx", "Caddy",
    ],
  },
  {
    title: { en: "ML / Data", ko: "ML / 데이터" },
    items: ["NumPy", "Pandas", "TensorFlow", "Keras", "Jupyter", "Qiskit"],
  },
  {
    title: { en: "Tools", ko: "도구" },
    items: ["Git", "GitHub", "Linear", "Figma", "Postman", "Swagger", "Notion", "PostHog", "Amplitude"],
  },
];

export interface TimelineItem {
  date: string;
  /** Section the entry belongs to on the CV. */
  kind: "work" | "award" | "education";
  title: L;
  org: L;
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
    org: { en: "Infoteam — GIST in-house development team", ko: "Infoteam — GIST 교내 개발팀" },
  },
  {
    date: "2025.03 — present",
    kind: "education",
    title: { en: "Undergraduate", ko: "학부생" },
    org: {
      en: "Gwangju Institute of Science and Technology (GIST)",
      ko: "광주과학기술원 (GIST)",
    },
  },
];

export interface Stat {
  num: string;
  label: L;
}

export const stats: Stat[] = [
  { num: "8", label: { en: "Featured projects", ko: "대표 프로젝트" } },
  { num: "2", label: { en: "Teams — Infoteam & AunionAI", ko: "소속 팀 — Infoteam & AunionAI" } },
  { num: "3+", label: { en: "Hackathon awards", ko: "해커톤 수상" } },
];

export interface Proof {
  /** Title of the project the card opens. */
  project: string;
  label: L;
  /** Value before the change, when there is one. */
  from?: L;
  to: L;
  note: L;
  /** Seconds raced as bars on hover, slower one first. */
  race?: { label: L; s: number }[];
}

const before: L = { en: "Before", ko: "이전" };
const now: L = { en: "Now", ko: "지금" };

/** Key results shown as the hero's cards. Ziggle's 10 s average comes from the project owner; the rest trace to a project above. */
export const proofs: Proof[] = [
  {
    project: "Ziggle",
    label: { en: "Search", ko: "검색 응답" },
    from: { en: "avg. 10 s", ko: "평균 10초" },
    to: { en: "~0.4 s", ko: "약 0.4초" },
    note: { en: "pg_trgm GIN index · production", ko: "pg_trgm GIN 인덱스 · 운영 환경" },
    race: [{ label: before, s: 10 }, { label: now, s: 0.4 }],
  },
  {
    project: "Quilleaf",
    label: { en: "First note", ko: "첫 노트 표시" },
    to: { en: "0.65–0.76 s", ko: "0.65–0.76초" },
    note: { en: "Obsidian 14.5 s · 776-file vault", ko: "Obsidian 14.5초 · 파일 776개 볼트" },
    race: [{ label: { en: "Obsidian", ko: "Obsidian" }, s: 14.5 }, { label: { en: "Quilleaf", ko: "Quilleaf" }, s: 0.7 }],
  },
  {
    project: "AunionAI Dub",
    label: { en: "Service auth", ko: "서버 간 인증" },
    from: { en: "Shared key", ko: "공유 키" },
    to: { en: "Per-service keys", ko: "서비스별 키" },
    note: { en: "Ed25519-signed · 60 s expiry", ko: "Ed25519 서명 · 60초 만료" },
  },
  {
    project: "Quilleaf",
    label: { en: "Graph view", ko: "그래프 열기" },
    from: { en: "3.4 s", ko: "3.4초" },
    to: { en: "0.8 s", ko: "0.8초" },
    note: { en: "900 nodes", ko: "노드 900개 기준" },
    race: [{ label: before, s: 3.4 }, { label: now, s: 0.8 }],
  },
  {
    project: "Icarus",
    label: { en: "k3s cluster", ko: "k3s 클러스터" },
    to: { en: "13 campus services", ko: "교내 서비스 13개" },
    note: { en: "Argo CD · Terraform · Grafana", ko: "Argo CD · Terraform · Grafana" },
  },
];

/** Static UI strings keyed by section. Portfolio copy may carry inline marks (see src/rich.ts). */
export const ui = {
  meta: {
    brand: { en: "Dohyun Kim", ko: "김도현" },
    sections: { en: "Sections", ko: "주요 섹션" },
    theme: { en: "Toggle dark mode", ko: "다크 모드 전환" },
    language: { en: "Language", ko: "언어" },
    blog: { en: "Blog", ko: "블로그" },
  },
  nav: {
    about: { en: "About", ko: "소개" },
    projects: { en: "Projects", ko: "프로젝트" },
    skills: { en: "Skills", ko: "기술" },
    experience: { en: "Experience", ko: "경력" },
    contact: { en: "Contact", ko: "연락" },
  },
  hero: {
    eyebrow: { en: "Developer · AI Researcher · GIST undergraduate", ko: "개발자 · AI 연구원 · GIST 학부생" },
    name: { en: "Dohyun Kim", ko: "김도현" },
    role: { en: "Full-stack engineer", ko: "풀스택 엔지니어" },
    sub: {
      en: "If it's broken for someone, I fix it.",
      ko: "불편함이 보이면 끝까지 고칩니다",
    },
    projects: { en: "View projects", ko: "프로젝트 보기" },
    contact: { en: "Get in touch", ko: "연락하기" },
    proofs: { en: "Key results", ko: "주요 성과" },
    seconds: { en: " s", ko: "초" },
  },
  about: {
    p1: {
      en: "Hi, I'm a full-stack developer at **Infoteam**, building campus services, and I develop audio AI services at **AunionAI**.",
      ko: "안녕하세요. **Infoteam**에서 풀스택 개발자로 교내 서비스를 만들고 **AunionAI**에서는 오디오 AI 서비스를 개발하고 있습니다.",
    },
    lead: {
      en: "I work to build services people can rely on for years, without friction.",
      ko: "저는 오래 믿고 쓸 수 있고 불편함 없는 서비스를 만들려고 노력합니다.",
    },
    points: [
      {
        en: "I **use metrics to find** where users get stuck, then fix it.",
        ko: "사용자가 어디서 불편을 겪는지 **지표를 분석하여** 고칩니다.",
      },
      {
        en: "I think through authentication, permissions, and secret management from the start to build **secure services**.",
        ko: "인증과 권한, 비밀 값 관리를 처음부터 함께 설계해 **안전한 서비스**를 만듭니다.",
      },
      {
        en: "I automate deploys and monitoring to build **sustainable infrastructure**.",
        ko: "배포와 모니터링을 자동화해 **지속 가능한 인프라**를 만듭니다.",
      },
    ],
  },
  projects: {
    intro: {
      en: "From GIST's single sign-on to AI media pipelines and a note app: services and tools I build and run.",
      ko: "GIST 통합 로그인부터 AI 미디어 파이프라인, 노트 앱까지 직접 만들고 운영하는 서비스와 도구입니다.",
    },
  },
  experience: {
    present: { en: "present", ko: "현재" },
  },
  contact: {
    title: { en: "Let's build something.", ko: "함께 만들어요." },
    desc: {
      en: "Open to collaboration, interesting problems, and good conversations about software, systems, and AI.",
      ko: "협업, 흥미로운 문제, 그리고 소프트웨어·시스템·AI에 대한 좋은 대화를 언제나 환영합니다.",
    },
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
    text: { en: "© 2026 Dohyun Kim", ko: "© 2026 김도현" },
    top: { en: "Back to top", ko: "맨 위로" },
  },
} satisfies Record<string, Record<string, L | L[]>>;

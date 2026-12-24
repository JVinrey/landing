// Single source of truth for every piece of content on the landing page.

export interface Link {
  label: string;
  href: string;
}

/** Keys of the inline SVG illustrations in components/icons/ProjectIcon.astro */
export type ProjectIconName = "spellhands" | "rifamaster" | "mano-dura" | "finger-operations" | "audiocraft";

export interface Project {
  number: string;
  /** Accent color of the card's bottom bar and hover glow */
  accent: string;
  icon: ProjectIconName;
  title: string;
  status: string;
  description: string;
  tech: string[];
  url: string;
  ariaLabel: string;
}

export interface FeaturedProject {
  number: string;
  accent: string;
  icon: ProjectIconName;
  title: string;
  status: string;
  description: string;
  tech: string[];
  url: string;
  cta: string;
  metric: { value: string; suffix: string; label: string };
}

export interface ExperienceEntry {
  title: string;
  meta: string;
  kind: "work" | "education";
  bullets?: string[];
  text?: string;
}

/** Inline stroke icons for items without a brand logo (components/icons/StackGlyph.astro) */
export type StackGlyphName = "check" | "bug" | "cycle";

export interface StackItem {
  label: string;
  /** Logo filename in public/stack/ */
  icon?: string;
  /** Generic inline icon, used when there is no brand logo */
  glyph?: StackGlyphName;
  /** Brand color for the soft glow behind the logo */
  glow?: string;
}

export interface StackGroup {
  name: string;
  items: StackItem[];
}

export const site = {
  title: "Josué Vinces Reyes · Desarrollador Full Stack",
  description:
    "Josué Vinces Reyes, desarrollador full stack con enfoque en frontend, en Manta, Ecuador. Estudiante de Ingeniería de Software en la ULEAM.",
};

export const email = "josuvince@gmail.com";

export const socials: Link[] = [
  { label: "GitHub", href: "https://github.com/JVinrey" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jvinrey/" },
];

export const nav: Link[] = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Stack", href: "#stack" },
  { label: "Contacto", href: "#contacto" },
];

export const hero = {
  status: "Disponible · remoto o reubicación",
  firstName: "Josué",
  accentName: "Vinces",
  lastName: "Reyes",
  role: "Full Stack Developer · Frontend-focused · AI-Powered Builder",
  // Cycled by the hero typewriter; `role` stays as the static / no-JS fallback.
  roles: ["Full Stack Developer", "Frontend Specialist", "AI-Powered Builder"],
  lead: "Desarrollo aplicaciones web y móviles de punta a punta: desde la base de datos y la API hasta interfaces modernas, claras e intuitivas, que es mi mayor fortaleza. Full Stack y QA en Trillion Quest, y estudiante de Ingeniería de Software en la ULEAM.",
};

export const featured: FeaturedProject = {
  number: "01",
  accent: "#a07cf0",
  icon: "spellhands",
  title: "Spellhands",
  status: "Desplegado",
  description:
    "Juego de navegador en primera persona: la cámara reconoce tu mano y con ella lanzas hechizos. También se juega con mouse o desde el celular. Dirijo el diseño y el desarrollo asistido por IA con Claude Code.",
  tech: ["TypeScript", "Three.js", "MediaPipe", "Vitest"],
  url: "https://spellhands.vercel.app",
  cta: "Jugar Spellhands",
  metric: { value: "3.000", suffix: "+", label: "pruebas automáticas" },
};

export const projects: Project[] = [
  {
    number: "02",
    accent: "#2bb673",
    icon: "rifamaster",
    title: "RifaMaster",
    status: "Código abierto",
    description:
      "Rifas digitales. El comprador elige sus números en un tablero y los pide por WhatsApp; el organizador gestiona todo desde su panel.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    url: "https://github.com/JVinrey/Rifs",
    ariaLabel: "Ver código de RifaMaster en GitHub",
  },
  {
    number: "03",
    accent: "#00aaff",
    icon: "mano-dura",
    title: "Mano Dura",
    status: "Trabajo en equipo",
    description:
      "App móvil para una tienda de barrio. Me encargué de la base de la app, las notificaciones push y los roles de usuario.",
    tech: ["React Native", "Expo", "SQLite"],
    url: "https://github.com/JVinrey/Mano-Dura",
    ariaLabel: "Ver código de Mano Dura en GitHub",
  },
  {
    number: "04",
    accent: "#ffb08c",
    icon: "finger-operations",
    title: "Finger Operations",
    status: "Visión por computadora",
    description:
      "Calculadora que se usa con los dedos: los detecta en tiempo real con la cámara web y resuelve la operación.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    url: "https://github.com/JVinrey/finger-operations",
    ariaLabel: "Ver código de Finger Operations en GitHub",
  },
  {
    number: "05",
    accent: "#ff6b35",
    icon: "audiocraft",
    title: "AudioCraft",
    status: "Android",
    description:
      "App móvil para recortar audios y notas de voz, y cambiar su velocidad de reproducción.",
    tech: ["Kotlin", "Jetpack Compose"],
    url: "https://github.com/JVinrey/AudioCraft",
    ariaLabel: "Ver código de AudioCraft en GitHub",
  },
];

export const experience: ExperienceEntry[] = [
  {
    title: "Desarrollo Full Stack y QA · Trillion Quest",
    meta: "Jun 2026 — Actualidad · Jornada completa · Remoto y presencial",
    kind: "work",
    bullets: [
      "Pruebas funcionales, identificación y reporte de errores al equipo.",
      "Desarrollo de nuevas funcionalidades de frontend y backend junto al equipo de desarrollo.",
      "Rediseño de páginas y mejora continua del frontend con apoyo de modelos de IA.",
    ],
  },
  {
    title: "Ingeniería de Software · ULEAM",
    meta: "2023 — Actualidad · Séptimo semestre · Manta, Ecuador",
    kind: "education",
    text: "Universidad Laica Eloy Alfaro de Manabí. Enfoque en desarrollo full stack, con especial interés en frontend y diseño UI/UX.",
  },
  {
    title: "Técnico en Contabilidad",
    meta: "Unidad Educativa Fiscal Manta",
    kind: "education",
    text: "Bachillerato técnico. Curso complementario: NDG Linux Unhatched, Cisco Networking Academy.",
  },
];

export const stack: StackGroup[] = [
  {
    name: "frontend",
    items: [
      { label: "TypeScript", icon: "typescript.svg", glow: "#3178c6" },
      { label: "JavaScript", icon: "javascript.svg", glow: "#f0db4f" },
      { label: "React", icon: "react.svg", glow: "#61dafb" },
      { label: "Next.js", icon: "nextjs.svg", glow: "#ffffff" },
      { label: "Tailwind CSS", icon: "tailwindcss.svg", glow: "#38bdf8" },
      { label: "Vue.js", icon: "vuejs.svg", glow: "#41b883" },
      { label: "HTML", icon: "html5.svg", glow: "#e44f26" },
      { label: "CSS", icon: "css3.svg", glow: "#1572b6" },
    ],
  },
  {
    name: "backend & datos",
    items: [
      { label: "Node.js", icon: "nodejs.svg", glow: "#83cd29" },
      { label: "NestJS" },
      { label: "PostgreSQL", icon: "postgresql.svg", glow: "#336791" },
      { label: "Supabase", icon: "supabase.svg", glow: "#3ecf8e" },
      { label: "Prisma", icon: "prisma.svg", glow: "#ffffff" },
      { label: "MySQL", icon: "mysql.svg", glow: "#00758f" },
      { label: "Python", icon: "python.svg", glow: "#ffd845" },
    ],
  },
  {
    name: "móvil",
    items: [
      { label: "React Native", icon: "react.svg", glow: "#61dafb" },
      { label: "Expo" },
      { label: "Kotlin", icon: "kotlin.svg", glow: "#7f52ff" },
      { label: "Jetpack Compose" },
    ],
  },
  {
    name: "calidad de software",
    items: [
      { label: "Pruebas funcionales", glyph: "check", glow: "#28c840" },
      { label: "Reporte de errores", glyph: "bug", glow: "#ff6b35" },
      { label: "Pruebas automáticas", glyph: "cycle", glow: "#00d4ff" },
      { label: "Vitest" },
    ],
  },
  {
    name: "herramientas",
    items: [
      { label: "Git", icon: "git.svg", glow: "#f34f29" },
      { label: "GitHub", icon: "github.svg", glow: "#ffffff" },
      { label: "Docker", icon: "docker.svg", glow: "#2396ed" },
      { label: "Vercel", icon: "vercel.svg", glow: "#ffffff" },
      { label: "VS Code", icon: "vscode.svg", glow: "#0078d4" },
      { label: "Linux", icon: "linux.svg", glow: "#fcc624" },
    ],
  },
  {
    name: "inteligencia artificial",
    items: [
      { label: "Claude", icon: "claude.svg", glow: "#d97757" },
      { label: "Gemini", icon: "googlegemini.svg", glow: "#8e75f0" },
      { label: "Codex", icon: "codex.svg", glow: "#ffffff" },
      { label: "Kiro", icon: "kiro.svg", glow: "#9046ff" },
    ],
  },
];

export const contact = {
  heading: "¿Tienes un proyecto o una vacante?",
  text: "Estoy abierto a oportunidades de prácticas, trabajo remoto o reubicación. Escríbeme y conversemos.",
};

export const footer = {
  copyright: "© 2026 Josué Vinces Reyes · Manta, Ecuador",
  motto: "Code from the stars, ship to the people.",
};

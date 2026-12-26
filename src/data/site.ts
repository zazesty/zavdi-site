export interface ShowcaseProject {
  slug: string;
  name: string;
  subtitle: string;
  href: string;
  repoUrl: string;
  summary: string;
  tags: string[];
  kpiId: string;
  fallbackKpi: {
    primary: string;
    label: string;
    secondary: string;
  };
}

export interface SecondaryProject {
  name: string;
  subtitle: string;
  url: string;
  summary: string;
  tags: string[];
}

export interface MachiningItem {
  title: string;
  caption: string;
  tags: string[];
  /** Path relative to /public, e.g. "/images/machining/bracket.jpg". Leave empty for placeholder. */
  image: string;
  alt: string;
  isPlaceholder?: boolean;
}

export const site = {
  title: "Zavdi — Systems, Formal Verification & Machining",
  domain: "zavdi.net",
  description:
    "Portfolio of Zavdi — Rust formal verification (Kani & Miri), civic land-value-tax modeling, self-hosted multi-model MCP systems, and precision machining.",
  name: "Zavdi",
  headline: "Systems, verification, and precision machining.",
  intro:
    "I build self-hosted AI tooling, automated Rust formal verification & UB-hunting pipelines, and reproducible civic tax models — alongside hands-on CNC and shop machining.",
  links: {
    github: "https://github.com/zazesty",
    linkedin: "",
    email: "",
  },
};

export const showcaseProjects: ShowcaseProject[] = [
  {
    slug: "cle-lvt",
    name: "CLE LVT Models",
    subtitle: "Split-Rate Land Value Tax Modeling (LVTShift)",
    href: "/projects/cle-lvt",
    repoUrl: "https://github.com/Center-for-Land-Economics/LVTShift",
    summary:
      "Parcel-level 4:1 split-rate land value tax models for Wisconsin cities (Milwaukee & Eau Claire) plus an automated verification gate enforcing 0.0000% levy and revenue-neutrality error.",
    tags: ["Python", "GIS / Parcels", "Civic Economics", "Verification Gate"],
    kpiId: "kpi-cle",
    fallbackKpi: {
      primary: "0.0000%",
      label: "levy & neutrality error",
      secondary: "2 WI cities · 3 upstream PRs",
    },
  },
  {
    slug: "kani",
    name: "Kani Rust std Proofs",
    subtitle: "Formal Verification for core & alloc",
    href: "/projects/kani",
    repoUrl: "https://github.com/zazesty/rust-std-kani-proofs",
    summary:
      "Mechanically verified Kani proof harnesses for unsafe functions in Rust's standard library, each paired with strict anti-cheat checks and mandatory negative-control verification receipts.",
    tags: ["Rust", "Kani", "Formal Verification", "verify-rust-std"],
    kpiId: "kpi-kani",
    fallbackKpi: {
      primary: "488",
      label: "harnesses proved safe",
      secondary: "483 unsafe fns · 23 challenges",
    },
  },
  {
    slug: "miri-ub",
    name: "Miri Safe-API UB Scanner",
    subtitle: "Automated Soundness Auditing for Rust Crates",
    href: "/projects/miri-ub",
    repoUrl: "https://github.com/wasm-bindgen/wasm-bindgen/issues/5571",
    summary:
      "Automated crates.io scanner that hunts Undefined Behavior reachable through safe Rust APIs under Miri, minimizes reproductions, and files verified upstream soundness reports.",
    tags: ["Rust", "Miri", "Soundness", "Static & Dynamic Analysis"],
    kpiId: "kpi-miri",
    fallbackKpi: {
      primary: "1+",
      label: "upstream UB issues filed",
      secondary: "wasm-bindgen#5571 · live scan",
    },
  },
  {
    slug: "astra-mcp",
    name: "Astra MCP Router",
    subtitle: "Self-Hosted Multi-Model MCP Server",
    href: "/projects/astra-mcp",
    repoUrl: "https://github.com/zazesty/ad-astra",
    summary:
      "Production TypeScript MCP server exposing 13 tools with caller-aware multi-model panel routing, gateway-to-direct API failover, salvage resiliency, and embeddings-backed shared memory.",
    tags: ["TypeScript", "MCP", "Multi-Model Routing", "Resiliency"],
    kpiId: "kpi-astra",
    fallbackKpi: {
      primary: "13",
      label: "production MCP tools",
      secondary: "5 model families · OR→direct failover",
    },
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    name: "astra-config",
    subtitle: "Reproducible Linux Server Runbook & IaC",
    url: "https://github.com/zazesty/astra-config",
    summary:
      "Configuration-as-code backup and idempotent rebuild runbook (setup.sh) for a Debian VPS — managing systemd units, timers, daily drift detection, and secret-isolated ops.",
    tags: ["Debian", "systemd", "Bash", "IaC"],
  },
  {
    name: "FreeCAD CAM Bug Reports",
    subtitle: "Deterministic Headless G-Code Verification",
    url: "https://github.com/FreeCAD/FreeCAD/issues?q=author%3Azazesty",
    summary:
      "Minimal deterministic headless reproductions of CAM Profile (#35276) and PocketShape (#35275) bounding-box G-code escapes discovered during CNC toolpath validation.",
    tags: ["FreeCAD", "CAM", "G-Code", "CNC"],
  },
];

export const machiningItems: MachiningItem[] = [
  {
    title: "CNC Mill Project (Slot 01)",
    caption: "Placeholder for machined part photos, setup notes, and measured tolerances.",
    tags: ["6061 Aluminum", "3-Axis Mill"],
    image: "",
    alt: "Placeholder frame for CNC milling project",
    isPlaceholder: true,
  },
  {
    title: "Lathe Turning & Tolerancing (Slot 02)",
    caption: "Placeholder for turned components, threading passes, and inspection shots.",
    tags: ["Manual / CNC Lathe", "Inspection"],
    image: "",
    alt: "Placeholder frame for lathe turning project",
    isPlaceholder: true,
  },
  {
    title: "Fixturing & Setup Notes (Slot 03)",
    caption: "Placeholder for workholding setups, CAM toolpaths, and shop process photos.",
    tags: ["Workholding", "CAM"],
    image: "",
    alt: "Placeholder frame for fixturing and setup notes",
    isPlaceholder: true,
  },
];

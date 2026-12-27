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
    linkedin: "https://www.linkedin.com/in/zavdi-az/",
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
      primary: "11",
      label: "upstream UB issues filed",
      secondary: "icu4x, tantivy, rusty_v8, wasm-bindgen & more",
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
];

export const machiningItems: MachiningItem[] = [
  {
    title: "Telescope Finder Scope (Built from Prints)",
    caption:
      "Multi-material precision assembly machined on manual lathe and mill — internal/external threading (UNC 3B, UNF 2A, UNS 2A) across 6061-T6 aluminum (Type II black anodize, bead-blasted & lapped), 932 aluminum bronze, 360 brass, black Delrin, oil-blackened steel, and 0.015\" waterjet stainless.",
    tags: ["Manual Lathe & Mill", "Multi-Material", "UNC 3B / UNF 2A", "Inspection"],
    image: "",
    alt: "Photo slot for machined Telescope Finder Scope assembly",
    isPlaceholder: true,
  },
  {
    title: "Haas CNC, Hand G-Code & NCSIMUL",
    caption:
      "Fusion 360 CAD/CAM setups and hand-authored G-code verified in NCSIMUL, run on Haas CNC mills (NGC & Classic Control) with in-process dimensional inspection.",
    tags: ["Haas NGC / Classic", "Hand G-Code", "NCSIMUL", "Fusion 360"],
    image: "",
    alt: "Photo slot for Haas CNC part and NCSIMUL verification",
    isPlaceholder: true,
  },
  {
    title: "Phone Stand — CAD & Technical Drawings",
    caption:
      "Orthographic and isometric technical drawings for a phone stand engineered around center-of-gravity stability (CAD design study; unmachined).",
    tags: ["Orthographic & Iso", "CAD Design", "Print Authoring"],
    image: "",
    alt: "Photo slot for orthographic and isometric phone stand drawings",
    isPlaceholder: true,
  },
];

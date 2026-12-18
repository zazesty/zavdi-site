export interface SoftwareProject {
  name: string;
  subtitle: string;
  url: string;
  summary: string;
  tags: string[];
  highlights: string[];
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
  title: "Zavdi — Software & Machining",
  domain: "zavdi.net",
  description:
    "Portfolio of Zavdi — self-hosted AI/MCP systems, reproducible Linux infrastructure, and precision machining work.",
  name: "Zavdi",
  headline: "Systems, automation, and precision machining.",
  intro:
    "I build self-hosted AI tooling and reproducible Linux infrastructure, alongside hands-on shop and CNC machining work. Selected repositories and physical builds live here.",
  links: {
    github: "https://github.com/zazesty",
    // Fill these in to show them automatically in the header, hero, and footer.
    linkedin: "",
    email: "",
  },
};

export const softwareProjects: SoftwareProject[] = [
  {
    name: "ad-astra",
    subtitle: "Self-Hosted Multi-Model MCP Server",
    url: "https://github.com/zazesty/ad-astra",
    summary:
      "Production TypeScript/Node Model Context Protocol server exposing 13 tools for concurrent multi-model panels (ask_panel) with classifier-based routing, gateway-to-direct API failover, timeout/salvage resiliency, embeddings-backed shared memory, prediction-market/RSS telemetry, and an automated pre-push live verification gate.",
    tags: ["TypeScript", "Node.js", "MCP", "Multi-Model Routing", "Express"],
    highlights: [
      "Concurrent multi-model orchestration with automatic API failover and salvage handling.",
      "Embeddings-backed shared knowledge base plus live prediction-market and RSS telemetry.",
      "Automated build, unit-test, and live smoke verification gate enforced before push.",
    ],
  },
  {
    name: "astra-config",
    subtitle: "Reproducible Linux Server Runbook & IaC",
    url: "https://github.com/zazesty/astra-config",
    summary:
      "Configuration-as-code backup and idempotent rebuild runbook (setup.sh) for a Debian VPS running the Astra stack—managing systemd services and timers, symlinked configs, automated daily drift detection, and secret-isolated deployment hygiene.",
    tags: ["Debian", "systemd", "Bash", "IaC", "Drift Detection"],
    highlights: [
      "Idempotent full-box rebuild from a clean VPS in roughly 30 minutes.",
      "Daily drift guard checking tracked symlinks, systemd units, and env key parity.",
      "Strict separation of off-repo runtime secrets from versioned configuration.",
    ],
  },
];

// To add a real photo:
// 1. Drop an image file into public/images/machining/
// 2. Set `image: "/images/machining/your-file.jpg"` and remove `isPlaceholder: true`.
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

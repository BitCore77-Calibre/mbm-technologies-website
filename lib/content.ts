import { siteConfig } from "./site-config";

/**
 * How this website describes MBM Technologies' relation to CALIBRE.
 * Default wording, still to be confirmed by the owner: change it here and
 * every page that mentions the relation follows.
 */
export const calibreCredit =
  "CALIBRE is developed by the CALIBRE community; MBM Technologies is a founding engineering contributor.";

/** The first mention of Sentinel in any text must carry this explanation. */
export const sentinelFirstMention =
  "Sentinel (CALIBRE's own post-quantum checking algorithm, built on ML-DSA-65 cryptography)";

export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  status: string;
  summary: string;
  description: string;
  /** Further paragraphs shown after the description on the programme page. */
  story?: string[];
  accent: "blue" | "red" | "green" | "violet" | "gold";
  capabilities: string[];
  principles: string[];
  portalLabel?: string;
  notice?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  /** Show the official CALIBRE logo on the programme page. */
  calibreLogo?: boolean;
  /** Key facts grid on the programme page. */
  facts?: Array<{ label: string; title: string; text: string }>;
  /** Named parts of an ecosystem (names only, no status claims). */
  components?: { title: string; intro: string; items: Array<{ name: string; role: string }> };
  destinations?: Array<{
    label: string;
    href: string;
    access: "public" | "local";
    note: string;
  }>;
};

export type EcosystemPortal = {
  slug: string;
  shortName: string;
  category: string;
  description: string;
  action: string;
  accent: Project["accent"];
  signal: string;
  access: "mbm" | "public" | "local";
  /** Show the official CALIBRE logo next to the title. */
  calibreLogo?: boolean;
  links: Array<{
    label: string;
    href: string;
    access: "internal" | "public" | "local";
  }>;
};

export type ProjectDetail = {
  challenge: string;
  response: string;
  currentWork: string[];
  evidence: string[];
  audience: string[];
};

type PortalLink = EcosystemPortal["links"][number];
type Destination = NonNullable<Project["destinations"]>[number];

/**
 * CALIBRE website buttons: the public address once it is set
 * (VITE_CALIBRE_WEBSITE_URL; the domain will be calibreprotocol.com, private
 * for now), plus the copy running on this computer (127.0.0.1:3900) when
 * VITE_SHOW_LOCAL_PORTALS=true. Never a local link on the public website.
 */
function calibreWebsiteLinks(): PortalLink[] {
  const links: PortalLink[] = [];
  if (siteConfig.calibreWebsiteUrl) links.push({ label: "Visit the CALIBRE website", href: siteConfig.calibreWebsiteUrl, access: "public" });
  if (siteConfig.showLocalPortals) links.push({ label: "CALIBRE website · local", href: siteConfig.localCalibreWebsiteUrl, access: "local" });
  return links;
}

/**
 * MBM DEX exchange buttons. The public address is used once it exists
 * (VITE_CALIBRE_EXCHANGE_URL; later https://dex.calibreprotocol.com);
 * otherwise the local exchange screen (127.0.0.1:3031) appears only when
 * VITE_SHOW_LOCAL_PORTALS=true (your own computer), never on the public website.
 */
function exchangeLinks(): PortalLink[] {
  const links: PortalLink[] = [];
  if (siteConfig.calibreExchangeUrl) links.push({ label: "Open MBM DEX", href: siteConfig.calibreExchangeUrl, access: "public" });
  else if (siteConfig.showLocalPortals) links.push({ label: "Open MBM DEX · local", href: siteConfig.localExchangeUrl, access: "local" });
  if (siteConfig.calibreSwapUrl) links.push({ label: "Open Calibre Swap", href: siteConfig.calibreSwapUrl, access: "public" });
  return links;
}

function toDestinations(links: PortalLink[], publicNote: string): Destination[] {
  return links.map((link): Destination => ({
    label: link.label,
    href: link.href,
    access: link.access === "public" ? "public" : "local",
    note: link.access === "public" ? publicNote : "Development service on this computer only",
  }));
}

function strongestAccess(links: PortalLink[]): EcosystemPortal["access"] {
  if (links.some(link => link.access === "public")) return "public";
  if (links.some(link => link.access === "local")) return "local";
  return "mbm";
}

const calibreNetworkLinks: PortalLink[] = [
  ...calibreWebsiteLinks(),
  { label: "Programme overview", href: "/projects/calibre-blockchain", access: "internal" },
];

const calibreExchangeLinks: PortalLink[] = [
  ...exchangeLinks(),
  { label: "Programme overview", href: "/projects/calibre-exchange", access: "internal" },
];

export const ecosystemPortals: EcosystemPortal[] = [
  {
    slug: "calibre-blockchain",
    shortName: "CALIBRE Network",
    category: "POST-QUANTUM LAYER 1",
    description: `A decentralized, permissionless post-quantum Layer 1 blockchain: NIST-standardised ML-DSA cryptography, Quarion Doric consensus, Post-Quantum Checkpoint finality, a native UTXO transaction model and its own coin, CALIBRE Liracoin (CLX). ${calibreCredit}`,
    action: "Explore CALIBRE",
    accent: "gold",
    signal: "SIGN · CHECKPOINT · ENDURE",
    access: strongestAccess(calibreNetworkLinks),
    calibreLogo: true,
    links: calibreNetworkLinks,
  },
  {
    slug: "calibre-tests",
    shortName: "Calibre Tests",
    category: "DISTRIBUTED SYSTEMS LAB",
    description: "Open the dedicated record of Calibre protocol experiments: each test names its hypothesis, threat model, environment and expected result, and keeps the evidence package that shows what actually happened.",
    action: "Explore Calibre Tests",
    accent: "blue",
    signal: "TEST · VERIFY · PUBLISH",
    access: "mbm",
    links: [{ label: "Explore Calibre Tests", href: "/projects/calibre-tests", access: "internal" }],
  },
  {
    slug: "calibre-exchange",
    shortName: "Calibre Exchange",
    category: "NON-CUSTODIAL EXCHANGE",
    description: "Enter the exchange programme: transparent multichain routing, comparable quotes with clear expiry and fees, and execution that stays under the user's control from start to finish.",
    action: "Visit Calibre Exchange",
    accent: "red",
    signal: "ROUTE · CONTROL · VERIFY",
    access: strongestAccess(calibreExchangeLinks),
    links: calibreExchangeLinks,
  },
  {
    slug: "cyprus-blockchain-association",
    shortName: "Cyprus Blockchain Association",
    category: "EDUCATION & ECOSYSTEM",
    description: "Visit the independent Cyprus Blockchain Association for education, ecosystem activity, professional participation and industry collaboration in Cyprus.",
    action: "Visit the public website",
    accent: "green",
    signal: "EDUCATE · CONNECT · ADVANCE",
    access: "public",
    links: [
      { label: "Visit Association website", href: "https://cyprusblockchainassociation.com.cy/", access: "public" },
      { label: "Association overview", href: "/projects/cyprus-blockchain-association", access: "internal" },
    ],
  },
  {
    slug: "calibre-quantum-ai-trading-lab",
    shortName: "Calibre Quantum AI Trading Lab",
    category: "MARKET INTELLIGENCE R&D",
    description: "Explore controlled research into quantum-inspired optimization and artificial intelligence for market analysis, measured against simple baselines and kept under human authority.",
    action: "Enter the research lab",
    accent: "violet",
    signal: "MODEL · TEST · CONTROL",
    access: "mbm",
    links: [{ label: "Enter the research lab", href: "/projects/calibre-quantum-ai-trading-lab", access: "internal" }],
  },
];

export const capabilities = [
  {
    number: "01",
    title: "Cybersecurity Engineering",
    summary:
      "Security architecture, threat detection, adversarial testing and resilient systems engineered into the platform from day one.",
    description:
      "We design security into the architecture: trust boundaries, identity and key handling, monitoring and response paths are defined before code is written. Systems are then attacked the way a real adversary would approach them, in controlled environments such as the Calibre Cybersecurity Test Lab, and every finding is tracked to a fix and a retest.",
    points: ["Security architecture and zero-trust design", "Detection engineering and security operations", "Adversarial testing and incident readiness", "Smart-contract and protocol security reviews"],
    tags: ["Zero trust", "Security operations", "Threat intelligence"],
    accent: "blue",
  },
  {
    number: "02",
    title: "Blockchain Protocols",
    summary:
      "Protocol research and engineering across consensus, transaction models, interoperability, wallets and distributed infrastructure.",
    description:
      "We work at the protocol layer, where design mistakes are the hardest to undo: consensus and finality, transaction validation, UTXO and account models, wallets and node services. Our protocol work includes engineering for CALIBRE, a decentralized, permissionless post-quantum Layer 1 blockchain.",
    points: ["Protocol, consensus and finality architecture", "Transaction models, wallets and node services", "Cross-chain and interoperability systems", "Protocol specifications and threat models"],
    tags: ["Consensus", "UTXO models", "Cross-chain"],
    accent: "red",
  },
  {
    number: "03",
    title: "Artificial Intelligence",
    summary:
      "Purpose-built AI agents, decision systems and automation designed for explainability, control and operational reliability.",
    description:
      "We build AI agents and decision systems that can show what they did and why, with permissions, evaluation and human override designed in from the start. The work ranges from local agents and model evaluation to perception and robotics in the Calibre Artificial Intelligence Test Lab.",
    points: ["Agentic workflow systems", "Decision support and operational automation", "Model evaluation and guardrails", "Blockchain and security intelligence"],
    tags: ["AI agents", "Model evaluation", "Automation"],
    accent: "violet",
  },
  {
    number: "04",
    title: "DeFi Infrastructure",
    summary:
      "Non-custodial exchange infrastructure, liquidity intelligence, route discovery and transparent execution systems.",
    description:
      "Non-custodial exchange engineering from quote to settlement: quotes normalised across chains, routes scored on cost, expiry and provider health, transactions prepared for the user to sign, and results reconciled afterwards. Users keep control of their assets and can see why a route was chosen.",
    points: ["Non-custodial exchange architecture", "DEX, bridge, solver and intent integration", "Liquidity and route intelligence", "Execution evidence and reconciliation"],
    tags: ["DEX infrastructure", "Liquidity routing", "Non-custodial"],
    accent: "green",
  },
  {
    number: "05",
    title: "Cryptography & PQC",
    summary:
      "Applied cryptography and post-quantum readiness for long-lived systems, identities and digital value networks.",
    description:
      "Applied cryptography for systems that must stay secure for decades: key and identity architecture, NIST-standardised post-quantum algorithms such as ML-DSA, hybrid designs and migration plans that avoid a single risky switch-over when quantum computers become a practical threat.",
    points: ["Key and identity architecture", "NIST post-quantum algorithms (ML-DSA) in practice", "Post-quantum readiness assessment", "Migration and cryptographic agility planning"],
    tags: ["Applied cryptography", "ML-DSA", "Key architecture"],
    accent: "gold",
  },
  {
    number: "06",
    title: "Cryptoeconomics & Web3",
    summary:
      "Mechanism design, token systems, decentralized governance and incentive models grounded in measurable system behaviour.",
    description:
      "Incentives decide how a decentralized system behaves under pressure. We model fees, staking, treasury and governance mechanisms, then stress them with adversarial and economic attack scenarios, so weaknesses are found in a model rather than in a live network.",
    points: ["Mechanism and incentive design", "Fee, staking and treasury systems", "Decentralized governance architecture", "Economic attack and stress modelling"],
    tags: ["Mechanism design", "Governance", "Economic security"],
    accent: "blue",
  },
] as const;

export const projects: Project[] = [
  {
    slug: "calibre-blockchain",
    name: "CALIBRE Post-Quantum Blockchain",
    eyebrow: "POST-QUANTUM LAYER 1",
    status: "Test network phase",
    summary:
      "A decentralized, permissionless Layer 1 blockchain built for the post-quantum era, with NIST-standardised ML-DSA cryptography, Quarion Doric consensus and Post-Quantum Checkpoint finality.",
    description:
      `CALIBRE is a decentralized, permissionless post-quantum Layer 1 blockchain. Its cryptography is NIST-standardised (ML-DSA). The part CALIBRE created itself is ${sentinelFirstMention}, which checks the Post-Quantum Checkpoints that give the chain its finality under Quarion Doric consensus.`,
    story: [
      "Value moves in a native UTXO transaction model, and the network's coin is CALIBRE Liracoin (CLX). Addresses start with clx1q on the main network and tclx1q on test networks. Wallets offer two signature choices: post-quantum, or a faster elliptic-curve option with migration to post-quantum if quantum computers arrive. Privacy options for private payments are in development.",
      calibreCredit,
    ],
    accent: "gold",
    capabilities: [
      "Quarion Doric consensus with Post-Quantum Checkpoint finality",
      "NIST-standardised ML-DSA post-quantum cryptography",
      "Native UTXO transaction model and CALIBRE Liracoin (CLX)",
      "Sentinel post-quantum checking of checkpoints",
      "Post-quantum or faster elliptic-curve wallet signatures",
      "Privacy options in development",
    ],
    principles: ["Post-quantum by design", "Decentralized and permissionless", "Test before trust", "Community developed"],
    portalLabel: "Explore CALIBRE",
    notice: "CALIBRE is in a test phase. Test-network tokens have no monetary value and cannot be bought or sold. Nothing on this website is an offer of crypto-assets, a prospectus or investment advice.",
    calibreLogo: true,
    facts: [
      { label: "CONSENSUS", title: "Quarion Doric", text: "CALIBRE's consensus protocol, through which a decentralized, permissionless network of validators agrees on one shared history." },
      { label: "FINALITY", title: "Post-Quantum Checkpoint", text: "Finality is recorded in Post-Quantum Checkpoints: checkpoints signed with post-quantum cryptography that confirm the chain's history." },
      { label: "CALIBRE'S OWN ALGORITHM", title: "Sentinel", text: "CALIBRE's own post-quantum checking algorithm, built on ML-DSA-65 cryptography. Sentinel checks the Post-Quantum Checkpoints." },
      { label: "SIGNATURES", title: "Two signature choices", text: "Wallets offer a post-quantum signature, or a faster elliptic-curve option with migration to post-quantum if quantum computers arrive. The post-quantum cryptography is NIST-standardised ML-DSA." },
      { label: "TRANSACTION MODEL", title: "Native UTXO", text: "CALIBRE uses a native UTXO (unspent transaction output) model: each transaction spends existing UTXOs and creates new ones. Privacy options for private payments are in development." },
      { label: "COIN AND ADDRESSES", title: "CALIBRE Liracoin (CLX)", text: "The network's own coin. Main-network addresses start with clx1q; test-network addresses start with tclx1q." },
    ],
    components: {
      title: "The CALIBRE ecosystem",
      intro: "Around the chain, the CALIBRE community is building a family of applications:",
      items: [
        { name: "CALIBRE Wallet", role: "Wallet" },
        { name: "MBM DEX", role: "Exchange" },
        { name: "Explorer", role: "Block explorer" },
        { name: "CALIBRE Stake", role: "Staking" },
        { name: "Nebula", role: "Token launchpad" },
        { name: "CALIBRE Terminal", role: "Trading charts" },
        { name: "QORDEX", role: "Indexer" },
        { name: "METHUSELAH", role: "Archive" },
        { name: "CALIBRE Governance", role: "Governance" },
        { name: "CALIBRE Academy", role: "Education" },
      ],
    },
    destinations: (() => {
      const links = calibreWebsiteLinks();
      return links.length ? toDestinations(links, "Official CALIBRE network website") : undefined;
    })(),
  },
  {
    slug: "calibre-exchange",
    name: "Calibre Exchange",
    eyebrow: "MULTICHAIN LIQUIDITY",
    status: "Active development",
    summary:
      "Intelligent non-custodial multichain exchange infrastructure built around transparent routing, user control and verifiable execution.",
    description:
      "Calibre Exchange is an intelligent routing and execution platform for digital-asset journeys across chains. It is designed to compare usable routes across decentralized liquidity sources while preserving non-custodial control and clear execution evidence.",
    accent: "red",
    capabilities: [
      "Cross-chain route intelligence",
      "DEX, bridge and solver aggregation",
      "Quote evidence and expiry control",
      "Non-custodial transaction workflows",
    ],
    principles: ["User control", "Transparent routes", "Measured reliability"],
    portalLabel: "Visit Calibre Exchange",
    destinations: toDestinations(exchangeLinks(), "Public MBM DEX exchange"),
  },
  {
    slug: "nucleus-protocol",
    name: "Nucleus Protocol",
    eyebrow: "PROTOCOL R&D",
    status: "Research & development",
    summary:
      "A security-first blockchain protocol research programme exploring resilient consensus, verifiable monetary systems and future-ready cryptography.",
    description:
      "Nucleus is MBM Technologies’ protocol laboratory: a disciplined environment for specifying, modelling and testing distributed-system foundations before production claims are made. Its work combines adversarial threat modelling, cryptoeconomic analysis and cryptographic design.",
    accent: "blue",
    capabilities: [
      "Consensus and finality research",
      "Adversarial protocol modelling",
      "Cryptographic monetary transparency",
      "Post-quantum transition research",
    ],
    principles: ["Specify first", "Model adversaries", "Verify assumptions"],
  },
  {
    slug: "calibre-tests",
    name: "Calibre Distributed Systems Test Lab",
    eyebrow: "PROTOCOL EVIDENCE",
    status: "Active experimental programme",
    summary:
      "The dedicated Calibre Tests portal for distributed protocol experiments, adversarial scenarios, reproducible evidence and verified milestones.",
    description:
      "The Calibre Distributed Systems Test Lab turns protocol ideas into named, repeatable experiments. Each test defines the hypothesis, threat model, environment, expected result and evidence package so that research progress can be inspected instead of merely claimed. The programme includes distributed-validator tests and the newer blockless, ledgerless transition-authority experiments.",
    accent: "blue",
    capabilities: [
      "Distributed validator experiments",
      "Blockless and ledgerless protocol tests",
      "Wallet-clone and double-spend adversarial tests",
      "Reproducible evidence and result certification",
    ],
    principles: ["Name every hypothesis", "Preserve evidence", "Publish limitations"],
    portalLabel: "Explore Calibre Tests",
    notice: "Experimental results describe bounded test conditions. They are research evidence, not a claim that the full protocol is production-ready.",
    image: "/labs/calibre-distributed-systems-test-lab.webp",
    imageAlt: "Engineers testing connected servers, network equipment and distributed-system telemetry in the Calibre laboratory.",
    imageCaption: "DISTRIBUTED-SYSTEMS EXPERIMENT ENVIRONMENT · VALIDATOR, NETWORK AND HARDWARE TESTING",
  },
  {
    slug: "cyprus-blockchain-association",
    name: "Cyprus Blockchain Association",
    eyebrow: "EDUCATION & ECOSYSTEM",
    status: "Independent ecosystem organization",
    summary:
      "A direct gateway to the independent Cyprus Blockchain Association for education, professional collaboration and responsible ecosystem development.",
    description:
      "The Cyprus Blockchain Association brings together professionals, researchers, institutions and people interested in blockchain technology in Cyprus. MBM Technologies provides this gateway as part of its wider ecosystem map; the association remains an independent organization with its own public website and activities.",
    accent: "green",
    capabilities: [
      "Blockchain and digital-asset education",
      "Research and publication programmes",
      "Professional and academic dialogue",
      "Cyprus ecosystem visibility",
    ],
    principles: ["Educate clearly", "Encourage responsibility", "Connect disciplines"],
    portalLabel: "Discover the association",
    destinations: [
      { label: "Visit Cyprus Blockchain Association", href: "https://cyprusblockchainassociation.com.cy/", access: "public", note: "Independent public website" },
    ],
  },
  {
    slug: "calibre-quantum-ai-trading-lab",
    name: "Calibre Quantum AI Trading Lab",
    eyebrow: "MARKET INTELLIGENCE R&D",
    status: "Research prototype",
    summary:
      "A controlled research programme combining artificial intelligence, quantum-inspired optimization and evidence-led market decision support.",
    description:
      "The Calibre Quantum AI Trading Lab investigates whether advanced optimization and artificial intelligence can improve market analysis, scenario ranking and risk-aware decision support. Research begins in simulation and shadow mode, measures performance against simple baselines and preserves human authority over every real-world action.",
    accent: "violet",
    capabilities: [
      "Quantum-inspired optimization research",
      "Artificial intelligence market models",
      "Backtesting, shadow mode and evaluation",
      "Risk limits and human-controlled execution",
    ],
    principles: ["No guaranteed returns", "Evidence before deployment", "Human authority"],
    portalLabel: "Enter the research lab",
    notice: "This is a research and engineering programme, not investment advice, a performance guarantee or a claim of demonstrated quantum advantage.",
  },
  {
    slug: "central-exchange-studio",
    name: "Central Exchange Studio",
    eyebrow: "WHITE-LABEL SYSTEMS",
    status: "Platform development",
    summary:
      "A governed design and configuration system for launching differentiated exchange experiences from reusable, controlled infrastructure.",
    description:
      "Central Exchange Studio brings branding, interface configuration, exchange modules and governed releases into one controlled workflow. The goal is to accelerate high-quality white-label delivery without sacrificing architecture, auditability or operational boundaries.",
    accent: "violet",
    capabilities: [
      "Exchange-specific templates",
      "Brand and experience controls",
      "Reusable wallet and quote modules",
      "Governed configuration releases",
    ],
    principles: ["Modular by design", "Governed releases", "One source of truth"],
  },
  {
    slug: "calibre-cybersecurity-test-lab",
    name: "Calibre Cybersecurity Test Lab",
    eyebrow: "CYBER RANGE & FORENSICS",
    status: "Security research programme",
    summary:
      "A controlled cyber range and digital-forensics environment for attack simulation, defensive monitoring, evidence examination and infrastructure-security testing.",
    description:
      "The Calibre Cybersecurity Test Lab combines a segmented cyber range, defensive monitoring environment, authorized red-team exercises and a dedicated digital-forensics station. It is designed to test how systems behave during realistic incidents while preserving evidence, separating research networks from production systems and measuring whether containment controls actually work.",
    accent: "green",
    capabilities: [
      "Controlled red-team and blue-team exercises",
      "Threat detection and incident containment",
      "Digital-forensics and evidence preservation",
      "Industrial-control security simulation",
    ],
    principles: ["Isolated test boundaries", "Authorized research", "Evidence before action"],
    notice: "All offensive-security activity is confined to authorized laboratory targets and controlled test networks.",
    image: "/labs/calibre-cybersecurity-test-lab.webp",
    imageAlt: "Cybersecurity professionals conducting a controlled incident-response exercise with a cyber range, server racks and digital-forensics equipment.",
    imageCaption: "CONTROLLED CYBER RANGE · DEFENSIVE OPERATIONS, FORENSICS AND INDUSTRIAL-CONTROL SECURITY",
  },
  {
    slug: "calibre-artificial-intelligence-test-lab",
    name: "Calibre Artificial Intelligence Test Lab",
    eyebrow: "AI & HUMANOID ROBOTICS",
    status: "Applied research",
    summary:
      "An applied artificial-intelligence and robotics laboratory for perception, learning, human-machine interaction and controlled autonomous-system testing.",
    description:
      "The Calibre Artificial Intelligence Test Lab connects software intelligence with physical machines. Its programme includes computer vision, sensor fusion, humanoid robotics, cognitive interaction, model evaluation and secure automation. Prototypes remain instrumented and supervised so researchers can measure what the system perceived, why it acted and where human authority must remain.",
    accent: "gold",
    capabilities: [
      "Computer vision and multimodal perception",
      "Humanoid robotics and actuator testing",
      "Artificial-intelligence model evaluation",
      "Human-controlled autonomous systems",
    ],
    principles: ["Measured intelligence", "Human authority", "Safe physical testing"],
    notice: "The laboratory image represents the intended Calibre research environment and programme direction; it is not a claim that every depicted physical system is already operational.",
    image: "/labs/calibre-artificial-intelligence-test-lab.webp",
    imageAlt: "Engineers calibrating an unfinished humanoid robot and a separate wired robotic head in the Calibre artificial-intelligence laboratory.",
    imageCaption: "AI AND HUMANOID ROBOTICS ENVIRONMENT · PERCEPTION, ACTUATION AND COGNITIVE-SYSTEM TESTING",
  },
];

export const projectDetails: Record<string, ProjectDetail> = {
  "calibre-blockchain": {
    challenge: "Most blockchains in use today rely on elliptic-curve signatures that a large enough quantum computer could break. Keys and history published on a ledger may need to stay safe for decades, so moving a running network to new cryptography later is risky and disruptive.",
    response: "CALIBRE builds post-quantum security into the base layer: NIST-standardised ML-DSA cryptography, Post-Quantum Checkpoints for finality and Sentinel to check them. Wallet holders choose between a post-quantum signature and a faster elliptic-curve option that can migrate to post-quantum if quantum computers arrive. The network is attacked and measured on test networks before it is trusted.",
    currentWork: ["Test networks running Quarion Doric consensus and Post-Quantum Checkpoints", "CALIBRE Wallet with post-quantum and elliptic-curve signature choices", "Explorer, QORDEX indexer and METHUSELAH archive for reading the chain", "Privacy options for private payments"],
    evidence: ["Attack-campaign reports with clear pass and fail results", "Chained audit logs of network operations", "Versioned releases with published checksums", "Documented known limitations for each release"],
    audience: ["Exchanges and wallet providers", "Validator operators", "Builders and token projects", "Post-quantum cryptography researchers"],
  },
  "nucleus-protocol": {
    challenge: "Distributed systems often combine consensus, accounts, assets, governance and cryptography before their trust assumptions are stated clearly. That makes weaknesses expensive to discover later.",
    response: "Nucleus begins with specifications, explicit state transitions and adversarial models. Protocol behaviour is separated into components that can be reasoned about, implemented and tested before broader production claims are made.",
    currentWork: ["Object and policy-account architecture", "Deterministic execution and effect modelling", "Hybrid classical and post-quantum signature design", "Wallet, node and test-network specifications"],
    evidence: ["Versioned protocol specifications", "Executable test cases and reference implementations", "Threat models and trust-boundary records", "Reproducible test-network evidence"],
    audience: ["Protocol researchers", "Distributed-systems engineers", "Wallet and infrastructure developers"],
  },
  "calibre-exchange": {
    challenge: "A cross-chain swap can depend on several independent networks, liquidity venues, bridges and solvers. A visually attractive quote is not enough; users need to understand route quality, expiry, fees and execution risk.",
    response: "Calibre Exchange is designed around non-custodial control, synchronized quote comparison and explicit route evidence. Providers remain modular so unhealthy or unsuitable routes can be excluded without rebuilding the exchange.",
    currentWork: ["Multichain quote normalization", "Route scoring and provider-health signals", "Wallet and transaction preparation flows", "Fee, expiry and execution-evidence controls"],
    evidence: ["Comparable quote snapshots", "Route decision and provider records", "Transaction simulation and expiry checks", "Post-execution reconciliation results"],
    audience: ["Digital-asset users", "Wallet and exchange operators", "Liquidity and infrastructure partners"],
  },
  "calibre-tests": {
    challenge: "New monetary and distributed-system claims are easy to describe but difficult to prove. Calibre needs experiments that isolate one claim at a time, reproduce failure conditions and preserve the resulting evidence.",
    response: "Every Calibre test receives a defined hypothesis, threat model, environment, expected boundary and evidence package. The programme separates validator-based experiments from the newer blockless and ledgerless transition-authority research.",
    currentWork: ["Transition-authority unicity", "Hardware-bound write-once authorization", "Rollback and state-recreation resistance", "Distributed validator and network-boundary experiments"],
    evidence: ["Named and versioned test protocols", "Terminal transcripts and machine-readable results", "Cryptographic checksums and sealed archives", "Clear PASS, FAIL and expected-failure interpretation"],
    audience: ["Cryptography researchers", "Protocol engineers", "Independent technical reviewers"],
  },
  "cyprus-blockchain-association": {
    challenge: "Blockchain discussion is often divided between highly technical research, commercial promotion and public misunderstanding. Cyprus benefits from a professional bridge between education, responsible innovation and industry participation.",
    response: "MBM Technologies links visitors directly to the independent Cyprus Blockchain Association and presents its place in the national ecosystem without implying ownership or operational control.",
    currentWork: ["Direct public-website access", "Education and ecosystem visibility", "Professional participation pathways", "Clear separation of organizational ownership"],
    evidence: ["Independent public organization website", "Published association information", "Visible external-link disclosure", "Accurate organizational status"],
    audience: ["Students and educators", "Researchers and professionals", "Cyprus organizations and public stakeholders"],
  },
  "calibre-quantum-ai-trading-lab": {
    challenge: "Market models can look impressive in hindsight while failing under live uncertainty, costs and regime changes. Advanced optimization creates value only when it outperforms transparent baselines under controlled evaluation.",
    response: "The lab begins with data quality, backtesting discipline and shadow operation. Quantum-inspired methods and artificial intelligence models are compared with simpler benchmarks while risk limits and human approval remain outside model control.",
    currentWork: ["Bitcoin, Ether, Solana and foreign-exchange horizons", "Feature, regime and uncertainty modelling", "Walk-forward backtesting and shadow evaluation", "Risk limits and decision-evidence interfaces"],
    evidence: ["Timestamped out-of-sample forecasts", "Benchmark and cost-adjusted comparisons", "Model cards and data-lineage records", "Drawdown, error and regime-failure analysis"],
    audience: ["Quantitative researchers", "Risk and market analysts", "Controlled trading-system engineers"],
  },
  "central-exchange-studio": {
    challenge: "White-label platforms often become disconnected copies with inconsistent security, branding and releases. Fast customization can create long-term operational risk.",
    response: "Central Exchange Studio treats variation as governed configuration. Shared exchange modules, design tokens and controlled releases create differentiated experiences while preserving a reviewable technical core.",
    currentWork: ["Component and token registries", "Exchange-specific configuration controls", "Reusable wallet and quote modules", "Approval and release workflows"],
    evidence: ["Versioned configuration manifests", "Component ownership and change history", "Release-validation reports", "Environment and dependency inventories"],
    audience: ["Exchange product teams", "Brand and design operators", "Governed platform administrators"],
  },
  "calibre-cybersecurity-test-lab": {
    challenge: "Security controls cannot be trusted only because they are configured. Teams need controlled environments where attacks, detection, containment and forensic procedures can be exercised without exposing production systems.",
    response: "The Calibre Cybersecurity Test Lab combines segmented cyber ranges, defensive monitoring, authorized adversarial testing and digital-forensics workflows. Cyber-physical scenarios extend testing beyond ordinary web and office systems.",
    currentWork: ["Attack-and-defence exercise design", "Detection and containment engineering", "Digital-forensics evidence workflows", "Industrial-control security simulation"],
    evidence: ["Exercise plans and authorization boundaries", "Detection coverage and response timelines", "Forensic chain-of-custody records", "Remediation and retest reports"],
    audience: ["Security engineering teams", "Incident responders and forensic analysts", "Critical-infrastructure researchers"],
  },
  "calibre-artificial-intelligence-test-lab": {
    challenge: "Artificial intelligence becomes harder to evaluate when perception, physical movement and human interaction are combined. A successful demonstration may still hide unsafe failure modes or weak reasoning evidence.",
    response: "The Calibre Artificial Intelligence Test Lab instruments the complete path from sensor input to model decision and physical action. Robots and agents remain supervised while perception, latency, uncertainty and override behaviour are measured.",
    currentWork: ["Computer vision and facial-expression perception", "Multimodal sensor fusion", "Humanoid head and actuator control", "Local artificial-intelligence agents and evaluation"],
    evidence: ["Sensor and model evaluation datasets", "Decision traces and uncertainty records", "Safety-stop and human-override tests", "Repeatable physical calibration results"],
    audience: ["Artificial-intelligence engineers", "Robotics and control researchers", "Human-machine interaction specialists"],
  },
};

export const roles = [
  {
    title: "Senior Blockchain Protocol Engineer",
    team: "CALIBRE Network",
    focus: "Consensus, transaction validation and node software for post-quantum Layer 1 networks, from specification to tested release.",
    location: "Remote · Global",
    type: "Talent network",
    skills: ["Distributed systems", "Rust / Go", "Consensus"],
  },
  {
    title: "Protocol Security Engineer",
    team: "CALIBRE & Cybersecurity",
    focus: "Adversarial testing, threat modelling and review of protocol and wallet code, with every result kept as reproducible evidence.",
    location: "Remote · Global",
    type: "Talent network",
    skills: ["Rust", "Formal methods", "Adversarial testing"],
  },
  {
    title: "AI Systems Engineer",
    team: "Calibre Artificial Intelligence Test Lab",
    focus: "Agents, evaluation pipelines and guardrails for AI systems that must explain their decisions and stay under human control.",
    location: "Remote · Global",
    type: "Talent network",
    skills: ["Python", "Agents", "Evaluation"],
  },
  {
    title: "DeFi / Routing Engineer",
    team: "Calibre Exchange",
    focus: "Multichain quote normalisation, route scoring and non-custodial transaction flows for exchange infrastructure.",
    location: "Remote · Global",
    type: "Talent network",
    skills: ["TypeScript", "DEX APIs", "Cross-chain systems"],
  },
  {
    title: "Security Operations Engineer",
    team: "Calibre Cybersecurity Test Lab",
    focus: "Detection engineering, monitoring and incident-response exercises in a segmented cyber range with forensic evidence handling.",
    location: "Cyprus / Remote",
    type: "Talent network",
    skills: ["SIEM", "Detection engineering", "Incident response"],
  },
  {
    title: "Product Designer — Complex Systems",
    team: "Product Engineering",
    focus: "Interfaces that make complex systems understandable: wallets, explorers, dashboards and evidence views that people can trust.",
    location: "Remote · Global",
    type: "Talent network",
    skills: ["Design systems", "Data UX", "Prototyping"],
  },
];

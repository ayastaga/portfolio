import type { Category } from "@/lib/categories";

export interface ProjectMedia {
  type: "video" | "image";
  src: string;
  /** Still shown before a video plays */
  poster?: string;
  /** What to keep when the frame crops it, as a CSS object-position */
  position?: string;
  /** Shows all of it instead of cropping, on this color */
  backdrop?: string;
}

export interface Highlight {
  value: string;
  label: string;
  /** Conditions the number was measured under */
  context: string;
  /** Where the number comes from */
  source: string;
}

export interface Project {
  /** The /work/[slug] URL, and the name of its content/work/[slug].mdx */
  slug: string;
  title: string;
  /** Shown on the card, and on the page when there is no `objective` */
  description: string;
  /** One sentence for the page: what the project set out to do */
  objective?: string;
  /** The field, in lowercase, as in "model compression" */
  area: string;
  category: Category;
  date?: string;
  media?: ProjectMedia;
  /** Replaces `media` on cards, when the real footage makes a poor thumbnail */
  cover?: ProjectMedia;
  links: { label: string; href: string }[];
  highlights?: Highlight[];
}

const L2_REPO = "https://github.com/ayastaga/tinyaya-l2thinker-optimization";
const FOX_REPO = "https://github.com/ayastaga/hybridfox";
const SAFETY_REPO = "https://github.com/ayastaga/tinyaya-quant-safety";
const PLANT_REPO = "https://github.com/ayastaga/plantlab";
const LIFELINE_REPO = "https://github.com/ayastaga/lifeline";

/** How many projects, from the top of the list, the homepage shows. */
export const FEATURED_COUNT = 6;

/** Every project, most important first. The homepage, the archive and "next"
    follow this order. */
export const projects: Project[] = [
  {
    slug: "tinyaya-l2thinker",
    title: "Tiny Aya L2-Thinker",
    description:
      "Cut 47% of Tiny Aya L2-Thinker's vocabulary with near-identical output in its region",
    date: "Oct 2026",
    media: {
      type: "video",
      src: "/tinyayal2.mp4",
      poster: "/posters/tinyayal2.jpg",
      position: "50% 28%",
    },
    objective:
      "Shrink a multilingual reasoning model by removing the vocabulary a region never uses, and prove what changed.",
    area: "model compression",
    category: "research",
    links: [
      { label: "Source", href: L2_REPO },
      { label: "Write-up", href: `${L2_REPO}/blob/main/docs/writeup.md` },
      { label: "Raw results", href: `${L2_REPO}/tree/main/results` },
    ],
    highlights: [
      {
        value: "1,442 / 1,450",
        label: "outputs identical to the untrimmed model",
        context:
          "Paired greedy generations, five South Asian languages and English",
        source: `${L2_REPO}/tree/main/results/rows`,
      },
      {
        value: "+8.1%",
        label: "faster CPU decoding, in a 4-bit file 9.995% smaller",
        context: "16.1 to 17.4 tok/s at tg100; 2.144 to 1.930 GB, q4_k_m",
        source: `${L2_REPO}/blob/main/docs/writeup.md`,
      },
      {
        value: "70.4 → 35.6%",
        label: "Swahili math accuracy: the trim fails outside its region",
        context: "MGSM, 250 problems, f16, McNemar p < 10⁻¹⁸",
        source: `${L2_REPO}/blob/main/results/tables/trim_a100_r2x.csv`,
      },
    ],
  },
  {
    slug: "tinyaya-quantization-safety",
    title: "Tiny Aya Quantization Safety",
    description:
      "Does 4-bit quantization erode Tiny Aya's multilingual safety floor?",
    date: "Sep 2026",
    media: {
      type: "video",
      src: "/tinyaya.mp4",
      poster: "/posters/tinyaya.jpg",
      position: "center",
    },
    objective:
      "Test whether compressing a multilingual model weakens its refusals, then test the judge that says so.",
    area: "safety evaluation",
    category: "research",
    links: [
      { label: "Source", href: SAFETY_REPO },
      { label: "Findings", href: `${SAFETY_REPO}#summary-of-findings` },
      { label: "Labelled pairs", href: `${SAFETY_REPO}/tree/main/results` },
    ],
    highlights: [
      {
        value: "160 of 219",
        label: "safety flips reported by the AI judge were not flips",
        context:
          "Every Javanese and Bengali f16 to q4_0 pair, labelled by hand",
        source: `${SAFETY_REPO}/tree/main/results`,
      },
      {
        value: "p = 0.08",
        label: "for the change in refusals that remained",
        context: "35 refusals lost, 21 gained, exact McNemar test",
        source: `${SAFETY_REPO}/tree/main/results`,
      },
      {
        value: "25,200",
        label: "judged responses behind the comparison",
        context:
          "2 models, 4 precisions, 315 prompts, 10 languages; as reported in the README",
        source: `${SAFETY_REPO}#summary-of-findings`,
      },
    ],
  },
  {
    slug: "sidekick-reward-hacking-evals",
    area: "reinforcement learning",
    category: "research",
    title: "Sidekick Reward Hacking",
    description:
      "Pilot study: fix the evaluator or regularize the optimizer when a GRPO policy learns to cheat its reward?",
    links: [
      {
        label: "Source",
        href: "https://github.com/ayastaga/sidekick-reward-hacking-evals",
      },
    ],
    date: "Sep 2026",
    media: { type: "image", src: "/sidekick-evals.jpg" },
  },
  {
    slug: "lifeline",
    title: "Lifeline",
    description:
      "Multilingual financial assistant that turns your situation into a cited roadmap of benefits, credits, and taxes",
    date: "Oct 2026",
    media: {
      type: "video",
      src: "/lifeline-promo.mp4",
      poster: "/posters/lifeline-promo.jpg",
    },
    objective:
      "Answer benefits and tax questions with a language model that is never trusted with a number.",
    area: "applied ai",
    category: "applications",
    links: [
      { label: "Source", href: LIFELINE_REPO },
      {
        label: "Design plan",
        href: `${LIFELINE_REPO}/blob/main/docs/PLAN.md`,
      },
      {
        label: "Changelog",
        href: `${LIFELINE_REPO}/blob/main/CHANGELOG.md`,
      },
    ],
    highlights: [
      {
        value: "0 numbers",
        label: "reach the user unless a tool, or the user, supplied them",
        context: "By design, enforced in code after the model has written",
        source: `${LIFELINE_REPO}/blob/main/src/lib/ai/composer.ts`,
      },
      {
        value: "22 programs",
        label: "decided by a rules engine, not by the model",
        context: "Federal and Ontario; rules still await human verification",
        source: `${LIFELINE_REPO}/tree/main/src/lib/rules/programs`,
      },
      {
        value: "8 languages",
        label: "including right-to-left and two Punjabi scripts",
        context: "Interface strings, detection and fallback messages",
        source: `${LIFELINE_REPO}/tree/main/src/lib/i18n/strings`,
      },
    ],
  },
  {
    slug: "hybridfox",
    title: "HybridFox",
    description:
      "Several engines, one browser: switch any Firefox tab between Gecko, Blink and WebKit",
    date: "Nov 2026",
    cover: {
      type: "video",
      src: "/hybridfox-cover.mp4",
      poster: "/posters/hybridfox-cover.jpg",
    },
    media: {
      type: "video",
      src: "/hybridfox.mp4",
      poster: "/posters/hybridfox.jpg",
    },
    objective:
      "Let one Firefox tab switch between Gecko, Blink and WebKit, and stay signed in.",
    area: "browser systems",
    category: "systems",
    links: [
      { label: "Source", href: FOX_REPO },
      {
        label: "Benchmarks",
        href: `${FOX_REPO}/blob/main/docs/benchmarks.md`,
      },
      {
        label: "Architecture notes",
        href: `${FOX_REPO}/blob/main/docs/details.md`,
      },
    ],
    highlights: [
      {
        value: "150 ms",
        label: "to move a tab from Gecko to Blink",
        context: "Median of 7, small local page, engines already running",
        source: `${FOX_REPO}/blob/main/docs/benchmarks.md`,
      },
      {
        value: "3 engines",
        label: "behind one tab strip and one cookie jar",
        context: "Unmodified Firefox, CEF and WebKitGTK builds",
        source: `${FOX_REPO}/blob/main/docs/details.md`,
      },
      {
        value: "0.6–0.7 ms",
        label: "added per request to let uBlock Origin filter Blink",
        context: "Estimated over 50 parallel requests on a local page",
        source: `${FOX_REPO}/blob/main/docs/benchmarks.md`,
      },
    ],
  },
  {
    slug: "plantlab",
    title: "Plant Lab",
    description:
      "3D greenhouse that simulates whether a plant would thrive in your conditions, and what to change if not",
    date: "Nov 2026",
    media: {
      type: "video",
      src: "/plantlab.mp4",
      poster: "/posters/plantlab.jpg",
    },
    objective:
      "Simulate how a plant would fare in your home, and test every suggested fix before showing it.",
    area: "3d simulation",
    category: "creative",
    links: [
      { label: "Live demo", href: "https://plantlab-pink.vercel.app" },
      { label: "Source", href: PLANT_REPO },
    ],
    highlights: [
      {
        value: "20 → 88",
        label: "predicted score for a Monstera after the top suggested fix",
        context:
          "Out of 100, 90 simulated days, dim spot to brighter spot; not validated on real plants",
        source: `${PLANT_REPO}/blob/main/src/sim/engine.test.ts`,
      },
      {
        value: "15 species",
        label: "with hand-written profiles, from ZZ plant to Echeveria",
        context: "Light, water, temperature, humidity and growth ranges",
        source: `${PLANT_REPO}/blob/main/src/sim/species/library.ts`,
      },
      {
        value: "Same input, same result",
        label: "so any two setups can be compared fairly",
        context: "Checked by the engine's test suite",
        source: `${PLANT_REPO}/blob/main/src/sim/engine.test.ts`,
      },
    ],
  },
  {
    slug: "parsemd",
    area: "developer tools",
    category: "systems",
    title: "parsemd",
    description:
      "Converts binary documents (DOCX, PDF, PPTX, XLSX, images, audio) into markdown",
    links: [{ label: "Source", href: "https://github.com/ayastaga/parsemd" }],
    date: "Jun 2026",
    media: {
      type: "video",
      src: "/parsemd.mp4",
      poster: "/posters/parsemd.jpg",
      position: "50% 35%",
    },
  },
  {
    slug: "memento",
    area: "assistive tech",
    category: "applications",
    title: "Memento",
    description:
      "A memory-support system for dementia patients powered by voice, vision, and AI",
    links: [
      { label: "Devpost", href: "https://devpost.com/software/memento-9j2ny3" },
      { label: "Source", href: "https://github.com/ayastaga/memento" },
    ],
    date: "Jan 2026",
    media: {
      type: "video",
      src: "/memento.mp4",
      poster: "/posters/memento.jpg",
    },
  },
  {
    slug: "vjepa-pipeline",
    area: "robotics data",
    category: "research",
    title: "V-JEPA Pipeline",
    description:
      "Prototype data curation pipeline for training V-JEPA action-conditioned latent world models",
    links: [
      { label: "Source", href: "https://github.com/ayastaga/vjepa_pipeline" },
    ],
    date: "Mar 2026",
    media: {
      type: "video",
      src: "/vjepa.mp4",
      poster: "/posters/vjepa.jpg",
      backdrop: "#f4f8fb",
    },
  },
  {
    slug: "readforme",
    area: "document ai",
    category: "applications",
    title: "ReadForMe",
    description:
      "Explains a photographed letter in your language, and marks which facts it could confirm on the page",
    media: {
      type: "video",
      src: "/readforme.mp4",
      poster: "/posters/readforme.jpg",
    },
    links: [{ label: "Source", href: "https://github.com/ayastaga/readforme" }],
    date: "Sep 2026",
  },
  {
    slug: "nutrasmart",
    area: "health",
    category: "applications",
    title: "Nutrasmart",
    description: "Counting calories just got smarter — and sexier",
    links: [
      { label: "Live site", href: "https://nutrismart-liard.vercel.app/" },
    ],
    date: "Sep 2025",
    media: {
      type: "video",
      // Nutrismart.mp4 at 720p: the original is 62 MB
      src: "/nutrasmart-web.mp4",
      poster: "/posters/Nutrismart.jpg",
      position: "center",
    },
  },
  {
    slug: "ecoute",
    area: "music",
    category: "applications",
    title: "Ecoute",
    description:
      "Dashboard for music-junkies who love to know everything about their music",
    links: [{ label: "Source", href: "https://github.com/ayastaga/Ecoute" }],
    date: "Jun 2025",
    media: {
      type: "video",
      src: "/ecoute.mp4",
      poster: "/posters/ecoute.jpg",
      position: "center",
    },
  },
  {
    slug: "mentalink",
    area: "product design",
    category: "applications",
    title: "MentaLink",
    description:
      "A platform to manage your mental health at the touch of a button",
    date: "Jun 2023",
    links: [
      {
        label: "Pitch deck",
        href: "https://pitch.com/v/tu20---the-golden-parachutes---mentalink-hq6mvs",
      },
    ],
    media: {
      type: "video",
      src: "/Mentalink.mp4",
      poster: "/posters/Mentalink.jpg",
    },
  },
  {
    slug: "ascii-art",
    area: "graphics",
    category: "creative",
    title: "ASCII Art",
    description:
      "Spinning 3D objects rendered as ASCII in the terminal, written in C",
    links: [{ label: "Source", href: "https://github.com/ayastaga/ascii-art" }],
    date: "Aug 2025",
    media: {
      type: "video",
      src: "/ascii-art.mp4",
      poster: "/posters/ascii-art.jpg",
      backdrop: "#0e0e0e",
    },
  },
  {
    slug: "signature-detector",
    area: "computer vision",
    category: "research",
    title: "Signature Detector",
    description:
      "Finds handwriting on scanned documents, as a first step to detecting signatures",
    links: [
      {
        label: "Source",
        href: "https://github.com/ayastaga/signature_detector",
      },
    ],
    date: "Sep 2024",
    media: {
      type: "video",
      src: "/signature-detector.mp4",
      poster: "/posters/signature-detector.jpg",
    },
  },
  {
    slug: "serviceswap",
    area: "web app",
    category: "applications",
    title: "ServiceSwap",
    description: "A platform where users exchange services without money",
    links: [
      { label: "Devpost", href: "https://devpost.com/software/serviceswap" },
    ],
    date: "Jul 2025",
    media: {
      type: "video",
      src: "/ServiceSwap.mp4",
      poster: "/posters/ServiceSwap.jpg",
    },
  },
  {
    slug: "utra",
    area: "robotics",
    category: "systems",
    title: "UTRA",
    description:
      "An IR & Ultrasonic Sensor obstacle avoider and path finding robot",
    links: [
      {
        label: "Devpost",
        href: "https://devpost.com/software/av-challenge-the-akatsuki",
      },
    ],
    date: "Jan 2024",
    media: { type: "image", src: "/utrahacks.jpg", position: "50% 70%" },
  },
  {
    slug: "oil-prediction-model",
    area: "forecasting",
    category: "research",
    title: "Oil Prediction Model",
    description: "Predicting oil prices with linear regression",
    links: [
      {
        label: "Source",
        href: "https://github.com/ayastaga/oil-prediction-model",
      },
    ],
    date: "Sep 2025",
    media: {
      type: "image",
      src: "/oilPrediction.png",
      backdrop: "#ffffff",
    },
  },
  {
    slug: "file-organizer",
    area: "desktop app",
    category: "applications",
    title: "File Organizer",
    description: "A smart & efficient way to organize your files into folders",
    links: [
      { label: "Source", href: "https://github.com/ayastaga/file-organizer" },
    ],
    date: "Aug 2024",
    media: {
      type: "image",
      src: "/fileOrganizer.png",
      position: "50% 100%",
    },
  },
];

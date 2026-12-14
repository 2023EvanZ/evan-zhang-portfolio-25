// Single source of truth for portfolio content.
// Shared by the 3D pool hero and the selected-work list.

export interface Milestone {
  year: string
  title: string
  body: string
}

export interface Project {
  id: string
  title: string
  desc: string
  img: string
  url: string
  stack: string
  period: string
}

export interface Research {
  id: string
  title: string
  status: string
  context: string
  desc: string
  tags: string
  url?: string
}

/**
 * Markers you swim past in the pool hero, ordered newest -> oldest: swimming
 * down the lane walks backwards through the work. `year` is a short label
 * rendered into a canvas pill, not a date — keep it to a few characters.
 */
export const milestones: Milestone[] = [
  {
    year: 'NOW',
    title: 'Software Engineer — ChronoOS',
    body: 'Designing agentic AI workflows and feedback loops that analyze business data, generate and evaluate recommended actions, estimate expected gains, and learn from what actually happened.',
  },
  {
    year: '2026',
    title: '3rd Place — HooHacks × Jane Street Estimathon',
    body: "3rd of 34 teams with a score of 440 on November 9, 2026. Jane Street's team estimation contest: answer each question with an interval tight enough to score well and wide enough to hold the true value.",
  },
  {
    year: '2026',
    title: 'Software Engineer Intern — Wells Fargo',
    body: 'A BDD regression suite of 61 end-to-end scenarios across check-processing workflows, and a SQL-backed resource pool that cut cross-browser runtime by 37%.',
  },
  {
    year: '2025',
    title: 'Software Engineer Intern — GEICO',
    body: 'Production UI components inside an internal design system used by hundreds of engineers, plus 50+ automated tests in the CI pipeline.',
  },
  {
    year: '2024',
    title: 'Assistant Lead Developer — Pangu',
    body: 'Team of five building an e-commerce startup for college students. 10+ frontend features in React, 5+ backend features on Express and Supabase.',
  },
  {
    year: '2024',
    title: 'Lead Instructor — Fairfax Collegiate',
    body: 'Taught 50+ middle-school students to write algorithms and games in Python across 80 lectures I wrote myself.',
  },
  {
    year: '2023',
    title: 'Teacher Assistant — Fairfax Collegiate',
    body: 'Backed up lectures, gave impromptu ones, and sat with students one on one to debug their programs.',
  },
  {
    year: 'UVA',
    title: 'University of Virginia',
    body: "Bachelor's in computer science and applied statistics, May 2026, 3.9 GPA. Master's in computer science at UVA, expected May 2027.",
  },
]

export const research: Research[] = [
  {
    id: 'ads-vla',
    title: 'Vision-Language Models for Autonomous Driving',
    status: 'Ongoing',
    context: 'Graduate research · UVA',
    desc: `Studying vision-language and vision-language-action models (VLMs and VLAs) for autonomous driving, and where they break: open-loop scores that don't predict closed-loop driving, weak spatial grounding and hallucinated objects across cameras, and reasoning traces the planned trajectory quietly ignores. The focus is on long-tail, safety-critical scenes.`,
    tags: 'VLMs · VLAs · Autonomous driving',
  },
  {
    id: 'compaction-routing',
    title: 'Compaction-Aware Provider Routing',
    status: 'Dec 2026',
    context: 'CS 6501 · AI Systems · with a partner',
    desc: `Built a gateway between the Pi coding agent and OpenRouter that switches inference providers only at context compactions, when most of the prompt cache is thrown away anyway, and routes summary requests on their own. Evaluated with a trace simulator and live on 15 SWE-bench Verified tasks: at a 16k context window the router cut estimated cost 20.9% for 7.1% more model time, beating any static mix of the two providers (95% CI +16% to +45%). At 32k the gain was within noise, and the sample was too small to show task success holds up.`,
    tags: 'Python · TypeScript · LLM inference · SWE-bench',
    url: 'https://github.com/allenh99/AISystemsProject',
  },
  {
    id: 'dc-network-survey',
    title: 'Survey: KV-Cache-Centric LLM Inference Serving',
    status: 'Dec 2026',
    context: 'CS 6501 · Network Infrastructure in Data Centers · sole author',
    desc: `A survey of 12 LLM serving systems from 2022–2026, including vLLM's PagedAttention, Orca, Sarathi-Serve, DistServe, Splitwise and Mooncake, organized around where the KV cache lives and how it moves: GPU memory management, colocated batching and scheduling, prefill/decode disaggregation, and cache storage. It compares when moving cached state across the network beats recomputing it, and when splitting prefill from decode is worth the extra communication, then lays out open problems in adaptive disaggregation, network-aware scheduling and distributed caching.`,
    tags: 'LLM serving · KV cache · Data center networks',
  },
  {
    id: 'dpir-cardiac',
    title: 'Cardiac MRI Restoration with DPIR',
    status: 'Dec 2026',
    context: 'CS 6501 · Machine Learning in Image Analysis · team of four',
    desc: `Tested whether the DPIR plug-and-play framework can restore noisy 64×64 cardiac MR images to their reference scans. No degradation operator links the two, so classic DPIR scored below a mean-image baseline (13.83 vs 14.20 dB PSNR). Learned components fixed that: the fine-tuned DRUNet models I tested reached 14.69 dB, and the team's flip → CNN → DPIR pipeline was best at 15.12 dB on 130 test images (about 15 independent cases). I also verified the DPIR baseline, coordinated the work and presented the results.`,
    tags: 'Image restoration · DPIR · DRUNet',
  },
  {
    id: 'quorumgraph',
    title: 'QuorumGraph',
    status: 'Nov 2026',
    context: 'Trust and oversight for self-modifying AI agents',
    desc: `Quorum-based trust, authorization and revocation for autonomous agents: an agent reaches protected resources only while at least two of three independent validators endorse it, and its clones inherit nothing. Evolutionary simulations of self-modifying agents, run through the real API, found that punishment alone selects for opacity, and that auditing sampled actions rather than agents closes most of the gap.`,
    tags: 'Python · FastAPI · SQLite',
    url: 'https://github.com/2023EvanZ/quorumgraph',
  },
]

export const projects: Project[] = [
  {
    id: 'go-loco',
    title: 'Go Loco',
    desc: 'A short-form content platform that promotes small business. Tourists browse the app, see the small businesses nearby, and go there to support them.',
    img: '/projects/Go-Loco-Logo.png',
    url: 'https://github.com/2023EvanZ/wics-sp2025',
    stack: 'Team project',
    period: '2025',
  },
  {
    id: 'kitchenware',
    title: 'Kitchenware',
    desc: 'A semester-long full-stack build where users request and loan kitchen items. In-app messaging, real-time notifications, and a database behind all of it.',
    img: '/projects/Kitchenware-logo.png',
    url: 'https://github.com/2023EvanZ/swe-project-sp25',
    stack: 'Python · Django · REST APIs · AWS · PostgreSQL',
    period: '2025',
  },
  {
    id: 'checkmate',
    title: 'CheckMate',
    desc: 'A Chrome extension that verifies the information on whatever page you are reading. Full RAG model in the backend, querying Perplexity AI.',
    img: '/projects/CheckMate.png',
    url: 'https://github.com/allenh99/checkMate',
    stack: 'Gemini · Perplexity · Selenium',
    period: '2025',
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    desc: 'This site. TypeScript and Next.js on the front, AWS on the back — Amazon SES relays the contact form to my inbox and DynamoDB stores subscribers.',
    img: '/projects/Portfolio-logo.png',
    url: 'https://github.com/2023EvanZ/evan-zhang-portfolio-25',
    stack: 'TypeScript · Next.js · AWS',
    period: '2025',
  },
]

export const social = [
  { label: 'GitHub', url: 'https://github.com/2023EvanZ' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/evan-zhang-1a2616167/' },
]

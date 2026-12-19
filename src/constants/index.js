import {
  mobile,
  backend,
  creator,
  web,
  angular,
  aws,
  dart,
  docker,
  flutter,
  git,
  html,
  javascript,
  mongodb,
  mysql,
  php,
  python,
  pytorch,
  reactjs,
  springboot,
  tailwind,
  typescript,
  tensorflow,
  vite,
  meta,
  starbucks,
  tesla,
  shopify,
  amazon_tracking,
  anbucocomart,
  anbucoconutfarm,
  ausmile,
  college_project,
  dating_application,
  evice,
  ksmodular,
  more_projects,
  movies_ticket_booking,
  stavat,
  theamdc,
  github,
  linkedin,
  email,
  phone,
  copy,
  blockstats,
  isanghanminds,
  isanghan_minds,
  esi_software,
  coincent,
  logo
} from "../assets";

// ─── PROFILE ─────────────────────────────────────────────────────────────────
// One place for the facts the hero, footer, command palette and SEO share.
export const profile = {
  name: "Litheesh Velakaturi Rambabu",
  shortName: "Litheesh Velakaturi",
  firstName: "Litheesh",
  role: "AI & ML Engineer",
  // Rotating words in the hero headline
  roles: ["LLM agents & RAG", "time-series forecasting", "computer vision pipelines", "production ML APIs"],
  tagline:
    "I build LLM agents, RAG systems and forecasting models, and ship them as tested, monitored APIs that hold up in production.",
  location: "New York, NY",
  availability: "Open to full-time AI / ML roles",
  email: "vrlitheesh2002@gmail.com",
  github: "https://github.com/litheesh-v-rambabu",
  linkedin: "https://www.linkedin.com/in/litheesh-rambabu",
  // Resume PDF in /public. Set to null to hide every resume button.
  resumeUrl: "/Litheesh_Resume.pdf",
  education: [
    {
      degree: "M.S. in Engineering Science (Artificial Intelligence)",
      school: "State University of New York at Buffalo",
      date: "Aug 2025 – Dec 2026",
    },
    {
      degree: "B.E. in Artificial Intelligence and Machine Learning",
      school: "Visvesvaraya Technological University (KSIT)",
      date: "Dec 2020 – Jun 2024",
    },
  ],
};

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
// Everything below in this block is used by the home page only.

// Resume PDF link used on the home page (same file as profile.resumeUrl).
export const resumePdf = "/Litheesh_Resume.pdf";

// Top projects for the home page, written as short case studies:
// problem → solution → impact. Keep this to 3–5 entries.
//   metric: the bold number; text: what it measured
//   pipeline: steps for the small architecture diagram on the card
//   demo: a live demo link, shown only when set
export const showcase = [
  {
    name: "Multi-Agent RAG Platform",
    tag: "LLM agents · RAG",
    problem: "Support teams relied on direct LLM calls that made things up, cost too much and broke under load.",
    solution: "LangGraph routes each ticket to RAG, extraction and triage agents behind FastAPI services, with Chroma/FAISS retrieval, re-ranking, a QLoRA classifier and CI that scores answers with an LLM judge.",
    impact: [
      { metric: "68% → 87%", text: "precision@k" },
      { metric: "−48%", text: "hallucinations" },
      { metric: "−93%", text: "inference cost" },
      { metric: "99.2%", text: "uptime at 30K+ requests a month" },
    ],
    pipeline: ["Ticket", "LangGraph router", "RAG · Extract · Triage", "Re-rank", "Answer"],
    stack: ["LangGraph", "FastAPI", "FAISS", "QLoRA", "MCP"],
    github: "https://github.com/litheesh-v-rambabu/multi-agent-rag-platform",
    demo: null,
  },
  {
    name: "Agent Flight Recorder",
    tag: "LLM evaluation",
    problem: "When an LLM agent fails, teams can't see which step broke or tell whether a new version made things worse.",
    solution: "Every LLM and tool call is recorded as a span. Failures are flagged with rules, an LLM judge and embedding clustering, then turned into regression tests behind a CI gate.",
    impact: [
      { metric: "~700", text: "agent runs traced across 120 tasks" },
      { metric: "0.76", text: "precision on 100 labeled failures" },
      { metric: "7 pts", text: "pass-rate drop that blocks a release" },
    ],
    pipeline: ["Agent run", "Span recorder", "Detect", "Cluster", "Regression test", "CI gate"],
    stack: ["Python", "FastAPI", "SQLite", "HDBSCAN", "UMAP"],
    github: "https://github.com/litheesh-v-rambabu/agent-flight-recorder",
    demo: null,
  },
  {
    name: "SmartSnow",
    tag: "Reinforcement learning",
    problem: "In a heavy storm, plow routes decide whether hospitals and arterial roads stay open, and greedy routing falls apart.",
    solution: "Buffalo's real road network became a Gymnasium environment with NOAA-calibrated snowfall. Louvain clustering shrank the state 200×, and PPO, A2C, DQN and MaskablePPO agents trained for 10M steps.",
    impact: [
      { metric: "80% vs 0%", text: "critical arterials cleared in high snowfall, DQN vs greedy" },
      { metric: "17×", text: "clearance gain from the reward redesign" },
      { metric: "200×", text: "smaller state space" },
    ],
    pipeline: ["OSMnx roads", "Snowfall sim", "Louvain zones", "RL agents", "Plow routes"],
    stack: ["Stable-Baselines3", "Gymnasium", "OSMnx", "PyTorch"],
    github: "https://github.com/litheesh-v-rambabu/Smart_Snow",
    demo: null,
  },
  {
    name: "Enterprise GenAI RAG API",
    tag: "RAG · Responsible AI",
    problem: "Enterprise search has to find exact error codes and paraphrased questions alike, cite its sources, and keep personal data away from LLM providers.",
    solution: "Hybrid BM25 + TF-IDF retrieval, token-aware chunking and grounded prompts, behind one API that works with OpenAI, Azure OpenAI or Gemini. PII is redacted before indexing and prompt-injection attempts are rejected.",
    impact: [
      { metric: "Cited", text: "answers with per-hit scores" },
      { metric: "3 + 1", text: "LLM providers, plus an offline one for CI" },
      { metric: "9", text: "offline tests run in CI on every push" },
    ],
    pipeline: ["Docs", "Redact PII", "Chunk", "BM25 + TF-IDF", "LLM", "Cited answer"],
    stack: ["FastAPI", "LlamaIndex", "Docker", "pytest"],
    github: "https://github.com/litheesh-v-rambabu/enterprise-genai-rag-api",
    demo: null,
  },
];

// Social proof strip. Add a `logo` (an imported image) to any entry to show
// the logo in place of the name.
export const proof = [
  { name: "Origin Studios", note: "AI Engineering Intern" },
  { name: "Isahghan Minds", note: "Software AI Engineer" },
  { name: "ESI Software", note: "Software Engineer Intern" },
  { name: "University at Buffalo", note: "M.S. in AI" },
  { name: "VTU · KSIT", note: "B.E. in AI & ML" },
];

// Recognitions shown under the strip.
export const recognitions = [
  { title: "Published in IARJSET", note: "Decentralized e-Voting using Blockchain, 2024", link: "https://doi.org/10.17148/IARJSET.2024.11520" },
  { title: "Oracle OCI Generative AI Professional", note: "Certified, July 2024", link: null },
  { title: "Databricks Lakehouse Fundamentals", note: "Databricks University Alliance, 2024", link: null },
];

// Short bio shown on the home and About pages (one paragraph per entry).
export const bio = [
  "I'm an AI and machine learning engineer who builds practical systems for real business needs: forecasting models, retrieval and agent pipelines, computer vision, and the APIs that put them in front of people.",
  "Right now I'm an AI Engineering Intern at Origin Studios, forecasting song popularity from 100M+ records of music data, while finishing my M.S. in AI at the University at Buffalo. Before that I spent close to two years at Isahghan Minds shipping computer vision inspection, semantic search and LLM chatbots on AWS. I care about systems that are tested, measured and honest about how well they work.",
];

// "What I do" cards
export const focusAreas = [
  {
    title: "LLMs & Agents",
    description: "RAG with hybrid retrieval and re-ranking, LangGraph multi-agent systems, MCP servers and LoRA/QLoRA fine-tuning.",
    icon: "spark",
  },
  {
    title: "Applied ML & Forecasting",
    description: "Gradient boosting, time-series forecasting, computer vision and reinforcement learning, judged on held-out data.",
    icon: "cpu",
  },
  {
    title: "Serving & MLOps",
    description: "FastAPI and Flask services in Docker, GPU inference, drift monitoring, pytest suites and CI/CD on AWS.",
    icon: "code",
  },
];

// Top navigation, same pages as the original site.
export const navLinks = [
  { path: "/", title: "Home" },
  { path: "/about", title: "About" },
  { path: "/experience", title: "Experience" },
  { path: "/projects", title: "Projects" },
  { path: "/certifications", title: "Certifications" },
  { path: "/achievements", title: "Achievements" },
  { path: "/contact", title: "Contact" },
];

// Skills grouped for the new skills grid (shown as text chips, no 3D icons).
export const skillGroups = [
  {
    title: "ML & Modeling",
    items: ["XGBoost", "LightGBM", "CatBoost", "Random Forest", "PyTorch", "TensorFlow", "scikit-learn", "Time-series forecasting", "Computer vision", "Reinforcement learning (SB3, Gymnasium)", "Statistical testing", "Model evaluation"],
  },
  {
    title: "LLMs & Agents",
    items: ["LLM fine-tuning (LoRA / QLoRA)", "RAG", "LangGraph", "LangChain", "Hugging Face", "MCP", "LLM-as-judge", "Re-ranking"],
  },
  {
    title: "Serving & Cloud",
    items: ["FastAPI", "REST APIs", "Docker", "AWS (EC2, S3, Lambda)", "GPU inference (CUDA)", "CI/CD", "pytest", "Linux"],
  },
  {
    title: "Data & Databases",
    items: ["Pandas", "NumPy", "Feature engineering", "PostgreSQL", "MongoDB", "ChromaDB", "FAISS", "Pinecone"],
  },
  {
    title: "Languages",
    items: ["Python", "C++", "SQL", "Java", "JavaScript"],
  },
];

const services = [
  { title: "AI/ML Development", icon: backend },
  { title: "Web Development", icon: web },
  { title: "App Development", icon: mobile },
];

const technologies = [
  { name: "HTML 5", icon: html },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Dart", icon: dart },
  { name: "Flutter", icon: flutter },
  { name: "Python", icon: python },
  { name: "MongoDB", icon: mongodb },
  { name: "MySQL", icon: mysql },
  { name: "AWS", icon: aws },
  { name: "Docker", icon: docker },
  { name: "Angular", icon: angular },
  { name: "Spring Boot", icon: springboot },
  { name: "PyTorch", icon: pytorch },
  { name: "TensorFlow", icon: tensorflow },
  { name: "Vite", icon: vite },
];

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────
// Add your real company logos to src/assets/company/ and update the icons below.
// For now, relevant tech icons are used as placeholders.

const experiences = [
  {
    title: "AI Engineering Intern",
    company_name: "Origin Studios (via Ganson Street)",
    location: "Remote",
    icon: null,                 // no logo yet: the timeline shows initials
    initials: "OS",
    iconBg: "#101a2e",
    date: "Aug 2026 – Present",
    points: [
      "Building time-series models for a music world model that forecast each song's popularity trend over the next 7 to 14 days from genre and track variables, using Python pipelines over 100M+ records of multi-source music data.",
      "Engineered an artist-blind approach that removes artist identity from training, so a strong song by an unknown artist is not missed and predictions rest on the music.",
      "Benchmarked XGBoost, LightGBM, CatBoost and Random Forest; XGBoost led with 0.89 AUC for hits and 0.46 R² for popularity.",
      "Classified songs into 10 genres at 71.8% accuracy and predicted mood at 0.87 AUC from audio features alone.",
      "Analyzed feature importance, showing genre, danceability, loudness, instrumentalness and energy as the top drivers of song success.",
    ],
  },
  {
    title: "Software AI Engineer",
    company_name: "Isahghan Minds",
    location: "Bangalore, India",
    icon: isanghan_minds,
    iconBg: "#0a1628",
    date: "Dec 2023 – Aug 2025",
    points: [
      "Replaced manual inspection across nearly all internal inspection tasks with computer vision pipelines running real-time inference on production image streams at 70%+ detection accuracy, cutting inspection time from 2 hours to 15 minutes.",
      "Built recommendation and semantic search systems with sentence embeddings, vector search and re-ranking over product content, improving content discovery accuracy 55% over the keyword-based baseline.",
      "Developed SQL and Pandas ETL pipelines loading training and retrieval data into PostgreSQL and vector stores for scheduled retraining and evaluation.",
      "Fine-tuned open-weight LLMs with PEFT (LoRA/QLoRA) via Hugging Face, and served production ML models through REST APIs with GPU inference (CUDA), shipped via CI/CD pipelines.",
      "Deployed LLM-powered chatbots on AWS, gathering requirements and demoing with clients, cutting manual intervention 60%+.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company_name: "ESI Software (India) Pvt. Ltd.",
    location: "Bangalore, India",
    icon: esi_software,
    iconBg: "#1d2b3a",
    date: "Aug 2023 – Nov 2023",
    points: [
      "Engineered graph-database data management for a Simulation Data Management system with a Java read/write query layer, improving data accessibility for TensorFlow and PyTorch ML pipelines by 40%.",
      "Integrated scikit-learn and computer vision model outputs into the simulation data platform, cutting data-access overhead 30%.",
      "Validated REST API responses with Postman across 10+ endpoints.",
    ],
  },
  // The two roles below are not on the latest resume; kept on purpose.
  {
    title: "Machine Learning Intern",
    company_name: "Coincent.ai",
    icon: coincent,
    iconBg: "#1a0a0a",
    date: "Apr 2023 – May 2023",
    points: [
      "Built a dog breed classification system using Transfer Learning with ResNet and EfficientNet architectures, achieving 90–95% accuracy across multiple breed categories.",
      "Conducted a comparative analysis of deep learning models (ResNet, EfficientNet, MLP), evaluating performance metrics to identify the optimal architecture for multi-class classification.",
    ],
  },
  {
    title: "Freelance Web Developer",
    company_name: "Self-Employed",
    icon: logo,
    iconBg: "#0d1f3c",
    date: "Mar 2023 – Present",
    points: [
      "Designed and developed production-ready websites for clients across e-commerce, healthcare, furniture, and education sectors in India and Australia.",
      "Built full-stack solutions using HTML, jQuery, Tailwind CSS, PHP, and MySQL.",
      "Delivered responsive, cross-browser-compatible web apps with clean UI/UX aligned to client brand guidelines.",
    ],
  },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
const testimonials = [];  // Cleared — add real testimonials when available

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
// To add a new project:
//   1. Add its image to src/assets/project/ and export it from src/assets/index.js
//   2. Copy one of the blocks below and fill in the details
//   3. Use category: "aiml" for AI/ML projects, category: "web" for web dev projects
//   4. For AI/ML projects, add a "metrics" array with key results (max 3-4)

const projects = [

  // ══════════════════════════════════════════════════════════════════════════
  //  AI / ML  PROJECTS
  // ══════════════════════════════════════════════════════════════════════════

  {
    name: "Multi-Agent RAG Platform for Support Operations",
    category: "aiml",
    description: "A microservice platform where LangGraph orchestrates RAG, extraction and triage agents for support teams, serving 30K+ requests a month.",
    bullets: [
      "Designed a scalable microservice platform (Python, FastAPI, Docker) with LangGraph orchestration unifying RAG, extraction and triage agents, serving 30K+ requests/month at 40% higher throughput.",
      "Lifted precision@k from 68% to 87% with a retrieval pipeline (Chroma/FAISS, re-ranking) and a QLoRA classifier, cutting hallucinations 48% and inference cost 93% vs. direct LLM calls.",
      "Shipped an MCP server and REST API with CI/CD (pytest, GitHub Actions, LLM-as-judge), circuit breakers and exponential-backoff retries.",
      "Held 99.2% uptime at P95 latency under 1,800 ms.",
    ],
    tags: [
      { name: "LangGraph" }, { name: "FastAPI" }, { name: "Chroma / FAISS" },
      { name: "QLoRA" }, { name: "MCP" }, { name: "Docker" },
    ],
    metrics: [
      { label: "Precision@k", value: "68→87%", color: "#4ade80" },
      { label: "Inference cost", value: "−93%", color: "#60a5fa" },
      { label: "Uptime", value: "99.2%", color: "#f472b6" },
    ],
    source_code_link: "https://github.com/litheesh-v-rambabu/multi-agent-rag-platform",
    live_site_link: null,
  },

  {
    name: "Agent Flight Recorder",
    category: "aiml",
    description: "Failure analysis and regression testing for LLM agents: every LLM and tool call is recorded, failures are clustered, and failed runs become tests.",
    bullets: [
      "Architected a Python observability pipeline recording every LLM and tool call as structured spans in SQLite, tracing about 700 runs across 120 tasks via a FastAPI service.",
      "Detected failures with rule-based checks, LLM-as-judge scoring and embedding clustering (sentence-transformers, HDBSCAN, UMAP), reaching 0.76 precision and 0.56 recall on 100 labeled failures.",
      "Automated regression testing by converting failed traces into reusable test cases and comparing agent versions with Wilson intervals and McNemar's test.",
      "Added a CI gate that blocks releases when the pass rate drops by more than 7 points.",
    ],
    tags: [
      { name: "Python" }, { name: "FastAPI" }, { name: "SQLite" },
      { name: "LLM-as-judge" }, { name: "HDBSCAN / UMAP" },
    ],
    metrics: [
      { label: "Runs traced", value: "~700", color: "#4ade80" },
      { label: "Precision", value: "0.76", color: "#60a5fa" },
      { label: "CI gate", value: "7 pts", color: "#f472b6" },
    ],
    source_code_link: "https://github.com/litheesh-v-rambabu/agent-flight-recorder",
    live_site_link: null,
  },

  {
    name: "Enterprise GenAI RAG API",
    category: "aiml",
    description: "A production-shaped RAG service with hybrid search, cited answers, PII redaction and a provider-agnostic LLM layer for OpenAI, Azure OpenAI and Gemini.",
    bullets: [
      "Built a RAG service (Python, FastAPI, Docker) with hybrid retrieval fusing TF-IDF cosine search with BM25, so paraphrased questions and exact error codes both find the right passage, with cited sources and per-hit scores.",
      "Implemented LlamaIndex ingestion, token-aware chunking with overlap and hybrid prompting (system instruction, retrieved context, few-shot example, grounding rules).",
      "Added a provider-agnostic LLM layer for OpenAI, Azure OpenAI and Google Gemini, plus an offline local provider for CI.",
      "Added responsible-AI guardrails that redact PII (email, phone, SSN, card) before indexing or any provider call and reject prompt-injection attempts, covered by an offline pytest suite (9 tests) and GitHub Actions CI.",
    ],
    tags: [
      { name: "FastAPI" }, { name: "LlamaIndex" }, { name: "BM25 + TF-IDF" },
      { name: "OpenAI / Azure / Gemini" }, { name: "pytest" },
    ],
    metrics: [
      { label: "Retrieval", value: "Hybrid", color: "#4ade80" },
      { label: "LLM providers", value: "3 + local", color: "#60a5fa" },
      { label: "Tests", value: "9 offline", color: "#f472b6" },
    ],
    source_code_link: "https://github.com/litheesh-v-rambabu/enterprise-genai-rag-api",
    live_site_link: null,
  },

  {
    name: "ML Model Serving Pipeline",
    category: "aiml",
    description: "Training, deployment and drift monitoring for support-ticket triage, so the model that was evaluated is exactly the model that is served.",
    bullets: [
      "Built an end-to-end pipeline: scikit-learn TF-IDF and logistic-regression training over labelled tickets, stratified held-out evaluation and a versioned model registry artifact with metadata.",
      "Served predictions through a Flask API (health, predict with confidence and per-class probabilities, metrics, model metadata) packaged with Docker and gunicorn.",
      "Added live drift monitoring using the Population Stability Index between training and live label distributions to flag when retraining is needed.",
      "Covered training, prediction, API validation and drift detection with an offline pytest suite (6 tests) and GitHub Actions CI.",
    ],
    tags: [
      { name: "scikit-learn" }, { name: "Flask" }, { name: "Docker" },
      { name: "Drift (PSI)" }, { name: "GitHub Actions" },
    ],
    metrics: [
      { label: "Drift metric", value: "PSI", color: "#4ade80" },
      { label: "Registry", value: "Versioned", color: "#60a5fa" },
      { label: "Tests", value: "6 offline", color: "#f472b6" },
    ],
    source_code_link: "https://github.com/litheesh-v-rambabu/ml-model-serving-pipeline",
    live_site_link: null,
  },

  {
    name: "SmartSnow",
    subtitle: "Deep reinforcement learning for urban snow plow routing",
    category: "aiml",
    description: "Deep reinforcement learning agents that route snow plows over Buffalo's real road network under simulated, NOAA-calibrated snowfall.",
    bullets: [
      "Modeled Buffalo's road network (OSMnx: 5,191 nodes, 8,040 edges) as a Gymnasium environment with NOAA-calibrated Gamma snowfall.",
      "Cut the state space 200× (8,040D to 40D) via Louvain community clustering.",
      "Redesigned a sparse urgency-decay reward into a dense clearance-mode reward for a 17× clearance gain.",
      "Trained PPO, A2C, DQN and MaskablePPO agents in Stable-Baselines3 for 10M timesteps on dual NVIDIA L40S GPUs.",
      "Across 50 episodes at 5 snowfall intensities, DQN cleared 80% of critical arterial roads in high snowfall versus 0% for a greedy baseline.",
    ],
    tags: [
      { name: "Reinforcement Learning" }, { name: "Stable-Baselines3" }, { name: "Gymnasium" },
      { name: "OSMnx" }, { name: "MaskablePPO / DQN" },
    ],
    metrics: [
      { label: "Arterials cleared", value: "80%", color: "#4ade80" },
      { label: "Clearance gain", value: "17×", color: "#60a5fa" },
      { label: "Timesteps", value: "10M", color: "#f472b6" },
    ],
    source_code_link: "https://github.com/litheesh-v-rambabu/Smart_Snow",
    live_site_link: null,
  },

  // The AI/ML projects below are not on the latest resume; kept on purpose.
  {
    name: "AI-Powered Code Suggester in IDEs",
    category: "aiml",
    description: "Fine-tuned CodeLlama-7B on 50K+ Python functions using LoRA/PEFT to deliver intelligent, context-aware code completions directly inside IDEs.",
    bullets: [
      "Fine-tuned CodeLlama-7B on 50K+ Python functions with LoRA/PEFT — 28% accuracy gain over baseline",
      "Applied 4-bit quantization via bitsandbytes, cutting GPU memory by 60% with no quality loss",
      "Custom tokenizer reduced inference latency from 800 ms → 250 ms at production scale",
      "Deployed as a FastAPI REST API on AWS SageMaker achieving sub-250ms real-time inference",
      "Built CI/CD pipeline with ONNX/TorchScript for automated retraining, versioning & deployment",
    ],
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "CodeLlama-7B", color: "green-text-gradient" },
      { name: "LoRA / PEFT", color: "pink-text-gradient" },
      { name: "FastAPI", color: "blue-text-gradient" },
      { name: "AWS SageMaker", color: "green-text-gradient" },
      { name: "ONNX", color: "pink-text-gradient" },
    ],
    metrics: [
      { label: "Accuracy Gain", value: "+28%", color: "#4ade80" },
      { label: "Inference", value: "250ms", color: "#60a5fa" },
      { label: "GPU Mem ↓", value: "60%", color: "#f472b6" },
    ],
    gradient: "blue-purple",
    source_code_link: null,
    live_site_link: null,
  },

  {
    name: "Diffusion-Based Peptide Sequencing",
    category: "aiml",
    description: "Benchmarked deep learning-based de novo peptide sequencing tools to analyze tandem mass spectrometry (MS/MS) data from complex wastewater and E. coli samples.",
    bullets: [
      "Evaluated transformer and multinomial diffusion-based models (Casanovo, InstaNovo, InstaNovo+) against classical tools (Novor) for reference-free peptide sequencing.",
      "Analyzed complex wastewater proteomics data to identify proteins from uncharacterized organisms without relying on existing protein databases.",
      "Configured and deployed Casanovo's 9-layer transformer architecture, adjusting inference parameters like beam search termination and isotope error ranges.",
      "Established an evaluation pipeline using amino acid-level precision and recall for E. coli data, and False Discovery Rate (FDR) control for wastewater spectra.",
      "Integrated UniPept for downstream biological interpretation and taxonomic pattern visualization of the predicted peptide sets."
    ],
    tags: [
      { name: "Deep Learning", color: "blue-text-gradient" },
      { name: "Casanovo & InstaNovo", color: "green-text-gradient" },
      { name: "Python", color: "pink-text-gradient" },
      { name: "Transformers", color: "blue-text-gradient" },
      { name: "Proteomics", color: "pink-text-gradient" },
    ],
    metrics: [
      { label: "Target FDR", value: "1%", color: "#4ade80" },
      { label: "Sequencing Tools", value: "4 Models", color: "#60a5fa" },
      { label: "Datasets", value: "E. coli & Wastewater", color: "#f472b6" },
    ],
    gradient: "blue-purple",
    source_code_link: "https://github.com/raunakpandey1/diffusion-peptide-sequencing",
    live_site_link: null,
  },

  {
    name: "Brain Tumor Segmentation",
    category: "aiml",
    description: "End-to-end ML pipeline for classifying brain MRI scans and segmenting tumor regions at pixel level — enabling accurate, interpretable clinical decisions.",
    bullets: [
      "Designed full ML pipeline for brain MRI classification: benign vs. malignant prediction",
      "Pixel-level tumor segmentation using CNN for precise, interpretable clinical decision-making",
      "Benchmarked CNN, KNN, and SVM — CNN achieved 95%+ accuracy on precision, recall & F1",
      "Integrated OpenCV image preprocessing to standardize MRI inputs across varied scan qualities",
      "Model trained and evaluated on publicly available brain MRI dataset with augmentation",
    ],
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "CNN", color: "green-text-gradient" },
      { name: "OpenCV", color: "blue-text-gradient" },
      { name: "scikit-learn", color: "pink-text-gradient" },
      { name: "TensorFlow", color: "green-text-gradient" },
    ],
    metrics: [
      { label: "CNN Accuracy", value: "95%+", color: "#4ade80" },
      { label: "Models Tested", value: "3", color: "#60a5fa" },
      { label: "Task", value: "MRI Seg.", color: "#fb923c" },
    ],
    gradient: "green-teal",
    source_code_link: null,
    live_site_link: null,
  },

  {
    name: "NLTA — Multilingual Browser Extension",
    category: "aiml",
    description: "Chrome extension that detects non-native language content and delivers real-time translations using ChatGPT and BERT — serving thousands of users across 50+ languages.",
    bullets: [
      "Built Chrome extension detecting non-native language content with ~80% accuracy",
      "Real-time translations via ChatGPT & Google BERT across 50+ languages at 150–300ms",
      "Python FastAPI NLP backend for low-latency language inference and processing",
      "Seamless UI integrates into any web portal without disrupting the host page layout",
      "Boosted cross-cultural accessibility for 1,000–5,000 active users by 30%",
    ],
    tags: [
      { name: "JavaScript", color: "blue-text-gradient" },
      { name: "React", color: "green-text-gradient" },
      { name: "Chrome API", color: "pink-text-gradient" },
      { name: "Python", color: "blue-text-gradient" },
      { name: "BERT", color: "green-text-gradient" },
      { name: "ChatGPT", color: "pink-text-gradient" },
    ],
    metrics: [
      { label: "Detection", value: "~80%", color: "#4ade80" },
      { label: "Languages", value: "50+", color: "#a78bfa" },
      { label: "Users", value: "5K+", color: "#60a5fa" },
    ],
    gradient: "purple-pink",
    source_code_link: null,
    live_site_link: null,
  },

  {
    name: "Decentralized e-Voting via Blockchain",
    category: "aiml",
    description: "Fraud-resistant e-voting system combining blockchain immutability and AI anomaly detection — published in an international peer-reviewed journal.",
    bullets: [
      "Designed a secure e-voting system using Ethereum blockchain for tamper-proof vote storage",
      "Integrated AI-based anomaly detection to identify and flag fraudulent voting patterns",
      "Smart contracts enforce vote immutability and enable transparent, automated tallying",
      "Cryptographic verification prevents double-voting and unauthorized voter access",
      "Published in IARJSET (Vol 11, Issue 5, 2024) — peer-reviewed international journal",
    ],
    tags: [
      { name: "Blockchain", color: "blue-text-gradient" },
      { name: "Python", color: "green-text-gradient" },
      { name: "AI", color: "pink-text-gradient" },
      { name: "Smart Contracts", color: "blue-text-gradient" },
    ],
    metrics: [
      { label: "Published", value: "IARJSET", color: "#fbbf24" },
      { label: "Vol / Issue", value: "11 / 5", color: "#60a5fa" },
      { label: "Year", value: "2024", color: "#a78bfa" },
    ],
    gradient: "blue-cyan",
    source_code_link: null,
    live_site_link: null,
  },


  {
    name: "Isanghan Minds",
    category: "web",
    description: "Ed-tech web platform offering AI/ML online courses — student enrollment, course catalog, user authentication, and content delivery.",
    bullets: [
      "Complete ed-tech platform with course catalog, enrollment, and student dashboard",
      "User authentication and role-based access (admin, instructor, student)",
      "Course content delivery system with progress tracking for learners",
      "Payment workflow integration for course purchases and certificate generation",
      "Clean, modern UI aligned with the brand's educational and professional identity",
    ],
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "jQuery", color: "green-text-gradient" },
      { name: "Tailwind", color: "pink-text-gradient" },
      { name: "MySQL", color: "green-text-gradient" },
      { name: "PHP", color: "blue-text-gradient" },
    ],
    image: isanghanminds,
    live_site_link: "https://isanghanminds.com/",
    source_code_link: null,
  },

  {
    name: "Stavat Artventure",
    category: "web",
    description: "Business website for a digital wall-printing company in Bengaluru — portfolio showcase, service pages, and local SEO optimisation.",
    bullets: [
      "Portfolio showcase with rich project galleries for residential and commercial prints",
      "Service and pricing pages with WhatsApp and quote request integration",
      "Local SEO optimisation to attract clients in Bengaluru and surrounding areas",
      "Smooth animations and visual transitions to highlight the artistic brand identity",
      "Fast-loading, mobile-responsive design for on-the-go clientele",
    ],
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "jQuery", color: "green-text-gradient" },
      { name: "Tailwind", color: "pink-text-gradient" },
    ],
    image: stavat,
    live_site_link: "https://artventure.stavat.in/",
    source_code_link: null,
  },


  // ADD NEW WEB PROJECTS ABOVE THIS LINE ↑
];

const contacts = [
  {
    name: "GitHub",
    icon: github,
    type: "link",
    link: "https://github.com/litheesh-v-rambabu",
  },
  {
    name: "LinkedIn",
    icon: linkedin,
    type: "link",
    link: "https://www.linkedin.com/in/litheesh-rambabu",
  },
  
  {
    name: "Email",
    icon: email,
    type: "copy",
    link: "mailto:vrlitheesh2002@gmail.com",
    value: "vrlitheesh2002@gmail.com",
  },
  {
    name: "Phone",
    icon: phone,
    type: "copy",
    link: "tel:+1(716)368-9971",
    value: "+1(716) 368-9971",
  },
];

// ─── CERTIFICATIONS ───────────────────────────────────────────────────────────
// To add a certification:
//   1. Copy the template block below and fill in the details
//   2. Optionally add a credential URL for the "View Credential" button
//
// Template:
// {
//   title: "Certification Name",
//   issuer: "Issuing Organisation",
//   date: "Month Year",
//   credentialId: "ABC-123456",        // optional
//   credentialUrl: "https://...",      // optional — link to verify
//   skills: ["Python", "ML", "AWS"],   // chips shown on the card
//   color: "#4ade80",                  // accent colour for the badge
// },

export const certifications = [

  {
    title: "Oracle Cloud Infrastructure 2024 Generative AI Certified Professional",
    subtitle: "Oracle University",
    date: "July 2024",
    description: "Earned professional recognition for expertise in OCI Generative AI services, large language models (LLMs), and RAG frameworks.",
    tags: ["Certification", "GenAI", "Cloud"],
    link: "https://drive.google.com/file/d/1kjVMpAMoN5gSWdyjZdqfsfR_MadN15yt/view?usp=sharing",
    linkLabel: "Verify Credential",
    icon: "☁️",
    color: "#e25c2f",
  },
  {
    title: "Machine Learning Onramp",
    subtitle: "MathWorks",
    date: "July 2023",
    description: "Mastered fundamental machine learning workflows in MATLAB, including data preprocessing, feature engineering, and training supervised learning models.",
    tags: ["Certification", "MATLAB", "Machine Learning"],
    link: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=38f71286-90f7-4148-936d-1941656821b0",
    linkLabel: "View Certificate",
    icon: "📊",
    color: "#0076b8",
  },
  {
    title: "Machine Learning with Python Internship",
    subtitle: "Coincent (Fox Trading Solutions)",
    date: "May 2023",
    description: "Completed an intensive two-month internship focused on implementing machine learning algorithms and data processing pipelines using Python.",
    tags: ["Internship", "Python", "ML"],
    link: "https://drive.google.com/file/d/1hLpR5-S7FInCxQHF9_i5ZqN4Fgu9Rdjk/view?usp=drive_link",
    linkLabel: "Verify Certificate",
    icon: "🤖",
    color: "#38a169",
  },

];

// ─── ACHIEVEMENTS ─────────────────────────────────────────────────────────────
// Pre-filled with your IARJSET publication. Add more below as needed.
//
// Template:
// {
//   title: "Achievement Title",
//   subtitle: "Organisation / Venue",
//   date: "Month Year",
//   description: "Short description of the achievement.",
//   tags: ["Research", "AI/ML"],         // category chips
//   link: "https://...",                 // optional verification link
//   linkLabel: "View Publication",       // label for the link button
//   icon: "🏆",                          // emoji icon for the card header
//   color: "#f59e0b",                    // accent colour
// },

export const achievements = [
  {
    title: "Decentralized e-Voting System using Blockchain",
    subtitle: "Published in IARJSET — International Advanced Research Journal in Science, Engineering and Technology",
    date: "May 2024",
    description: "Peer-reviewed research paper on a secure, transparent e-voting system using Ethereum blockchain and AI-based anomaly detection (Vol. 11, Issue 5, 2024).",
    tags: ["Research", "Blockchain", "Security", "Published"],
    link: "https://doi.org/10.17148/IARJSET.2024.11520",
    linkLabel: "View Publication",
    icon: "📜",
    color: "#f59e0b",
  },
  {
    title: "Databricks Lakehouse Fundamentals",
    subtitle: "Databricks University Alliance",
    date: "2024",
    description: "Mastered core concepts of the Databricks Lakehouse Platform, including data warehousing, governance, and unified AI/ML workflows.",
    tags: ["Data Engineering", "Lakehouse", "AI/ML"],
    link: "https://universityalliance.databricks.com/4c586ac8-18c3-41b8-a95b-1191b836d4dd#acc.mprZsPuy",
    linkLabel: "View Badge",
    icon: "🧱",
    color: "#FF3621",
  },
  // ADD MORE ACHIEVEMENTS HERE ↓
];

export { services, technologies, experiences, testimonials, projects, contacts };

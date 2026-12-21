import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LogoMark from "./ui/Logo";

/* ═══════════════════════════════════════════════════════════════════════════
   SHISIYA — Personal AI Assistant for Litheesh Velakaturi Rambabu
   Knowledge base sourced from resume + portfolio constants
═══════════════════════════════════════════════════════════════════════════ */

// ── MoonOrb — Floating toggle button visual ───────────────────────────────────
const MoonOrbSVG = ({ size = 60, isOpen = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      {/* Moon body gradient — cool lit side */}
      <radialGradient id="moon-body" cx="36%" cy="27%" r="70%">
        <stop offset="0%"   stopColor="#f0f6ff" />
        <stop offset="38%"  stopColor="#c4d8f8" />
        <stop offset="75%"  stopColor="#8db4e8" />
        <stop offset="100%" stopColor="#5a88cc" />
      </radialGradient>

      {/* Crater fill */}
      <radialGradient id="crater-fill" cx="38%" cy="32%" r="60%">
        <stop offset="0%"   stopColor="#7090c8" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#4a6aaa" stopOpacity="0.15" />
      </radialGradient>

      {/* Orbit path gradient */}
      <linearGradient id="orbit-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%"   stopColor="#6a5ae0" stopOpacity="0.8" />
        <stop offset="50%"  stopColor="#8b7cff" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#6a5ae0" stopOpacity="0.1" />
      </linearGradient>

      {/* Outer aura gradient */}
      <radialGradient id="aura-grad" cx="50%" cy="50%" r="50%">
        <stop offset="60%"  stopColor="#6a5ae0" stopOpacity="0" />
        <stop offset="100%" stopColor="#6a5ae0" stopOpacity="0.25" />
      </radialGradient>

      {/* Soft blur for glow rings */}
      <filter id="glow-blur" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.5" />
      </filter>
    </defs>

    {/* ── Outer aura / soft glow ── */}
    <circle cx="30" cy="30" r="29" fill="url(#aura-grad)" filter="url(#glow-blur)" />

    {/* ── Halo rings ── */}
    <circle cx="30" cy="30" r="27.5" fill="none" stroke="#6a5ae0" strokeWidth="0.5" opacity="0.35" />
    <circle cx="30" cy="30" r="24"   fill="none" stroke="#8b7cff" strokeWidth="0.4" opacity="0.2"  />

    {/* ── Moon body ── */}
    <circle cx="30" cy="30" r="21" fill="url(#moon-body)" />

    {/* ── Night-side shadow (terminator / crescent) ── */}
    <circle cx="38" cy="30" r="20" fill="#0a0a0f" opacity="0.42" />

    {/* ── Craters ── */}
    {/* Large crater */}
    <circle cx="22" cy="25" r="5.5" fill="url(#crater-fill)" opacity="0.6"  />
    <circle cx="22" cy="25" r="3.5" fill="#b8d0f4"           opacity="0.18" />
    <circle cx="20.5" cy="23.5" r="1.3" fill="white"         opacity="0.22" />

    {/* Medium crater */}
    <circle cx="33" cy="35" r="3.8" fill="url(#crater-fill)" opacity="0.5"  />
    <circle cx="33" cy="35" r="2.2" fill="#b8d0f4"           opacity="0.15" />

    {/* Small crater */}
    <circle cx="16" cy="33" r="2.4" fill="url(#crater-fill)" opacity="0.42" />

    {/* Tiny craters */}
    <circle cx="26" cy="17" r="1.6" fill="url(#crater-fill)" opacity="0.38" />
    <circle cx="13" cy="22" r="1.2" fill="url(#crater-fill)" opacity="0.3"  />

    {/* ── Highlight — bright lit corner ── */}
    <circle cx="21" cy="20" r="5"   fill="white" opacity="0.14" />
    <circle cx="18.5" cy="17.5" r="2.2" fill="white" opacity="0.45" />
    <circle cx="17.5" cy="16.5" r="0.9" fill="white" opacity="0.85" />

    {/* ── Orbit ring (dashed ellipse, tilted) ── */}
    <ellipse
      cx="30" cy="30" rx="28" ry="7.5"
      fill="none"
      stroke="url(#orbit-grad)"
      strokeWidth="0.8"
      strokeDasharray="4 5"
      opacity="0.5"
      transform="rotate(-28 30 30)"
    />

    {/* ── Orbiting dot — animated via SVG animateTransform ── */}
    <g transform="rotate(-28 30 30)">
      <circle cx="58" cy="30" r="2.6" fill="#6a5ae0" opacity="0.9">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 30 30"
          to="360 30 30"
          dur="5s"
          repeatCount="indefinite"
        />
      </circle>
    </g>

    {/* ── Close "×" overlay when chat is open ── */}
    {isOpen && (
      <g>
        <circle cx="30" cy="30" r="21" fill="#131318" opacity="0.55" />
        <line x1="23" y1="23" x2="37" y2="37" stroke="white" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
        <line x1="37" y1="23" x2="23" y2="37" stroke="white" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
      </g>
    )}
  </svg>
);

// ── Intent definitions ────────────────────────────────────────────────────────
// Each intent has: tags (keywords to match), response (text), chips (quick replies)
const intents = [

  /* ── Greeting ── */
  {
    topic: null,
    tags: ["hi", "hello", "hey", "howdy", "yo", "morning", "evening", "afternoon", "sup", "what's up", "start", "begin"],
    response: `Hey! 👋 I'm **SHISIYA**, Litheesh's personal AI assistant.\n\nI know everything about him — his skills, projects, work experience, education, and how to reach him. What would you like to know?`,
    chips: ["Who is Litheesh?", "His skills", "His projects", "Contact info"],
  },

  /* ── Who / About ── */
  {
    topic: "About Litheesh",
    tags: ["who is litheesh", "about litheesh", "tell me about", "introduce", "background", "summary", "overview", "who are", "about him", "litheesh velakaturi", "rambabu"],
    response: `**Litheesh Velakaturi Rambabu** is an AI & ML Engineer based in **New York, NY** 🚀\n\nHe's finishing a **Master of Science in Engineering Science (Artificial Intelligence)** at the University at Buffalo (SUNY) and works across:\n\n• Time-series forecasting and gradient-boosted models\n• LLM agents, RAG and fine-tuning (LoRA/QLoRA)\n• Computer vision pipelines\n• Production ML APIs with Docker, CI/CD and monitoring\n\nHe's currently an **AI Engineering Intern at Origin Studios**, and previously worked at **Isahghan Minds** and **ESI Software**.`,
    chips: ["His experience", "His education", "His skills", "Contact him"],
  },

  /* ── Education ── */
  {
    topic: "Education",
    tags: ["education", "study", "studying", "degree", "university", "college", "school", "buffalo", "ub", "suny", "vtu", "ksit", "bachelor", "master", "masters", "graduate", "academic", "qualification"],
    response: `**Education** 🎓\n\n**Master of Science in Engineering Science (Artificial Intelligence)**\nState University of New York at Buffalo, Buffalo, NY\nAug 2025 – Dec 2026\n\n**Bachelor of Engineering in Artificial Intelligence and Machine Learning**\nVisvesvaraya Technological University (KSIT)\nBangalore, India | Dec 2020 – Jun 2024`,
    chips: ["His experience", "His skills", "Contact him"],
  },

  /* ── Experience / Work ── */
  {
    topic: "Work experience",
    tags: ["years of experience", "how many years", "how long has", "experience", "work", "job", "career", "employment", "worked", "working", "company", "professional", "internship", "intern", "origin", "ganson", "isahghan", "esi", "coincent", "freelance", "engineer", "position"],
    response: `**Work experience**

**AI Engineering Intern, Origin Studios**
Aug 2026 – present · Remote
• Forecasts song popularity from 100M+ records; XGBoost led at 0.89 AUC

**Software AI Engineer, Isahghan Minds**
Dec 2023 – Aug 2025 · Bangalore
• LLM chatbots on AWS that cut manual work 60%+
• Computer vision inspection: 2 hours down to 15 minutes

**Software Engineer Intern, ESI Software**
Aug 2023 – Nov 2023 · Bangalore
• Graph-database data layer, 40% faster data access for ML

**Machine Learning Intern, Coincent.ai**
Apr 2023 – May 2023
• Dog breed classifier at 90–95% accuracy

**Freelance Web Developer**
Mar 2023 – present
• Production sites for e-commerce, healthcare and furniture clients`,
    chips: ["Origin Studios work", "His projects", "Contact him"],
  },

  /* ── Origin Studios / forecasting ── */
  {
    topic: "Origin Studios",
    tags: ["origin studios", "origin", "ganson", "music", "song", "popularity", "forecast", "forecasting", "time series", "time-series", "xgboost", "lightgbm", "catboost", "artist-blind"],
    response: `**Origin Studios — AI Engineering Intern** 🎵\nAug 2026 – Present · Remote\n\n• Time-series models that forecast each song's popularity trend over the next **7 to 14 days**, from Python pipelines over **100M+ records**\n• An **artist-blind** approach that removes artist identity from training, so a strong song by an unknown artist isn't missed\n• Benchmarked XGBoost, LightGBM, CatBoost and Random Forest: **XGBoost led with 0.89 AUC** for hits and **0.46 R²** for popularity\n• Classified songs into 10 genres at **71.8% accuracy** and predicted mood at **0.87 AUC** from audio features alone\n• Top drivers of song success: genre, danceability, loudness, instrumentalness and energy`,
    chips: ["His experience", "His skills", "His projects"],
  },

  /* ── Skills (general) ── */
  {
    topic: "Skills",
    tags: ["skills", "technologies", "tech", "stack", "language", "framework", "library", "tool", "expertise", "proficient", "knows", "capable", "programming", "coding", "technical"],
    response: `**Technical Skills** ⚙️\n\n**ML & Modeling:** XGBoost, LightGBM, CatBoost, Random Forest, PyTorch, TensorFlow, scikit-learn, time-series forecasting, computer vision, reinforcement learning (Stable-Baselines3, Gymnasium), statistical testing, model evaluation\n\n**LLMs & Agents:** LLM fine-tuning (LoRA/QLoRA), RAG, LangGraph/LangChain, Hugging Face, MCP, LLM-as-judge, re-ranking\n\n**Serving & Cloud:** FastAPI, REST APIs, Docker, AWS (EC2, S3, Lambda), GPU inference (CUDA), CI/CD, pytest, Linux\n\n**Data & Databases:** Pandas, NumPy, feature engineering, PostgreSQL, MongoDB, ChromaDB, FAISS, Pinecone\n\n**Languages:** Python, C++, SQL, Java, JavaScript`,
    chips: ["Python & ML", "LLM experience", "His projects", "Contact him"],
  },

  /* ── Python / ML stack ── */
  {
    topic: "Python & ML stack",
    tags: ["ml skills", "python", "pytorch", "tensorflow", "keras", "numpy", "pandas", "scikit", "matplotlib", "data science"],
    response: `Litheesh works mainly in **Python** and its ML ecosystem:\n\n**Modeling:** PyTorch, TensorFlow, scikit-learn, XGBoost, LightGBM, CatBoost\n**Data:** Pandas, NumPy, SQL, feature engineering\n**LLMs:** LangGraph, LangChain, LlamaIndex, Hugging Face\n**Serving:** FastAPI, Flask, Docker, pytest, GitHub Actions\n\nHe uses Python across all his professional roles and projects.`,
    chips: ["LLM experience", "His projects", "His experience"],
  },

  /* ── LLM / GenAI ── */
  {
    topic: "LLMs & agents",
    tags: ["llm experience", "llm skills", "nlp skills", "llm", "large language model", "langchain", "langgraph", "openai", "gpt", "hugging face", "rag", "lora", "qlora", "fine-tun", "generative", "genai", "chatbot ai", "nlp", "bert", "transformer", "vector", "embedding", "agent", "agents", "mcp"],
    response: `Litheesh has hands-on **LLM, RAG & agent** experience:\n\n• **Multi-Agent RAG Platform** with LangGraph: precision@k **68% → 87%**, hallucinations **−48%**, inference cost **−93%**\n• **Agent Flight Recorder**: traces agent runs and turns failures into regression tests\n• **Enterprise GenAI RAG API**: hybrid BM25 + TF-IDF retrieval, PII redaction, OpenAI / Azure / Gemini\n• Fine-tuned open-weight LLMs with **LoRA/QLoRA** at Isahghan Minds\n• Deployed **LLM chatbots on AWS**, cutting manual intervention **60%+**\n• Built an **MCP server** with CI/CD and LLM-as-judge evaluation`,
    chips: ["Multi-agent RAG platform", "Agent Flight Recorder", "His experience"],
  },

  /* ── Computer Vision ── */
  {
    topic: "Computer vision",
    tags: ["cv skills", "cv experience", "computer vision", "opencv", "yolo", "yolov8", "image", "detection", "segmentation", "cnn", "visual", "object detection", "cv", "inspection"],
    response: `Litheesh has solid **Computer Vision** experience:\n\n• At Isahghan Minds, CV pipelines with real-time inference on production image streams replaced manual inspection, at **70%+ detection accuracy**, cutting inspection time from **2 hours to 15 minutes**\n• **Brain tumor segmentation** using a pixel-level CNN (**95%+ accuracy**)\n• **Dog breed classification** with ResNet/EfficientNet transfer learning (90–95%)`,
    chips: ["Brain Tumor project", "His experience", "His skills"],
  },

  /* ── Cloud / DevOps ── */
  {
    topic: "Serving & MLOps",
    tags: ["mlops skills", "aws", "cloud", "docker", "sagemaker", "deploy", "deployment", "devops", "ci/cd", "pipeline", "container", "production", "mlops", "drift", "monitoring", "serving"],
    response: `**Serving & MLOps** ☁️\n\n• **AWS** (EC2, S3, Lambda) for LLM chatbots and ML services\n• **GPU inference (CUDA)** behind REST APIs, shipped via CI/CD\n• **ML Model Serving Pipeline**: versioned model registry, Flask + Docker + gunicorn, and drift monitoring with the Population Stability Index\n• **Multi-Agent RAG Platform**: 99.2% uptime at P95 latency under 1,800 ms, with circuit breakers and retries\n• pytest suites and GitHub Actions on every project`,
    chips: ["Model serving pipeline", "His experience", "His skills"],
  },

  /* ── Projects (general) ── */
  {
    topic: "Projects",
    tags: ["project", "projects", "built", "portfolio", "work done", "what has he made", "show projects", "all projects"],
    response: `**Litheesh's Projects** 🛠️\n\n**AI / ML:**\n• 🤝 Multi-Agent RAG Platform — LangGraph, precision@k 68% → 87%\n• 🛰️ Agent Flight Recorder — failure analysis & regression tests for LLM agents\n• 📚 Enterprise GenAI RAG API — hybrid search, multi-provider LLM layer\n• 📈 ML Model Serving Pipeline — training, deployment & drift monitoring\n• ❄️ SmartSnow — deep RL snow plow routing for Buffalo\n• 🤖 AI Code Suggester, 🧠 Brain Tumor Segmentation, 🌐 NLTA extension, 🗳️ Blockchain e-Voting\n\n**Web Development:**\n• 🛒 Anbu CocoMart, 🪑 KS Modular, 🦷 AuSmile Dental, 🏢 Stavat\n\nAsk me about any specific project for details!`,
    chips: ["Multi-agent RAG platform", "Agent Flight Recorder", "SmartSnow", "Web projects"],
  },

  /* ── Multi-Agent RAG Platform ── */
  {
    topic: "Multi-Agent RAG Platform",
    tags: ["best llm project", "best project", "flagship", "strongest project", "top project", "multi-agent", "multi agent", "support operations", "triage", "precision@k", "hallucination", "multi-agent rag"],
    response: `**Multi-Agent RAG Platform for Support Operations** 🤝\n\n• Microservice platform (Python, FastAPI, Docker) where **LangGraph** orchestrates RAG, extraction and triage agents\n• Serves **30K+ requests/month** at **40%** higher throughput\n• Retrieval pipeline (Chroma/FAISS, re-ranking) plus a QLoRA classifier lifted precision@k from **68% to 87%**\n• Cut hallucinations **48%** and inference cost **93%** vs. direct LLM calls\n• MCP server and REST API with CI/CD, LLM-as-judge, circuit breakers and retries: **99.2% uptime** at P95 under 1,800 ms`,
    chips: ["Agent Flight Recorder", "His LLM skills", "Other projects"],
  },

  /* ── Agent Flight Recorder ── */
  {
    topic: "Agent Flight Recorder",
    tags: ["flight recorder", "agent flight", "observability", "regression", "tracing", "spans", "hdbscan", "umap", "mcnemar"],
    response: `**Agent Flight Recorder** 🛰️\nFailure analysis and regression testing for LLM agents.\n\n• Records every LLM and tool call as structured spans in SQLite, tracing **about 700 runs across 120 tasks** via FastAPI\n• Finds failures with rule-based checks, LLM-as-judge scoring and embedding clustering (sentence-transformers, HDBSCAN, UMAP): **0.76 precision, 0.56 recall** on 100 labeled failures\n• Turns failed traces into test cases and compares agent versions with Wilson intervals and McNemar's test\n• A CI gate blocks releases when the pass rate drops by more than **7 points**`,
    chips: ["Multi-agent RAG platform", "His LLM skills", "Other projects"],
  },

  /* ── Enterprise GenAI RAG API ── */
  {
    topic: "Enterprise GenAI RAG API",
    tags: ["enterprise", "rag api", "hybrid search", "bm25", "llamaindex", "pii", "guardrail", "gemini", "azure"],
    response: `**Enterprise GenAI RAG API** 📚\n\n• RAG service (Python, FastAPI, Docker) with **hybrid retrieval** fusing TF-IDF cosine search and BM25, with cited sources and per-hit scores\n• LlamaIndex ingestion, token-aware chunking and grounded prompting\n• Provider-agnostic LLM layer for **OpenAI, Azure OpenAI and Google Gemini**, plus an offline provider for CI\n• Guardrails that **redact PII** before indexing or any provider call and reject prompt-injection attempts\n• Offline pytest suite (9 tests) and GitHub Actions CI`,
    chips: ["Model serving pipeline", "His LLM skills", "Other projects"],
  },

  /* ── ML Model Serving Pipeline ── */
  {
    topic: "Model Serving Pipeline",
    tags: ["model serving", "serving pipeline", "model registry", "flask", "gunicorn", "psi", "population stability", "support-ticket", "ticket"],
    response: `**ML Model Serving Pipeline** 📈\nTraining, deployment and drift monitoring for support-ticket triage.\n\n• scikit-learn TF-IDF + logistic regression, stratified held-out evaluation and a **versioned model registry**, so the evaluated model is exactly the deployed one\n• Flask API (health, predict with per-class probabilities, metrics, metadata) in Docker with gunicorn\n• **Drift monitoring** with the Population Stability Index to flag when retraining is needed\n• Offline pytest suite (6 tests) and GitHub Actions CI`,
    chips: ["Enterprise RAG API", "His MLOps skills", "Other projects"],
  },

  /* ── SmartSnow ── */
  {
    topic: "SmartSnow",
    tags: ["smartsnow", "smart snow", "snow", "plow", "reinforcement", "rl", "ppo", "dqn", "a2c", "gymnasium", "stable-baselines", "osmnx"],
    response: `**SmartSnow — Deep RL for Urban Snow Plow Routing** ❄️\n\n• Buffalo's road network (OSMnx: **5,191 nodes, 8,040 edges**) as a Gymnasium environment with NOAA-calibrated snowfall\n• State space cut **200×** (8,040D to 40D) with Louvain community clustering\n• A dense clearance-mode reward gave a **17× clearance gain**\n• PPO, A2C, DQN and MaskablePPO trained for **10M timesteps** on dual NVIDIA L40S GPUs\n• In high snowfall, DQN cleared **80%** of critical arterial roads vs. **0%** for a greedy baseline`,
    chips: ["His ML skills", "Other projects", "Contact him"],
  },

  /* ── Code Suggester ── */
  {
    topic: "AI Code Suggester",
    tags: ["code suggester", "code suggestion", "ide", "codellama", "code llama", "code completion", "peft", "sagemaker", "onnx", "torchscript", "quantization"],
    response: `**AI-Powered Code Suggester in IDEs** 💻\n\nFine-tuned CodeLlama-7B for intelligent IDE code completions.\n\n• Fine-tuned on **50K+ Python functions** with LoRA/PEFT → **+28% accuracy**\n• **4-bit quantization** cut GPU memory by **60%** with zero quality loss\n• Custom tokenizer: latency from **800ms → 250ms**\n• Deployed on **AWS SageMaker** as FastAPI REST API\n• Full CI/CD with ONNX/TorchScript for automated retraining & deployment\n\n**Stack:** Python, CodeLlama-7B, LoRA/PEFT, FastAPI, AWS SageMaker, ONNX`,
    chips: ["His LLM skills", "His experience", "Other projects"],
  },

  /* ── Brain Tumor ── */
  {
    topic: "Brain Tumor Segmentation",
    tags: ["brain tumor", "brain", "tumor", "mri", "medical", "segmentation", "clinical", "benign", "malignant", "pixel"],
    response: `**Brain Tumor Segmentation** 🧠\n\nEnd-to-end ML pipeline for MRI classification and pixel-level tumor segmentation.\n\n• Full pipeline: benign vs. malignant **MRI scan classification**\n• **Pixel-level segmentation** using CNN for clinical decision-making\n• **CNN achieved 95%+** on precision, recall & F1\n• Benchmarked CNN vs. KNN vs. SVM — CNN won across all metrics\n• OpenCV preprocessing standardized inputs across varied scan qualities\n\n**Stack:** Python, TensorFlow, CNN, OpenCV, scikit-learn`,
    chips: ["Dog Breed project", "His CV skills", "Other AI projects"],
  },

  /* ── NLTA Extension ── */
  {
    topic: "NLTA extension",
    tags: ["nlta", "multilingual", "browser extension", "translation", "translate", "chrome extension", "language detection", "chrome", "extension", "50 language"],
    response: `**NLTA — Multilingual Browser Extension** 🌐\n\nReal-time language detection and translation Chrome extension.\n\n• Detects non-native content with **~80% accuracy**\n• Translates across **50+ languages** in **150–300ms** (ChatGPT + BERT)\n• Served **1,000–5,000 active users**\n• Python FastAPI backend for low-latency NLP processing\n• Boosts cross-cultural accessibility by **30%**\n• Seamless UI — integrates into any webpage without disruption\n\n**Stack:** JavaScript, React, Chrome API, Python, FastAPI, BERT, ChatGPT`,
    chips: ["His NLP skills", "Code Suggester", "Other projects"],
  },

  /* ── Blockchain / e-Voting ── */
  {
    topic: "Blockchain e-voting",
    tags: ["blockchain project", "blockchain", "voting", "e-voting", "ethereum", "smart contract", "decentralized", "fraud", "election", "immutable"],
    response: `**Decentralized e-Voting System using Blockchain** 🗳️\n\nFraud-resistant voting combining blockchain + AI anomaly detection.\n\n• **Ethereum blockchain** for tamper-proof vote storage\n• **AI anomaly detection** to flag fraudulent voting patterns\n• Smart contracts enforce vote immutability\n• Cryptographic verification prevents double-voting\n\n📄 **Published in IARJSET** — Vol 11, Issue 5, 2024\n\n**Stack:** Blockchain, Python, AI, Smart Contracts`,
    chips: ["His publication", "Other AI projects", "Contact him"],
  },

  /* ── Dog Breed ── */
  {
    topic: "Dog breed classifier",
    tags: ["dog breed", "dog", "breed", "resnet", "efficientnet", "transfer learning", "imagenet", "classification"],
    response: `**Dog Breed Classification** 🐕\n\nTransfer Learning project built during his ML internship at Coincent.ai.\n\n• Multi-class classification using **ResNet & EfficientNet** (ImageNet weights)\n• Achieved **90–95% accuracy** across multiple breed categories\n• Comparative analysis: ResNet vs. EfficientNet vs. MLP\n• Data augmentation pipeline for better generalization on limited data\n\n**Stack:** Python, PyTorch, ResNet, EfficientNet, Transfer Learning`,
    chips: ["Brain Tumor project", "His CV experience", "Other projects"],
  },

  /* ── Web projects ── */
  {
    topic: "Web projects",
    tags: ["web", "website", "frontend", "backend", "full stack", "fullstack", "anbu", "cocomart", "ks modular", "furniture", "ecommerce", "dental", "ausmile", "stavat", "php", "jquery", "html css"],
    response: `**Web Development Projects** 🌐\n\n🛒 **Anbu CocoMart** — Full e-commerce platform for coconut farmers\n(Live at anbucocomart.in)\n\n🪑 **KS Modular** — Premium modular furniture business website with portfolio gallery, SEO & lead forms\n\n🦷 **AuSmile Dental** — Healthcare website for an Australian dental clinic\n\n🏢 **Stavat Systems** — Corporate website for Bangalore-based company\n\n**Stack:** React, HTML, jQuery, Tailwind CSS, PHP, MySQL`,
    chips: ["His full-stack skills", "AI projects", "Contact him"],
  },

  /* ── Publication / Research ── */
  {
    topic: "Publication",
    tags: ["publication", "published", "paper", "research", "journal", "iarjset", "academic", "article", "research paper"],
    response: `📄 **Research Publication**\n\n**"A Decentralized e-Voting System using Blockchain"**\n\nPublished in **IARJSET**\n(International Advanced Research Journal in Science, Engineering and Technology)\n**Volume 11, Issue 5 — 2024**\n\nThe paper presents a secure e-voting architecture using Ethereum blockchain combined with AI-based anomaly detection to prevent electoral fraud and guarantee transparent, trustworthy results.`,
    chips: ["Blockchain project", "His AI projects", "Contact him"],
  },

  /* ── Role fit ── */
  {
    topic: "Role fit",
    tags: ["fit for", "good fit", "right fit", "fde", "forward deployed", "why hire", "why should", "strength", "strengths", "suitable", "qualified", "ai engineer role", "ml engineer role", "stand out"],
    response: `Yes. Litheesh builds AI end to end, from the model to the API it runs behind.\n\n• Shipped LLM chatbots on AWS at Isahghan Minds that cut manual work 60%+\n• Built a multi-agent RAG platform serving 30K+ requests a month at 99.2% uptime\n• Works across LLMs and RAG, classic ML and forecasting, and production serving with FastAPI, Docker and CI/CD`,
    chips: ["Best LLM project?", "His experience", "Is he available?"],
  },

  /* ── Certifications ── */
  {
    topic: "Certifications",
    tags: ["certification", "certifications", "certificate", "certified", "oracle", "oci", "databricks", "mathworks", "credential", "credentials", "achievement", "achievements", "award", "awards"],
    response: `**Certifications and recognition**\n\n• Oracle Cloud Infrastructure 2024 Generative AI Certified Professional\n• Databricks Lakehouse Fundamentals, Databricks University Alliance\n• MathWorks Machine Learning Onramp\n• Machine Learning with Python internship, Coincent\n• Published in IARJSET (2024): a decentralized e-voting system using blockchain`,
    chips: ["His publication", "His skills", "Contact info"],
  },

  /* ── Contact ── */
  {
    topic: "Contact",
    tags: ["contact", "reach", "email", "phone", "linkedin", "hire", "connect", "get in touch", "message", "talk", "meet", "opportunity", "job", "position", "recruit", "hiring", "available for"],
    response: `**Contact Litheesh** 📬\n\n📧 **Email:** vrlitheesh2002@gmail.com\n📧 **University:** litheesh@buffalo.edu\n📱 **Phone:** (716) 368-9971\n💼 **LinkedIn:** linkedin.com/in/litheesh-rambabu\n📍 **Location:** New York, NY, USA\n\nHe's open to **full-time roles**, **research collaborations**, **freelance projects**, and **internships** in AI/ML and web engineering.\n\n⏱ Usually responds within 24 hours.`,
    chips: ["His skills", "His projects", "His experience"],
  },

  /* ── Location ── */
  {
    topic: "Location",
    tags: ["location", "where", "city", "country", "based", "live", "buffalo", "new york", "india", "bangalore", "timezone"],
    response: `**Location** 📍\n\nLitheesh is currently based in **New York, NY, USA**, and is finishing his Master's in AI at the University at Buffalo.\n\nHe's originally from **Bangalore, India**, where he completed his Bachelor's in AI & ML (VTU / KSIT).\n\n**Timezone:** EST (UTC −5)`,
    chips: ["His education", "Contact him"],
  },

  /* ── Availability ── */
  {
    topic: "Availability",
    tags: ["available", "availability", "open to", "looking for", "seeking", "full time", "fulltime", "internship opportunities", "hire me", "open for work"],
    response: `Litheesh is currently **open to opportunities** 🟢\n\n✅ Full-time AI/ML Engineering roles\n✅ Research collaborations\n✅ Freelance & contract projects\n✅ AI/ML internships\n\n📧 Reach him at: **vrlitheesh2002@gmail.com**\n💼 Or on LinkedIn: **linkedin.com/in/litheesh-rambabu**\n\n⏱ Usually responds within 24 hours.`,
    chips: ["His skills", "Contact info", "His projects"],
  },

  /* ── Thank you ── */
  {
    topic: null,
    tags: ["thank", "thanks", "thank you", "appreciate", "helpful", "great", "awesome", "cool", "nice", "perfect", "good job"],
    response: `You're welcome! 😊 Happy to help anytime.\n\nIf you'd like to connect with Litheesh directly, feel free to reach out at **vrlitheesh2002@gmail.com** or on LinkedIn!`,
    chips: ["Contact info", "His projects", "His experience"],
  },

  /* ── Bye ── */
  {
    topic: null,
    tags: ["bye", "goodbye", "see you", "later", "cya", "good night", "take care", "farewell"],
    response: `Goodbye! 👋 Feel free to come back anytime.\n\nDon't forget — Litheesh is always reachable at **vrlitheesh2002@gmail.com** or on LinkedIn!`,
    chips: ["Contact info"],
  },

  /* ── What is SHISIYA ── */
  {
    topic: "About this assistant",
    tags: ["what is shisiya", "who are you", "shisiya", "your name", "what are you", "introduce yourself", "about you", "what can you do"],
    response: `I'm **SHISIYA** 🤖 — Litheesh's personal AI assistant built into this portfolio.\n\nI'm trained on his full resume, projects, experience, skills, and more. I can answer any question about him instantly!\n\nTry asking me about his projects, skills, work history, or how to get in touch.`,
    chips: ["Who is Litheesh?", "His projects", "Contact info"],
  },
];

// ── Response matching engine ──────────────────────────────────────────────────
const FALLBACK = {
  topic: "no exact match",
  response: `I don't have an answer for that yet. I can tell you about Litheesh's **projects**, **experience**, **skills**, **education**, **certifications** or how to **contact** him.`,
  chips: ["His projects", "His experience", "His skills", "Contact info"],
};

// Strip emoji and stray spacing so every answer reads clean.
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu;
function clean(text) {
  return text
    .replace(EMOJI, "")
    .split("\n")
    .map((line) => line.replace(/ {2,}/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
intents.forEach((intent) => { intent.response = clean(intent.response); });
FALLBACK.response = clean(FALLBACK.response);

// Common shorthand and spellings people type.
const SYNONYMS = [
  [/\bexp\b/g, "experience"],
  [/\bproj(s)?\b/g, "projects"],
  [/\bcerts?\b/g, "certifications"],
  [/\bresume\b|\bcv file\b/g, "experience skills"],
  [/\btech stack\b/g, "skills"],
  [/\bml\b/g, "ml skills machine learning"],
  [/\bai\b/g, "ai"],
  [/\bmail\b/g, "email"],
  [/\bnumber\b/g, "phone"],
  [/\bhire\b|\bhiring\b/g, "hire available"],
];

function normalize(input) {
  let text = ` ${input.toLowerCase()} `
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9@'.+/\- ]+/g, " ")
    .replace(/\s+/g, " ");
  for (const [pattern, replacement] of SYNONYMS) text = text.replace(pattern, replacement);
  return text.trim();
}

const GENERIC = new Set(["tell me about", "about him", "who are", "summary", "overview", "background", "introduce"]);

function findResponse(input) {
  const lower = normalize(input);

  let bestIntent = null;
  let bestScore = 0;

  for (const intent of intents) {
    let score = 0;
    for (const tag of intent.tags) {
      // Short tags ("hi", "ub", "cv") must be whole words, so "his" isn't read as a greeting.
      const hit = tag.length <= 3 ? new RegExp(`\\b${tag}\\b`).test(lower) : lower.includes(tag);
      if (hit) {
        // Longer phrases score higher; filler phrases barely count.
        score += GENERIC.has(tag) ? 1 : tag.split(" ").length + 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  return bestScore > 0 ? { ...bestIntent, score: bestScore } : FALLBACK;
}

// ── Simple markdown renderer (handles **bold** and \n) ────────────────────────
function renderInline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function renderText(text) {
  const blocks = text.split("\n\n");
  return blocks.map((block, b) => (
    <div key={b} className={b > 0 ? "mt-3" : ""}>
      {block.split("\n").map((line, i) =>
        line.startsWith("•") ? (
          <div key={i} className="mt-1 flex gap-2.5">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full" style={{ background: "#ffb020" }} />
            <span>{renderInline(line.replace(/^•\s*/, ""))}</span>
          </div>
        ) : (
          <div key={i}>{renderInline(line)}</div>
        )
      )}
    </div>
  ));
}

// ── Agent steps ───────────────────────────────────────────────────────────────
// What the assistant actually does for each answer, shown step by step.
const STEP_MS = 220;
const AMBER = "#ffb020";

function stepsFor(result) {
  if (!result.topic) return [];
  return [
    "Plan: understand the question",
    `Search resume · ${result.topic}`,
    "Write the answer",
  ];
}

const Spinner = () => (
  <motion.span
    className="inline-block h-3 w-3 rounded-full border-[1.5px] border-transparent"
    style={{ borderTopColor: AMBER, borderRightColor: AMBER }}
    animate={{ rotate: 360 }}
    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
  />
);

const StepList = ({ steps, reveal }) => (
  <div
    className="w-full rounded-2xl px-4 py-3 font-mono text-[12px] leading-6 text-[#e4e4e7]"
    style={{ background: "rgba(255,176,32,0.05)", border: "1px solid rgba(255,176,32,0.18)" }}
  >
    {steps.slice(0, Math.min(reveal + 1, steps.length)).map((step, i) => (
      <div key={step} className="flex items-center gap-3">
        <span className="flex w-3 justify-center" style={{ color: AMBER }}>
          {i < reveal ? "✓" : <Spinner />}
        </span>
        <span className={i < reveal ? "" : "text-[#a1a1aa]"}>{step}</span>
      </div>
    ))}
  </div>
);

const AnswerCard = ({ text }) => (
  <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.2 }}
    className="w-full rounded-2xl px-4 py-3.5 text-[14px] leading-relaxed text-[#e4e4e7]"
    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}
  >
    {renderText(text)}
  </motion.div>
);

const GREETING = {
  id: 0,
  sender: "bot",
  text: `Hi, I\'m **SHISIYA**, Litheesh\'s assistant. Ask me about his projects, experience, skills or how to reach him.`,
  chips: ["Fit for an FDE role?", "Best LLM project?", "Is he available?", "Contact info"],
  steps: [],
  reveal: 0,
};

// ── Main Chatbot Component ────────────────────────────────────────────────────
const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [lastChip, setLastChip] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const timers = useRef([]);

  // Auto-scroll to bottom on new messages and steps
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 150);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const sendMessage = (text, fromChip = false) => {
    if (!text.trim() || isTyping) return;
    setLastChip(fromChip ? text : null);
    const result = findResponse(text);
    const steps = stepsFor(result);
    const botId = Date.now() + 1;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "user", text: text.trim() },
      { id: botId, sender: "bot", text: result.response, chips: result.chips || [], steps, reveal: 0 },
    ]);
    setInput("");
    setIsTyping(true);

    // Tick each step off in turn, then show the answer.
    const total = Math.max(steps.length, 1);
    for (let n = 1; n <= total; n += 1) {
      timers.current.push(
        setTimeout(() => {
          setMessages((prev) => prev.map((m) => (m.id === botId ? { ...m, reveal: n } : m)));
          if (n === total) setIsTyping(false);
        }, n * STEP_MS)
      );
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    sendMessage(input);
  };

  const latestBot = [...messages].reverse().find((m) => m.sender === "bot");
  const chips = latestBot?.chips || [];

  return (
    <>
      {/* ── Chat panel ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Ask my agent"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-2 bottom-2 z-50 flex max-h-[calc(100dvh-1rem)] flex-col overflow-hidden rounded-3xl shadow-2xl
                       sm:inset-x-auto sm:bottom-[176px] sm:right-6 sm:w-[400px] sm:max-h-[min(620px,calc(100vh-200px))]"
            style={{ background: "#131318", border: "1px solid rgba(255,176,32,0.35)" }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 flex-shrink-0"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="flex min-w-0 items-center gap-3">
                <LogoMark size={44} className="h-11 w-11 shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-display text-[19px] font-extrabold uppercase leading-none tracking-[-0.02em] text-white">
                    Ask my agent
                  </h3>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#4ade80]" />
                    <p className="truncate font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#a1a1aa]">
                      Shisiya · answers from my resume
                    </p>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[15px] text-[#d4d4d8] transition-colors hover:bg-white/10 hover:text-white"
                style={{ border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)" }}
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5 sm:py-5 flex flex-col gap-3"
              style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(255,255,255,0.15) transparent" }}
              aria-live="polite"
            >
              {messages.map((msg) =>
                msg.sender === "user" ? (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#6a5ae0] px-4 py-2.5 text-[14px] leading-relaxed text-white">
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className="flex flex-col gap-2.5">
                    {msg.steps.length > 0 && <StepList steps={msg.steps} reveal={msg.reveal} />}
                    {msg.reveal >= Math.max(msg.steps.length, msg.id === 0 ? 0 : 1) && <AnswerCard text={msg.text} />}
                  </div>
                )
              )}
              <div ref={bottomRef} />
            </div>

            {/* Suggestions + input */}
            <div className="flex-shrink-0 px-4 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              {chips.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {chips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendMessage(chip, true)}
                      disabled={isTyping}
                      className="rounded-full px-3.5 py-1.5 text-[13px] transition-colors hover:text-white disabled:opacity-50"
                      style={{
                        color: lastChip === chip ? "#ffffff" : "#a1a1aa",
                        border: `1px solid ${lastChip === chip ? AMBER : "rgba(255,255,255,0.12)"}`,
                        background: "rgba(255,255,255,0.02)",
                      }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 rounded-2xl py-1.5 pl-4 pr-1.5 focus-within:border-[rgba(255,176,32,0.5)]"
                style={{ background: "#0a0a0f", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, skills or availability…"
                  aria-label="Ask a question"
                  className="min-w-0 flex-1 bg-transparent py-2 text-[16px] sm:text-[14px] text-white outline-none placeholder:text-[#71717a]"
                />
                <motion.button
                  type="submit"
                  aria-label="Send"
                  disabled={!input.trim() || isTyping}
                  whileTap={{ scale: 0.92 }}
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-[18px] font-semibold text-[#131318] transition-opacity disabled:opacity-40"
                  style={{ background: AMBER }}
                >
                  →
                </motion.button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── MoonOrb floating toggle ──────────────────────────────────────────── */}
      <div className={`fixed bottom-[100px] right-4 sm:right-6 z-50 items-center ${isOpen ? "hidden sm:flex" : "flex"}`}>

        {/* SHISIYA label badge — slides in from right when chat is closed */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 12, scale: 0.92 }}
              animate={{ opacity: 1, x: 0,  scale: 1 }}
              exit={{ opacity: 0, x: 12, scale: 0.92 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mr-2 px-3 py-1.5 rounded-xl text-white text-[11px] font-bold tracking-widest select-none pointer-events-none"
              style={{
                background: "linear-gradient(135deg, rgba(0,206,168,0.12), rgba(191,97,255,0.12))",
                border: "1px solid rgba(0,206,168,0.28)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
              }}
            >
              SHISIYA
            </motion.div>
          )}
        </AnimatePresence>

        {/* The orb button itself */}
        <motion.button
          onClick={() => setIsOpen((v) => !v)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          animate={!isOpen ? {
            y: [0, -6, 0, -3, 0],
            transition: { duration: 3, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }
          } : { y: 0 }}
          className="relative flex items-center justify-center rounded-full"
          style={{
            width: 62,
            height: 62,
            filter: isOpen
              ? "drop-shadow(0 0 8px rgba(0,206,168,0.4)) drop-shadow(0 0 18px rgba(191,97,255,0.25))"
              : "drop-shadow(0 0 14px rgba(0,206,168,0.65)) drop-shadow(0 0 30px rgba(191,97,255,0.4))",
            transition: "filter 0.3s ease",
          }}
        >
          <MoonOrbSVG size={62} isOpen={isOpen} />

          {/* Pulse dot — online indicator, hidden when open */}
          {!isOpen && (
            <span className="absolute top-0.5 right-0.5 z-10">
              <span className="relative flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-65" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#4ade80]" />
              </span>
            </span>
          )}
        </motion.button>
      </div>
    </>
  );
};

export default Chatbot;
export { findResponse, renderText, intents };

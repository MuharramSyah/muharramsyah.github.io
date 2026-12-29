import type {
  Certification,
  Project,
  SkillGroup,
  StackGroup,
  TimelineItem,
} from "./types";

export function projectSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const projects: Project[] = [
  {
    title: 'Hermes Virtual Office',
    blurb:
      "A live 3D mission-control office for a crew of Hermes AI agents. Each agent is a character whose status follows the Kanban board in real time; clickable boards, TVs, and server racks open review, dashboard, and config panels with guarded actions. Agents can drive the office themselves over MCP.",
    tags: ['Next.js', 'Three.js', 'TypeScript', 'MCP'],
    image: '/assets/images/hermes-office.jpg',
    links: {
      demo: "http://43.173.6.214:3000/#/office",
    },
    year: '2026',
    stack: ['AI / ML', 'Full Stack', 'Web App'],
  },
  {
    title: "Multi-Node GB10 Inference Cluster",
    year: "2026",
    tags: ["Infrastructure", "LLM Inference"],
    blurb:
      "Designed and deployed a two-node NVIDIA GB10 (Grace Blackwell) inference cluster over dual-rail ConnectX-7 200GbE RDMA, serving vision-language models with multi-node tensor-parallel vLLM for the AGIS document-intelligence platform. On real documents, Gemma 4 31B (TP=2) scaled throughput ~6x (17→106 tok/s) from 1 to 8 concurrent requests at 100% success — about 510 documents per hour.",
    overview:
      "A two-node LLM inference cluster built from two ASUS Ascent GX10 systems (NVIDIA GB10 Grace Blackwell, 128 GB unified memory, aarch64), linked directly over ConnectX-7 200 GbE and running a single vLLM server whose model is split across both nodes with tensor parallelism — serving vision-language models for the AGIS document-intelligence platform under SSH-only access.\n\n" +
      "Scope & Responsibilities\n\n" +
      "- Cluster networking: brought up dual-rail ConnectX-7 200 GbE (RoCE) with static IPs and MTU 9000 via netplan, using rollback-safe procedures so remote SSH access was never lost.\n\n" +
      "- Interconnect validation: verified the links with jumbo-frame ping and nccl-tests (all_reduce_perf) to confirm NCCL ran over RDMA rather than TCP.\n\n" +
      "- Multi-node vLLM: authored Docker Compose for 2-node tensor parallelism (headless worker, per-interface NCCL tuning, host networking, digest-pinned images) behind one OpenAI-compatible endpoint.\n\n" +
      "- Topology selection: compared tensor, data, and expert parallelism for dense and MoE models against latency or throughput targets.\n\n" +
      "- Model evaluation: tested Qwen3.6-35B-A3B-FP8, Gemma 4 31B, Nemotron 3 Nano Omni, Nemotron 3.5 Super VL, and Qwen4-35B-A3B-FP8, and evaluated FP8/NVFP4 checkpoints and MTP speculative decoding.\n\n" +
      "- Benchmarking & accuracy: built in-house tooling to measure extraction speed and accuracy on real AGIS documents.\n\n" +
      "- Documentation: wrote an end-to-end runbook from cabling to running model, with a 17-case troubleshooting table.\n\n" +
      "Key Results\n\n" +
      "- Gemma 4 31B (TP=2) throughput scaled ~6x — from 17.4 to 106.4 tok/s — as concurrency rose from 1 to 8 requests, at 100% success and roughly 510 documents per hour.\n\n" +
      "- Both ConnectX-7 rails ran at 200 Gb/s with MTU 9000 and ~1 ms jumbo-frame ping latency, and held across reboots.\n\n" +
      "- Tensor parallelism split model weights evenly across nodes: 17.4 GiB per node from a 34.89 GiB checkpoint.\n\n" +
      "- Benchmarking on real documents surfaced issues hidden in the averages: prefix-cache-inflated TTFT (~0.4 s reported vs ~2.4 s real), JSON output truncated at the 1,024-token limit, and a max-num-seqs capacity cap.\n\n" +
      "Impact\n\n" +
      "Model and topology decisions for AGIS were grounded in real document workloads rather than public benchmarks, backed by a reusable runbook and benchmarking tools (vbench, veval) the team can use to repeat the setup and compare models.",
    stack: [
      "vLLM",
      "NVIDIA GB10 / Grace Blackwell",
      "ConnectX-7 200GbE",
      "RDMA / RoCE",
      "NCCL",
      "Tensor Parallelism",
      "FP8 / NVFP4",
      "Docker Compose",
      "netplan",
      "aarch64",
    ],
    image: "/assets/images/DGX-spark-cluster.png",
  },
  {
    title: "Advanced Generative Intelligent System (AGIS)",
    year: "2025",
    tags: ["Generative AI", "LLM Orchestration"],
    blurb:
      "Built an AI knowledge platform for banking & insurance that ingests BRDs, FSDs, and regulatory docs into an agentic RAG repository — powering context-aware chat, automated test-case generation, and impact analysis. Cut manual QA/documentation effort and shortened SDLC time-to-market while tightening compliance.",
    overview:
      "AGIS (Advanced Generative Intelligent System) is a knowledge-management platform for banking & insurance built on ML, NLP, Agentic AI, and multi-modal capabilities. It centralizes fragmented enterprise knowledge — BRDs, FSDs, policies, regulatory guidelines — into a dynamic, continually-refined repository integrated with JIRA, Confluence, ALM QC, and internal data systems.\n\n" +
        "Core capabilities: \n\n" +
        "\n(1) Intelligent chat — context-aware chatbot retrieves information from the knowledge base via NLP. \n" +
        "\n(2) Automated test generation — AI-led test cases improve QA coverage and defect detection while cutting time-to-market.\n" +
        "\n(3) Impact analysis — automated risk assessment for core-banking, payment, and regulatory updates enables safer deployments. \n" +
        "\n(4) Multi-dimensional analytics — actionable insights per organization/domain/program/project. \n" +
        "\n(5) Role-based access + governance — enterprise-grade security across all data flows." +
        "\n\nOutcome: \n" +
        "faster requirements-to-deployment cycles, reduced redundant effort, stronger regulatory compliance, and real-time operational monitoring that supports fraud detection and continuous improvement.",
    stack: [
      "Agentic AI",
      "RAG",
      "NLP",
      "Vision Language Models",
      "JIRA",
      "Confluence",
      "ALM QC",
      "PostgreSQL",
      "ChromaDB",
    ],
    links: {
      demo: "https://fuxion.ai",
    },
    image: "/assets/images/AGIS-MAIN.png",
  },
  {
    title: "Call Center Intelligence",
    year: "2025",
    tags: ["NLP", "Speech Analytics"],
    blurb:
      "Transforming customer service from resolving issues into driving new sales while fixing messy request categories. Using a smart framework that combines customer data and artificial intelligence in three steps, call processing, request grouping, and staff scoring are now fully automated in just 5 seconds, neatly organizing 80% of all customer interactions.",
    overview: "This project aims to modernize Customer Care Management (CCM) by leveraging cloud infrastructure and Generative AI to automate call processing, analyze customer interactions, and turn support operations into a sales-driving channel\n\n" +
        "Problem & Strategic Goal\n\n" +
        "\nTransform Customer Care Management (CCM) from a traditional post-sales support line into an active sales channel, while resolving complex KIP structures and managing Auto-KIP classification challenges.\n" +
        "\nApproach: Implement an AI & Analytics framework integrating SCV data, network signals, and GenAI across three implementation phases (Phase 1: CX Dashboard & Chatbot, Phase 2: Auto-KIP & Summarization, Phase 3: Live Call Analysis & Smart IVR).\n" +
        "\n\nSolutions & Technical Tools: \n" +
        "\n - Audio Transcription: Process customer-agent conversation audio using AWS Lambda, Amazon SNS, and OpenAI Whisper (Post Voice2Text).  \n" +
        "\n - Sentiment Analysis & Summarization: Leverage GenAI and NLP to calculate customer satisfaction, analyze sentiment, and automatically summarize interactions.  \n" +
        "\n - Classification & Evaluation: Execute multi-level predictive Auto-KIP classification and evaluate agent performance scores. \n" +
        "\n\n Outcomes: Completed the entire end-to-end process (transcription, summarization, sentiment analysis, KIP classification, and agent evaluation) in ~5.2 seconds, covering 80% of total customer interactions",
    stack: [
      "Dify",
      "AWS Lambda",
      "AWS Step function",
      "OpenAI Whisper",
      "AWS S3",
      "AWS Transcribe",
    ],
    image: "/assets/images/CCM.png",
    links: {
      code: "https://github.com/MuharramSyah/lambda-openai-transcribe"
    }
  },
  {
    title: "SQL Intelligence",
    year: "2025",
    tags: ["NLP", "Text-to-SQL"],
    blurb:
      "SQL Intelligence is an open-source Python framework that translates natural language into accurate SQL using RAG. By pairing your database schemas, documentation, and reference queries with custom LLMs, SQL Intelligence lets non-technical users query complex databases effortlessly while keeping sensitive data secure. Boost data accuracy, slash analyst ticket backlogs, and automate insights seamlessly.",
    image: "/assets/images/Text-to-SQL.png",
    overview: "SQL Intelligence is an open-source, AI-driven framework that leverages Retrieval-Augmented Generation (RAG) to convert plain-text questions into syntactically precise SQL queries. It bridges the gap between natural human language and complex relational database schemas.\n\n" +
        "Core Capabilities\n\n" +
        "\n - RAG-Driven Text-to-SQL Generation: Combines database DDL (schemas), business documentation, and golden SQL example pairs in a vector database. It feeds relevant metadata into the LLM context to construct accurate queries.  \n" +
        "\n - Self-Learning Capability: Automatically trains on successful user queries and corrected edge cases, progressively improving accuracy for complex, company-specific dataset queries over time.  \n" +
        "\n - Pluggable Architecture (BYO Model & DB): Decouples the reasoning engine from specific platforms. Works natively with various database engines (PostgreSQL, MySQL, Snowflake, BigQuery, SQLite) and LLM backends (OpenAI, Anthropic, Gemini, Ollama).  \n" +
        "\n - Dual-Output & Automatic Visualization: Executes generated SQL queries and presents outputs as both raw tabular data and interactive Plotly visual charts optimized for non-technical consumption.  \n" +
        "\n - Enterprise Security & Privacy: Keeps actual database content isolated from the external LLM—only schema metadata and reference prompts are passed, enabling safe local or cloud deployment.  \n" +
        "\nKey Outcomes: \n\n" +
        "\n - 80%+ Reduction in Data Team Backlogs: Eliminates repetitive `pull this data` support tickets, allowing data engineers and analysts to focus on high-impact strategic projects.  \n" +
        "\n - Self-Service Business Intelligence: Enables non-technical domain experts (marketing, sales, finance) to query complex transactional and analytical databases in real time using everyday language.\n" +
        "\n - Higher Query Precision: Achieves significantly higher accuracy than standard zero-shot LLMs on enterprise-grade, multi-table database architectures.\n" +
        "\n - Lower Token Usage & Cost: Dual-output filtering prevents dumping massive database payloads into the LLM context, reducing token overhead while maintaining rapid query execution times.",
    stack: [
      "Dify",
      "Vanna.ai",
      "Chroma DB",
      "OpenAI GPT 4.0",
        "Gemini Text Embedding"
    ],
    links: {
      code: "https://github.com/MuharramSyah/text2sql-vanna.ai"
    }
  },
  {
    title: "LLM Distillation",
    year: "2025",
    tags: ["Model Optimization", "LLM"],
    blurb:
      "This project transfers the high-level reasoning of massive Teacher Models into compact, cost-efficient models like `Qwen 2.5 14B Instruct`. Using Group Relative Policy Optimization (GRPO) via HF Transformers, the Student Model learns autonomous `chain-of-thought` (<think>) processing via reward functions. This matches teacher accuracy on complex logic while cutting training VRAM by 50% and slashing latency.",
    image: "/assets/images/llm-distillation.png",
    overview: "This project bridges the gap between massive proprietary models and compact open-weight models. By migrating advanced reasoning capabilities from a large Teacher Model to a highly efficient Student Model (e.g., Qwen2.5 14B), we deliver deep-thinking AI capabilities at a fraction of the operational cost. \n\n Core Capabilities \n" +
        "\nAutonomous Chain-of-Thought: Empowers the small model to generate structural, step-by-step logical reasoning inside <think> tags before rendering final answers. \n" +
        "\nCritic-Free Reinforcement Learning: Employs Group Relative Policy Optimization (GRPO) via HF Transformers to evaluate group outputs relatively, eliminating the memory-heavy Critic model.\n" +
        "\nRule-Based Reward Alignment: Uses strict programmatic functions (format checking and deterministic code/math verification) to steer the model’s logical behavior. \n\n" +
        "\nExpected Outcomes\n" +
        "\nHigh-Accuracy Sub-Model: Achieves reasoning proficiency on domain-specific logic tasks that closely matches the performance of the giant Teacher Model. \n" +
        "\n50% VRAM Savings: Lowers training hardware barriers, enabling efficient multi-turn reinforcement learning on standard enterprise or mid-tier consumer GPUs via LoRA/QLoRA.\n" +
        "\nProduction-Ready Latency: Drastically slashes time-to-first-token and overall inference latency, providing the speed required for real-time applications.",
    stack: [
      "Unsloth",
      "Deepseek R1",
      "Qwen2.5 3B",
      "Distillation",
      "AWS",
      "GRPO",
      "Transformers",
      "Reasoning Model"
    ],
    links:{
      code: "https://colab.research.google.com/drive/16m7HeP8I3ZHFJ3qvBwx8XLs8heqGVFX_?usp=sharing",
      paper: "https://arxiv.org/abs/2605.08873"
    }
  },
  {
    title: "Composite Repair Integrity Management System (CoRIMS)",
    year: "2024",
    tags: ["Data Systems", "Computer Vision"],
    blurb: "Developed a digital pipeline integrity solution that integrates machine learning and advanced image analytics into a specialized risk assessment framework — automating non-metallic defect evaluation and structural health monitoring. Reduced human error in corrosion analysis and optimized asset lifecycles while tightening groupwide safety compliance.",
    overview:"CoRIMS (Composite Repair Integrity Management System) is an enterprise asset-integrity platform for subsea and offshore pipelines built on Machine Learning, Computer Vision (YOLOv8), IoT, and cloud-based predictive analytics. It centralizes groupwide structural data, inspection logs, and pipeline history into a dynamic, continually-refined digital repository (CoRIMS-DS) integrated with field sensors, ROV footage, and material tracking systems.\n\n" +
        "Core capabilities:\n" +
        "\n(1) Intelligent Vision Analytics: Context-aware computer vision automatically detects, categorizes, and tracks non-metallic or composite repair defects (such as voids and delamination) from visual and ultrasonic inspection logs.\n" +
        "\n(2) Risk-Based Inspection (RBI-C): Proprietary assessment methodology specifically engineered for composite overwraps that replaces standard manual checks with dynamic, real-time risk grading.\n" +
        "\n(3) Prognostic Lifetime Tracker: AI-driven predictive health-scoring models simulate material degradation to calculate precise remaining life, enabling proactive scheduling of preventative maintenance.\n" +
        "\n(4) Cloud Architecture Optimization: Built on an AWS SageMaker backend configured for ultra-efficient real-time inference, cutting compute overheads while scaling groupwide.\n" +
        "\n(5) Governance & Vendor Gateway: Enterprise-grade security protocols combined with a unified portal to systematically test, audit, and authorize new composite repair products against rigid industrial compliance standards.\n\n" +
        "\nOutcome: Accelerated pipeline inspection cycles, elimination of human error in defect detection, 81.6% reduction in cloud operational costs, and the mitigation of costly unplanned shutdowns through high-accuracy (94%–99%) structural failure predictions.",
    image: "/assets/images/corism.jpg",
    stack: [
      "Object Detection",
      "YOLOv8",
      "LabelImg",
      "DJI",
      "AWS",
      "AWS SageMaker",
    ],
    links:{
      demo: "https://corimsds.petronas.com"
    }
  },
  {
    title: "Traffic Anomaly Detection",
    year: "2022",
    tags: ["Computer Vision", "Anomaly Detection"],
    blurb:
      "Deployed a real-time traffic incident risk prediction system using YOLOv4 and the NVIDIA DeepStream SDK over live CCTV feeds. By flagging road anomalies as they happen, the system sped up incident response and cut handling time — improving public safety outcomes on Indonesian highways.",
    image: "/assets/images/anomaly-detection.png",
  },
  {
    title: "Oil Palm Ripeness Grading",
    year: "2022",
    tags: ["Computer Vision", "Agriculture"],
    blurb:
      "Automated ripeness grading of oil-palm fresh fruit bunches with MaskRCNN and TensorFlow Lite, replacing slow, subjective manual assessment. GIS-integrated for efficient field work — determining the right harvest time to improve palm-oil quality, raise harvest efficiency, and reduce waste.",
    image: "/assets/images/oil-palm-ripeness-grading.jpg",
    stack: [
      "Object Detection",
      "MaskRCNN",
      "TensorFlow Lite",
      "Keras",
      "OpenCV",
      "ArcGIS Dashboard",
    ],
  },
  {
    title: "Location Insights from Unstructured Text",
    year: "2021",
    tags: ["NLP", "Geospatial"],
    blurb:
      "Built an NLP pipeline that extracts crime and natural-disaster events — location, time, event type, actors — from X.com (formerly Twitter) posts, geocodes them, and streams them to a live operations dashboard. Gave insurers faster, spatially-aware risk assessment and shorter claim processing times.",
    image: "/assets/images/location-insights-from-unstructured-text.jpg",
    stack: [
      "NLP",
      "spaCy",
      "ArcGIS Notebooks",
      "ArcGIS API for Python",
      "ArcGIS Online",
      "Geocoding",
    ],
  },
  {
    title: "Forest Fire Detection",
    year: "2021",
    tags: ["Computer Vision", "Early Warning"],
    blurb:
      "Built an early-warning system using Sentinel Hub satellite imagery and PyTorch to identify wildfire risks in real time. The pipeline surfaced high-risk zones early, enabling authorities to take preventive action before fires could spread.",
    image: "/assets/images/forest-fire-detection.jpg",
  },
  {
    title: "Wellbore Failure Detection",
    year: "2020",
    tags: ["Computer Vision", "Oil & Gas"],
    blurb:
      "Designed a computer-vision model that links the sphericity and roundness of drilling ditch cuttings to wellbore failure types, identifying drilling risks early — before wireline logging is available — and surfacing each failure as spatial data on a live dashboard to prevent costly broken equipment.",
    image: "/assets/images/wellbore-failure-detection.jpg",
    stack: [
      "Computer Vision",
      "Image Processing",
      "ArcGIS Pro",
      "Image Analyst",
      "ArcGIS Dashboard",
    ],
  },
];

export const timeline: TimelineItem[] = [
  {
    period: "May 2026 – Present",
    role: "Lead AI Engineer",
    company: "AppFuxion Consulting Indonesia",
    location: "Jakarta, Indonesia",
    summary:
      "Leading the development and deployment of AGIS 3.0, a multi-service document intelligence and agentic AI platform; designed its agentic architecture and tuned vLLM serving of a 26B Mixture-of-Experts VLM on NVIDIA GB10 to raise output throughput 2.2x.",
  },
  {
    period: "Sep 2025 – May 2026",
    role: "Senior Machine Learning Engineer",
    company: "AppFuxion Consulting Indonesia",
    location: "Jakarta, Indonesia",
    summary:
      "Developed a high-performance Document Extraction engine powered by Vision Language Models (VLM) to transform unstructured visual data into a structured Knowledge Base for the AGIS Platform.",
  },
  {
    period: "Aug 2024 – Jan 2025",
    role: "Machine Learning Engineer",
    company: "Petronas Digital Sdn Bhd",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "Spearheaded the optimization of AWS SageMaker systems for real-time inference, achieving an 81.6% reduction in operational and cloud costs.",
  },
  {
    period: "Feb 2023 – May 2024",
    role: "Engineering Lead",
    company: "Esri Indonesia",
    location: "Jakarta, Indonesia",
    summary:
      "Directed a team of 6 engineers, resolving technical challenges and improving team efficiency; architected microservices integrated with secure, high-performance internal API gateways.",
  },
  {
    period: "May 2020 – Feb 2023",
    role: "Data Scientist",
    company: "Esri Indonesia",
    location: "Jakarta, Indonesia",
    summary:
      "Built a real-time traffic anomaly detection system using YOLOv4 and NVIDIA DeepStream, enabling faster incident response and improved public safety outcomes.",
  },
  {
    period: "Mar 2018 – Mar 2019",
    role: "AI Scientist (Intern)",
    company: "Telkom Indonesia",
    location: "Jakarta, Indonesia",
    summary:
      "Deployed object detection with YOLO across 16 CCTV systems in Rest Area Management to improve traffic flow on highways in Indonesia.",
  },
];

export const stackGroups: StackGroup[] = [
  {
    label: "Modeling & Research",
    items:
      "PyTorch · TensorFlow · Hugging Face Transformers · Qwen3-VL / Qwen2.5 · YOLO · MaskRCNN · Deformable-DETR · PaddleOCR · Unsloth · Fine-tuning, quantization (FP8/NVFP4), distillation · Speculative decoding",
  },
  {
    label: "Serving & Orchestration",
    items:
      "vLLM · TensorRT · NVIDIA DeepStream · LangChain / LangGraph · FastAPI · Celery · Redis · Dify / n8n · Claude Code SDK",
  },
  {
    label: "Data & Retrieval",
    items:
      "PostgreSQL · PostGIS · ChromaDB · Memgraph · MinIO / RustFS · Kafka · RAG · Document intelligence (OCR, layout, tables) · PyMuPDF",
  },
  {
    label: "Infrastructure",
    items:
      "NVIDIA GB10 / DGX Spark (Blackwell, aarch64) · Multi-GPU H200 / A40 · AWS SageMaker / Lambda / ECR · Azure ML · Docker / Podman · Kubernetes · CI/CD · MLflow · ConnectX-7 200GbE · NCCL / distributed inference",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Machine Learning",
    items: ["Deep Learning", "LLMs & Generative AI", "Model Distillation", "MLOps"],
  },
  { label: "NLP & Data", items: ["NLP", "Text-to-SQL", "Data Pipelines", "SQL"] },
  { label: "Computer Vision", items: ["Object Detection", "Anomaly Detection", "Video Analytics"] },
  { label: "Tools", items: ["Python", "PyTorch / TensorFlow", "Cloud Deployment", "Docker"] },
];

export function findProjectBySlug(slug: string): Project | null {
  return projects.find((p) => projectSlug(p.title) === slug) ?? null;
}

export const MARQUEE_KEYWORDS = [
  "Generative AI",
  "Vision Language Models",
  "vLLM",
  "PyTorch",
  "Qwen3-VL",
  "DGX Spark",
  "Distillation",
  "RAG",
  "LangGraph",
  "PaddleOCR",
  "Document Intelligence",
  "Text-to-SQL",
  "NCCL",
  "Kafka",
  "Object Detection",
];

export const certifications: Certification[] = [
  {
    name: "Microsoft Certified: Azure AI Engineer Associate",
    issuer: "Microsoft",
    issued: "Mar 2022",
    expired: "Mar 2023",
    credentialUrl:
      "https://www.credly.com/badges/982c5a7f-6a97-4ae5-b8f5-32aa0fafff0d",
  },
  {
    name: "Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft",
    issued: "Mar 2022",
    credentialUrl:
      "https://www.credly.com/badges/8789f3d6-0ee1-4347-a58c-4730400127aa",
  },
  {
    name: "TensorFlow Developer Certificate",
    issuer: "TensorFlow Certificate Program",
    issued: "Mar 2021",
    expired: "Mar 2024",
    credentialUrl:
      "https://www.credential.net/d46476fd-a1d4-4f9a-8f20-7b72b523f97e",
  },
  {
    name: "ArcGIS Developer Foundation 2201",
    issuer: "Esri",
    issued: "Mar 2023",
    credentialUrl:
      "https://www.credly.com/badges/b606772d-64a1-4b46-a36a-a58c3665e560",
  },
  {
    name: "PCAP – Certified Associate in Python Programming",
    issuer: "OpenEDG Python Institute",
    issued: "Mar 2021",
    credentialUrl:
      "https://www.credly.com/badges/42562aa8-c20b-4df9-85bc-00d6dc703ef9",
  },
  {
    name: "Architecting with Google Cloud Platform (Specialization)",
    issuer: "Coursera",
    issued: "Nov 2019",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/QRXJQZ45BTAM",
  },
];

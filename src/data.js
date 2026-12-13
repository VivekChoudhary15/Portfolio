// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Vivek Kumar Choudhary',
  shortName: 'Vivek',
  initials: 'VC',
  roles: [
    'AI / ML Engineer',
    'LLM & Agents Builder',
    'Deep Learning Researcher',
    'Full-Stack Developer',
  ],
  headline:
    'I build LLM agents, make deep learning models faster, and ship the full-stack apps around them.',
  intro:
    'CSE undergrad at IIT Mandi. Most recently a Product Engineering Intern at Sprinklr, where I built a multi-agent documentation system and cut its LLM cost by 30%.',
  location: 'Mandi, Himachal Pradesh, India',
  email: 'officialvivek1502@gmail.com',
  // Resume PDF served from /public. Set to '' to hide the Resume buttons.
  resume: '/Vivek_Kumar_Choudhary_Resume.pdf',
  // Drop a square photo at public/photo.jpg and it appears automatically.
  // Until that file exists, an initials monogram is shown instead.
  photo: '/photo.jpg',
  openTo: 'Open to SDE, ML and GenAI roles',
  socials: [
    { label: 'GitHub', handle: 'VivekChoudhary15', url: 'https://github.com/VivekChoudhary15', icon: 'github' },
    { label: 'LinkedIn', handle: 'vivek-choudhary', url: 'https://www.linkedin.com/in/vivek-choudhary-015b2b287/', icon: 'linkedin' },
    { label: 'LeetCode', handle: 'VivekChoudhary15', url: 'https://leetcode.com/u/VivekChoudhary15/', icon: 'code' },
    { label: 'Codeforces', handle: 'VivekChoudhary1502', url: 'https://codeforces.com/profile/VivekChoudhary1502', icon: 'code' },
  ],
}

// Lines typed out by the terminal card in the hero.
export const terminal = [
  { cmd: 'whoami', out: ['vivek: B.Tech CSE @ IIT Mandi · CGPA 8.93'] },
  { cmd: 'cat experience.log', out: ['Sprinklr: Product Engineering Intern (LLM agents)', 'IKSHMA, IIT Mandi: ML Research Intern (EEG)'] },
  { cmd: 'ls projects --featured', out: ['deblurdiff/  tabularis/  fingan/  multiconer/  web-summarizer/'] },
  { cmd: './stats --top', out: ['LeetCode Knight (1919) · Codeforces Specialist (1480)', '2nd / 50 teams @ HCLTech DL Hackathon'] },
]

export const stats = [
  { value: 30, suffix: '%', label: 'LLM inference cost cut at Sprinklr' },
  { value: 2.5, suffix: '×', decimals: 1, label: 'faster diffusion deblurring' },
  { value: 1919, label: 'LeetCode rating · Knight, top 4.2%' },
  { value: 8.93, decimals: 2, label: 'CGPA at IIT Mandi' },
]

export const about = {
  paragraphs: [
    "I'm a final-year Computer Science student at IIT Mandi. I like problems that sit between research and product: taking a model that works in a notebook and making it fast, cheap and useful for real users.",
    "At Sprinklr I designed a LangGraph multi-agent system that writes documentation for software entities, then cut its LLM bill by 30% with dependency-aware batching. Before that I worked on EEG sleep-stage research at IKSHMA, and in class projects I've sped up diffusion models, fine-tuned vision-language models and trained multilingual NER ensembles.",
    "Outside the model zoo I build full-stack apps in React, Node and FastAPI, grind competitive programming, and help run IIT Mandi's programming, robotics and design clubs.",
  ],
  focus: [
    { title: 'LLM agents & tooling', text: 'LangGraph / LangChain pipelines, MCP, tool orchestration, cost-aware batching.' },
    { title: 'Efficient deep learning', text: 'Training-free inference speedups, mixed precision, caching, faster samplers.' },
    { title: 'Vision & language models', text: 'Table extraction with VLMs, multilingual NER, diffusion-based watermarking.' },
    { title: 'Product engineering', text: 'React / Next.js frontends, FastAPI & Node backends, deployed and monitored.' },
  ],
}

export const experience = [
  {
    company: 'Sprinklr',
    role: 'Product Engineering Intern',
    period: 'Jun 2026 – Jul 2026',
    location: 'Gurugram, India',
    summary: 'Worked on AI-generated, context-aware documentation for Sprinklr’s software entities.',
    points: [
      'Scaled a context-aware documentation pipeline to support **5 additional software entities**, generating documentation automatically from JSON metadata.',
      'Designed a **type-agnostic LangGraph multi-agent system** with tool orchestration and multi-step reasoning, so the agent picks tools and strategies based on each entity’s context.',
      'Reduced **LLM inference cost by 30%** through dependency-aware batching while keeping an average documentation **quality score of 95%**.',
    ],
    stack: ['LangGraph', 'LangChain', 'MCP', 'Python', 'LLMs'],
    metrics: [
      { value: '30%', label: 'lower LLM cost' },
      { value: '95%', label: 'avg. doc quality' },
      { value: '+5', label: 'entity types' },
    ],
  },
  {
    company: 'IKSHMA, IIT Mandi',
    role: 'Machine Learning Research Intern',
    period: 'Aug 2024 – Jan 2025',
    location: 'Remote',
    summary: 'Research on EEG-based sleep stage classification.',
    points: [
      'Optimized the EEG signal-processing and feature-extraction pipeline, **cutting preprocessing time by 60%** and speeding up downstream sleep-stage classification.',
      'Worked with a cross-functional research team to build a **reusable Python package for EEG analysis**, making the code modular, maintainable and reproducible for future studies.',
    ],
    stack: ['Python', 'Signal Processing', 'NumPy', 'ML'],
    metrics: [{ value: '60%', label: 'faster preprocessing' }],
  },
]

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'llm', label: 'GenAI & NLP' },
  { id: 'cv', label: 'Vision & Diffusion' },
  { id: 'ml', label: 'ML & Optimization' },
  { id: 'web', label: 'Full-Stack' },
  { id: 'hw', label: 'Robotics & Hardware' },
]

export const projects = [
  {
    id: 'deblurdiff',
    title: 'DeblurDiff Acceleration',
    tagline: 'Training-free speedups for diffusion-based image deblurring',
    year: '2026',
    categories: ['cv'],
    featured: true,
    stack: ['PyTorch', 'Stable Diffusion', 'ControlNet', 'DeepCache', 'A-FloPS', 'FP16'],
    metrics: [
      { value: '2.5×', label: 'faster DDIM inference' },
      { value: '24.38', label: 'PSNR' },
      { value: '0.739', label: 'SSIM' },
    ],
    problem:
      'DeblurDiff restores real-world blurry photos with a Stable Diffusion backbone. The results look great, but 50-step sampling makes every image slow and expensive to process.',
    approach: [
      'Kept the original checkpoint untouched and changed only the inference pipeline, so every speedup is training-free.',
      'Sampling-step truncation: DDIM 50 → 20 steps.',
      'FP16 mixed precision for the SD UNet, ControlNet and LKPN UNet, while keeping the VAE, CLIP and GroupNorm in FP32 for stability.',
      'DeepCache: reuses deep UNet features across neighbouring timesteps, with per-branch caching for classifier-free guidance and tiled inference.',
      'A-FloPS: reinterprets the ε-prediction model as a flow-matching velocity field and integrates it with a second-order adaptive exponential integrator.',
    ],
    results: [
      '2.5× faster inference from step truncation, with no change to the trained weights.',
      'Best fidelity of 24.38 PSNR / 0.739 SSIM with the A-FloPS variant.',
      'Compared all four techniques side by side on the same benchmark.',
    ],
    links: { github: 'https://github.com/VivekChoudhary15/DeblurDiff' },
  },
  {
    id: 'tabularis',
    title: 'Tabularis',
    tagline: 'Extract tables from PDFs & images, then chat with them',
    year: '2025',
    categories: ['llm', 'cv'],
    featured: true,
    stack: ['PyTorch', 'Table Transformer', 'Pix2Struct', 'Qwen3', 'FastAPI', 'Next.js', 'Weights & Biases'],
    metrics: [
      { value: '2nd / 50', label: 'HCLTech DL Hackathon' },
      { value: 'PDF → CSV', label: 'table extraction' },
      { value: 'Chat', label: 'QA with history' },
    ],
    problem:
      'Tables trapped in scanned PDFs and screenshots are hard to search or analyse. OCR flattens their structure, and plain LLMs can’t read images reliably.',
    approach: [
      'A Table Transformer preprocessor locates tables, crops them, describes their content and recovers row/column structure.',
      'A fine-tuned Pix2Struct vision-language model turns each cropped table into clean HTML.',
      'The HTML is converted to a downloadable CSV.',
      'Qwen3 answers questions over the extracted table and keeps conversation history for follow-ups.',
      'Served via a FastAPI backend with a Next.js frontend; experiments tracked in Weights & Biases.',
    ],
    results: [
      'Secured 2nd place among 50 teams at the HCLTech Deep Learning Hackathon.',
      'End-to-end flow from a PDF or image to structured HTML/CSV to conversational answers.',
      'Context-aware follow-up questions about the same table.',
    ],
    links: { github: 'https://github.com/VivekChoudhary15/Tabularis' },
  },
  {
    id: 'fingan',
    title: 'FinGAN',
    tagline: 'Synthetic borrower data to fix class imbalance in loan-default prediction',
    year: '2025',
    categories: ['ml'],
    featured: true,
    stack: ['TensorFlow', 'GAN', 'LightGBM', 'XGBoost', 'CatBoost', 'Python'],
    metrics: [
      { value: '50K+', label: 'synthetic profiles' },
      { value: '3', label: 'model soft-voting ensemble' },
      { value: '0.679', label: 'ROC-AUC on real data' },
    ],
    problem:
      'Loan-default datasets are heavily imbalanced: defaulters are rare, so models learn to predict “no default” and miss the cases that matter.',
    approach: [
      'Trained a GAN in TensorFlow to generate 50K+ realistic synthetic borrower profiles for the minority class.',
      'Built a soft-voting ensemble of LightGBM, XGBoost and CatBoost for robustness across imbalanced data.',
      'Evaluated with ROC-AUC, F1, precision-recall curves and confusion matrices, not just accuracy.',
    ],
    results: ['0.679 ROC-AUC on real-world lending data.', 'Better minority-class sampling quality than the raw imbalanced set.'],
    links: { github: 'https://github.com/VivekChoudhary15/finGAN' },
  },
  {
    id: 'multiconer',
    title: 'MultiCoNER NER Pipeline',
    tagline: 'Fine-grained multilingual named-entity recognition (SemEval 2023 Task 2)',
    year: '2026',
    categories: ['llm'],
    featured: true,
    stack: ['PyTorch', 'Hugging Face', 'XLM-RoBERTa', 'mDeBERTa', 'Streamlit'],
    metrics: [
      { value: '81', label: 'F1 (multilingual)' },
      { value: '3-seed', label: 'XLM-R-large ensemble' },
      { value: 'Live', label: 'Streamlit demo' },
    ],
    problem:
      'MultiCoNER 2 asks a model to find fine-grained entities (e.g. a specific type of person, product or creative work) across many languages, often in short, context-poor sentences.',
    approach: [
      'Built a clean, modular and observable training pipeline on Hugging Face Transformers with XLM-RoBERTa and mDeBERTa backbones.',
      'Final system: a three-seed XLM-R-large ensemble with retrieval-augmented context.',
      'Streamlit demo shows entity highlights, fine-grained types, token-level BIO tags, each ensemble member’s prediction, and JSON/CoNLL export.',
      'Handles natural text (including punctuation and Chinese characters) as well as dataset-style whitespace tokens.',
    ],
    results: [
      '81 F1 on the multilingual MultiCoNER 2 data.',
      'Interactive demo that runs on CPU, with separate timing for inference and loading.',
    ],
    links: { github: 'https://github.com/VivekChoudhary15/MultiCONER' },
  },
  {
    id: 'web-summarizer',
    title: 'AI Web Page Summarizer',
    tagline: 'Paste a URL, get a TL;DR and key points',
    year: '2026',
    categories: ['llm', 'web'],
    featured: true,
    stack: ['React', 'Vite', 'FastAPI', 'BeautifulSoup', 'Groq', 'Gemini', 'Vercel'],
    metrics: [
      { value: 'Live', label: 'on Vercel' },
      { value: '2', label: 'LLM providers' },
      { value: 'SSRF', label: 'safe fetching' },
    ],
    problem: 'Long articles take minutes to read when you only need the gist.',
    approach: [
      'A React frontend sends the URL to a FastAPI backend.',
      'The backend fetches the page, strips scripts, navigation, headers and footers, and keeps the main article content.',
      'Requests to localhost and private networks are blocked to prevent SSRF.',
      'Groq (gpt-oss-120b) or Gemini 2.5 Flash returns structured JSON: title, TL;DR and key points.',
      'Deployed on Vercel: a static React build plus FastAPI running as a Python serverless function.',
    ],
    results: ['Live demo anyone can try, with a copy-to-clipboard summary card.'],
    links: {
      github: 'https://github.com/VivekChoudhary15/ai-web-summarizer',
      demo: 'https://ai-web-summarizer-rho.vercel.app',
    },
  },
  {
    id: 'videoseal',
    title: 'VideoSeal / BiometricSEAL',
    tagline: 'Imperceptible biometric watermarks for human-generated media',
    year: '2025',
    categories: ['cv'],
    featured: false,
    stack: ['PyTorch', 'Stable Diffusion', 'U-Net', 'SA-1B'],
    metrics: [
      { value: '92.5%', label: 'watermark retrieval' },
      { value: '<1%', label: 'false positives' },
      { value: '35%', label: 'less training overhead' },
    ],
    problem:
      'As AI-generated images spread, there needs to be a way to prove an image came from a real person without visibly altering it.',
    approach: [
      'Diffusion-based pipeline that embeds biometric signatures invisibly into images.',
      'U-Net encoder-decoder trained on Meta’s SA-1B dataset with cosine-similarity and perceptual losses.',
      'Balanced MSE, perceptual and adversarial losses; used early stopping and frozen encoders to train faster.',
    ],
    results: ['92.5% watermark retrieval accuracy with a <1% false-positive rate.', '35% less training overhead over a 4-month project.'],
    links: { github: 'https://github.com/VivekChoudhary15/BiometricSEAL' },
  },
  {
    id: 'applymatrix',
    title: 'ApplyMatrix',
    tagline: 'Full-stack job portal for candidates and recruiters',
    year: '2025',
    categories: ['web'],
    featured: false,
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Clerk', 'Tailwind', 'Sentry'],
    metrics: [
      { value: 'RBAC', label: 'via Clerk' },
      { value: 'Live', label: 'on Vercel' },
      { value: 'Sentry', label: 'monitoring' },
    ],
    problem: 'Job seekers and recruiters need one place to post, apply and track applications.',
    approach: [
      'Clerk authentication with role-based access for candidates and recruiters.',
      'Candidates browse, filter and apply with resume upload, and track application status.',
      'Recruiters register companies, post and edit listings, toggle visibility and review applicants.',
      'Cloudinary for file storage; deployed on Vercel with Sentry for errors and performance.',
    ],
    results: ['End-to-end application tracking for both sides of hiring.'],
    links: { github: 'https://github.com/VivekChoudhary15/ApplyMatrix', demo: 'https://apply-matrix.vercel.app' },
  },
  {
    id: 'momsa',
    title: 'Multi-Objective Moth Swarm',
    tagline: 'MOMSA optimizer benchmarked and applied to portfolio selection',
    year: '2026',
    categories: ['ml'],
    featured: false,
    stack: ['Python', 'NumPy', 'SciPy', 'Optimization'],
    metrics: [
      { value: '7', label: 'ZDT/DTLZ benchmarks' },
      { value: '3', label: 'baselines compared' },
      { value: 'Markowitz', label: 'finance case study' },
    ],
    problem: 'Reproduce and test a recent nature-inspired multi-objective optimizer (Sharifi et al., Scientific Reports 2021).',
    approach: [
      'Modular implementations of single-objective MSA and multi-objective MOMSA with archive and crowding-distance selection.',
      'Benchmarked on ZDT1–4, ZDT6, DTLZ1–2 against NSGA-II, SPEA2 and MOEA/D.',
      'Applied MOMSA to long-only mean-variance portfolio selection and validated against the closed-form Markowitz frontier (SciPy SLSQP).',
    ],
    results: ['Reusable harness with Pareto-dominance, crowding-distance and archive utilities.'],
    links: { github: 'https://github.com/VivekChoudhary15/Multi-Objective-MothSwarmAlgo' },
  },
  {
    id: 'lidar',
    title: 'LiDAR Crack Detection',
    tagline: 'Fusing LiDAR and camera data to find structural cracks',
    year: '2025',
    categories: ['hw', 'cv'],
    featured: false,
    stack: ['Raspberry Pi 4', 'RPLiDAR A1M8', 'YOLOv8', 'Python'],
    metrics: [
      { value: '360°', label: 'LiDAR scan' },
      { value: 'RGB + depth', label: 'sensor fusion' },
      { value: 'Edge', label: 'on Raspberry Pi' },
    ],
    problem: 'Visual inspection of cracks is slow, and cameras alone miss depth information.',
    approach: [
      'RPLiDAR A1M8 for 360° range scanning plus a Pi Camera Module 3 for RGB.',
      'YOLOv8 fine-tuned on a custom crack dataset.',
      'Runs on a Raspberry Pi 4 and combines both sensors in one detection loop.',
    ],
    results: ['Portable crack detector running fully on-device.'],
    links: { github: 'https://github.com/VivekChoudhary15/LiDAR_Based_CrackDetection' },
  },
  {
    id: 'ros-robot',
    title: 'Teleoperated Robot with ROS',
    tagline: 'Wi-Fi controlled robot, my first-semester build',
    year: '2023',
    categories: ['hw'],
    featured: false,
    stack: ['ROS', 'C++', 'NodeMCU ESP8266', 'rosserial'],
    metrics: [
      { value: '8', label: 'directions' },
      { value: 'Wi-Fi', label: 'control link' },
      { value: 'Sem 1', label: 'first build' },
    ],
    problem: 'Drive a robot remotely from a laptop keyboard.',
    approach: [
      'NodeMCU ESP8266 with an L298N motor driver controls the DC motors.',
      'ROS with rosserial over Wi-Fi turns keyboard input into movement commands.',
    ],
    results: ['Forward, backward, turning and diagonal movement controlled from a laptop.'],
    links: { github: 'https://github.com/VivekChoudhary15/Teleoperating-Robot-using-ROS' },
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'C++', 'JavaScript', 'C', 'SQL'] },
  { group: 'ML & Deep Learning', items: ['PyTorch', 'TensorFlow', 'Hugging Face', 'LightGBM', 'XGBoost', 'CatBoost', 'YOLOv8'] },
  { group: 'GenAI & Agents', items: ['LangGraph', 'LangChain', 'MCP', 'Stable Diffusion', 'VLMs', 'Groq', 'Gemini'] },
  { group: 'Web & Backend', items: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Flask', 'Tailwind', 'REST APIs'] },
  { group: 'Data & Cloud', items: ['MongoDB', 'MySQL', 'Vercel', 'Render', 'Weights & Biases', 'Sentry'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Linux', 'VS Code', 'MATLAB', 'ROS', 'Raspberry Pi'] },
]

export const achievements = [
  {
    title: '2nd place: HCLTech Deep Learning Hackathon',
    text: 'Ranked 2nd among 50 teams with Tabularis, a table extraction and QA system built on vision-language models.',
    icon: 'trophy',
    project: 'tabularis',
  },
  {
    title: '800+ algorithmic problems solved',
    text: 'Across LeetCode, Codeforces and other platforms.',
    icon: 'code',
  },
]

// Ratings as of the date below. Update these numbers from your profiles now and then.
export const competitive = {
  asOf: 'Dec 2026',
  profiles: [
    {
      platform: 'LeetCode',
      handle: 'VivekChoudhary15',
      url: 'https://leetcode.com/u/VivekChoudhary15/',
      rating: 1919,
      title: 'Knight',
      details: ['Top 4.22% globally'],
      color: '#ffa116',
    },
    {
      platform: 'Codeforces',
      handle: 'VivekChoudhary1502',
      url: 'https://codeforces.com/profile/VivekChoudhary1502',
      rating: 1480,
      title: 'Specialist',
      details: ['Max rating 1480'],
      color: '#03a89e',
    },
  ],
}

export const leadership = [
  {
    title: 'Core Team Member',
    org: 'Programming, Robotronics & Designauts Clubs, IIT Mandi',
    period: '2023 – Present',
    text: 'Organized workshops, technical events and student outreach across three clubs.',
  },
  {
    title: 'Co-Convener',
    org: 'Annual Sports Fest 2025, IIT Mandi',
    period: '2025',
    text: 'Led end-to-end execution of the institute’s annual sports fest with 200+ volunteers: supervised 10 teams, oversaw sponsorship, managed event timelines and coordinated communication across organizing units.',
  },
  {
    title: 'Teaching Assistant',
    org: 'IIT Mandi',
    period: '2025 – Present',
    text: 'Teaching assistant for undergraduate courses:',
    terms: [
      { course: 'Python and Data Science', batch: "Batch '30", period: 'Aug – Dec 2026' },
      { course: 'Deep Learning and Applications', period: 'Jan – May 2026' },
      { course: 'Python and Data Science', batch: "Batch '29", period: 'Aug – Dec 2025' },
    ],
  },
]

export const education = {
  school: 'Indian Institute of Technology, Mandi',
  degree: 'B.Tech in Computer Science and Engineering',
  period: 'Aug 2023 – Present',
  cgpa: '8.93 / 10',
  coursework: [
    'Data Structures & Algorithms',
    'Design of Algorithms',
    'Operating Systems',
    'Computer Networks',
    'Artificial Intelligence',
    'Deep Learning & Applications',
    'Generative AI',
    'Statistical Learning',
    'Data Science I, II, III',
    'Information & Database Systems',
    'Software Engineering',
    'Information Security & Privacy',
    'Foundations of Cryptography',
    'Mathematical Foundations of CS',
  ],
}

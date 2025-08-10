/* ===== Utilities ===== */
const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

const io = new IntersectionObserver((entries)=>entries.forEach(e=>{
  if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
}), {threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const parallax = document.querySelector('.parallax');
if (parallax){
  parallax.addEventListener('mousemove', e=>{
    const r=parallax.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    parallax.style.transform=`perspective(900px) rotateX(${y*-5}deg) rotateY(${x*5}deg)`;
  });
  parallax.addEventListener('mouseleave', ()=> parallax.style.transform='perspective(900px) rotateX(0) rotateY(0)');
}

/* ===== Projects (cards short, modal long) ===== */
const projects = [
  { id:'proj-d3',
    title:'Mutual Fund Category & Performance Visualization (D3.js)',
    description:'Interactive bar, scatter (brushing), treemap with zoom/tooltips; GitHub Pages.',
    tags:['D3.js','JavaScript','Visualization','GitHub Pages','HTML/CSS'],
    meta:'Feb 2025 – May 2025 · Associated with Kent State University',
    overview:
      'Designed and implemented an interactive web-based dashboard using D3.js to explore mutual fund performance metrics and asset distribution by category. Delivered multi-dimensional, browser-rendered financial visualizations.',
    bullets:[
      'Three core modules: • Bar chart (expense ratios vs multi-year returns) • Scatter plot (dynamic axes, brushing, tooltips) • Treemap (zoom in/out, tooltips) ',
      'UI interactions: filtering, sorting, transitions to enhance exploration.',
      'Built fully interactive visualizations with D3 v7 (tooltips, zoom, brushing, category filters).',
      'Modular, reusable components for future expansion/integration.',
      'Comparative analysis of asset allocation & return-efficiency trade-offs across fund types.',
      'Optimized SVG rendering; minimal JS dependencies for real-time performance.',
      'Deployed on GitHub Pages for public access and demos.'
    ],
    stack:['D3.js','JavaScript','HTML/CSS','Data Visualization']
  },
  { id:'proj-loanrisk',
    title:'Cloud-Based Loan Risk Analytics (GCP + BigQuery + Looker)',
    description:'Near real-time dashboards; sub-second queries on 10M+ rows.',
    tags:['GCP','BigQuery','Looker','SQL','Dashboards'],
    meta:'Jan 2025 – Mar 2025',
    overview:
      'Designed and deployed a scalable cloud-native loan risk analytics dashboard on GCP. Processed millions of loan records in BigQuery for near real-time insights into behavior, repayment, risk segmentation, and geographic exposure.',
    bullets:[
      'Modular Looker dashboards with drill-downs, KPI scorecards, multi-level filters.',
      'SQL optimization (partitioning, materialized views) for high performance on large datasets.',
      'End-to-end pipeline from Cloud Storage → BigQuery → Looker.',
      'Visual storytelling for non-technical stakeholders; filterable by segment, location, time.',
      'Integrated ratios, repayment behavior, and risk flags into unified visuals.',
      'Achieved sub-second query response on 10M+ rows via data-model tuning.'
    ],
    stack:['GCP BigQuery','Looker','SQL','Data Modeling','Cloud Storage','Google Data Studio'],
    links:{ 'GitHub Repo':'https://github.com/vengotimuktha/loan-risk-analytics-gcp' }
  },
  { id:'proj-nyc',
    title:'Predictive Modeling of NYC Taxi Fare & Trip Duration (GeoML + XAI)',
    description:'RF/XGBoost/Linear; congestion heatmaps; SHAP interpretability.',
    tags:['XGBoost','SHAP','Geospatial','Time Series','Regression'],
    overview:
      'Built a predictive ML pipeline to analyze the impact of urban congestion on NYC taxi trip duration and fares using historical trips and time-series traffic trends.',
    bullets:[
      'Trained & compared Random Forest, XGBoost, and Linear Regression with tuning & cross-validation.',
      'Geospatial heatmaps to surface neighborhood-level congestion hotspots.',
      'Applied SHAP for transparent analysis of distance, pickup/dropoff, time-of-day effects.',
      'Modeled fare & duration using multi-source taxi and congestion datasets.',
      'Identified high-impact zones and peak windows for ops decisions.',
      'Improved RMSE via feature engineering and model tuning.'
    ],
    stack:['Python','Scikit-learn','XGBoost','SHAP','Pandas','Geospatial Analysis','Time Series'],
    links:{ 'GitHub Repo':'https://github.com/vengotimuktha/NYC--Green--Tax-Data--Data-Science-Project' }
  },
  { id:'proj-privacy',
    title:'Privacy-Preserving Analytics on ECB Financial Transactions',
    description:'Anonymization + risk stratification; Random Forest R²=0.92; GDPR-aligned.',
    tags:['Privacy','GDPR','Random Forest','Explainable AI','Risk Modeling'],
    overview:
      'Led a privacy-focused analytics initiative on ECB transaction data to forecast payment patterns while preserving sensitive information.',
    bullets:[
      'Applied data anonymization, risk stratification, and feature-level risk scoring (GDPR-aligned).',
      'Engineered interaction features from 260K+ observations; trained Linear Regression & Random Forest.',
      'Feature importance analysis; stratified variables into privacy risk tiers.',
      'Aggregated risk scores to assess and mitigate systemic privacy exposure.',
      'Built interpretable models with R² = 0.92 (Random Forest Regressor).',
      'Mapped high-risk variables (e.g., transaction location, OBS status) for compliance insight.'
    ],
    stack:['Python','Scikit-learn','Random Forest','Linear Regression','Data Privacy','Risk Modeling','Explainable AI'],
    links:{ 'GitHub Repo':'https://github.com/vengotimuktha/privacy-risk-modeling-ecb-payments' }
  },
  { id:'proj-climate',
    title:'Probabilistic Climate Forecasting (GPR, LSTM, ARIMA)',
    description:'GPR with uncertainty intervals; RMSE 0.26; MICE imputation.',
    tags:['GPR','LSTM','ARIMA','Time Series','Uncertainty','MICE'],
    overview:
      'Uncertainty-aware climate forecasting framework using probabilistic models on Berkeley Earth dataset; handled century-scale missingness with MICE.',
    bullets:[
      'Compared GPR, ARIMA/SARIMA, and LSTM; evaluated via RMSE, MAE, R².',
      'GPR delivered best accuracy with calibrated confidence intervals (RMSE = 0.26, Land & Ocean).',
      'Visualized uncertainty ranges, seasonal trends, and forecast reliability.',
      'Used MICE + posterior sampling for realistic probabilistic imputation.',
      'Insights support climate policy, risk management, and planning.'
    ],
    stack:['Python','Gaussian Process Regression','LSTM','ARIMA/SARIMA','MICE','Time Series','Visualization'],
    links:{ 'GitHub Repo':'https://github.com/vengotimuktha/climate-forecasting-gpr-lstm-arima' }
  },
  { id:'proj-fltk2d',
    title:'Scientific Visualization: 2D Image Processing (C++ + FLTK)',
    description:'Histogram, smoothing, Sobel edges, transfer functions, undo/redo.',
    tags:['C++','FLTK','Image Processing','GUI'],
    overview:
      'Interactive 2D image processing app for grayscale (.pgm) and color (.ppm) with a custom FLTK GUI.',
    bullets:[
      'Menu-driven controls for real-time transforms; reversible pixel edits via transfer functions.',
      '3×3 average, 3×3 median, 5×5 Gaussian smoothing for noise/detail balance.',
      'Sobel-based edge detection in grayscale & color modes.',
      'Histogram generation after each transform to visualize intensity distribution.',
      'Undo/Redo mechanic via image state swaps for iterative workflows.'
    ],
    stack:['C++','FLTK','GUI Development','Histogram Analysis','Edge Detection','Image Smoothing','Undo/Redo']
  },
  { id:'proj-opengl3d',
    title:'Scientific Visualization: Real-Time 3D Volume Rendering (OpenGL + FLTK)',
    description:'Ray casting with X-Ray/MIP; interactive rotation/zoom; presets.',
    tags:['OpenGL','FLTK','3D','Ray Casting','Visualization'],
    overview:
      'Real-time interactive volumetric renderer for .vol datasets using ray casting with X-Ray and MIP modes.',
    bullets:[
      'Custom ray-casting pipeline with orthographic projection.',
      'Interactive sliders for X/Y/Z rotation, resolution scaling, and precise zoom.',
      'Datasets: CtHead.vol, Engine.vol, FootComplete.vol.',
      'Matrix-based coordinate transforms for smooth rotations.',
      'Extensible, GPU-accelerated framework for exploratory 3D analysis.'
    ],
    stack:['OpenGL','FLTK','Ray Casting','3D Visualization','GPU','Matrix Transforms','GUI']
  },
  { id:'proj-twitter',
    title:'Twitter Sentiment Classification (TF-IDF + ML)',
    description:'1.6M tweets; Logistic Regression @ 88% accuracy; SMOTE & class weighting.',
    tags:['TF-IDF','LogReg','SMOTE','NLP','Seaborn'],
    overview:
      'Analyzed 1.6M tweets (Sentiment140) and built robust sentiment classifiers with a full evaluation framework.',
    bullets:[
      'Advanced preprocessing: noise filtering, lemmatization, stopword removal; TF-IDF features.',
      'Benchmarked LR, Naive Bayes, Random Forest, Gradient Boosting, MLP; best LR at 88% accuracy.',
      'Handled imbalance via SMOTE and class weighting.',
      'Comprehensive reporting with precision/recall/F1 and confusion matrices.',
      'Visual insights via WordClouds and comparison plots.'
    ],
    stack:['Python','Scikit-learn','NLTK','Pandas','Seaborn','Matplotlib','WordCloud','TF-IDF','SMOTE']
  },
  /* ===== Experience  Section ===== */
];

const grid = document.getElementById('projectsGrid');
const search = document.getElementById('search');
const tagFilter = document.getElementById('tagFilter');

(function initProjects(){
  if(!grid) return;

  // tag options
  const tags = new Set();
  projects.forEach(p => (p.tags||[]).forEach(t=>tags.add(t)));
  [...tags].sort().forEach(t=>{
    const opt=document.createElement('option'); opt.value=t; opt.textContent=t; tagFilter.appendChild(opt);
  });

  function card(p){
    const el = document.createElement('article');
    el.className = 'proj-card';
    el.tabIndex = 0; // make focusable for keyboard users
    el.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.description || ''}</p>
      <div class="pills">${(p.tags || []).map(t => `<span class="pill">${t}</span>`).join('')}</div>
    `;

    const open = () => openModal({
      title: p.title,
      meta: p.meta || '',
      overview: p.overview || '',
      contributions: p.bullets || p.contributions || [],
      impact: p.impact || [],
      stack: p.stack || [],
      links: p.links || {}
    });

    el.addEventListener('click', open);
    el.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });

    return el;
  }

  function render(){
    const q=(search?.value||'').toLowerCase(), tag=tagFilter?.value;
    grid.innerHTML='';
    projects
      .filter(p=>!q || p.title.toLowerCase().includes(q) || (p.description||'').toLowerCase().includes(q))
      .filter(p=>!tag || (p.tags||[]).includes(tag))
      .forEach(p=>grid.appendChild(card(p)));
  }

  [search, tagFilter].forEach(el=>el && el.addEventListener('input', render));
  render();
})();

/* ===== Experience: detailed modal data ===== */
const experienceDetails = {
  "xp-omdena": {
    title: "Geospatial Data Scientist — Omdena (TerraScan)",
    meta: "Jun 2025 – Present · New York, United States",
    overview:
      "Developed and deployed an AI-powered geospatial monitoring system (TerraScan API) to track land-use changes, vegetation health, and water resources for post-mining rehabilitation and regulatory compliance. This project addressed a critical business challenge: providing transparent, cost-effective, and automated environmental monitoring without expensive site visits.",
    contributions: [
      "Built a <b>U-Net</b> model with <b>ResNet-34</b> encoder on <b>Sentinel-2</b> imagery for LULC across 8 classes, achieving <b>80.7% pixel accuracy</b> and enabling precise monitoring of environmental recovery.",
      "Processed <b>192+</b> mine sites globally; detected vegetation loss up to <b>35%</b> and water body shrinkage up to <b>18%</b> using <b>NDVI</b>, <b>NDWI</b>, and related indices, generating compliance-ready insights for stakeholders.",
      "Designed and deployed a <b>RESTful API</b> (<b>FastAPI</b> + <b>Docker</b>) for automated GeoTIFF ingestion, NDVI computation, land-cover transition detection, and dynamic email reporting, reducing manual monitoring costs by <b>~70%</b> and delivering analysis in <b>&lt; 1 hour</b>.",
      "Automated workflows using <b>Airflow DAGs</b>, implemented scheduled processing, and developed an interactive dashboard for AOI-based analysis, enabling real-time compliance insights and scalable multi-site monitoring."
    ],
    impact: [
      "Enabled transparent, third-party environmental audits for mining companies.",
      "Reduced dependency on field inspections, cutting monitoring costs by <b>~70%</b>.",
      "Accelerated regulatory reporting, improving stakeholder trust and compliance."
    ],
    stack: ["Python","U-Net","ResNet-34","Sentinel-2","Rasterio","GeoPandas","FastAPI","Docker","Airflow","Google Earth Engine","GCP"]
  },
  "xp-reality": {
    title: "Generative AI Engineer — Reality AI Lab (Open-Source Collaboration)",
    meta: "Feb 2024 – Jun 2025 · New York, United States",
    overview:
      "Designed and deployed a <b>hybrid AI-powered Intelligent Document Processing (IDP)</b> system to automate compliance-heavy financial workflows for mortgage and banking documents. Processed <b>1,000+ financial and mortgage documents</b> (Loan Estimates, Closing Disclosures, W-2, 1040, Bank Statements, Invoices), reducing manual validation by <b>80%</b> and enabling sub-100ms query responses.",
    contributions: [
      "Integrated <b>DistilBERT + LayoutLM</b> for classification & extraction with <b>GPT-4</b> (via <b>LangChain + FAISS</b>) for semantic search and compliance reasoning.",
      "Fine-tuned <b>DistilBERT</b> to achieve <b>86% accuracy</b> (F1: 0.85) across multiple document types.",
      "Built <b>regex + LayoutLM</b> hybrid extraction model with <b>99% precision</b> for APR, SSN, and tax fields.",
      "Automated TRID compliance checks and fraud detection workflows, reducing manual review by <b>80%</b>.",
      "Implemented <b>PII masking</b>, <b>RBAC</b>, and encryption to meet regulatory compliance standards.",
      "Orchestrated <b>Airflow</b> DAGs and <b>MLflow</b> pipelines for retraining, reducing lifecycle time by <b>60%</b>.",
      "Containerized with <b>Docker</b> and deployed to <b>GCP Cloud Run</b> using CI/CD (<b>GitHub Actions</b>), achieving <b>99.9% uptime</b>."
    ],
    impact: [
      "<b>80% reduction</b> in manual validation workload.",
      "Accelerated decision-making with <b>sub-100ms</b> semantic queries.",
      "<b>99.9% uptime</b> and <b>60% faster</b> retraining cycles."
    ],
    stack: [
      "LangChain","GPT-4","FAISS","DistilBERT","LayoutLM","Tesseract OCR",
      "FastAPI","Streamlit","Airflow","MLflow","Docker","GCP Cloud Run","GitHub Actions"
    ]
  },

  "xp-youtube": {
    title: "Applied Data Scientist — YouTube Sentiment Analyzer (Self-Directed)",
    meta: "Aug 2023 – Jan 2024 · United States",
    overview:
      "Designed and deployed an <b>end-to-end sentiment analysis platform</b> to help brands and content creators monitor engagement and flag harmful comments at scale.",
    contributions: [
      "Built a <b>production-grade</b> sentiment analysis pipeline using fine-tuned <b>BERT (bert-base-uncased)</b>, achieving <b>89.2% accuracy</b> across Positive, Neutral, and Negative classes.",
      "Balanced class distribution with <b>SMOTE</b> and <b>EN↔FR backtranslation</b>, improving macro-F1 by <b>12%</b> and reducing bias in model predictions.",
      "Implemented multi-level explainability with <b>SHAP</b>, <b>LIME</b>, and <b>Captum</b> for token-level attribution, ensuring interpretability compliance.",
      "Added a <b>1,000+ term</b> rule-based moderation layer to override predictions for toxic language detection, ensuring brand safety in regulated domains.",
      "Developed an interactive <b>Streamlit</b> dashboard with single & batch predictions, threshold sliders, token attribution visualizations, and CSV export for marketing analytics.",
      "Dockerized and deployed on <b>Streamlit Cloud</b>, achieving <b>&lt;200ms</b> inference latency and scaling to <b>200+ daily users</b>.",
      "Enabled analytics & monitoring via <b>SQL</b>-based logging of predictions, confidence scores, and overrides to support A/B testing and continuous model improvement."
    ],
    impact: [
      "Delivered real-time, interpretable sentiment insights for marketing and moderation teams.",
      "Improved fairness and safety with advanced bias mitigation and rule-based overrides."
    ],
    stack: [
      "BERT","PyTorch","SHAP","LIME","Captum","Streamlit","Docker","SQL"
    ],
    links: { "GitHub Repo": "https://github.com/vengotimuktha/youtube-sentiment-analyzer" }
  },

  "xp-freelance": {
    title: "Freelance Data Engineer — Enterprise Document Intelligence System",
    meta: "Aug 2022 – Jul 2023 · India",
    overview:
      "Designed and deployed a <b>Retrieval-Augmented Generation (RAG)</b> system to automate insights extraction from healthcare-adjacent documents, replacing manual, error-prone reporting processes and accelerating analytics delivery by <b>40%</b>.",
    contributions: [
      "Developed a distributed <b>Apache Spark</b> ETL pipeline to ingest, clean, and structure <b>100+ PDFs/CSVs</b>, embedding <b>10K+</b> document chunks with semantic metadata for retrieval.",
      "Built a <b>FAISS</b>-powered vector store and optimized retrieval with <b>OpenAI embeddings</b> (<i>text-embedding-ada-002</i>), achieving <b>&lt;200ms</b> semantic search latency across <b>50K+</b> segments.",
      "Architected <b>FastAPI</b> microservices for secure ingestion, batch indexing, and GPT-based contextual Q&A, enabling REST API integration for downstream systems.",
      "Deployed on <b>Google Cloud Run</b> with <b>Docker</b>, <b>GCP Secret Manager</b>, and autoscaling for <b>99.9%</b> uptime and production-grade scalability.",
      "Integrated <b>Power BI</b> dashboards for document-level analytics, reducing manual reporting effort by <b>40%</b> for non-technical stakeholders.",
      "Implemented <b>CI/CD</b> automation via <b>GitHub Actions</b>, future-proofed with <b>ChromaDB</b> compatibility, and initiated exploration of <b>Ray + Kubernetes</b> for distributed scaling."
    ],
    impact: [
      "<b>35% improvement</b> in document relevance through optimized retrieval.",
      "<b>40% less</b> manual reporting effort, empowering faster decision-making.",
      "<b>99.9%</b> uptime with cloud-native, autoscaling deployment."
    ],
    stack: [
      "Apache Spark","PySpark","FAISS","OpenAI","FastAPI","GCP (Cloud Run, GCS, Secrets)","Power BI","Docker","ChromaDB","GitHub Actions"
    ],
    links: { "GitHub Repo": "https://github.com/vengotimuktha/enterprise-bi-agent" }
  }
};

/* ===== Modal (shared) — overlay can blur, content stays crisp ===== */
const modalRoot = document.getElementById('modalRoot');
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalBody = document.getElementById('modalBody');
const modalLinks = document.getElementById('modalLinks');
const modalClose = document.getElementById('modalClose');

function openModal(data){
  modalTitle.textContent = data.title || '';
  modalMeta.innerHTML = '';
  modalBody.innerHTML = '';
  modalLinks.innerHTML = '';

  // meta
  if (data.meta){
    const wrap=document.createElement('div'); wrap.className='meta-pills';
    data.meta.split('·').map(s=>s.trim()).forEach(part=>{
      const span=document.createElement('span'); span.className='meta-pill'; span.textContent=part; wrap.appendChild(span);
    });
    modalMeta.appendChild(wrap);
  }

  const addSection = (title, htmlOrList) =>{
    const sec=document.createElement('div'); sec.className='modal-section';
    sec.innerHTML=`<h4>${title}</h4>`;
    if (Array.isArray(htmlOrList)){
      const ul=document.createElement('ul');
      htmlOrList.forEach(b=>{ const li=document.createElement('li'); li.innerHTML=b; ul.appendChild(li);});
      sec.appendChild(ul);
    } else {
      const p=document.createElement('p'); p.innerHTML=htmlOrList; sec.appendChild(p);
    }
    modalBody.appendChild(sec);
  };

  if (data.overview) addSection('Overview', data.overview);
  if (data.contributions?.length) addSection('Key Contributions', data.contributions);
  if (data.impact?.length) addSection('Business Impact', data.impact);

  if (data.stack?.length){
    const sec=document.createElement('div'); sec.className='modal-section';
    sec.innerHTML='<h4>Tech Stack</h4>';
    const wrap=document.createElement('div'); wrap.className='stack-pills';
    data.stack.forEach(t=>{ const span=document.createElement('span'); span.className='pill'; span.textContent=t; wrap.appendChild(span); });
    sec.appendChild(wrap); modalBody.appendChild(sec);
  }

  if (data.links){
    Object.entries(data.links).forEach(([label,url])=>{
      const a=document.createElement('a'); a.href=url; a.target='_blank'; a.rel='noopener'; a.textContent=label; a.className='btn';
      modalLinks.appendChild(a);
    });
  }

  modalRoot.classList.add('open'); modalRoot.setAttribute('aria-hidden','false');
}
function closeModal(){ modalRoot.classList.remove('open'); modalRoot.setAttribute('aria-hidden','true'); }
[modalOverlay, modalClose].forEach(el=>el && el.addEventListener('click', closeModal));
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

// Hook experience "Read details" buttons
document.querySelectorAll('.more-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const id=btn.getAttribute('data-id'); const data=experienceDetails[id]; if (data) openModal(data);
  });
});

/* ===== Scrollspy for header nav ===== */
(()=>{
  const ids = ["about","experience","projects","skills","education","certs","contact"];
  const links = new Map(
    [...document.querySelectorAll('.nav a')].map(a => [a.getAttribute('href')?.slice(1), a])
  );
  const spy = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if (!e.isIntersecting) return;
      const id = e.target.id;
      links.forEach(el => el.classList.remove('active'));
      const link = links.get(id);
      if (link) link.classList.add('active');
    });
  }, { rootMargin: "-45% 0% -45% 0%", threshold: 0 });

  ids.forEach(id=>{
    const sec=document.getElementById(id);
    if (sec) spy.observe(sec);
  });
})();

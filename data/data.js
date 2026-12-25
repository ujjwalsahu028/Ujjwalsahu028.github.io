/* =====================================================================
   PORTFOLIO DATA FILE  -  the ONLY file you normally need to edit.
   ---------------------------------------------------------------------
   Rules of thumb
   1. Keep the structure. Change only the text between the quotes.
   2. An empty value ("" or []) simply hides that item on the website.
   3. Be honest: mark a skill / project only with the status it has
      really reached. Recruiters check.
   4. After editing: save, upload this file to GitHub, wait 1-2 minutes,
      then press Ctrl+F5 on the website.
   ===================================================================== */

window.SITE = {

  /* ---------------------------------------------------------------
     0. SITE SETTINGS
     --------------------------------------------------------------- */
  config: {
    siteUrl: "https://ujjwalsahu028.github.io",
    githubUsername: "ujjwalsahu028",
    targetDate: "2027-03-31",            // job-readiness target (used for the countdown)
    targetLabel: "31 March 2027"
  },

  /* ---------------------------------------------------------------
     1. PROFILE
     --------------------------------------------------------------- */
  profile: {
    name: "Ujjwal Sahu",
    initials: "US",
    currentRole: "Mathematics Teacher",
    location: "Rajasthan, India",

    headline: "Turning Mathematics into Data-Driven Business Solutions.",
    headlineAccent: "Data-Driven Business Solutions.",   // this part is highlighted
    // The three parts (split by "|") rotate in the typing animation.
    designation: "Mathematics Graduate | Aspiring Data Scientist | Building Practical Data & AI Solutions",
    intro: "I'm an M.Sc. Mathematics graduate and mathematics teacher moving into data science. I combine mathematical reasoning, analytical problem-solving and hands-on Python to build reproducible projects that start with a business question and end with an evidence-based recommendation.",

    availability: "Job-ready target: 31 March 2027",
    relocation: "Open to relocation · Singapore preferred",

    targetRoles: {
      primary: ["Data Scientist", "Junior Data Scientist", "Data Analyst", "Product Data Analyst", "Business Intelligence Analyst"],
      alsoOpenTo: ["Python Developer", "Machine Learning Engineer", "AI Engineer", "Generative AI Engineer"]
    },

    /* Leave a link as "" until it really exists. Buttons for empty links stay hidden. */
    links: {
      github:   "https://github.com/ujjwalsahu028",
      linkedin: "https://www.linkedin.com/in/ujjwal-sahu-14a938363/",
      email:    "",        // e.g. "yourname@gmail.com"  (shown publicly on the site!)
      resume:   "https://ujjwalsahu028.github.io/assets/resume/resume.pdf",
      resumeDocx: "https://ujjwalsahu028.github.io/assets/resume/resume.docx",
      youtube:  "",        // your channel URL
      tableau:  ""         // your Tableau Public profile URL
    }
  },

  /* ---------------------------------------------------------------
     2. ABOUT
     --------------------------------------------------------------- */
  about: {
    paragraphs: [
      "I completed my M.Sc. in Mathematics in 2024, after a B.Sc. in Mathematics, and I currently teach mathematics. Teaching trained me to break complex ideas into clear steps, which is exactly how I approach a data problem.",
      "I also run a YouTube channel with about 17,000 subscribers. It gave me first-hand experience of audience behaviour, content strategy and analytics, and it is the idea behind my creator analytics project, CreatorIQ AI.",
      "I am early in my technical journey and I build in public. Every project on this site states clearly what is implemented and what is still planned."
    ],
    strengths: [
      { title: "Quantitative reasoning", text: "Formal training in linear algebra, calculus and probability." },
      { title: "Clear communication", text: "Years of explaining technical ideas to learners at different levels." },
      { title: "Structured problem-solving", text: "Frame the question first, then choose data, method and metric." },
      { title: "Audience & content analytics", text: "Hands-on experience as a creator with a 17K-subscriber channel." }
    ]
  },

  /* ---------------------------------------------------------------
     3. SKILLS
     Status order (lowest to highest):
       planned   -> on my roadmap, not started
       learning  -> actively studying
       practiced -> used in exercises or code I wrote
       project   -> applied in a finished portfolio project
       interview -> can explain and use it confidently in an interview
     Evidence comes from completed projects. Keep compact tags first in tools.
     --------------------------------------------------------------- */
  skillStatuses: [
    { id: "planned",   label: "Planned",         desc: "On my roadmap" },
    { id: "learning",  label: "Learning",        desc: "Actively studying" },
    { id: "practiced", label: "Practiced",       desc: "Used in exercises or code" },
    { id: "project",   label: "Project Applied", desc: "Used in a finished project" },
    { id: "interview", label: "Interview Ready", desc: "Can explain and apply confidently" }
  ],

  // Populated from verified project tools and methods below.
  skills: [],

  /* ---------------------------------------------------------------
     4. PROJECTS
     status:  "completed" | "in-development" | "planned"
     implemented: ONLY things that really work today.
     proposed:    things you plan to build.
     Any detail field left as "" or [] is simply listed as "coming as the
     project progresses" on the project page.
     Detail fields: executiveSummary, businessProblem, stakeholders[],
       objectives[], successMetrics[], dataset, cleaning, eda,
       featureEngineering, architecture[{label}], tools[], methods[],
       modelSelection, baseline, evaluation[], results, businessImpact,
       limitations[], futureImprovements[]
     workflow: stage -> "done" | "progress" | "todo"  (default "todo")
     --------------------------------------------------------------- */
  workflowStages: ["Problem Definition", "Data Collection", "Data Cleaning", "Analysis", "Statistics", "Modeling", "Evaluation", "Business Decision", "Deployment", "Monitoring"],

  projects: [
    {
      "id": "grabsupply-ai",
      "number": "",
      "title": "GrabSupply AI",
      "category": "Marketplace Supply, Demand Forecasting & Decision Intelligence",
      "status": "completed",
      "version": "",
      "summary": "Forecast hourly pickups, then test where to move willing drivers. Boosting cut historical MAE by 17.5%. Simulated plans reveal a trade-off between coverage and empty travel.",
      "showWorkflow": true,
      "tools": [
        "Python",
        "SQL",
        "Spark",
        "OR-Tools",
        "Streamlit",
        "DuckDB",
        "PyTorch",
        "scikit-learn",
        "FastAPI",
        "Docker",
        "GitHub Actions",
        "pytest"
      ],
      "methods": [
        "Time-series forecasting",
        "Gradient boosting",
        "Temporal validation",
        "Probability Calibration",
        "CP-SAT",
        "Paired simulation",
        "Data Drift Detection",
        "Scenario Analysis",
        "Decision Support",
        "Model Evaluation",
        "Feature Engineering"
      ],
      "domains": "Mobility and marketplace analytics",
      "relevantTo": "",
      "implemented": [
        "Validated 2024 NYC green taxi records and compared hourly aggregates across SQL and Spark.",
        "Benchmarked seasonal, neural and boosted forecasts.",
        "Compared driver repositioning, activation offers and sequential policies in separate synthetic studies.",
        "Built a versioned FastAPI service, drift checks and a public Streamlit replay with six deterministic questions and downloadable evidence."
      ],
      "proposed": [
        "Prospective shadow forecasts",
        "Consent-based randomized incentive experiments"
      ],
      "executiveSummary": "Start with the live demo. Set the movement budget to zero and compare the illustrative plan with the archived routing policies. Each comparison uses its own evaluation window.",
      "businessProblem": "A pickup shortage in one zone can turn into excess empty travel elsewhere. How should operations balance coverage, cost and driver choice?",
      "stakeholders": [
        "Marketplace operations",
        "Product analysts",
        "Drivers and passengers"
      ],
      "objectives": [
        "Reduce pickup forecast error",
        "Compare constrained coverage against a shortage heuristic",
        "Audit unequal access to incentive offers"
      ],
      "successMetrics": [
        "MAE per zone-hour",
        "Simulated rides and empty kilometers",
        "Offer-rate gaps among eligible volunteers"
      ],
      "dataset": "NYC TLC Green Taxi Trip Records, 2024, four zones. Completed trips omit unmet demand. Driver availability, routes, costs and offer response are synthetic.",
      "cleaning": "Checked monthly file hashes, dates, pickup zones and aggregation parity.",
      "eda": "Compared hourly pickup volumes across zones.",
      "featureEngineering": "Used historical lags, rolling counts and calendar features available at issue time.",
      "architecture": [
        {
          "label": "NYC TLC"
        },
        {
          "label": "DuckDB and Spark"
        },
        {
          "label": "Hourly forecasts"
        },
        {
          "label": "Synthetic supply"
        },
        {
          "label": "CP-SAT planning"
        },
        {
          "label": "Read-only Streamlit replay"
        }
      ],
      "modelSelection": "Boosting led validation. OR-Tools enforces consent, budget and travel constraints. Sequential reward averaged 94.77 for OR-Tools and 93.81 for Q-learning.",
      "baseline": "Four-week seasonal pickup mean, shortage-based routing and no-intervention incentive scenarios.",
      "evaluation": [
        "Expanding validation in July, September and October. November calibration and December historical evaluation.",
        "2,976 serving predictions matched within 1e-9. The release passed 54 tests, research CI and container checks.",
        "Reproduce with Python 3.12 and the repository setup guide. The dashboard uses frozen evidence."
      ],
      "results": "Historical MAE fell from 3.16 to 2.61 pickups per zone-hour. In simulated routing, OR-Tools saved 20.4 empty km and served 13 fewer rides than the shortage rule. In a separate simulation, adding offers to repositioning yielded 27.8 extra rides for 114.9 synthetic CU.",
      "businessImpact": "Use the shortage rule as a coverage benchmark. Investigate the simulated 21.95 percentage-point offer gap between driver history groups before considering a pilot.",
      "limitations": [
        "Independent research without Grab affiliation. No real dispatch or payments.",
        "NYC results cannot establish performance in Singapore. Simulated responses cannot establish causal impact."
      ],
      "futureImprovements": [
        "Validate on new periods and independently observed outcomes."
      ],
      "workflow": {
        "Problem Definition": "done",
        "Data Collection": "done",
        "Data Cleaning": "done",
        "Analysis": "done",
        "Statistics": "done",
        "Modeling": "done",
        "Evaluation": "done",
        "Business Decision": "done",
        "Deployment": "done",
        "Monitoring": "progress"
      },
      "image": "assets/img/grabsupply.png",
      "links": {
        "github": "https://github.com/ujjwalsahu028/GrabSupply-AI-Portfolio",
        "live": "https://grabsupply-ai-portfolio-anktvz98dfxtr3asf536pd.streamlit.app/",
        "docs": "https://github.com/ujjwalsahu028/GrabSupply-AI-Portfolio/blob/main/notebooks/10_executive_case_study.ipynb"
      }
    },
    {
      "id": "energyquant-ai",
      "number": "",
      "title": "EnergyQuant AI",
      "category": "Electricity Demand Forecasting & Energy Market Research",
      "status": "in-development",
      "version": "",
      "summary": "Historical forecasting and the Phase 7A market-data foundation are complete. Operational scheduler remediation remains open.",
      "showWorkflow": true,
      "tools": [
        "Python",
        "HistGradientBoosting"
      ],
      "methods": [
        "Time-series forecasting"
      ],
      "domains": "",
      "relevantTo": "",
      "implemented": [
        "Compared historical demand forecasts with D28.",
        "Reconciled 35,088 half-hour price intervals across 731 days."
      ],
      "proposed": [
        "Repair and validate scheduling reliability",
        "Verify price availability at decision time"
      ],
      "executiveSummary": "",
      "businessProblem": "Can a nonlinear model improve historical demand estimates without assuming market prices were available at forecast time?",
      "stakeholders": [
        "Energy analysts",
        "Forecasting teams"
      ],
      "objectives": [],
      "successMetrics": [],
      "dataset": "Historical electricity demand and system prices. Price publication timestamps were unavailable.",
      "cleaning": "",
      "eda": "",
      "featureEngineering": "",
      "architecture": [],
      "modelSelection": "",
      "baseline": "D28 historical demand forecast",
      "evaluation": [
        "2025 historical MAE in MW",
        "Phase 7A report recorded 88 passing tests."
      ],
      "results": "Historical MAE fell from 2,806.78 MW with D28 to 1,784.10 MW with histogram gradient boosting, a 36.44% reduction.",
      "businessImpact": "",
      "limitations": [
        "Prospective accuracy and autonomous scheduler reliability remain unverified.",
        "No trading profitability or production readiness claim."
      ],
      "futureImprovements": [],
      "workflow": {
        "Problem Definition": "done",
        "Data Collection": "done",
        "Data Cleaning": "done",
        "Analysis": "done",
        "Statistics": "done",
        "Modeling": "done",
        "Evaluation": "done",
        "Business Decision": "done",
        "Deployment": "progress",
        "Monitoring": "todo"
      },
      "image": "",
      "links": {
        "github": "",
        "live": "",
        "docs": ""
      }
    },
    {
      "id": "grabrec-ai",
      "number": "",
      "title": "GrabRec AI",
      "category": "Personalized Recommendation & Product Ranking",
      "status": "planned",
      "version": "",
      "summary": "Planned study of personalized recommendations, cold starts, offline ranking quality and experiment design.",
      "showWorkflow": false,
      "tools": [],
      "methods": [],
      "domains": "",
      "relevantTo": "",
      "implemented": [],
      "proposed": [
        "Validate interactions and split without future leakage.",
        "Compare popularity and collaborative filtering with candidate generation and learning to rank.",
        "Measure Precision@K, Recall@K and NDCG@K for new and returning users.",
        "Study offline-to-online limitations through simulated A/B experiments.",
        "Build an interactive dashboard, reproducible notebooks and automated tests."
      ],
      "executiveSummary": "",
      "businessProblem": "",
      "stakeholders": [],
      "objectives": [],
      "successMetrics": [],
      "dataset": "Proposed public or synthetic user-item interactions.",
      "cleaning": "",
      "eda": "",
      "featureEngineering": "",
      "architecture": [],
      "modelSelection": "",
      "baseline": "",
      "evaluation": [],
      "results": "",
      "businessImpact": "",
      "limitations": [],
      "futureImprovements": [],
      "workflow": {},
      "image": "",
      "links": {
        "github": "",
        "live": "",
        "docs": ""
      }
    },
    {
      "id": "grabflow-ai",
      "number": "",
      "title": "GrabFlow AI",
      "category": "Mobility ETA, Geospatial & Marketplace Analytics",
      "status": "planned",
      "version": "",
      "summary": "Planned research on trip duration, ETA accuracy, mobility patterns and operational decisions.",
      "showWorkflow": false,
      "tools": [],
      "methods": [],
      "domains": "",
      "relevantTo": "",
      "implemented": [],
      "proposed": [
        "Build a trip pipeline and explore geospatial demand patterns.",
        "Compare travel-time baselines with gradient boosting.",
        "Evaluate MAE, RMSE and tail errors across periods and regions.",
        "Investigate regional disparities, operational KPIs and experiment design.",
        "Build an interactive dashboard, automated tests and reproducible research."
      ],
      "executiveSummary": "",
      "businessProblem": "",
      "stakeholders": [],
      "objectives": [],
      "successMetrics": [],
      "dataset": "Proposed licensed public or synthetic trip and location data.",
      "cleaning": "",
      "eda": "",
      "featureEngineering": "",
      "architecture": [],
      "modelSelection": "",
      "baseline": "",
      "evaluation": [],
      "results": "",
      "businessImpact": "",
      "limitations": [],
      "futureImprovements": [],
      "workflow": {},
      "image": "",
      "links": {
        "github": "",
        "live": "",
        "docs": ""
      }
    },

    /* ---------- RetailMind AI ---------- */
    {
      id: "retailmind-ai",
      number: "02",
      title: "RetailMind AI",
      category: "Retail & E-commerce Sales Analytics",
      status: "completed",
      version: "v1.0",
      summary: "A deployed e-commerce sales analytics dashboard using Python, SQL and Streamlit, featuring validated CSV imports, sales KPIs, product and market performance, RFM customer segmentation, and downloadable reports.",
      showWorkflow: true,
      tools: ["Python","SQL","pandas","Streamlit","RFM Segmentation","SQLite","SQLAlchemy","Plotly","Data Cleaning","Business KPI Analysis","pytest"],
      methods: ["Exploratory Data Analysis","Decision Support","Git"],
      domains: "Retail · e-commerce · sales analytics · customer retention",
      relevantTo: "E-commerce operations, merchandising and CRM analytics teams",
      implemented: [
        "Built an interactive Streamlit dashboard with revenue, orders, customers, units and average order value KPIs",
        "Processed 1,254 accepted order lines in a synthetic dataset spanning 625 orders and 150 customers",
        "Added date, market and category filters for sales reporting",
        "Implemented CSV import, data validation, rejection auditing and snapshot replacement",
        "Used SQLite and SQLAlchemy for parameterized SQL aggregation and reproducible metrics",
        "Built monthly sales, market ranking and product performance views with Plotly",
        "Implemented customer RFM scoring and rule-based segmentation",
        "Added evidence-based operational recommendations and downloadable CSV reports",
        "Published source code, tests and documentation on GitHub",
        "Deployed an interactive Streamlit Community Cloud dashboard"
      ],
      proposed: [
        "Add independently sourced retail data and broader validation",
        "Extend the data model to include returns, costs, margins and inventory",
        "Evaluate demand forecasting against a naive baseline",
        "Explore market basket analysis and controlled A/B experiments"
      ],
      executiveSummary: "RetailMind AI is a completed sales analytics portfolio application that transforms uploaded order-line CSV data into validated, filterable business reports. The deployed demonstration uses synthetic Southeast Asian retail transactions; it is not a production retail system or a machine-learning forecasting model.",
      businessProblem: "Retail teams need a reliable way to understand sales by month, market and product, identify customers for retention outreach, and turn transaction patterns into actionable next steps.",
      stakeholders: ["E-commerce operations managers", "Merchandising and category managers", "Marketing and CRM teams", "Business and data analysts"],
      objectives: ["Monitor revenue and order performance across markets", "Identify leading products and changes in sales mix", "Segment customers using recency, frequency and monetary value", "Export reproducible reports and audit rejected input rows"],
      successMetrics: ["Revenue, orders, units, customers and average order value", "Market and SKU-level sales contribution", "RFM segment sizes and purchase behavior", "CSV acceptance and rejection counts", "Automated test results"],
      dataset: "Synthetic order-line CSV representing January–June 2026 sales in Singapore, Malaysia and Indonesia. The unfiltered sample has 1,254 accepted lines, 625 distinct orders, 150 fictional customers and SGD 68,993.80 revenue. No real customer data is claimed.",
      cleaning: "Validated required fields, dates, identifiers, quantities and SGD prices; normalized text, excluded invalid or inconsistent records, deduplicated normalized rows and exposed a rejection audit.",
      eda: "Interactive monthly revenue, market and product performance analysis, with filters for dates, markets and categories.",
      featureEngineering: "Computed order-level and customer-level aggregate metrics and recency, frequency and monetary (RFM) scores for deterministic customer segments.",
      architecture: [
        { label: "Synthetic sample / uploaded CSV" },
        { label: "Pandas validation and row audit" },
        { label: "Session-local SQLite + SQLAlchemy" },
        { label: "Parameterized SQL analytics" },
        { label: "RFM segmentation and recommendations" },
        { label: "Streamlit + Plotly dashboard" },
        { label: "CSV reports and exports" }
      ],
      modelSelection: "No predictive ML model is implemented. Customer segmentation and recommendations use transparent, rule-based RFM and transaction analysis.",
      baseline: "Unfiltered synthetic sample used as a reproducible reference for filtered report checks.",
      evaluation: ["Verified sample dashboard totals: 625 orders, 150 customers, 1,635 units and SGD 68,993.80 revenue", "Sample import reports 1,254 of 1,254 sales lines accepted", "Repository includes automated data pipeline and dashboard tests"],
      results: "The Streamlit dashboard displays SGD 68,993.80 revenue, 625 distinct orders, 150 customers, 1,635 units sold and SGD 110.39 average order value for the unfiltered synthetic sample. It provides sales charts, customer segmentation, operational actions and CSV exports.",
      businessImpact: "Demonstrates a repeatable workflow for identifying product concentration and customer-retention candidates. Recommendations are hypotheses; no measured real-world revenue or retention uplift is claimed.",
      limitations: ["All demo transactions are synthetic", "SQLite is in-memory and session-local; uploaded snapshots are not persistent", "CSV import is limited to 10 MB and 100,000 data rows", "Costs, returns, taxes, exchange rates and inventory are not modeled", "No demand forecast, A/B test or predictive ML model has been implemented"],
      futureImprovements: ["Add validated real or public retail datasets", "Incorporate margins, returns and inventory", "Benchmark demand forecasts", "Explore basket analysis and experiment design", "Add more dashboard screenshots and documentation"],
      workflow: { "Problem Definition": "done", "Data Collection": "done", "Data Cleaning": "done", "Analysis": "done", "Statistics": "todo", "Modeling": "todo", "Evaluation": "done", "Business Decision": "done", "Deployment": "done", "Monitoring": "todo" },
      image: "",
      links: {
        github: "https://github.com/ujjwalsahu028/RetailMind-AI",
        live: "https://retailmind-ai-myja7y7stgymng2bfzlszn.streamlit.app/",
        docs: "https://github.com/ujjwalsahu028/RetailMind-AI/blob/main/README.md"
      }
    },

    /* ---------- Completed ---------- */
    {
      id: "gold-alert-bot",
      number: "",
      title: "Gold Alert Bot (XAUUSD)",
      category: "Market Analytics & Automation",
      status: "completed",
      version: "",
      summary: "A Python bot that analyses gold (XAUUSD) across seven timeframes and sends a structured brief to Telegram and WhatsApp.",
      showWorkflow: false,
      tools: ["Python","pandas","yfinance","Flask","Telegram Bot API","Requests","CallMeBot","Technical Indicators"],
      methods: ["Git"],
      domains: "Financial markets · automation",
      relevantTo: "",
      implemented: [
        "Price data for gold, the dollar index, FX pairs, index futures, crude oil and Bitcoin from Yahoo Finance (yfinance)",
        "Multi-timeframe analysis (5-minute to monthly) with EMA 21/50, RSI, MACD, Stochastic RSI, ATR and Bollinger Bands",
        "Market-structure check, basic order-block detection and classic floor pivots",
        "Dollar-index (DXY) correlation check and trading-session awareness (Asia, London, New York)",
        "Weighted rule-based score (BUY / SELL / WAIT) with ATR-based stop-loss and targets",
        "Weekly economic-calendar filter for high- and medium-impact USD news",
        "Alerts to Telegram (Bot API) and WhatsApp (CallMeBot) in three modes: full, session and news",
        "Credentials kept in environment variables, never in the code"
      ],
      proposed: [
        "Backtest the signal rules and report hit-rate and precision honestly",
        "Store signal history in a SQL database",
        "Add a small analytics dashboard for past signals"
      ],
      executiveSummary: "A working Python bot that gathers market data, applies a transparent set of technical rules and delivers a readable brief to my phone. It covers data collection, analysis, rule-based decision logic and automated delivery in Python.",
      businessProblem: "Checking several charts, the dollar index and economic news by hand is slow and inconsistent. One automatic brief that combines them saves time and applies the same rules every time.",
      stakeholders: ["Individual traders and market followers", "Anyone who needs a repeatable market briefing"],
      objectives: ["Combine many indicators into one clear, rule-based view", "Deliver the result automatically to a messaging app", "Keep secrets out of the source code"],
      successMetrics: [],
      dataset: "Public market data from Yahoo Finance (via yfinance) and a weekly economic-calendar JSON feed. No private or synthetic data.",
      cleaning: "",
      eda: "",
      featureEngineering: "Indicators (EMA, RSI, MACD, Stochastic RSI, ATR, Bollinger Bands), pivot levels, session flags and a DXY-move feature are computed per timeframe with pandas.",
      architecture: [
        { label: "Yahoo Finance + news feed" }, { label: "pandas processing" }, { label: "Indicators & rule-based score" },
        { label: "Brief builder" }, { label: "Telegram / WhatsApp" }
      ],
      modelSelection: "Rule-based scoring (six weighted factors) was chosen for transparency while I learn. It is not a machine-learning model.",
      baseline: "",
      evaluation: [],
      results: "A working bot that produces a structured brief on demand. No trading-performance results are claimed.",
      businessImpact: "",
      limitations: [
        "Signals are rule-based and have not been backtested, so no accuracy or profitability is claimed",
        "Depends on Yahoo Finance data availability and quality",
        "Needs an external scheduler to run it hourly",
        "Learning project only. Not financial advice."
      ],
      futureImprovements: ["Backtesting framework with proper metrics", "SQL storage of signals and outcomes", "Dashboard of historical signals"],
      workflow: {},
      image: "",
      links: { github: "https://github.com/ujjwalsahu028/gold-alert-bot1", live: "", docs: "" }
    },

    /* ---------- Project 01 ---------- */
    {
      id: "creatoriq-ai",
      number: "01",
      title: "CreatorIQ AI",
      category: "Creator analytics prototype",
      status: "in-development",
      version: "v0.1",
      summary: "An analytics and AI assistant that helps content creators understand their audience, forecast growth and improve content strategy.",
      showWorkflow: true,
      tools: [],
      domains: "Creator economy · social media · digital marketing · content platforms",
      relevantTo: "",
      implemented: ["Basic Python console welcome interface (v0.1)"],
      proposed: [
        "Creator profile management", "YouTube Data API integration", "YouTube Analytics integration where authorized",
        "Video performance analysis", "Audience insights", "Engagement analytics", "Revenue analysis",
        "Subscriber growth forecasting", "Content recommendation system", "Comment sentiment analysis",
        "Automated data pipeline", "AI-powered creator assistant", "Interactive analytics dashboard"
      ],
      executiveSummary: "CreatorIQ AI will turn a creator's channel data into decisions: which videos work, who the audience is, how fast the channel may grow and what to publish next. Version 0.1 only contains a console welcome screen. Everything else on this page is the plan.",
      businessProblem: "Content creators struggle to understand audience behaviour, predict growth, optimize content strategy and improve revenue.",
      stakeholders: ["Independent content creators", "Social-media and content strategists", "Digital-marketing teams that work with creators"],
      objectives: ["Understand which videos and topics drive engagement and growth", "Forecast subscriber and view growth", "Recommend content-strategy changes backed by data", "Analyse revenue drivers where authorized data is available"],
      successMetrics: ["Forecast error (MAE / MAPE) compared with a naive baseline", "Sentiment-classification quality on a hand-labelled sample", "Recommendations checked against later video performance"],
      dataset: "My own YouTube channel, authorized analytics exports, public API data and, where necessary, transparently labeled synthetic datasets.",
      cleaning: "", eda: "", featureEngineering: "",
      architecture: [
        { label: "YouTube Data API / exports" }, { label: "Python ingestion" }, { label: "SQL storage" },
        { label: "Cleaning & features (Pandas)" }, { label: "Forecasting & NLP models" }, { label: "Dashboard (Power BI / Streamlit)" }, { label: "AI creator assistant" }
      ],
      modelSelection: "", baseline: "", evaluation: [], results: "", businessImpact: "", limitations: [], futureImprovements: [],
      workflow: { "Problem Definition": "progress" },
      image: "",
      links: { github: "", live: "", docs: "" }     // add the repo link once it exists
    },

    /* ---------- Project 03 ---------- */
    {
      id: "retentioniq-ai",
      number: "03",
      title: "RetentionIQ AI",
      category: "Subscription analytics",
      status: "completed",
      version: "",
      summary: "Ranks subscribers by 30-day churn risk and compares model precision with the underlying churn rate.",
      showWorkflow: false,
      tools: ["Python","SQL","scikit-learn","Churn Modeling","Streamlit","SQLite","pandas","NumPy","Plotly","XGBoost","Feature Engineering","Classification","Model Evaluation","Decision Threshold Optimization","pytest","GitHub Actions"],
      methods: ["Supervised Learning","Logistic Regression","Decision Support","Git","Random Forest"],
      implemented: [
        "Built 23 features and separated customers and time periods across splits",
        "Compared five models and selected a 3.23% probability threshold using validation F1"
      ],
      proposed: [
        "Validate targeting with a randomized campaign."
      ],
      businessProblem: "Which subscribers should a retention team investigate before offering discounts?",
      dataset: "50,000 simulated Singapore subscribers from January 2024 to December 2025.",
      modelSelection: "Logistic regression led on validation average precision.",
      baseline: "The held-out cohort had 167 departures among 6,932 subscribers (2.41%).",
      evaluation: [
        "Average precision 0.03936 versus 0.02409 at baseline",
        "ROC AUC 0.56958 and Brier score 0.023458"
      ],
      results: "Precision reached 3.44% on the November 30 cohort. Most flagged subscribers stayed.",
      limitations: [
        "Weak discrimination on synthetic data",
        "Campaign effects are simulated. The scores cannot establish who would respond to an offer."
      ],
      image: "",
      links: {
        "github": "https://github.com/ujjwalsahu028/RetentionIQ-AI",
        "live": "",
        "docs": "https://github.com/ujjwalsahu028/RetentionIQ-AI/blob/main/README.md"
      },
      stakeholders: [
        "Retention analysts"
      ],
      architecture: [
        {
          "label": "Subscription events"
        },
        {
          "label": "Customer snapshots"
        },
        {
          "label": "Churn scores"
        }
      ],
      businessImpact: "Compare targeting strategies before funding a campaign.",
      futureImprovements: [
        "Validate targeting with a randomized campaign."
      ],
      executiveSummary: "The churn model finds a small increase in risk over the base rate. A campaign still needs evidence of customer response."
    },

    /* ---------- Project 04 ---------- */
    {
      id: "supplychain-ai",
      number: "04",
      title: "SupplyChain",
      category: "Logistics and delivery forecasting",
      status: "completed",
      version: "",
      summary: "Estimates transit time and ranks shipments by late-delivery risk so dispatchers can prioritize limited review slots.",
      showWorkflow: false,
      tools: ["Python","SQL","scikit-learn","FastAPI","Streamlit","SQLite","pandas","NumPy","Ridge Regression","Logistic Regression","Classification","Model Evaluation","Data Drift Detection","pytest","GitHub Actions"],
      methods: ["Supervised Learning","Decision Support","Git","Random Forest"],
      implemented: [
        "Estimated transit hours with Ridge regression",
        "Scored late deliveries with logistic regression",
        "Simulated daily intervention queues"
      ],
      proposed: [
        "Test predictions against observed carrier data."
      ],
      businessProblem: "Which shipments are likely to miss a delivery promise, and how accurate is the estimated arrival time?",
      dataset: "100,000 synthetic domestic shipments across six Southeast Asian countries. The November and December 2025 test set contains 16,628 dispatches.",
      modelSelection: "Separate models estimate duration and the probability of missing a promise.",
      baseline: "Historical route averages had a mean absolute error of 10.609 hours.",
      evaluation: [
        "Transit MAE 8.961 hours and RMSE 12.575 hours",
        "Late risk average precision 0.3273 and ROC AUC 0.7151"
      ],
      results: "Ridge reduced mean absolute error by 15.5%. At a risk threshold of 0.13, recall was 76.02% and precision was 25.77%.",
      limitations: [
        "The network and delays are synthetic. Prioritizing a shipment does not establish that an intervention prevents a delay."
      ],
      image: "",
      links: {
        "github": "https://github.com/ujjwalsahu028/SupplyChain",
        "live": "",
        "docs": "https://github.com/ujjwalsahu028/SupplyChain/blob/main/README.md"
      },
      stakeholders: [
        "Dispatch supervisors"
      ],
      architecture: [
        {
          "label": "Shipment records"
        },
        {
          "label": "Dispatch features"
        },
        {
          "label": "ETA and risk API"
        }
      ],
      businessImpact: "Helps supervisors prioritize a daily review list.",
      futureImprovements: [
        "Test predictions against observed carrier data."
      ],
      executiveSummary: "Transit error and missed promises answer different operational questions. The dashboard reports both."
    },

    /* ---------- Project 05 ---------- */
    
{
  id: "finguard-ai",
  number: "05",
  title: "FinGuard AI",
  category: "Financial Analytics & Fraud Detection",
  status: "completed",
  version: "v1.0",
  summary: "An end-to-end financial analytics application featuring payment KPIs, SQL analysis, statistical testing, simulated A/B experiments, and a prototype fraud detection workflow using synthetic data.",
  showWorkflow: true,

  tools: ["Python","SQL","Statistical Analysis","Streamlit","SHAP","pandas","NumPy","SQLite","SciPy","statsmodels","Plotly","A/B Testing","Logistic Regression","Data Cleaning","Business KPI Analysis","unittest"],
  methods: ["Exploratory Data Analysis","Classification","Model Explainability","Supervised Learning","Model Evaluation","Git","Matplotlib","Seaborn","Hypothesis Testing"],

  domains: "Banking · payments · financial analytics · fraud risk",
  relevantTo: "Payment platforms, fintech companies and banking analytics teams",

  implemented: [
    "Generated and analyzed 9,900 synthetic payment transactions across six Southeast Asian markets",
    "Built a reproducible Python data cleaning and analytics workflow",
    "Implemented SQL-based payment analysis using SQLite",
    "Created payment success, failure and transaction volume KPIs",
    "Developed an interactive Streamlit dashboard with country and payment-method filters",
    "Performed exploratory data analysis and statistical hypothesis testing",
    "Built simulated A/B testing and statistical reporting workflows",
    "Developed a prototype fraud detection workflow using synthetic data",
    "Added fraud model evaluation and explainability components",
    "Created business reports and documented analytical findings",
    "Published source code, tests and documentation on GitHub",
    "Built a local Streamlit demo. A previously reported cloud deployment has no verified public link."
  ],

  proposed: [
    "Validate fraud models on independently sourced, representative datasets",
    "Measure real-world false-positive and missed-fraud costs",
    "Implement production data drift and model monitoring",
    "Conduct a real randomized A/B experiment",
    "Improve deployment reliability and public accessibility"
  ],

  executiveSummary: "FinGuard AI is a completed portfolio prototype demonstrating an end-to-end financial analytics workflow. It combines synthetic payment data, Python, SQL, statistical analysis, interactive dashboards and fraud detection research. The project is designed to demonstrate reproducible analysis and business-oriented decision support, not production fraud detection.",

  businessProblem: "Payment businesses need to understand transaction failures, monitor payment performance and investigate potentially fraudulent activity while avoiding unnecessary disruption to legitimate customers.",

  stakeholders: [
    "Payment operations teams",
    "Financial and business analysts",
    "Fraud and risk analysts",
    "Product managers"
  ],

  objectives: [
    "Analyze payment success and failure patterns",
    "Monitor financial KPIs across markets and payment methods",
    "Evaluate simulated payment optimization scenarios",
    "Explore fraud detection and model explainability",
    "Present analytical findings through an interactive dashboard"
  ],

  successMetrics: [
    "Payment success and failure rates",
    "Attempted transaction value and successful payment volume",
    "Statistical test results and confidence intervals",
    "Simulated A/B testing effect sizes",
    "Fraud model evaluation on synthetic test data"
  ],

  dataset: "9,900 synthetically generated payment transactions across Indonesia, Malaysia, the Philippines, Singapore, Thailand and Vietnam. The dataset is generated for portfolio demonstration and contains no real customer transactions. Payment failure rate must not be interpreted as fraud prevalence.",

  cleaning: "Implemented Python-based transaction data cleaning and preparation, with cleaned transaction outputs available in the repository.",

  eda: "Explored transaction outcomes, payment methods, country-level performance and financial KPIs. The synthetic dataset showed a 92.14% payment success rate and 7.86% payment failure rate.",

  featureEngineering: "Prepared transaction-derived analytical inputs and fraud-related features for the prototype workflows. The repository contains the supporting Python modules.",

  architecture: [
    { label: "Synthetic transaction generation" },
    { label: "Python cleaning and preparation" },
    { label: "SQLite and payment analytics" },
    { label: "EDA and statistical testing" },
    { label: "Simulated A/B testing" },
    { label: "Fraud modeling and evaluation" },
    { label: "Streamlit dashboard" },
    { label: "GitHub and local Streamlit demo" }
  ],


  modelSelection: "Implemented a prototype fraud modeling and evaluation workflow. Model selection is exploratory and based on synthetic data; no production model effectiveness is claimed.",

  baseline: "Payment performance is summarized using observed synthetic transaction outcomes. Fraud model comparisons and any baseline-specific metrics should be read from the reproducible evaluation reports before numerical claims are added.",

  evaluation: [
    "Automated project tests passed before GitHub publication",
    "Fraud evaluation workflow and synthetic evaluation fixtures are included in the repository",
    "Model explainability functionality is included",
    "No independently validated real-world fraud performance is claimed",
    "Exact PR-AUC, precision and recall values are intentionally omitted until verified from evaluation artifacts"
  ],

  results: "Analyzed 9,900 synthetic payment transactions. The dataset showed 92.14% successful payments and 7.86% failed payments, approximately SGD 24.83 million in attempted transaction value and SGD 22.90 million in successful payment volume. A simulated A/B scenario reported a +2.80 percentage-point uplift; this is not an observed experimental result. The interactive dashboard and supporting analytics workflows were implemented.",

  businessImpact: "Demonstrates how payment teams could investigate failure patterns, monitor transaction KPIs and explore fraud-related decisions. No measured production revenue improvement, fraud reduction or customer impact is claimed.",

  limitations: [
    "All transaction data is synthetic",
    "Payment failure rate is not a fraud rate",
    "Fraud detection is a research prototype, not a production-ready service",
    "Simulated A/B results are not evidence of real-world uplift",
    "No real-world financial benefit or model accuracy is claimed",
    "The public demo is unavailable. Use the repository instructions to run the application locally."
  ],

  futureImprovements: [
    "Evaluate on representative external datasets",
    "Report verified fraud model metrics and operating thresholds",
    "Quantify false-positive and false-negative business costs",
    "Implement production-style drift monitoring",
    "Strengthen deployment reliability"
  ],

  workflow: {
    "Problem Definition": "done",
    "Data Collection": "done",
    "Data Cleaning": "done",
    "Analysis": "done",
    "Statistics": "done",
    "Modeling": "done",
    "Evaluation": "done",
    "Business Decision": "done",
    "Deployment": "todo",
    "Monitoring": "todo"
  },

  image: "",

  links: {
    github: "https://github.com/ujjwalsahu028/FinGuard-AI",
    live: "",
    docs: "https://github.com/ujjwalsahu028/FinGuard-AI/blob/main/README.md"
  }
},


    /* ---------- Project 07 ---------- */
    {
      id: "creditiq",
      number: "07",
      title: "CreditIQ",
      category: "Credit risk and decision intelligence",
      status: "completed",
      version: "",
      summary: "What happens when 1,430 cardholders qualify for 1,000 reviews? Compare calibrated default risk, review capacity and simulated losses across three lending scenarios.",
      showWorkflow: false,
      tools: ["Python","SQL","scikit-learn","Credit Risk Modeling","SHAP","Streamlit","FastAPI","Tableau","Classification","Model Evaluation","Probability Calibration","Risk Segmentation","Expected Credit Loss","Scenario Analysis","Sensitivity Analysis","pytest","GitHub Actions"],
      methods: ["pandas","NumPy","SQLite","Exploratory Data Analysis","Feature Engineering","Supervised Learning","Model Explainability","Decision Support","Logistic Regression","Reproducible ML Pipelines","Git","Random Forest"],
      implemented: [
        "Compared five classification models and calibrated probabilities on a separate cohort",
        "Explained tree scores with SHAP before sigmoid calibration",
        "Built a credit policy simulator with conservative, balanced and growth scenarios",
        "Added expected credit loss sensitivity analysis with configurable exposure at default (EAD) and loss given default (LGD)",
        "Verified the scorer, API, dashboard and policy calculations with 15 passing automated tests"
      ],
      proposed: [
        "Evaluate calibration on newer independent cohorts."
      ],
      businessProblem: "How many cases exceed review capacity, and how does changing the approval threshold affect risk?",
      dataset: "UCI Default of Credit Card Clients, Taiwan, 2005. Of 30,000 clients, 6,636 defaulted.",
      modelSelection: "Compared a constant baseline, logistic regression, an additive scorecard, random forest and histogram gradient boosting. Boosting had the lowest validation Brier loss. The split reserved 17,969 for fitting, 2,995 for calibration, 3,012 for selection and 6,024 for testing.",
      baseline: "The dummy classifier scored 0.5000 ROC AUC and 0.1780 Brier loss.",
      evaluation: [
        "6,024 held-out observations including 1,395 defaults",
        "ROC-AUC 0.779453 | Average precision 0.563594 | Brier score 0.138894",
        "At a 50% cutoff, precision was 69.04%, recall was 35.48% and F1-score was 0.468750."
      ],
      results: "The simulated balanced policy approves 3,877 clients, reviews 1,000 and declines 1,147, including 430 overflow cases. With assumed EAD of NT$10,000 per approval and 45% LGD, expected credit loss totals NT$2,038,273.",
      limitations: [
        "Financial scenarios are simulated. EAD and LGD are assumptions. No realized savings or profit are claimed.",
        "One historical Taiwan cohort from 2005 cannot establish real-world lending performance, fairness or suitability for automated decisions."
      ],
      image: "",
      links: {
        "github": "https://github.com/ujjwalsahu028/CreditIQ",
        "live": "https://creditiq-eutkrayuazimzbsbdrwuam.streamlit.app/",
        "docs": "https://github.com/ujjwalsahu028/CreditIQ/blob/main/README.md",
        "interview": "https://github.com/ujjwalsahu028/CreditIQ/blob/main/docs/INTERVIEW_PREPARATION.md"
      },
      stakeholders: [
        "Credit risk analysts"
      ],
      architecture: [
        {
          "label": "Repayment history"
        },
        {
          "label": "Calibrated scores"
        },
        {
          "label": "Policy simulator"
        }
      ],
      businessImpact: "Moving the approval cutoff from 20% to 30% adds 791 approvals and raises simulated expected loss by about NT$861,714 under the same assumptions.",
      futureImprovements: [
        "Evaluate calibration on newer independent cohorts."
      ],
      executiveSummary: "CreditIQ estimates next-month default risk for existing cardholders. The simulator shows how approval cutoffs and review capacity affect workload and expected losses.",
      objectives: [
        "Compare five classifiers using a separate validation cohort",
        "Explore approval volume, historical errors and simulated loss together"
      ],
      successMetrics: [
        "ROC-AUC, average precision and Brier score",
        "Approved default rate, review overflow and simulated expected credit loss"
      ],
      cleaning: "Checked the UCI archive, fields, labels and unique IDs. Kept identical predictor profiles in the same partition.",
      eda: "Reconciled 12 SQL summaries against pandas and compared predicted and observed default rates by risk band.",
      featureEngineering: "Derived eight features from credit limits, balances, payments and repayment histories. Excluded IDs, demographics and the target."
    },

    /* ---------- Project 08 ---------- */
    {
      id: "fraudlens",
      number: "08",
      title: "FraudLens",
      category: "Payment fraud analytics",
      status: "completed",
      version: "",
      summary: "Ranks suspicious payments for a 200-case review queue and shows how many labeled frauds fall outside it.",
      showWorkflow: false,
      tools: ["Python","SQL","scikit-learn","Fraud Detection","Streamlit","NumPy","pandas","Plotly","SQLite","Imbalanced Classification","Probability Calibration","Isolation Forest","Model Evaluation","Hyperparameter Tuning","pytest","GitHub Actions"],
      methods: ["Classification","Feature Engineering","Supervised Learning","Logistic Regression","Decision Support","Git","Random Forest"],
      implemented: [
        "Separated fitting, calibration, validation and testing",
        "Compared fraud rankings and simulated review, escalation and overflow decisions"
      ],
      proposed: [
        "Compare review policies on independent transaction data."
      ],
      businessProblem: "How much fraud can a team identify with a fixed review budget?",
      dataset: "100,000 synthetic payments across 120 days, including 2,410 labeled frauds. The final 20% formed the holdout.",
      modelSelection: "Compared models on validation average precision, using precision at 200 to break ties.",
      baseline: "Holdout fraud prevalence was 2.335%. Isolation Forest achieved 0.06014 average precision.",
      evaluation: [
        "Holdout average precision 0.13438 and ROC AUC 0.79880",
        "Brier score 0.02122"
      ],
      results: "The top 200 payments contained 50 of 467 frauds. Precision was 25%, with 417 frauds outside the queue.",
      limitations: [
        "Synthetic labels and assumed recovery costs limit the financial simulation. The retrospective queue has limited coverage."
      ],
      image: "",
      links: {
        "github": "https://github.com/ujjwalsahu028/FraudLens",
        "live": "",
        "docs": "https://github.com/ujjwalsahu028/FraudLens/blob/main/README.md"
      },
      stakeholders: [
        "Fraud reviewers"
      ],
      architecture: [
        {
          "label": "SQLite payments"
        },
        {
          "label": "Calibrated ranking"
        },
        {
          "label": "Review desk"
        }
      ],
      businessImpact: "Quantifies the coverage lost when review capacity is limited.",
      futureImprovements: [
        "Compare review policies on independent transaction data."
      ],
      executiveSummary: "A ranked list concentrates fraud in the first 200 cases but misses most positives."
    },

    /* ---------- Project 09 ---------- */
    {
      id: "adspend-optimizer",
      number: "09",
      title: "AdSpend Optimizer",
      category: "Marketing analytics",
      status: "completed",
      version: "",
      summary: "Flags campaigns for investigation and compares three ways to allocate a hypothetical SGD 100,000 monthly budget.",
      showWorkflow: false,
      tools: ["Python","SQL","SciPy","Budget Optimization","Streamlit","pandas","NumPy","SQLite","Plotly","Business KPI Analysis","Scenario Analysis","pytest","GitHub Actions"],
      methods: ["Decision Support","Git"],
      implemented: [
        "Linked ten SQL analyses to campaign performance reports",
        "Applied review rules to identify 46 campaigns",
        "Optimized contribution subject to channel spending limits"
      ],
      proposed: [
        "Estimate response curves from controlled experiments."
      ],
      businessProblem: "How should a marketing team distribute spend when additional investment yields progressively fewer orders?",
      dataset: "Simulated 2025 ledger covering 75 campaigns, five channels and 69,229 orders.",
      modelSelection: "SciPy optimizes illustrative response curves at a 40% pre-marketing margin.",
      baseline: "At the same budget, historical shares modeled SGD 104,671 in contribution after spend and equal shares modeled SGD 102,777.",
      evaluation: [
        "Historical simulated ROAS 7.37x",
        "Blended acquisition cost SGD 59.94"
      ],
      results: "The optimized scenario modeled 5,155.3 expected orders and SGD 118,591 in contribution after spend.",
      limitations: [
        "Response curves are hypothetical. The comparison does not measure incremental revenue or realized savings."
      ],
      image: "",
      links: {
        "github": "https://github.com/ujjwalsahu028/AdSpend-Optimizer",
        "live": "",
        "docs": "https://github.com/ujjwalsahu028/AdSpend-Optimizer/blob/main/README.md"
      },
      stakeholders: [
        "Marketing managers"
      ],
      architecture: [
        {
          "label": "Order ledger"
        },
        {
          "label": "SQL campaign reports"
        },
        {
          "label": "Budget scenarios"
        }
      ],
      businessImpact: "Lets planners compare allocations under the same budget and margin assumptions.",
      futureImprovements: [
        "Estimate response curves from controlled experiments."
      ],
      executiveSummary: "Historical reporting and budget planning use separate calculations. Only the planning exercise uses assumed channel response curves."
    },

    /* ---------- Project 06 ---------- */
    {
      id: "businesscopilot-ai",
      number: "06",
      title: "BusinessCopilot AI",
      category: "Generative AI, RAG & Agentic AI",
      status: "planned",
      version: "",
      summary: "A document-grounded assistant that answers business questions with source citations and measures its own answer quality.",
      showWorkflow: true,
      tools: [],
      domains: "Enterprise knowledge · generative AI",
      relevantTo: "Microsoft, SAP, Accenture, enterprise technology companies",
      implemented: [],
      proposed: ["Document ingestion", "Document processing", "Semantic search", "Retrieval-Augmented Generation", "Source citations", "Business question answering", "Data analysis assistant", "Controlled AI agent workflows", "Hallucination evaluation", "Response quality evaluation", "Latency and cost monitoring"],
      executiveSummary: "BusinessCopilot AI is a planned retrieval-augmented assistant. Its focus is trustworthy answers: every answer cites its sources and the system is evaluated for hallucination, quality, latency and cost.",
      businessProblem: "Businesses spend significant time searching internal documents and interpreting information.",
      stakeholders: ["Employees who search internal knowledge", "Analysts and managers who need quick answers", "Teams that evaluate AI quality and cost"],
      objectives: ["Answer business questions grounded in source documents, with citations", "Support simple data-analysis questions", "Evaluate hallucination and answer quality", "Track latency and cost"],
      successMetrics: ["Retrieval quality (hit rate / recall@k)", "Faithfulness to sources and hallucination rate on a test set", "Answer quality against a written rubric", "Latency and cost per query"],
      dataset: "Public or self-written documents only. No confidential company data.",
      cleaning: "", eda: "", featureEngineering: "",
      architecture: [{ label: "Documents" }, { label: "Processing & chunking" }, { label: "Embeddings" }, { label: "Vector store (FAISS / Chroma)" }, { label: "Retriever + LLM (Ollama / Hugging Face)" }, { label: "Agent workflow & citations" }, { label: "Streamlit UI & evaluation" }],
      modelSelection: "", baseline: "", evaluation: [], results: "", businessImpact: "", limitations: [], futureImprovements: [],
      workflow: {}, image: "", links: { github: "", live: "", docs: "" }
    }

    /* ---------- HOW TO ADD A NEW PROJECT ----------
       Copy one block above, paste it before the closing bracket of the
       projects list (add a comma after the previous block), change the
       id (lowercase, no spaces) and the texts.
    -------------------------------------------------- */
  ],

  /* ---------------------------------------------------------------
     5. BUSINESS CASE STUDIES
     These are HYPOTHETICAL, company-inspired frameworks, not real
     assignments. Set hypothetical:false only for a real analysis you
     actually completed.
     --------------------------------------------------------------- */
  caseStudies: [
    {
      id: "food-delivery-delays",
      title: "Food delivery delays",
      hypothetical: true,
      context: "A food-delivery platform notices that more orders arrive later than the promised time, which raises refunds and cancellations.",
      problem: "Which orders are late, why are they late and where should operations intervene first?",
      questions: ["When and where do delays concentrate (hour, day, zone)?", "How much delay comes from restaurant preparation, rider pickup wait and travel?", "Which restaurants or zones are outliers?", "Does rider supply at peak hours explain the delay?", "What does a late order cost in refunds and lost repeat orders?"],
      data: ["Order timestamps (placed, accepted, prepared, picked up, delivered)", "Promised ETA", "Restaurant and zone identifiers", "Rider availability", "Distance and weather", "Refund and cancellation records"],
      approach: "Define lateness against the promised ETA, split delivery time into stages, run EDA by time, zone and restaurant, set a simple baseline (median time per zone), then test a gradient-boosted model for late-risk and ETA error.",
      metrics: ["On-time rate", "Mean and 90th-percentile delay", "Preparation time and pickup wait", "Refunds per 1,000 orders", "MAE of predicted ETA"],
      solution: "A late-risk flag and corrected ETA at order time, so operations can re-assign riders early and the app can show a realistic ETA.",
      recommendations: ["Pad ETAs for consistently slow restaurants", "Add rider incentives in zones and hours with supply gaps", "Monitor the 90th-percentile delay, not only the average"]
    },
    {
      id: "customer-churn",
      title: "Customer churn",
      hypothetical: true,
      context: "A subscription service sees monthly cancellations rise and wants to act before customers leave.",
      problem: "Which customers are likely to churn, what drives it and which retention offers are worth their cost?",
      questions: ["How is churn defined and over which time window?", "Which behaviours change before a customer leaves?", "Which segments churn most?", "What is the lifetime value of the customers at risk?", "Which offer has a positive net benefit?"],
      data: ["Subscription start and end dates", "Usage and engagement logs", "Support tickets", "Plan and pricing history", "Past retention-campaign results"],
      approach: "Define churn precisely, build behaviour features, compare a logistic-regression baseline with tree-based models using PR-AUC and recall at top-k, explain drivers with SHAP and size the campaign with a cost-benefit model.",
      metrics: ["Monthly churn rate", "PR-AUC and recall at top-k", "Customer lifetime value", "Campaign cost, uplift and net benefit"],
      solution: "A ranked list of at-risk customers with reasons, plus a rule for who should receive which retention offer.",
      recommendations: ["Target only customers whose expected benefit exceeds the offer cost", "Run the campaign as a controlled experiment to measure true uplift", "Re-train the model regularly and watch for drift"]
    },
    {
      id: "checkout-ab-test",
      title: "A/B test of a checkout redesign",
      hypothetical: true,
      context: "An e-commerce team wants to know whether a redesigned checkout page increases completed purchases.",
      problem: "Does the new design raise conversion without hurting other outcomes, and is the evidence strong enough to ship?",
      questions: ["What is the primary metric and the minimum effect worth detecting?", "How many users are needed for adequate power?", "Which guardrail metrics must not get worse?", "Is the randomisation clean?", "Does the effect differ by device or customer type?"],
      data: ["Randomised user assignment", "Visit, checkout-start and purchase events", "Order value and refunds", "Device and segment attributes"],
      approach: "Pre-register the hypothesis and metrics, calculate the sample size, check for sample-ratio mismatch, test the difference in proportions with a confidence interval, then examine guardrails and segments carefully without p-hacking.",
      metrics: ["Conversion rate (primary)", "Average order value", "Refund and error rate (guardrails)", "Confidence interval and effect size"],
      solution: "A ship / do-not-ship recommendation based on effect size, uncertainty and guardrails.",
      recommendations: ["Run the test for full weekly cycles", "Do not stop early when the result first looks significant", "Report the interval, not only the p-value"]
    }
  ],
  plannedCaseStudies: ["Dynamic pricing", "E-commerce sales decline", "Demand forecasting", "Payment fraud detection", "Customer lifetime value", "Product recommendation", "Marketing campaign effectiveness", "Audience growth prediction", "Driver allocation"],

  /* ---------------------------------------------------------------
     6. PROFESSIONAL EXPERIENCE
     Leave organisation / dates "" until you want them shown.
     --------------------------------------------------------------- */
  experience: [
    {
      role: "Mathematics Teacher",
      organisation: "",          // add your school / institute name if you wish
      dates: "",                 // e.g. "2024 - Present"
      location: "Rajasthan, India",
      summary: "Teaching mathematics and turning abstract concepts into clear, step-by-step explanations.",
      highlights: [
        "Analytical thinking and quantitative reasoning",
        "Complex problem-solving and structured decision-making",
        "Explaining technical concepts clearly to different audiences",
        "Tracking learner performance to adjust teaching",
        "Planning and organising lessons and assessments"
      ],
      link: ""
    },
    {
      role: "YouTube Content Creator",
      organisation: "Own channel",
      dates: "",
      location: "",
      summary: "Running a channel with about 17,000 subscribers.",
      highlights: [
        "Audience understanding and content strategy",
        "Digital analytics and engagement analysis",
        "Data-driven experimentation with topics and formats"
      ],
      link: ""                   // channel URL (also set profile.links.youtube)
    }
  ],

  /* ---------------------------------------------------------------
     7. EDUCATION   (leave institution "" until you want it shown)
     --------------------------------------------------------------- */
  education: [
    { degree: "M.Sc. Mathematics", institution: "", year: "Completed 2024", note: "" },
    { degree: "B.Sc. Mathematics", institution: "", year: "", note: "" }
  ],

  /* ---------------------------------------------------------------
     8. CERTIFICATIONS  (only COMPLETED ones with a real credential link)
     Sample (copy, remove the comment marks and fill in):
       { name: "HackerRank Python (Basic)", issuer: "HackerRank", date: "Jan 2027", credentialUrl: "https://..." }
     --------------------------------------------------------------- */
  certifications: [],
  plannedCertifications: ["HackerRank skill certifications"],

  /* ---------------------------------------------------------------
     9. VIRTUAL JOB SIMULATIONS (Forage etc.)
     status: "planned" | "completed"  - completed ones need credentialUrl.
     These are self-paced learning programmes, NOT employment or internships.
     --------------------------------------------------------------- */
  simulations: [
    { name: "Data Visualization", provider: "Tata (via Forage)", status: "planned", credentialUrl: "" },
    { name: "Data Analytics", provider: "Deloitte (via Forage)", status: "planned", credentialUrl: "" },
    { name: "Data Science", provider: "Commonwealth Bank (via Forage)", status: "planned", credentialUrl: "" },
    { name: "Data Science", provider: "British Airways (via Forage)", status: "planned", credentialUrl: "" },
    { name: "Data Science", provider: "BCG X (via Forage)", status: "planned", credentialUrl: "" }
  ],

  /* ---------------------------------------------------------------
     10. LEARNING JOURNEY - Mission Singapore 2027
     The page works out Now / Upcoming / Elapsed from today's date.
     To force a label, add  state: "done" | "now" | "next"
     --------------------------------------------------------------- */
  journey: [
    { period: "December 2026", start: "2026-12-01", end: "2026-12-31", title: "Foundations", topics: ["Python fundamentals", "SQL", "Git and GitHub"] },
    { period: "January 2027",  start: "2027-01-01", end: "2027-01-31", title: "Analysis & statistics", topics: ["Pandas and NumPy", "Data visualization", "Statistics and probability", "A/B testing", "Business analytics"] },
    { period: "February 2027", start: "2027-02-01", end: "2027-02-28", title: "Machine learning", topics: ["Machine learning", "Feature engineering", "Model evaluation", "Forecasting"] },
    { period: "March 2027",    start: "2027-03-01", end: "2027-03-31", title: "Build & prepare", topics: ["Portfolio development", "Deployment and MLOps fundamentals", "Generative AI and RAG", "Interview preparation"] },
    { period: "April 2027",    start: "2027-04-01", end: "2027-04-30", title: "Refine & apply", topics: ["Portfolio refinement", "Networking", "Mock interviews", "Intensive job applications"] },
    { period: "May 2027",      start: "2027-05-01", end: "2027-05-31", title: "Target placement", topics: ["Target job placement"] }
  ],
  journeyNote: "These are planned milestones, not guaranteed achievements.",
  resources: [
    "Angela Yu's 100 Days of Code: Python Bootcamp",
    "Ace the Data Science Interview (Kevin Huo and Nick Singh)",
    "PySolanki's Data Science roadmaps",
    "Free technical documentation",
    "Practical coding platforms",
    "Real-world datasets"
  ],

  /* ---------------------------------------------------------------
     LEARNING JOURNAL  - add one block per day or week (newest anywhere,
     the page sorts by date). Every field except date is optional.
     Sample (copy it OUTSIDE this comment, then edit):

     {
       date: "2026-12-07",
       title: "Week 1: Python basics",
       concepts: "Variables, loops, functions",
       exercises: "30 practice problems on lists and dictionaries",
       businessApplication: "Cleaning a small sales list with a loop",
       project: "CreatorIQ AI: added a menu to the console app",
       assessment: "Quiz 8/10",
       github: "https://github.com/ujjwalsahu028/...",
       linkedin: "https://www.linkedin.com/posts/..."
     },
     --------------------------------------------------------------- */
  journal: [
  ]
};

// Project cards and detail pages share an ordered stack. Additional methods
// supply skill evidence without overcrowding the technology badges.
(function (site) {
  // Group once so filters, detail pagination and project numbers agree.
  var featured = ['grabsupply-ai', 'creditiq', 'retailmind-ai'];
  function rank(p) {
    var i = featured.indexOf(p.id);
    if (i >= 0) return i;
    return {completed: 3, 'in-development': 4, planned: 5}[p.status];
  }
  site.projects.sort(function (a, b) { return rank(a) - rank(b); });
  site.projects.forEach(function (p, i) {
    p.number = String(i + 1).padStart(2, '0');
    p.group = rank(p) < 3 ? 'Featured projects' : ['More completed projects', 'Research in progress', 'Upcoming projects'][rank(p) - 3];
  });
  var categories = {
    "Forecasting & time series": ["Time-series forecasting","Temporal validation","Gradient boosting"],
    "Marketplace optimization": ["OR-Tools","CP-SAT","Paired simulation"],
    "ML engineering & MLOps": ["PyTorch","Docker","Spark","DuckDB"],
    "Programming & data": ["Python","SQL","pandas","NumPy","SQLite","SQLAlchemy","Data Cleaning","Feature Engineering"],
    "Business analytics": ["Exploratory Data Analysis","Business KPI Analysis","Decision Support","Scenario Analysis","Sensitivity Analysis","RFM Segmentation","Budget Optimization","Technical Indicators"],
    "Statistics & modeling": ["Statistical Analysis","Hypothesis Testing","A/B Testing","SciPy","statsmodels","Supervised Learning","Classification","Logistic Regression","Ridge Regression","Random Forest","scikit-learn","XGBoost"],
    "Model evaluation & interpretation": ["Model Evaluation","Imbalanced Classification","Probability Calibration","Model Explainability","SHAP","Decision Threshold Optimization","Hyperparameter Tuning","Data Drift Detection"],
    "Risk & customer analytics": ["Credit Risk Modeling","Risk Segmentation","Expected Credit Loss","Fraud Detection","Isolation Forest","Churn Modeling"],
    "Dashboards & integrations": ["Tableau","Plotly","Matplotlib","Seaborn","Streamlit","FastAPI","Flask","Requests","Telegram Bot API","CallMeBot","yfinance"],
    "Engineering & testing": ["Git","GitHub Actions","pytest","unittest","Reproducible ML Pipelines"]
  };
  var evidence = Object.create(null);
  site.projects.forEach(function (project) {
    project.workflow = project.workflow || {};
    project.methods = project.methods || [];
    project.techStack = project.tools;
    if (project.status !== 'completed') return;
    project.tools.concat(project.methods || []).forEach(function (name) {
      if (!evidence[name]) evidence[name] = [];
      if (evidence[name].indexOf(project) < 0) evidence[name].push(project);
    });
  });
  site.skills = Object.keys(categories).map(function (category) {
    var items = categories[category].filter(function (name) {
      return evidence[name];
    }).map(function (name) {
      return {
        name: name,
        status: 'project',
        projects: evidence[name].map(function (p) { return p.id; }),
        evidence: evidence[name].map(function (p) { return p.title; }).join(', ')
      };
    });
    return { category: category, items: items };
  });
})(window.SITE);

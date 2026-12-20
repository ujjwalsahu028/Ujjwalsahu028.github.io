# Portfolio skills audit

Baseline 529734d. The site is static HTML, CSS and JavaScript. The original data file maintained three independently edited lists for skills, project tools and detail stacks. Five CreditIQ tags were visible plus a count. The entry lacked SQL, calibration, policy and testing detail. The recruiter snapshot also hard-coded automation and market data for the first completed project regardless of its stack.

## Previously displayed skills

- **Programming** Python (project), SQL (project), Object-Oriented Programming (planned), Data Structures (planned), Exception Handling (planned), APIs (practiced), File Handling (planned), JSON (practiced), Web Scraping (planned)
- **Data Analysis** NumPy (learning), Pandas (project), Exploratory Data Analysis (planned), Data Cleaning (project), Feature Engineering (planned), Excel (planned)
- **Statistics & Mathematics** Probability (practiced), Descriptive Statistics (planned), Inferential Statistics (planned), Hypothesis Testing (planned), A/B Testing (planned), Regression Analysis (planned), Linear Algebra (practiced), Calculus (practiced), Statistical Modeling (planned), Experiment Design (planned)
- **Data Visualization** Matplotlib (planned), Seaborn (planned), Plotly (project), Power BI (planned), Tableau (learning)
- **Machine Learning** Linear Regression (planned), Logistic Regression (planned), Decision Trees (planned), Random Forest (planned), XGBoost (planned), LightGBM (planned), Clustering (planned), Classification (planned), Regression (planned), Cross-validation (planned), Hyperparameter Tuning (planned), Model Evaluation (planned), Time Series Forecasting (planned)
- **Deep Learning & AI** Neural Networks (planned), PyTorch (planned), TensorFlow (planned), Natural Language Processing (planned), Transformers (planned), Large Language Models (planned), Generative AI (planned), RAG (planned), Embeddings (planned), Vector Databases (planned), Agentic AI (planned)
- **Data Engineering & MLOps** PostgreSQL (planned), ETL and ELT (planned), Apache Spark (planned), Git and GitHub (project), FastAPI (planned), Docker (planned), AWS (planned), MLflow (planned), CI/CD (planned), Model Monitoring (planned), Data Drift Detection (planned)

## Source evidence and proposed tags

Public HEADs matched the seven local code checkouts. Gold Alert Bot was inspected from public source. Reviewed project documentation for context, using implementations, tests and workflows to substantiate tags. The two noncompleted projects have no linked public source. Empty lists mean evidence unavailable.

### RetailMind AI

[Source 4a1e9f1](https://github.com/ujjwalsahu028/RetailMind-AI)

retailmind/ingest.py validates and deduplicates orders. retailmind/database.py and analytics.py use SQLAlchemy, SQLite queries and customer aggregates. app.py renders Plotly and Streamlit. tests/test_pipeline.py covers ingestion and KPIs.

Verified tags: Python, SQL, pandas, Streamlit, RFM Segmentation, SQLite, SQLAlchemy, Plotly, Data Cleaning, Business KPI Analysis, pytest

### Gold Alert Bot (XAUUSD)

[Source 8362927](https://github.com/ujjwalsahu028/gold-alert-bot1)

app.py serves Flask views. xauusd_bot.py uses pandas, yfinance, exponential moving averages and HTTP alerts. scheduler.py posts Telegram messages. Integration code does not prove current external delivery.

Verified tags: Python, pandas, yfinance, Flask, Telegram Bot API, Requests, CallMeBot, Technical Indicators

### CreatorIQ AI

No linked repository or matching public account project. The portfolio describes a console welcome screen only. No verified stack.

Verified tags: None

### RetentionIQ AI

[Source fb9b9f3](https://github.com/ujjwalsahu028/RetentionIQ-AI)

retentioniq/analytics.sql, ml_features.py, models.py, train.py and dashboard_ui.py cover SQLite reporting, churn features, model candidates including optional XGBoost, validation F1 cutoff search and reporting. See tests/test_ml.py and .github/workflows/tests.yml.

Verified tags: Python, SQL, scikit-learn, Churn Modeling, Streamlit, SQLite, pandas, NumPy, Plotly, XGBoost, Feature Engineering, Classification, Model Evaluation, Decision Threshold Optimization, pytest, GitHub Actions

### SupplyChain

[Source 4ac8b19](https://github.com/ujjwalsahu028/SupplyChain)

analytics.py queries SQLite. model.py fits Ridge and classification pipelines. audit.py computes population stability index as a drift diagnostic. api.py and dashboard.py expose results. See test_supply.py and .github/workflows/check.yml.

Verified tags: Python, SQL, scikit-learn, FastAPI, Streamlit, SQLite, pandas, NumPy, Ridge Regression, Logistic Regression, Classification, Model Evaluation, Data Drift Detection, pytest, GitHub Actions

### FinGuard AI

[Source d66dd77](https://github.com/ujjwalsahu028/FinGuard-AI)

payment_database.py and payment_kpis.py calculate SQL metrics. data_cleaning.py and statistical_analysis.py cover cleaning and inference. ab_testing.py runs a simulated proportion test. fraud_model.py implements logistic regression and exact linear SHAP directly. app.py and tests/test_fraud_explainability.py render and check contributions.

Verified tags: Python, SQL, Statistical Analysis, Streamlit, SHAP, pandas, NumPy, SQLite, SciPy, statsmodels, Plotly, A/B Testing, Logistic Regression, Data Cleaning, Business KPI Analysis, unittest

### CreditIQ

[Source 8c11d4e](https://github.com/ujjwalsahu028/CreditIQ)

portfolio.py and analysis.sql derive eight predictors and reconcile SQL. train.py, risk.py and audit.py compare five classifiers, calibrate frozen estimators and check metrics. runtime.py explains tree margins. policy_simulator.py and app.py calculate segment rates, ECL and sensitivity. api.py, tableau/verify_workbooks.py, test_system.py, reproduce.py and .github/workflows/checks.yml cover serving, Tableau, parity, reproduction and CI.

Verified tags: Python, SQL, scikit-learn, Credit Risk Modeling, SHAP, Streamlit, FastAPI, Tableau, Classification, Model Evaluation, Probability Calibration, Risk Segmentation, Expected Credit Loss, Scenario Analysis, Sensitivity Analysis, pytest, GitHub Actions

### FraudLens

[Source 1794001](https://github.com/ujjwalsahu028/FraudLens)

src/training.py compares 7 vs 15 leaves on validation. src/anomaly_detection.py, calibration.py and evaluation.py cover Isolation Forest, sigmoid mapping and rare-event scoring. src/database.py and sql/ feed app.py. See tests/test_pipeline.py and .github/workflows/checks.yml.

Verified tags: Python, SQL, scikit-learn, Fraud Detection, Streamlit, NumPy, pandas, Plotly, SQLite, Imbalanced Classification, Probability Calibration, Isolation Forest, Model Evaluation, Hyperparameter Tuning, pytest, GitHub Actions

### AdSpend Optimizer

[Source 3d657ec](https://github.com/ujjwalsahu028/AdSpend-Optimizer)

src/optimization.py solves the constrained allocation using SciPy brentq. sql/, src/database.py, metrics.py and scenarios.py produce campaign comparisons. app.py displays results. See tests/test_optimizer.py and .github/workflows/checks.yml.

Verified tags: Python, SQL, SciPy, Budget Optimization, Streamlit, pandas, NumPy, SQLite, Plotly, Business KPI Analysis, Scenario Analysis, pytest, GitHub Actions

### BusinessCopilot AI

Planned only. No linked repository or public implementation found. Proposed RAG tools are excluded.

Verified tags: None

## Candidate decisions

- Programming and analytics. Python and SQL are implemented in CreditIQ portfolio.py and analysis.sql. RetailMind ingestion and grouped customer analysis show cleaning and exploration. FinGuard statistical_analysis.py and ab_testing.py show statistical analysis and simulated hypothesis testing. CreditIQ portfolio.py constructs ratios from repayment history.
- Supervised learning, classification and model evaluation are supported by CreditIQ train.py and risk.py. FraudLens evaluates a rare positive class with average precision and precision at capacity. Its validation comparison of two boosting leaf sizes supports limited hyperparameter tuning.
- Calibration and model explainability are demonstrated by CreditIQ train.py, runtime.py and parity tests. SHAP describes the underlying score. FinGuard computes linear SHAP directly without using the SHAP package.
- Credit risk modeling, segmentation, decision support, scenarios, ECL and sensitivity are supported by CreditIQ app.py, policy_simulator.py and test_system.py. They use simulated exposures and severity. Threshold optimization is evidenced separately by RetentionIQ retentioniq/models.py threshold() and train.py validation call. CreditIQ explores policies without optimizing on test data.
- Engineering. Git is evidenced by version history and published commits. GitHub Actions checks, pytest, FastAPI, Streamlit and reproducible ML pipelines are backed by CreditIQ workflows, tests, app.py, api.py and reproduce.py. CI verifies builds and tests. It does not establish production operations.
- Partial only. CreditIQ risk.py uses StratifiedGroupKFold for partitioning. No repeated fold performance estimate is claimed. SupplyChain computes PSI without proof of deployed drift monitoring. XGBoost is optional in RetentionIQ. A simulated experiment does not establish ownership of production experiments.
- No verified implementation found for the proposed CreatorIQ and BusinessCopilot stacks. Do not infer Power BI, generative AI, retrieval systems, embeddings or production deployment from plans. Exclude course goals and academic background from project badges. Missing evidence does not imply lack of personal knowledge.

## Supporting evidence for main-section methods

FinGuard eda_analysis.py uses Matplotlib histograms and Seaborn heatmaps. ab_testing.py calls proportions_ztest. Random forest candidates are instantiated in CreditIQ train.py, RetentionIQ retentioniq/models.py, SupplyChain model.py and FraudLens src/training.py. Git evidence is repository history, not a proficiency rating.

- **Python** RetailMind AI, Gold Alert Bot (XAUUSD), RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens, AdSpend Optimizer
- **SQL** RetailMind AI, RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens, AdSpend Optimizer
- **pandas** RetailMind AI, Gold Alert Bot (XAUUSD), RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens, AdSpend Optimizer
- **NumPy** RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens, AdSpend Optimizer
- **SQLite** RetailMind AI, RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens, AdSpend Optimizer
- **SQLAlchemy** RetailMind AI
- **Data Cleaning** RetailMind AI, FinGuard AI
- **Feature Engineering** RetentionIQ AI, CreditIQ, FraudLens
- **Exploratory Data Analysis** RetailMind AI, FinGuard AI, CreditIQ
- **Business KPI Analysis** RetailMind AI, FinGuard AI, AdSpend Optimizer
- **Decision Support** RetailMind AI, RetentionIQ AI, SupplyChain, CreditIQ, FraudLens, AdSpend Optimizer
- **Scenario Analysis** CreditIQ, AdSpend Optimizer
- **Sensitivity Analysis** CreditIQ
- **RFM Segmentation** RetailMind AI
- **Budget Optimization** AdSpend Optimizer
- **Technical Indicators** Gold Alert Bot (XAUUSD)
- **Statistical Analysis** FinGuard AI
- **Hypothesis Testing** FinGuard AI
- **A/B Testing** FinGuard AI
- **SciPy** FinGuard AI, AdSpend Optimizer
- **statsmodels** FinGuard AI
- **Supervised Learning** RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens
- **Classification** RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens
- **Logistic Regression** RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens
- **Ridge Regression** SupplyChain
- **Random Forest** RetentionIQ AI, SupplyChain, CreditIQ, FraudLens
- **scikit-learn** RetentionIQ AI, SupplyChain, CreditIQ, FraudLens
- **XGBoost** RetentionIQ AI
- **Model Evaluation** RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens
- **Imbalanced Classification** FraudLens
- **Probability Calibration** CreditIQ, FraudLens
- **Model Explainability** FinGuard AI, CreditIQ
- **SHAP** FinGuard AI, CreditIQ
- **Decision Threshold Optimization** RetentionIQ AI
- **Hyperparameter Tuning** FraudLens
- **Data Drift Detection** SupplyChain
- **Credit Risk Modeling** CreditIQ
- **Risk Segmentation** CreditIQ
- **Expected Credit Loss** CreditIQ
- **Fraud Detection** FraudLens
- **Isolation Forest** FraudLens
- **Churn Modeling** RetentionIQ AI
- **Tableau** CreditIQ
- **Plotly** RetailMind AI, RetentionIQ AI, FinGuard AI, FraudLens, AdSpend Optimizer
- **Matplotlib** FinGuard AI
- **Seaborn** FinGuard AI
- **Streamlit** RetailMind AI, RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens, AdSpend Optimizer
- **FastAPI** SupplyChain, CreditIQ
- **Flask** Gold Alert Bot (XAUUSD)
- **Requests** Gold Alert Bot (XAUUSD)
- **Telegram Bot API** Gold Alert Bot (XAUUSD)
- **CallMeBot** Gold Alert Bot (XAUUSD)
- **yfinance** Gold Alert Bot (XAUUSD)
- **Git** RetailMind AI, Gold Alert Bot (XAUUSD), RetentionIQ AI, SupplyChain, FinGuard AI, CreditIQ, FraudLens, AdSpend Optimizer
- **GitHub Actions** RetentionIQ AI, SupplyChain, CreditIQ, FraudLens, AdSpend Optimizer
- **pytest** RetailMind AI, RetentionIQ AI, SupplyChain, CreditIQ, FraudLens, AdSpend Optimizer
- **unittest** FinGuard AI
- **Reproducible ML Pipelines** CreditIQ

## Recommendation

Maintain one ordered list per project. Surface five compact tags and show the rest on details. Derive tooltip project names from that list plus evidence-backed methods. Keep category headings and filter controls, separate aspirations in the learning journey, and avoid proficiency claims. No individual technology icon library or independent category selector exists. Status dots identify status, not vendors.

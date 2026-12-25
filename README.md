# EduPro — Student Intelligence & Personalized Learning

[**Explore the live demo**](https://edupro-learner-intelligence.divinecoral5.chatgpt.site/) · [Recommendation code](src/recommender.py) · [Evaluation results](#experimental-results)

How often does a list of five suggestions include a course the learner later enrolls in? In an offline test with 791 learners, the personalized list matched at least one later enrollment for **160 learners**, compared with **151** for the popularity baseline.

| Watch on YouTube | What the video covers |
| --- | --- |
| [EduPro project walkthrough](https://youtu.be/9_DIBxf3OEc) | How learner profiles, course similarity and enrollment history shape the top five suggestions. |
| [Internship experience](https://youtu.be/OoByWaLL6MQ) | Lessons from building and evaluating EduPro and the APL Logistics dashboard at Unified Mentor. |

> The hosted demo shows the interface and sample insights. The [Streamlit app](app.py) and [Python backend](backend/main.py) in this repository run separately.

## About the Project

EduPro is an end-to-end applied Machine Learning project developed as part of the Unified Mentor internship. It explores how online education platforms can understand learner behavior, identify distinct learning patterns, and recommend relevant courses using historical enrollment and transaction data.

Rather than relying on a single recommendation technique, EduPro combines unsupervised learning, behavioral feature engineering, content similarity, collaborative filtering and course-level signals into a unified educational intelligence system.

## Project at a Glance

| Dataset / System Component | Scale |
|---|---:|
| Learners | 3,000 |
| Courses | 60 |
| Teachers | 60 |
| Transactions | 10,000 |
| Course categories | 12 |
| Engineered model features | 20 |
| Identified learner segments | 2 |
| Eligible offline evaluation learners | 791 |

## What We Built

- **Learner Intelligence:** Behavioral profiles derived from enrollment history, spending, course preferences and learning diversity.
- **Student Segmentation:** K-Means and hierarchical clustering to discover patterns without predefined class labels.
- **Hybrid Recommendations:** Personalized ranking, recommendation explanations, cold-start support and exclusion of previously enrolled courses.
- **Interactive Analytics:** Course trends, demographic distributions, spending analysis, correlation heatmaps and actual 2D PCA cluster visualizations.
- **Premium Web Experience:** A custom Red, Black and Gold interface built with HTML, CSS and JavaScript, with animated components and interactive charts.
- **Backend Integration:** FastAPI connects the frontend to processed datasets and the existing Python recommendation engine; a separate Streamlit dashboard supports academic analysis.

## How We Developed EduPro

1. **Data preparation:** Loaded four Excel tables (users, teachers, courses and transactions), validated the data, merged relational records and removed direct personal identifiers from application datasets.
2. **Exploratory data analysis:** Investigated enrollment patterns, category demand, course levels, ratings, learner diversity and spending distributions.
3. **Feature engineering:** Constructed learner-level behavioral profiles, including course counts, average spending, level preferences and category shares.
4. **Preprocessing:** Applied log transformations, standardization and level-feature weighting, then combined eight numerical features with twelve category-share features.
5. **Model development:** Evaluated K-Means for K = 2–10 using inertia and silhouette scores, compared it with Ward hierarchical clustering and selected K = 2.
6. **Recommendation engineering:** Created a binary learner-course interaction matrix and combined cosine similarity, segment popularity and normalized course ratings.
7. **Evaluation:** Used a chronological train-test split with training-only learner features, clustering and interaction data to evaluate recommendations against a popularity baseline.
8. **Application engineering:** Connected the ML pipeline outputs and recommendation function to the premium frontend through FastAPI, while retaining Streamlit for interactive analysis.

## Learner Segmentation Results

| Metric | Limited-History Learners | Active Explorers |
|---|---:|---:|
| Learners | 2,410 | 590 |
| Share | 80.33% | 19.67% |
| Average courses | 1.45 | 11.02 |
| Average total spending | 125.82 | 1,030.67 |
| Average category diversity | 1.45 | 7.18 |

The segments primarily reflect enrollment activity and category exploration, not intelligence, skill or academic ability. They can inform differentiated discovery experiences and outreach strategies.

## Hybrid Recommendation Engine

| Recommendation Signal | Weight |
|---|---:|
| Content-based similarity | 35% |
| Collaborative filtering (up to 30 similar learners) | 30% |
| Segment-based course popularity | 20% |
| Normalized course rating | 15% |

The engine ranks unseen courses, explains the strongest contributing signal, and supports category, difficulty and free-course filters. New learners receive a cold-start ranking based on global popularity (60%) and ratings (40%).

## Experimental Results

| Clustering Algorithm | Silhouette Score | Davies–Bouldin Index | Calinski–Harabasz Score |
|---|---:|---:|---:|
| K-Means | 0.2965 | 1.1257 | 1024.3502 |
| Hierarchical Clustering | 0.2951 | 1.1352 | 1022.3917 |

| Ranking Metric | Hybrid | Popularity Baseline |
|---|---:|---:|
| Precision@5 | 4.37% | 4.17% |
| Recall@5 | 11.01% | 9.88% |
| Hit Rate@5 | 20.23% | 19.09% |
| MRR@5 | 0.0999 | 0.0948 |

**Key outcome:** The hybrid system delivered a **5.96% relative Hit Rate@5 improvement** (approximately 1.14 percentage points) over the popularity baseline across 791 eligible learners. The evaluation used 8,011 training transactions and 1,989 later test transactions.

## Technology Stack

| Layer | Technologies |
|---|---|
| Programming & data processing | Python, Pandas, NumPy, OpenPyXL |
| Machine Learning & model persistence | Scikit-learn, SciPy, Joblib |
| Data visualization | Matplotlib, Seaborn, Plotly |
| Frontend & design | HTML5, CSS3, JavaScript, ChatGPT Sites |
| Backend & dashboard | FastAPI, Uvicorn, Streamlit |
| Development & version control | Jupyter Notebook, VS Code, Git, GitHub |

## Repository Architecture

- `notebooks/` — Complete analytical and Machine Learning workflow.
- `data/` — Processed datasets, learner profiles, clustering outputs and evaluation metrics.
- `models/` — Persisted preprocessing, K-Means, hierarchical clustering and PCA artifacts.
- `src/` — Hybrid recommendation engine.
- `backend/` and `frontend/` — Data API and interactive web application.
- `app.py` — Streamlit analytical dashboard; `requirements.txt` — Python dependencies.

## Limitations, Privacy & Future Scope

Clustering separation is modest, learner histories are sparse, and the recommendation lift is an offline proxy rather than measured real-world engagement. Rating availability at the historical cutoff is not established. Future work includes secure authentication, real-time personalization, stronger cold-start modeling and online A/B testing. Processed data excludes direct identifiers, but learner-level records still require appropriate sharing authorization.

---

**EduPro — Understand Every Learner. Unlock Every Potential.**

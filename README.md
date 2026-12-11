# EduPro — Student Intelligence Platform

An intelligent Machine Learning platform for student segmentation, learner behavior analysis, and personalized course recommendations.

Developed as part of the Unified Mentor Machine Learning Internship Project.

## Project Objectives

- Understand student learning behavior.
- Identify meaningful learner segments.
- Generate personalized course recommendations.
- Evaluate recommendation performance.
- Provide actionable educational insights through interactive dashboards.

## Dataset Overview

| Parameter | Count |
|---|---:|
| Students | 3,000 |
| Courses | 60 |
| Teachers | 60 |
| Transactions | 10,000 |
| Course Categories | 12 |
| ML Features | 20 |
| Learner Segments | 2 |

## Key Features

- Exploratory Data Analysis
- Learner Behavior Analysis
- K-Means Clustering
- Hierarchical Clustering
- Hybrid Recommendation System
- Cold-Start Recommendations
- Interactive Learner Explorer
- Course Recommendation Filters
- Model Performance Analysis
- Premium Red, Black and Gold Website
- FastAPI Backend
- Streamlit Dashboard

## Technology Stack

**Machine Learning:** Python, Scikit-learn, SciPy

**Data Analysis:** Pandas, NumPy

**Visualization:** Matplotlib, Seaborn, Plotly

**Frontend:** HTML, CSS, JavaScript

**Backend:** FastAPI, Uvicorn

**Dashboard:** Streamlit

**Development:** Jupyter Notebook, VS Code, Git, GitHub

## System Architecture

Dataset → Data Cleaning → Exploratory Data Analysis → Feature Engineering → Data Preprocessing → Student Segmentation → Hybrid Recommendation Engine → FastAPI → Interactive Website

## Learner Segments

| Segment | Students | Percentage |
|---|---:|---:|
| Limited-History Learners | 2,410 | 80.33% |
| Active Explorers | 590 | 19.67% |

## Recommendation Strategy

The hybrid recommendation engine combines four signals:

- Content-Based Filtering — 35%
- Collaborative Filtering — 30%
- Cluster-Based Popularity — 20%
- Course Ratings — 15%

Previously enrolled courses are excluded from recommendations.

## Model Performance

### Clustering Evaluation

| Algorithm | Silhouette Score | Davies-Bouldin Index | Calinski-Harabasz Score |
|---|---:|---:|---:|
| K-Means | 0.2965 | 1.1257 | 1024.3502 |
| Hierarchical Clustering | 0.2951 | 1.1352 | 1022.3917 |

### Recommendation Evaluation

| Metric | Hybrid | Popularity Baseline |
|---|---:|---:|
| Precision@5 | 4.37% | 4.17% |
| Recall@5 | 11.01% | 9.88% |
| Hit Rate@5 | 20.23% | 19.09% |
| MRR@5 | 0.0999 | 0.0948 |

The hybrid recommendation system achieved a relative Hit Rate@5 improvement of approximately 5.96% across 791 eligible evaluation learners.

This represents an offline evaluation improvement, not a measured increase in real-world student engagement.

## Project Structure

- `backend/` — FastAPI backend
- `frontend/` — Premium website source code
- `data/` — Processed datasets and evaluation results
- `models/` — Trained ML models
- `notebooks/` — Machine Learning development
- `src/` — Recommendation engine
- `app.py` — Streamlit dashboard
- `requirements.txt` — Python dependencies

## Installation

Create a virtual environment:

`python -m venv .venv`

Install dependencies on Windows:

`.\.venv\Scripts\python.exe -m pip install -r requirements.txt`

## Run the Premium Website

`.\.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8000`

Open: http://127.0.0.1:8000

## Run the Streamlit Dashboard

`.\.venv\Scripts\python.exe -m streamlit run app.py`

Open: http://localhost:8501

## Limitations

- Sparse learner enrollment histories.
- Modest clustering separation.
- Offline recommendation evaluation.
- No live A/B testing.
- Full notebook reproduction requires authorized access to the original dataset.
- Public deployment requires appropriate data privacy controls.

## Future Enhancements

- Real-time recommendation updates.
- Deep Learning-based recommendations.
- Improved cold-start personalization.
- Secure user authentication.
- Advanced three-dimensional clustering visualization.

## Data Privacy

Direct personal identifiers are excluded from the processed application datasets. Original private datasets are excluded from version control. Dataset redistribution requires appropriate authorization.

## Project Status

Core Machine Learning implementation, recommendation engine, FastAPI integration, and frontend development completed.

Academic documentation and deployment are pending.

---

**EduPro — Understand Every Learner. Unlock Every Potential.**
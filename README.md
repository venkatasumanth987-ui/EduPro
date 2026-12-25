# EduPro | Student Segmentation and Personalized Learning

**Which course should a learner take next?** EduPro uses enrollment history to group learners, rank courses they have yet to take and explain each suggestion.

[![Live Demo](https://img.shields.io/badge/Live_Demo-26354F?style=for-the-badge&logo=streamlit&logoColor=white)](https://edupro-learner-intelligence.divinecoral5.chatgpt.site/)
[![Read Paper](https://img.shields.io/badge/Read_Paper-57418B?style=for-the-badge&logo=readthedocs&logoColor=white)](reports/EduPro_IEEE_Research_Paper.pdf)
[![View on Zenodo](https://img.shields.io/badge/View_on_Zenodo-1565A7?style=for-the-badge&logo=zenodo&logoColor=white)](https://zenodo.org/records/25629862)
[![Project Video](https://img.shields.io/badge/Project_Video-CC0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/9_DIBxf3OEc)
[![Internship Video](https://img.shields.io/badge/Internship_Video-26354F?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/OoByWaLL6MQ)

[![EduPro learner dashboard entry point and enrollment statistics](https://github.com/user-attachments/assets/716ceef5-087a-48ad-9b33-0253f0ac8d34)](https://edupro-learner-intelligence.divinecoral5.chatgpt.site/)

## Research paper

**[EduPro: Learner Segmentation and Chronological Evaluation of Top-Five Course Recommendations](reports/EduPro_IEEE_Research_Paper.pdf)**  
Boddapati Venkata Sumanth · 3 pages · 25 December 2026 · [DOI 10.5281/zenodo.25629862](https://doi.org/10.5281/zenodo.25629862)

Of 791 returning learners, 160 enrolled in at least one course on the hybrid list and 151 did so on the popularity list. The 1.14 percentage point difference was too uncertain to establish which ranking worked better.

> [!NOTE]
> The hosted demo shows the interface and sample insights. Run the Streamlit app locally to explore the repository data and generate recommendations with the Python engine.

## 🎥 Video Walkthroughs

[![Watch the project video](https://img.shields.io/badge/EduPro-Project_Video-CC0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/9_DIBxf3OEc)
[![Watch the internship video](https://img.shields.io/badge/Unified_Mentor-Internship_Experience-26354F?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/OoByWaLL6MQ)

- **Project** · [Student segmentation and personalized course recommendations](https://youtu.be/9_DIBxf3OEc) · [Download MP4 (1 min)](videos/EduPro.mp4?raw=true)
- **Internship** · [Lessons from both projects at Unified Mentor](https://youtu.be/OoByWaLL6MQ) · [Download MP4 (1 min)](videos/Internship.mp4?raw=true)

## About the Project

Two learners who enroll in the same course may have different goals. One may be exploring a new subject, while another may be ready for a more advanced course. This Unified Mentor project compares personalized suggestions with a list of popular courses.

The full analysis identified **2,410 limited-history learners** and **590 active explorers**. The groups averaged 1.45 and 11.02 courses respectively. These labels describe enrollment activity and say little about academic ability.

## Project at a Glance

| Measure | Value |
| --- | ---: |
| Learner profiles | 3,000 |
| Courses | 60 |
| Course categories | 12 |
| Transactions | 10,000 |
| Model features | 20 |
| Learners in the offline test | 791 |

## Dashboard Views

| View | What to explore |
| --- | --- |
| Overview | Review enrollment totals and offline hit rates. |
| Dataset Analytics | Explore course and enrollment distributions. |
| Learner Explorer | Select a learner and review their spending, course levels and subject choices. |
| Learner Segmentation | Compare the two-dimensional PCA projection with the three-dimensional behavior view. |
| Recommendations | Rank unseen courses and filter the list by subject or level. |
| Segment Comparison | Compare enrollment counts, breadth of interests and spending across groups. |
| Model Performance | Compare clustering diagnostics and ranking metrics. |

## Three Questions to Try

1. **How broad are learners’ interests?** Compare the average number of categories explored. Active explorers averaged 7.18 categories, compared with 1.45 for the limited-history group.
2. **What happens with no history?** In the local app, select a new learner. The initial ranking combines global popularity (60%) and course rating (40%).
3. **How does difficulty change the list?** Select a returning learner and compare five suggestions at beginner and advanced levels within the same category.

## Methodology

1. **Build profiles.** Join users, courses and transactions by their identifiers. Aggregate enrollment activity, spending and course preferences by learner.
2. **Prepare features.** Combine eight numerical features with twelve category shares. Apply log transformations, standardization and level weighting.
3. **Select segments.** Compare K-means solutions from two to ten clusters using inertia and silhouette scores. For two clusters, K-means scored 0.2965 and Ward hierarchical clustering scored 0.2951.
4. **Rank unseen courses.** Combine content similarity (35%), behavior of up to 30 similar learners (30%), segment popularity (20%) and normalized rating (15%).
5. **Evaluate on later activity.** Use 8,011 earlier transactions to build model inputs and 1,989 later transactions for testing. Compare the first five recommendations with a popularity baseline.

## Key Results

| Measure | Personalized | Popularity baseline |
| --- | ---: | ---: |
| Precision@5 | 4.37% | 4.17% |
| Recall@5 | 11.01% | 9.88% |
| Hit rate@5 | 20.23% | 19.09% |
| Mean reciprocal rank@5 | 0.0999 | 0.0948 |

The personalized list matched at least one later enrollment for **160 of 791 learners**, compared with **151** for the baseline. The difference is **1.14 percentage points**, or **5.96% relative to the baseline**. The approximate 95% interval for the paired difference spans −2.43 to +4.70 percentage points (exact McNemar p = 0.578).

## Technology Stack

| Layer | Tools |
| --- | --- |
| Data preparation | Python, pandas, NumPy, OpenPyXL |
| Modeling | scikit-learn, SciPy, Joblib |
| Visualization | Plotly, Matplotlib, Seaborn |
| Applications | Streamlit, FastAPI, Uvicorn, HTML, CSS and JavaScript |

## Run Locally

Use Python 3.12 and Git. Run the commands below in a fresh virtual environment.

```bash
git clone https://github.com/venkatasumanth987-ui/EduPro.git
cd EduPro
python -m pip install streamlit pandas numpy plotly scikit-learn
python -m streamlit run app.py
```

Open the local URL printed in the terminal, usually [localhost:8501](http://localhost:8501). Press **Ctrl+C** to stop the server.

### Full project setup

For the notebooks and the FastAPI web interface, install the full dependency list from the repository root.

```bash
python -m pip install -r requirements.txt
python -m uvicorn backend.main:app --reload
```

Open [the web interface](http://127.0.0.1:8000/) or [the API documentation](http://127.0.0.1:8000/docs).

## Repository Guide

| File or folder | Purpose |
| --- | --- |
| [reports](reports/) | Three-page research report with methods, results and references |
| [videos](videos/) | Project walkthrough and Unified Mentor internship reflection |
| [app.py](app.py) | Streamlit dashboard |
| [requirements.txt](requirements.txt) | Full project dependencies |
| [notebooks](notebooks/) | Exploratory analysis and model development |
| [data](data/) | Learner profiles, cluster outputs and evaluation tables |
| [models](models/) | Saved preprocessing, clustering and PCA artifacts |
| [recommender.py](src/recommender.py) | Ranking and filtering logic |
| [backend](backend/) and [frontend](frontend/) | FastAPI service and web interface |

## Limitations and Next Steps

Cluster boundaries overlap, many learners have short histories and the availability of ratings at the historical cutoff is uncertain. Keep learner records restricted to authorized uses.

A randomized pilot could measure whether suggestions improve actual enrollment and completion. Evaluate new learners separately because they receive a different ranking.

---

**[Boddapati Venkata Sumanth](https://github.com/venkatasumanth987-ui)** · Unified Mentor internship · [Explore the APL Logistics project](https://github.com/venkatasumanth987-ui/apl-logistics-dashboard)

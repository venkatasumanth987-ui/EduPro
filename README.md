# EduPro | Student Segmentation and Personalized Learning

EduPro is a Unified Mentor project that recommends courses from a learnerâ€™s enrollment history. The dashboard shows how study patterns influence the ranking and compares recommendations with a popularity baseline.

[![Live Demo](https://img.shields.io/badge/Live_Demo-26354F?style=for-the-badge&logo=streamlit&logoColor=white)](https://edupro-learner-intelligence.divinecoral5.chatgpt.site/)
[![Read Paper](https://img.shields.io/badge/Read_Paper-57418B?style=for-the-badge&logo=readthedocs&logoColor=white)](reports/EduPro_IEEE_Research_Paper.pdf)
[![View on Zenodo](https://img.shields.io/badge/View_on_Zenodo-1565A7?style=for-the-badge&logo=zenodo&logoColor=white)](https://zenodo.org/records/25629862)
[![Project Video](https://img.shields.io/badge/Project_Video-CC0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/9_DIBxf3OEc)
[![Internship Video](https://img.shields.io/badge/Internship_Video-26354F?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/OoByWaLL6MQ)

[![EduPro learner dashboard entry point and enrollment statistics](https://github.com/user-attachments/assets/716ceef5-087a-48ad-9b33-0253f0ac8d34)](https://edupro-learner-intelligence.divinecoral5.chatgpt.site/)

## The problem

A popular course may repeat material a learner has already studied. EduPro removes previously enrolled courses, ranks the remaining options and checks whether the top five include something the learner later chose. The dataset covers 3,000 learner profiles, 60 courses and 10,000 transactions.

## How it works

### 1. Build a shortlist

Use Learner Explorer to review subjects, course levels and spending. The model groups learners using 20 features. For returning learners it combines content similarity, the behavior of up to 30 peers, popularity within the segment and course ratings.

![Student segmentation dashboard](./docs/readme/student-segmentation-dashboard.png)

### 2. Check the recommendations

The evaluation uses earlier activity to predict later enrollments. A hit means at least one of five suggestions matched a later choice. Personalization produced nine more hits across 791 learners. The uncertainty is too large to conclude that it reliably improves the hit rate.

![Model performance and evaluation metrics](./docs/readme/model-performance-and-evaluation-metrics.png)

## Languages and tools

| Tool | Role |
| --- | --- |
| Python, pandas and NumPy | Prepare learner profiles and enrollment features. |
| scikit-learn and Plotly | Fit clusters and visualize learner patterns. |
| Streamlit | Run the local dashboard. |
| FastAPI, HTML, CSS and JavaScript | Provide the separate API and web interface. |

## Project structure

```text
EduPro/
â”œâ”€â”€ app.py                Streamlit dashboard
â”œâ”€â”€ src/recommender.py    Candidate filtering and scoring
â”œâ”€â”€ data/                 Profiles and evaluation tables
â”œâ”€â”€ models/               Preprocessing and clustering artifacts
â”œâ”€â”€ backend/              FastAPI application
â””â”€â”€ frontend/             Web interface
```

## Run locally

Use Python 3.12 in a fresh virtual environment. The hosted preview shows sample insights. Run Streamlit for the local recommendation engine.

```bash
git clone https://github.com/venkatasumanth987-ui/EduPro.git
cd EduPro
python -m pip install -r requirements.txt
python -m streamlit run app.py
```

## Notes and resources

For a new learner, the initial score combines global popularity (60%) with rating (40%). The [research paper](https://doi.org/10.5281/zenodo.25629862) reports a 95% interval of âˆ’2.43 to +4.70 percentage points for the hit-rate difference.

Download the [project video](videos/EduPro.mp4?raw=true) or [internship reflection](videos/Internship.mp4?raw=true).

## About the author

**[B Venkata Sumanth](https://github.com/venkatasumanth987-ui)**

I work on data analytics, machine learning and web applications. I enjoy turning a practical question into a project that others can run, explore and learn from.

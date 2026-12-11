EDUPRO — Premium website integration

This overlay contains frontend/ (latest Sites design), backend/ and requirements-web.txt.
Extract into C:\movies\EduPro, alongside the existing data/, models/, src/, notebooks/ and app.py.
It does not overwrite app.py, existing datasets, trained models, or src/recommender.py.
If frontend/ or backend/ already exist, back them up first.

PowerShell:
cd C:\movies\EduPro
.\.venv\Scripts\python.exe -m pip install -r requirements-web.txt
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8000

Open http://127.0.0.1:8000/api/health and http://127.0.0.1:8000/
API test with supplied datasets: 3000 learners, 60 courses, 10000 transactions.
Learner lookup, known and new user recommendations, filtering, and 3000 saved PCA coordinates tested through FastAPI. JS syntax passed. Live browser validation pending (sandbox browser blocks localhost).
Existing comparison text and some landing statistics are fixed to this project's verified dataset snapshot. The trained 3D PCA plot and hierarchical dendrogram remain pending; separate 3D algorithm illustration is not actual data.
Local use only: learner IDs are pseudonymous, not necessarily anonymous. No access control has been added; do not expose these endpoints publicly without permission and privacy review. Original Excel is not part of this overlay.

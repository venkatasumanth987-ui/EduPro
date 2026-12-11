"""Local same-origin bridge from EduPro's existing outputs to its Sites frontend."""
from pathlib import Path
from functools import lru_cache
import sys
import pandas as pd
from fastapi import FastAPI, HTTPException, Query
from fastapi.staticfiles import StaticFiles

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from src.recommender import recommend_courses

app = FastAPI(title='EduPro local data API')

@lru_cache(maxsize=1)
def load_data():
    tx = pd.read_csv(ROOT / 'data/EduPro_Cleaned.csv', parse_dates=['TransactionDate'], dtype={'UserID':str,'CourseID':str})
    learners = pd.read_csv(ROOT / 'data/EduPro_Segmented_Learners.csv', dtype={'UserID':str})
    fields = ['CourseID','CourseName','CourseCategory','CourseType','CourseLevel','CoursePrice','CourseDuration','CourseRating']
    catalog = tx[fields].drop_duplicates('CourseID').copy()
    return tx, learners, catalog

def records(frame):
    import json
    return json.loads(frame.to_json(orient='records', date_format='iso'))

def get_data():
    try:
        return load_data()
    except (OSError, ValueError, KeyError) as exc:
        raise HTTPException(500, 'Cannot load EduPro CSV files. Check backend terminal and data folder.') from exc

@app.get('/api/health')
def health():
    tx, learners, catalog = get_data()
    return {'status':'ok','learners':len(learners),'courses':len(catalog),'transactions':len(tx)}

@app.get('/api/bootstrap')
def bootstrap():
    tx, learners, catalog = get_data()
    fmt = lambda x: f'{x:,.2f}'
    counts = lambda s: [[str(k),int(v)] for k,v in s.value_counts().items()]
    stats = [['Total Learners',f'{len(learners):,}'],['Total Courses',f'{len(catalog):,}'],['Teachers in transactions',f'{tx.TeacherID.nunique():,}'],['Total Transactions',f'{len(tx):,}'],['Student Segments',str(learners.Cluster.nunique())],['Average Courses per Learner',fmt(learners.TotalCourses.mean())],['Average Total Spending',fmt(learners.TotalSpending.mean())],['Average Categories Explored',fmt(learners.DiversityScore.mean())]]
    tuning = pd.read_csv(ROOT/'data/Clustering_Results.csv')
    comparison = pd.read_csv(ROOT/'data/Model_Comparison.csv')
    metrics = pd.read_csv(ROOT/'data/Recommendation_Metrics.csv')
    summary = pd.read_csv(ROOT/'data/Recommendation_Summary.csv').iloc[0]
    bins = pd.cut(learners.TotalSpending, bins=[-0.01, 100, 250, 500, 1000, 2000, float('inf')], labels=['0–100','>100–250','>250–500','>500–1,000','>1,000–2,000','>2,000'])
    features = pd.read_csv(ROOT/'data/EduPro_ML_Features.csv')
    corr = features.iloc[:,:8].corr().fillna(0)
    analytics = {'ages':[[str(k),int(v)] for k,v in learners.UserAge.value_counts().sort_index().items()], 'genders':counts(learners.UserGender), 'spendingBins':[[str(k),int(v)] for k,v in bins.value_counts(sort=False).items()], 'correlation':{'labels':list(corr.columns),'values':corr.round(3).values.tolist()}}
    evaluation = [[('Hybrid' if r['Method']=='hybrid' else 'Popularity Baseline'),f"{r['Precision@5']:.2%}",f"{r['Recall@5']:.2%}",f"{r['HitRate@5']:.2%}",f"{r['MRR@5']:.4f}"] for _,r in metrics.iterrows()]
    return {'tuning':tuning.values.tolist(),'clustering':comparison.round(4).values.tolist(),'evaluation':evaluation,'analytics':analytics,'lift':float(summary.EngagementLiftProxy),'stats':stats,'ids':sorted(learners.UserID.unique().tolist()),'categories':counts(tx.CourseCategory),'levels':counts(tx.CourseLevel),'catalog':records(catalog),'monthly':[[str(k.date()),int(v)] for k,v in tx.set_index('TransactionDate').resample('MS').size().items()],'spending':[['Average Total Spending',fmt(learners.TotalSpending.mean())],['Maximum Total Spending',fmt(learners.TotalSpending.max())],['Minimum Total Spending',fmt(learners.TotalSpending.min())]]}

@app.get('/api/learners/{user_id}')
def learner(user_id:str):
    tx, learners, _ = get_data()
    user_id = user_id.strip().upper()
    rows = learners[learners.UserID == user_id]
    if rows.empty:
        raise HTTPException(404, 'Learner not found')
    p = records(rows.iloc[:1])[0]
    history = tx[tx.UserID == user_id].sort_values('TransactionDate',ascending=False)
    history = history[['CourseName','CourseCategory','CourseLevel','TransactionDate','Amount']].copy()
    history['TransactionDate'] = history['TransactionDate'].dt.strftime('%Y-%m-%d')
    return {'id':user_id,'count':p['TotalCourses'],'category':p['PreferredCategory'],'level':p['PreferredLevel'],'segment':p['SegmentName'],'history':records(history),'spending':p['TotalSpending'],'averageSpending':p['AverageSpending'],'diversity':p['DiversityScore'],'depth':p['LearningDepthIndex'],'frequency':p['EnrollmentFrequency']}

@app.get('/api/recommendations')
def recommendations(user_id:str='',category:str='',level:str='',free:bool=False,limit:int=Query(5,ge=1,le=60)):
    tx, learners, catalog = get_data()
    user_id=user_id.strip().upper()
    if user_id and user_id not in set(learners.UserID):
        raise HTTPException(404,'Learner not found')
    if category and category not in set(catalog.CourseCategory):
        raise HTTPException(400,'Unknown category')
    if level and level not in set(catalog.CourseLevel):
        raise HTTPException(400,'Unknown level')
    result = recommend_courses(user_id or 'NEW_STUDENT',tx,learners,catalog,top_n=len(catalog) if free else limit,category=category or 'All',level=level or 'All')
    if free:
        result=result[result.CoursePrice==0].head(limit)
    cols=['CourseID','CourseName','CourseCategory','CourseLevel','CoursePrice','CourseRating','Score','Reason']
    return records(result[cols])

@app.get('/api/clusters')
def clusters():
    _, learners, _ = get_data()
    return records(learners[['UserID','PCA1','PCA2','Cluster','TotalCourses','SegmentName']])

# API routes must be registered before the static website.
app.mount('/', StaticFiles(directory=ROOT/'frontend',html=True),name='frontend')

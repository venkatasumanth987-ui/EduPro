"""EduPro V3 — replacement Streamlit front end. Uses existing data and recommender."""
from pathlib import Path
from html import escape
import pandas as pd
import plotly.express as px
import streamlit as st
from src.recommender import recommend_courses

st.set_page_config(page_title='EduPro | Intelligence Studio', page_icon='◆', layout='wide', initial_sidebar_state='expanded')
UI_VERSION = 'EDUPRO_PREMIUM_V3'
BASE = Path(__file__).resolve().parent
DATA = BASE / 'data'
GOLD, RED, CREAM = '#E8BE70', '#E95055', '#FFF3DC'
PALETTE = [GOLD, RED, '#A78E72', '#F7DCA9', '#A84B54']
SEGMENT_COLORS = {'Limited-History Learners': GOLD, 'Active Explorers': RED}

st.markdown('''<style>
:root{color-scheme:dark} .stApp,[data-testid="stAppViewContainer"]{background:radial-gradient(ellipse at 90% 0%,#341318 0%,transparent 38%),#0d0c0e;color:#f8efdf}
[data-testid="stHeader"]{background:transparent} [data-testid="stMainBlockContainer"],.block-container{padding-top:2.4rem;padding-bottom:2rem;max-width:1500px}
[data-testid="stSidebar"]{background:linear-gradient(155deg,#1d1416,#100f11 55%);border-right:1px solid #49352b}
[data-testid="stSidebar"] .stButton{margin-bottom:0.18rem} [data-testid="stSidebar"] .stButton button{justify-content:flex-start;text-align:left;min-height:2.75rem;letter-spacing:.025em}
.stApp h1,.stApp h2,.stApp h3,.stApp p,.stApp label{color:#f8efdf} .stApp [data-testid="stCaptionContainer"] p{color:#c5b6a9}
.stButton button,.stDownloadButton button{background:linear-gradient(180deg,#34272a,#21191c);border:1px solid #70503d;border-radius:11px;color:#f8e8c9;box-shadow:0 4px 0 #0a0809,0 8px 14px #0006;transition:transform .18s,box-shadow .18s,border-color .18s;min-height:2.8rem}
.stButton button:hover,.stDownloadButton button:hover{transform:translateY(-2px);border-color:#e8be70;color:#fff3dc;box-shadow:0 6px 0 #0a0809,0 10px 20px #0008}
.stButton button:active{transform:translateY(3px);box-shadow:0 1px 0 #0a0809} .stButton button[kind="primary"],.stButton button[data-testid="stBaseButton-primary"]{background:linear-gradient(145deg,#f1d296,#c79649);border-color:#f6dca8;color:#211409;font-weight:700;box-shadow:0 4px 0 #795328,0 8px 16px #0008}
.stButton button[kind="primary"] p,.stButton button[data-testid="stBaseButton-primary"] p{color:#211409}
[data-testid="stVerticalBlockBorderWrapper"], [data-testid="stMetric"]{border-color:#49362e!important;background:#191518!important;border-radius:16px!important;padding:10px}
[data-testid="stMetricValue"]{color:#f4cc85} [data-testid="stMetricLabel"] p{color:#c5b6a9}
[data-baseweb="select"]>div,[data-baseweb="input"]>div{background:#211a1e!important;color:#fff3dc!important;border-color:#624838!important}
[data-testid="stDataFrame"]{border:1px solid #49362e;border-radius:12px;overflow:hidden}
.brand{display:flex;gap:13px;align-items:center;margin:0 0 24px}.brand-mark{width:46px;height:46px;flex:none;border-radius:13px;background:linear-gradient(145deg,#f4d998,#966331);box-shadow:0 4px 0 #61401d,0 0 22px #e8be7025;display:grid;place-items:center;color:#210e10;font-weight:900;font-size:24px;animation:floatLogo 4s ease-in-out infinite}.brand-name{font-size:23px;font-weight:900;letter-spacing:.09em;color:#f9dfaa}.brand-sub{font-size:10px;letter-spacing:.14em;color:#b8a18b;text-transform:uppercase}
.eyebrow{font-size:11px;letter-spacing:.20em;text-transform:uppercase;color:#e8be70;font-weight:700}.page-title{font-size:clamp(28px,3.5vw,46px);letter-spacing:-.045em;font-weight:850;color:#fff1da;line-height:1.1;margin:8px 0}.muted{color:#c4b4a7;font-size:14px;line-height:1.6}
.hero{position:relative;overflow:hidden;min-height:240px;border-radius:24px;border:1px solid #80513c;background:linear-gradient(112deg,#24171b 0%,#1b1116 48%,#431a20 100%);padding:30px;display:flex;align-items:center;gap:20px;box-shadow:0 18px 45px #0005;margin-bottom:12px}.hero-copy{position:relative;z-index:2;flex:1}.hero h1{font-size:clamp(34px,4.7vw,64px);line-height:1.02;letter-spacing:-.055em;color:#fff2dd;margin:15px 0}.hero h1 span{color:#edc47b}.hero-art{width:32%;min-width:130px;max-width:280px;filter:drop-shadow(0 8px 20px #0008);animation:floatLogo 5s ease-in-out infinite}.orbit{transform-origin:120px 120px;animation:orbit 22s linear infinite}.hero:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0,transparent 49px,#e8be7008 50px),repeating-linear-gradient(0deg,transparent 0,transparent 49px,#e8be7008 50px);pointer-events:none}.hero-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:17px}.hero-tags span{font-size:11px;color:#f3dba9;border:1px solid #8c6546;padding:5px 10px;border-radius:30px;background:#23191d}
.kpi{min-height:115px;background:linear-gradient(140deg,#251b20,#151316);border:1px solid #50392f;border-top:2px solid #c59a59;border-radius:17px;padding:17px;box-shadow:0 8px 0 #0b090b,0 14px 20px #0005;transition:transform .2s;margin-bottom:8px}.kpi:hover{transform:translateY(-4px)}.kpi-label{font-size:12px;color:#d2beb0;letter-spacing:.025em}.kpi-value{font-size:clamp(22px,3vw,37px);font-weight:800;letter-spacing:-.045em;color:#f6d28f;margin:5px 0}.kpi-note{font-size:11px;color:#baa89a}.kpi-icon{float:right;color:#e8be70;font-size:18px}
.course{background:linear-gradient(140deg,#251a20,#181518);border:1px solid #664438;border-radius:17px;padding:19px;min-height:215px;box-shadow:0 7px 0 #090809,0 13px 22px #0005;margin-bottom:12px;transition:transform .2s}.course:hover{transform:translateY(-3px);border-color:#e8be70}.course h3{font-size:20px;line-height:1.2;margin:9px 0;color:#fff0d6}.course small{color:#d9bd8b}.course-info{display:flex;justify-content:space-between;gap:12px;font-size:13px;color:#f4dfc2;margin:16px 0}.score-track{height:6px;background:#3c2e32;border-radius:10px;overflow:hidden}.score-fill{height:100%;background:linear-gradient(90deg,#d54b50,#e8be70);border-radius:10px}.flow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0 22px}.flow-node{flex:1;min-width:106px;border:1px solid #72543d;border-radius:12px;background:linear-gradient(145deg,#302127,#181517);padding:14px;color:#f4dfba;font-size:12px;text-align:center;box-shadow:0 4px 0 #090809}.flow-node b{display:block;color:#e8be70;font-size:18px;margin-bottom:6px}.flow-arrow{color:#df7370;animation:pulseGlow 2s infinite}.foot{color:#b7a79a;border-top:1px solid #49362e;padding-top:12px;margin-top:20px;font-size:11px;letter-spacing:.06em}
@keyframes floatLogo{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes orbit{to{transform:rotate(360deg)}}@keyframes pulseGlow{0%,100%{opacity:.45}50%{opacity:1}}@media(max-width:700px){.hero{padding:20px;min-height:180px}.hero-art{display:none}.flow-arrow{display:none}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
</style>''', unsafe_allow_html=True)

@st.cache_data
def load_data():
    df = pd.read_csv(DATA / 'EduPro_Cleaned.csv', parse_dates=['TransactionDate'])
    learners = pd.read_csv(DATA / 'EduPro_Segmented_Learners.csv')
    catalog = df[['CourseID','CourseName','CourseCategory','CourseType','CourseLevel','CoursePrice','CourseDuration','CourseRating']].drop_duplicates('CourseID')
    models = pd.read_csv(DATA / 'Model_Comparison.csv')
    metrics = pd.read_csv(DATA / 'Recommendation_Metrics.csv', index_col=0)
    summary = pd.read_csv(DATA / 'Recommendation_Summary.csv')
    clustering = pd.read_csv(DATA / 'Clustering_Results.csv')
    return df, learners, catalog, models, metrics, summary, clustering

try:
    df, learners, catalog, models, metrics, summary, clustering = load_data()
except (OSError, KeyError, ValueError) as exc:
    st.error(f'Cannot load existing EduPro project data: {exc}')
    st.stop()

@st.cache_data
def cached_recommend(uid, transactions, profiles, courses, n, category, level):
    return recommend_courses(uid, transactions, profiles, courses, top_n=n, category=category, level=level)

def esc(x): return escape(str(x))
def heading(title, desc, tag='EDUPRO / INTELLIGENCE STUDIO'):
    st.markdown(f'<div class="eyebrow">{esc(tag)}</div><div class="page-title">{esc(title)}</div><div class="muted">{esc(desc)}</div>', unsafe_allow_html=True)

def kpi(col, label, value, note='', icon='◆'):
    col.markdown(f'<div class="kpi"><div class="kpi-icon">{esc(icon)}</div><div class="kpi-label">{esc(label)}</div><div class="kpi-value">{esc(value)}</div><div class="kpi-note">{esc(note)}</div></div>', unsafe_allow_html=True)

def chart(fig, height=340):
    fig.update_layout(template='plotly_dark', paper_bgcolor='#191518', plot_bgcolor='#191518', font=dict(color='#e8dbcb',size=12), margin=dict(l=20,r=20,t=48,b=24), height=height, legend=dict(orientation='h',y=-.18), title_font=dict(size=16,color='#fff0d6'))
    fig.update_xaxes(gridcolor='#3a2b30',zerolinecolor='#49362e')
    fig.update_yaxes(gridcolor='#3a2b30',zerolinecolor='#49362e')
    st.plotly_chart(fig, width='stretch', theme=None, config={'displaylogo':False})

def goto(page): st.session_state['edupro_page'] = page

PAGES = [('Overview','01  ◈  Overview'),('Dataset Analytics','02  ▤  Dataset Analytics'),('Learner Segmentation','03  ◉  Learner Segmentation'),('Learner Explorer','04  ◎  Learner Explorer'),('Recommendations','05  ✦  Recommendations'),('Segment Comparison','06  ▥  Segment Comparison'),('Model Performance','07  ◇  Model Performance')]
if 'edupro_page' not in st.session_state: st.session_state['edupro_page'] = 'Overview'
with st.sidebar:
    st.markdown('<div class="brand"><div class="brand-mark">E</div><div><div class="brand-name">EDUPRO</div><div class="brand-sub">Intelligence studio</div></div></div><div class="eyebrow">Workspace / 07 modules</div>',unsafe_allow_html=True)
    for p, label in PAGES:
        st.button(label,key='nav_'+p,type='primary' if st.session_state['edupro_page']==p else 'secondary',width='stretch',on_click=goto,args=(p,))
    st.divider()
    st.caption(f'{len(learners):,} learner profiles · {len(catalog)} courses')
    st.caption('PREMIUM V3 • Offline research dashboard')
page = st.session_state['edupro_page']

if page == 'Overview':
    st.markdown('''<div class="hero"><div class="hero-copy"><div class="eyebrow">EDUPRO / LEARNING INTELLIGENCE</div><h1>Understand learners.<br><span>Unlock potential.</span></h1><div class="muted">Student segmentation and personalized course discovery, powered by behavioral data and machine learning.</div><div class="hero-tags"><span>Unsupervised ML</span><span>Hybrid recommendations</span><span>Historical evaluation</span></div></div><svg class="hero-art" viewBox="0 0 240 240" aria-hidden="true"><defs><radialGradient id="orb"><stop stop-color="#e9be70"/><stop offset=".7" stop-color="#9f583f"/><stop offset="1" stop-color="#32151d"/></radialGradient><linearGradient id="edge"><stop stop-color="#fff2cf"/><stop offset="1" stop-color="#a96839"/></linearGradient></defs><circle cx="120" cy="120" r="106" fill="none" stroke="#e8be7030"/><circle cx="120" cy="120" r="83" fill="none" stroke="#e8be7045" stroke-dasharray="3 7"/><g class="orbit"><ellipse cx="120" cy="120" rx="106" ry="51" transform="rotate(-35 120 120)" fill="none" stroke="#e8be70" stroke-width="1.5"/><ellipse cx="120" cy="120" rx="106" ry="51" transform="rotate(40 120 120)" fill="none" stroke="#e95055" stroke-width="1.5"/><circle cx="29" cy="63" r="5" fill="#e8be70"/><circle cx="217" cy="153" r="6" fill="#e95055"/></g><circle cx="120" cy="120" r="52" fill="url(#orb)" stroke="url(#edge)" stroke-width="2"/><path d="M84 112l36-19 36 19-36 19z M97 120v18q23 18 46 0v-18" fill="#201216" stroke="#ffe1a1" stroke-width="2" stroke-linejoin="round"/><path d="M155 112v25" stroke="#ffe1a1" stroke-width="2"/></svg></div>''', unsafe_allow_html=True)
    a,b=st.columns(2)
    a.button('Explore learner profiles  →',type='primary',width='stretch',on_click=goto,args=('Learner Explorer',))
    b.button('Discover recommendations  →',width='stretch',on_click=goto,args=('Recommendations',))
    cols=st.columns(4)
    for col, label, val, note, ic in zip(cols,['Learners','Courses','Transactions','Segments'],[len(learners),len(catalog),len(df),learners.Cluster.nunique()],['Behavioral profiles','Unique catalog entries','Recorded interactions','K-Means groups'],['◎','▤','↗','◉']): kpi(col,label,f'{val:,}',note,ic)
    left,right=st.columns(2)
    with left:
        fig=px.pie(learners,names='SegmentName',hole=.68,title='Learner composition',color='SegmentName',color_discrete_map=SEGMENT_COLORS)
        fig.update_traces(textinfo='percent',textposition='inside',marker=dict(line=dict(color='#191518',width=3)))
        fig.add_annotation(text=f'<b>{len(learners):,}</b><br>Learners',showarrow=False,font=dict(size=18,color=CREAM))
        chart(fig)
    with right:
        counts=df.CourseCategory.value_counts().sort_values().rename_axis('Category').reset_index(name='Transactions')
        fig=px.bar(counts,x='Transactions',y='Category',orientation='h',title='Course demand',color='Transactions',color_continuous_scale=['#92343e',GOLD])
        fig.update_layout(coloraxis_showscale=False); chart(fig)
    cols=st.columns(3)
    kpi(cols[0],'Hybrid Hit Rate@5',f"{metrics.loc['hybrid','HitRate@5']:.2%}",'Held-out enrollments')
    kpi(cols[1],'Popularity Hit Rate@5',f"{metrics.loc['popularity','HitRate@5']:.2%}",'Baseline')
    kpi(cols[2],'Relative hit rate lift',f"{summary.EngagementLiftProxy.iloc[0]:+.2f}%",'Offline proxy, not live engagement')
    st.markdown('<div class="eyebrow">From data to recommendations</div><div class="flow"><div class="flow-node"><b>01</b>Transactions</div><span class="flow-arrow">→</span><div class="flow-node"><b>02</b>Learner features</div><span class="flow-arrow">→</span><div class="flow-node"><b>03</b>K-Means</div><span class="flow-arrow">→</span><div class="flow-node"><b>04</b>Hybrid ranking</div><span class="flow-arrow">→</span><div class="flow-node"><b>05</b>Learning paths</div></div>',unsafe_allow_html=True)

elif page == 'Dataset Analytics':
    heading('Data observatory','Explore the original transaction patterns and course catalog.')
    a,b=st.columns(2)
    with a:
        chart(px.histogram(learners,x='UserAge',nbins=20,title='Learner age distribution',color_discrete_sequence=[GOLD]))
        chart(px.histogram(learners,x='TotalSpending',nbins=35,title='Total spending per learner',color_discrete_sequence=[RED]))
    with b:
        chart(px.pie(df,names='CourseLevel',hole=.55,title='Course level preferences',color_discrete_sequence=PALETTE))
        chart(px.scatter(catalog,x='CoursePrice',y='CourseRating',color='CourseLevel',hover_name='CourseName',title='Price and rating',color_discrete_sequence=PALETTE))
    monthly=df.set_index('TransactionDate').resample('MS').size().reset_index(name='Transactions')
    chart(px.area(monthly,x='TransactionDate',y='Transactions',title='Monthly transaction trends',color_discrete_sequence=[GOLD]))
    st.subheader('Course catalog')
    st.dataframe(catalog,hide_index=True,width='stretch')

elif page == 'Learner Segmentation':
    heading('Learner segmentation','Explore actual model assignments, not simulated cluster points.')
    mode=st.radio('Visualization',['2D PCA','3D behavioral view','Hierarchical comparison'],horizontal=True)
    if mode=='3D behavioral view':
        fig=px.scatter_3d(learners,x='PCA1',y='PCA2',z='TotalCourses',color='SegmentName',hover_name='UserID',color_discrete_map=SEGMENT_COLORS,title='PCA coordinates × course count')
        fig.update_traces(marker=dict(size=3,opacity=.65)); chart(fig,550)
        st.caption('Third axis is actual course count, not a third principal component. Drag to rotate.')
    elif mode=='Hierarchical comparison':
        frame=learners.assign(Hierarchical=learners.HierarchicalCluster.astype(str))
        chart(px.scatter(frame,x='PCA1',y='PCA2',color='Hierarchical',hover_name='UserID',color_discrete_sequence=PALETTE,title='Hierarchical assignments'),480)
    else:
        chart(px.scatter(learners,x='PCA1',y='PCA2',color='SegmentName',hover_name='UserID',hover_data=['TotalCourses','DiversityScore'],color_discrete_map=SEGMENT_COLORS,opacity=.65,title='K-Means assignments in PCA space'),480)
    a,b=st.columns(2)
    with a: chart(px.line(clustering,x='K',y='Inertia',markers=True,title='Elbow analysis',color_discrete_sequence=[GOLD]))
    with b: chart(px.line(clustering,x='K',y='SilhouetteScore',markers=True,title='Silhouette analysis',color_discrete_sequence=[RED]))
    st.caption('2D PCA is a projection of the original 20-dimensional feature space.')

elif page == 'Learner Explorer':
    heading('Learner explorer','Inspect individual learner behavior and enrollment history.')
    uid=st.selectbox('Select learner',sorted(learners.UserID.unique()),key='explorer_uid')
    p=learners.loc[learners.UserID==uid].iloc[0]
    st.subheader(str(p.SegmentName)); st.caption(f'{uid} · {p.PreferredCategory} · {p.PreferredLevel}')
    cols=st.columns(4)
    for col,label,val in zip(cols,['Courses enrolled','Total spending','Categories explored','Average course rating'],[int(p.TotalCourses),f'{p.TotalSpending:,.2f}',int(p.DiversityScore),f'{p.AverageCourseRating:.2f}/5']): kpi(col,label,val)
    hist=df.loc[df.UserID==uid].sort_values('TransactionDate',ascending=False)
    a,b=st.columns(2)
    with a: chart(px.pie(hist,names='CourseCategory',hole=.55,title='Enrollment interests',color_discrete_sequence=PALETTE))
    with b: chart(px.bar(hist.groupby('CourseLevel').size().rename('Enrollments').reset_index(),x='CourseLevel',y='Enrollments',title='Learning levels',color_discrete_sequence=[GOLD]))
    st.subheader('Enrollment history'); st.dataframe(hist[['CourseName','CourseCategory','CourseLevel','TransactionDate','Amount']],hide_index=True,width='stretch')
    def explore_recs():
        st.session_state['rec_uid']=uid
        goto('Recommendations')
    st.button('Find courses for this learner →',type='primary',on_click=explore_recs)

elif page == 'Recommendations':
    heading('Discover your next course','Personalized rankings from actual learner histories and catalog data.')
    opts=['NEW_STUDENT']+sorted(learners.UserID.unique().tolist())
    uid=st.selectbox('Choose learner',opts,key='rec_uid',format_func=lambda u:'New learner · cold start' if u=='NEW_STUDENT' else u)
    if uid=='NEW_STUDENT': st.caption('Cold-start ranking uses global popularity and catalog ratings.')
    else:
        p=learners.loc[learners.UserID==uid].iloc[0]
        st.caption(f'{p.SegmentName} · {p.PreferredCategory} · {p.PreferredLevel}')
    a,b,c=st.columns(3)
    with a: category=st.selectbox('Category',['All']+sorted(catalog.CourseCategory.unique()))
    with b: level=st.selectbox('Level',['All','Beginner','Intermediate','Advanced'])
    with c: n=st.slider('Number of courses',1,15,5)
    recs=cached_recommend(uid,df,learners,catalog,n,category,level)
    st.caption(f'{len(recs)} unseen courses match your filters. Rankings refresh automatically.')
    if recs.empty: st.info('No unseen courses match these filters.')
    else:
        cols=st.columns(3)
        for i,(_,r) in enumerate(recs.iterrows()):
            score=float(r.Score); price='Free' if float(r.CoursePrice)==0 else f'{r.CoursePrice:,.2f}'
            cols[i%3].markdown(f'<div class="course"><div class="eyebrow">Rank {i+1:02d} / {esc(r.CourseLevel)}</div><h3>{esc(r.CourseName)}</h3><small>{esc(r.CourseCategory)}</small><div class="course-info"><span>★ {r.CourseRating:.2f}/5</span><span>{esc(price)}</span></div><div class="muted">{esc(r.Reason)}</div><div class="course-info"><span>Relevance</span><b>{score:.4f}</b></div><div class="score-track"><div class="score-fill" style="width:{max(0,min(1,score))*100:.2f}%"></div></div></div>',unsafe_allow_html=True)
        st.subheader('Suggested learning path')
        for col,stage in zip(st.columns(3),['Beginner','Intermediate','Advanced']):
            with col:
                with st.container(border=True):
                    st.markdown(f'**{stage}**')
                    names=recs.loc[recs.CourseLevel==stage,'CourseName'].tolist()
                    for name in names: st.write(name)
                    if not names: st.caption('No matching recommendations at this level.')
        st.caption('Level-based ordering only; prerequisites are not verified. Relevance is a ranking score, not a probability.')
        st.download_button('Download recommendations',recs.to_csv(index=False).encode('utf-8'),'EduPro_recommendations.csv','text/csv')

elif page == 'Segment Comparison':
    heading('Segment intelligence','Compare observed enrollment activity, spending and cluster consistency.')
    comp=learners.groupby('SegmentName').agg(Students=('UserID','count'),AverageCourses=('TotalCourses','mean'),AverageTotalSpending=('TotalSpending','mean'),AverageDiversity=('DiversityScore','mean'),AverageSilhouette=('SilhouetteScore','mean')).reset_index()
    cols=st.columns(len(comp))
    for col,(_,r) in zip(cols,comp.iterrows()): kpi(col,r.SegmentName,f'{int(r.Students):,}',f'{r.Students/len(learners):.1%} of learners')
    for pair in [('AverageCourses','AverageTotalSpending'),('AverageDiversity','AverageSilhouette')]:
        for col,metric in zip(st.columns(2),pair):
            with col: chart(px.bar(comp,x='SegmentName',y=metric,color='SegmentName',color_discrete_map=SEGMENT_COLORS,title=metric).update_layout(showlegend=False))
    st.dataframe(comp.round(4),hide_index=True,width='stretch')

elif page == 'Model Performance':
    heading('Model performance','Transparent historical evaluation and clustering diagnostics.')
    cols=st.columns(3)
    kpi(cols[0],'K-Means silhouette',f"{models.loc[models.Algorithm=='K-Means','Silhouette Score'].iloc[0]:.4f}",'Higher is better')
    kpi(cols[1],'Test learners',int(summary.EvaluationUsers.iloc[0]),'Eligible historical test users')
    kpi(cols[2],'Relative hit rate lift',f"{summary.EngagementLiftProxy.iloc[0]:+.2f}%",'Offline proxy')
    st.subheader('Clustering diagnostics'); st.dataframe(models.round(4),hide_index=True,width='stretch')
    st.subheader('Recommendation evaluation')
    long=metrics.rename_axis('Method').reset_index().melt(id_vars='Method',var_name='Metric',value_name='Score')
    fig=px.bar(long,x='Metric',y='Score',color='Method',barmode='group',color_discrete_map={'hybrid':GOLD,'popularity':RED},title='Hybrid vs popularity baseline')
    fig.update_yaxes(tickformat='.0%'); chart(fig,400)
    st.dataframe(metrics.style.format('{:.2%}'),width='stretch')
    st.caption('Offline held-out enrollment evaluation. Lift is not proof of actual engagement improvement; cold-start students are excluded from these metrics.')

st.markdown('<div class="foot">EDUPRO INTELLIGENCE STUDIO &nbsp; / &nbsp; PREMIUM V3 &nbsp; / &nbsp; DATA-DRIVEN LEARNING RESEARCH</div>',unsafe_allow_html=True)

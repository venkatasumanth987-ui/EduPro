export let stats = [['Total Learners','3,000'],['Total Courses','60'],['Total Teachers','60'],['Total Transactions','10,000'],['Student Segments','2'],['Average Courses per Learner','3.33'],['Average Total Spending','303.77'],['Average Categories Explored','2.58']];
export let categories = [['Data Science',916],['Finance',864],['Web Development',844],['Business',833],['Project Management',829],['Artificial Intelligence',829],['Design',827],['Cybersecurity',819],['Machine Learning',819],['Digital Marketing',808],['Marketing',806],['Programming',806]];
export let levels = [['Beginner',3573],['Intermediate',2952],['Advanced',3475]];
export let tuning = [[2,14810.6763,.2965],[3,12286.2337,.2545],[4,10508.0157,.2606],[5,9606.2204,.2607],[6,8826.1127,.2592],[7,8305.2801,.2543],[8,7801.1529,.2669],[9,7382.518,.2763],[10,7030.0666,.2477]];
export let clustering = [['K-Means',.2965,1.1257,1024.3502],['Hierarchical Clustering',.2951,1.1352,1022.3917]];
export let evaluation = [['Hybrid','4.37%','11.01%','20.23%','0.0999'],['Popularity Baseline','4.17%','9.88%','19.09%','0.0948']];
export const segmentNames = ['Limited-History Learners','Active Explorers'];
export const segments = [['Learners','2,410','590'],['Share','80.33%','19.67%'],['Average courses','1.45','11.02'],['Average total spending','125.82','1,030.67'],['Average transaction spending','88.04','94.69'],['Average diversity score','1.45','7.18'],['Average course rating','3.13','3.14'],['Average course duration','27.69','27.32'],['Average learning depth','1.22','1.15'],['Average centroid distance','2.3037','1.3745'],['Average silhouette score','0.2395','0.5295']];
export let learner = {id:'U00001',count:1,category:'Cybersecurity',level:'Intermediate',segment:segmentNames[0],history:['Data Encryption']};
export let courses = [
 ['Risk Management','Project Management','Intermediate',342.61,4.84,.382351,'A highly rated option at your preferred Intermediate level.','risk'],
 ['Cybersecurity Fundamentals','Cybersecurity','Intermediate',0,3.93,.356711,'Matches both your preferred category and course level.','security'],
 ['Deep Learning','Artificial Intelligence','Intermediate',415.51,3.11,.331281,'An option at your preferred level for exploring AI.','ai'],
 ['Personal Finance','Finance','Intermediate',119.04,2.75,.319568,'An Intermediate option for exploring a different category.','finance'],
 ['Natural Language Processing','Artificial Intelligence','Intermediate',89.59,2.68,.318879,'An Intermediate AI course focused on language.','language']
];
export const signals = [['Content-Based Filtering',35,'Matches course attributes to learner preferences.'],['Collaborative Filtering',30,'Uses patterns across learner–course interactions.'],['Cluster-Based Popularity',20,'Considers course popularity within the learner segment.'],['Course Ratings',15,'Incorporates average course ratings.']];
export const architecture = [
 ['Excel Dataset','Collect source records','Excel, Pandas','Student, course and transaction sheets','Raw tables'],
 ['Data Cleaning','Standardize data types and handle inconsistent records','Pandas','Raw tables','Cleaned tables'],
 ['Data Validation','Check data integrity and expected constraints','Pandas','Cleaned tables','Validated records'],
 ['Data Merging','Join learner, course and transaction records','Pandas','Validated records','Consolidated dataset'],
 ['Exploratory Data Analysis','Examine distributions and relationships','Matplotlib, Seaborn, Plotly','Consolidated dataset','Dataset summaries'],
 ['Learner-Level Feature Engineering','Aggregate learning behavior into 20 features','Pandas, NumPy','Consolidated records','Learner feature matrix'],
 ['Log Transformation','Reduce skew in selected numerical features','NumPy','Numerical features','Transformed features'],
 ['StandardScaler','Standardize numerical feature scales','Scikit-learn','Transformed features','Scaled features'],
 ['Categorical Preference Encoding','Represent category and level preferences numerically','Scikit-learn','Preference fields','Encoded learner features'],
 ['K-Means and Hierarchical Clustering','Fit and compare learner groupings','Scikit-learn, SciPy','Prepared learner features','Cluster assignments and evaluation scores'],
 ['Hybrid Recommendation Engine','Rank candidate courses with four weighted signals','Python, NumPy','Learner profiles, course catalog and interactions','Ranked course candidates'],
 ['Temporal Train-Test Evaluation','Evaluate rankings against later enrollments','Python, Pandas','Timestamped enrollments','Offline ranking metrics'],
 ['Interactive Dashboard','Explore the project’s data and model outputs','Streamlit, Plotly, EduPro site','Verified aggregates, model outputs and profiles','Interactive reports']
];
export const stack = [['Py','Python','Model training and recommendation engine'],['Pd','Pandas','Data cleaning, joining and aggregation'],['Np','NumPy','Numerical arrays and transformations'],['Sk','Scikit-learn','Preprocessing, PCA and clustering'],['Sc','SciPy','Hierarchical clustering and dendrograms'],['Mp','Matplotlib','Static research plots'],['Sb','Seaborn','Statistical visualizations'],['Pl','Plotly','Interactive charts'],['Jn','Jupyter Notebook','Experimentation and research workflow'],['Jl','Joblib','Persisted preprocessing and model artifacts'],['St','Streamlit','Academic submission dashboard'],['Gh','GitHub','Source version control']];
export let analytics={}, points=[], lift=0;
export async function loadClusters(){if(!points.length)points=await api('/api/clusters');}
export let ids=[], catalog=[], monthly=[], spending=[], pageError='';
let profileCache=new Map(), recommendationRows=[];
async function api(path) {
 const response=await fetch(path);
 if(!response.ok){const payload=await response.json().catch(()=>({}));throw new Error(typeof payload.detail==='string'?payload.detail:'API request failed: '+response.status);}
 return response.json();
}
export async function initialize(){
 const result=await api('/api/bootstrap');
 ({stats,ids,categories,levels,catalog,monthly,spending,tuning,clustering,evaluation,analytics,lift}=result);
 learner={id:ids[0]||''}; courses=[];
}
export const getLearner=id=>profileCache.get(id)||null;
export const getRecommendations=()=>recommendationRows;
export async function loadProfile(id){
 if(!id||profileCache.has(id)||!ids.includes(id))return;
 const profile=await api('/api/learners/'+encodeURIComponent(id));profileCache.set(id,profile);
}
const artwork=category=>({Cybersecurity:'security',Finance:'finance','Project Management':'risk','Artificial Intelligence':'ai','Machine Learning':'ai'})[category]||null;
export async function loadRecommendations(state){
 const query=new URLSearchParams({user_id:state.profile,category:state.category,level:state.level,free:String(state.free),limit:String(state.limit)});
 const rows=await api('/api/recommendations?'+query);
 return rows.map(r=>[r.CourseName,r.CourseCategory,r.CourseLevel,r.CoursePrice,r.CourseRating,r.Score,r.Reason,artwork(r.CourseCategory)]);
}
export function setRecommendations(rows){recommendationRows=rows;courses=rows;}
export function setError(error){pageError=error;}

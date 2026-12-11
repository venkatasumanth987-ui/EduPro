import * as data from './data.js';
import {neural,line,radar} from './charts.js';
const pages=[['overview','Overview','◈'],['dataset','Dataset Analytics','▥'],['segmentation','Student Segmentation','◎'],['learners','Learner Explorer','♙'],['recommendations','Course Recommendations','◇'],['comparison','Segment Comparison','◐'],['performance','Model Performance','⌁'],['architecture','System Architecture','⊞'],['about','About Project','ⓘ']];
const app=document.querySelector('#app'), dialog=document.querySelector('#dialog');
try { await data.initialize(); } catch(error) { app.textContent='EduPro data connection failed: '+error.message+' — start the local Python server and refresh.'; throw error; }
const state={compact:false,expanded:false,architecture:0,signal:0,segment:'both',category:'',level:'',free:false,limit:5,profile:data.learner.id,datasetCategory:'',datasetLevel:'',catalogSearch:''};
let cleanup;
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brand='<a class="brand" href="#" aria-label="EduPro home"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="m20 5 17 10-17 10L3 15Zm-10 14v9l10 6 10-6v-9m-10 6v9" fill="none" stroke="#d4af37" stroke-width="1.6"/><circle cx="20" cy="5" r="3" fill="#f5d78e"/><circle cx="20" cy="25" r="3" fill="#f5d78e"/><circle cx="30" cy="28" r="2.4" fill="#c1121f"/></svg><span class="brandname">Edu<span class="gold">Pro</span></span></a>';
const opt=(options,value)=>options.map(([k,v])=>'<option value="'+esc(k)+'" '+(k===value?'selected':'')+'>'+esc(v)+'</option>').join('');
const table=(headers,rows)=>'<div class="tablebox"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const panel=(title,body)=>'<section class="panel"><h3>'+title+'</h3>'+body+'</section>';
const pending=(message)=>'<p class="pending">'+message+'</p>';
const metrics=rows=>'<div class="grid four">'+rows.map(([k,v])=>'<div class="metric"><small>'+esc(k)+'</small><strong>'+esc(v)+'</strong></div>').join('')+'</div>';
const bars=(rows,max=Math.max(1,...rows.map(r=>r[1])),format=n=>n.toLocaleString())=>rows.map(([name,n])=>'<div class="barrow" tabindex="0" title="'+esc(name+': '+format(n))+'"><span>'+esc(name)+'</span><span class="track" aria-hidden="true"><i class="fill" style="width:'+n/max*100+'%"></i></span><strong>'+format(n)+'</strong></div>').join('');
const donut=()=>'<div class="donut" role="img" aria-label="80.33% Limited-History Learners and 19.67% Active Explorers"><strong>3,000</strong></div><p><span class="gold">●</span> Limited-History Learners · 80.33%<br><span style="color:#ed555c">●</span> Active Explorers · 19.67%</p>';
const header=(title,desc)=>'<h1>'+title+'</h1><p>'+desc+'</p>';
const modal=(title,body)=>{document.querySelector('#dialog-content').innerHTML='<h2>'+title+'</h2>'+body;if(!dialog.open)dialog.showModal();};
const downloads = {
 categories:['Course category transactions',['Category','Transactions'],data.categories],
 levels:['Course level transactions',['Level','Transactions'],data.levels],
 tuning:['K-Means tuning',['K','Inertia','Silhouette'],data.tuning],
 evaluation:['Recommendation evaluation',['Method','Precision@5','Recall@5','Hit Rate@5','MRR@5'],data.evaluation]
};
function download(key){
 const [name,head,rows]=downloads[key];
 const csv=[head,...rows].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download=name.replaceAll(' ','-').toLowerCase()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function landing(){
 const stats=[['Learners',3000],['Courses',60],['Course Categories',12],['Transactions',10000],['ML Features',20],['Learner Segments',2]];
 return '<header class="bar"><div class="wrap">'+brand+'<nav class="links"><a href="#how">How It Works</a><a href="#about">About Project</a><a class="btn" href="#overview">Open Dashboard</a></nav></div></header><main><section class="hero"><div class="wrap"><div><div class="eyebrow">Student intelligence platform</div><h1>Understand Every Learner. <span class="gold">Unlock Every Potential.</span></h1><p>Machine Learning-powered student segmentation and personalized course recommendations designed to transform online learning experiences.</p><div class="controls"><a class="btn primary" href="#overview">Explore Dashboard</a><a class="btn" href="#how">How It Works</a></div></div><canvas id="neural" aria-label="Rotating educational neural network illustration"></canvas></div></section><div class="statstrip">'+stats.map(([name,n])=>'<div><strong data-count="'+n+'">'+n.toLocaleString()+'</strong><small>'+name+'</small></div>').join('')+'</div><section class="section wrap" id="how"><div class="eyebrow">Methodology</div><h2>How EduPro works</h2><div class="pipeline">'+[['Dataset','Explore the verified transaction and course summaries.','dataset'],['Feature Engineering','Inspect how learner behaviors become model inputs.','architecture'],['Machine Learning','Compare clustering methods and offline ranking results.','performance'],['Student Segmentation','Examine the two behavior-based learner groups.','comparison'],['Personalized Recommendations','Explore recommendations from the Python engine.','recommendations']].map(([k,d,r])=>'<a class="panel" href="#'+r+'"><strong class="gold">'+k+'</strong><p>'+d+'</p></a>').join('')+'</div></section><section class="section wrap"><h2>From enrollment records to course discovery</h2><div class="grid three">'+panel('The problem','<p>Sparse learner histories make it difficult to distinguish exploration patterns or suggest relevant next courses.</p>')+panel('The solution','<p>Engineer learner-level behavior features, group similar enrollment histories, and rank courses with four complementary signals.</p>')+panel('The outcome','<p>Two learner segments and a 20.23% offline Hit Rate@5 for the hybrid recommender, compared with 19.09% for the popularity baseline.</p>')+'</div><a class="btn" href="#performance">View Model Performance</a></section><section class="section wrap"><h2>Technology stack</h2>'+stack()+'</section></main><footer><div class="wrap">EduPro · Unified Mentor project</div></footer>';
}
const technologyLogos = new Set(['Py','Pd','Np','Sk','Pl','Jn','St','Gh','Mp']);
function stack(){return '<div class="pipeline">'+data.stack.map(([symbol,name],i)=>'<button class="logochip" data-tech="'+i+'">'+(technologyLogos.has(symbol)?'<img src="logos/'+symbol+'.svg" alt="" loading="lazy">':'<b>'+symbol+'</b> &nbsp;')+name+'</button>').join('')+'</div>';}
function overview(){return header('Overview','Verified project metrics across learners, transactions and model performance.')+metrics(data.stats)+'<div class="grid">'+panel('Learner segment distribution',donut())+panel('Course category popularity',bars(data.categories.slice(0,7))+'<a class="btn" href="#dataset">Explore All Categories</a>')+panel('Recommendation performance',bars([['Hybrid',20.23],['Popularity Baseline',19.09]],25,v=>v+'%')+'<p>Offline Hit Rate@5</p><a class="btn" href="#performance">Review Evaluation</a>')+panel('Enrollment trends',bars(data.monthly))+'</div>';}
function dataset(){
 const cat=data.categories.filter(([k])=>!state.datasetCategory||k===state.datasetCategory);
 const lev=data.levels.filter(([k])=>!state.datasetLevel||k===state.datasetLevel);
 const catalog=data.catalog.map(c=>[c.CourseName,c.CourseCategory,c.CourseLevel,c.CoursePrice,c.CourseRating]).filter(row=>row.join(' ').toLowerCase().includes(state.catalogSearch.toLowerCase()));
 return header('Dataset Analytics','Explore verified transaction totals, spending summaries and supplied course records.')+
 '<div class="grid">'+panel('Course categories','<div class="controls"><label>Category<select data-state="datasetCategory">'+opt([['','All categories'],...data.categories.map(([k])=>[k,k])],state.datasetCategory)+'</select></label><button data-expand="categories">Expand</button><button data-download="categories">Download CSV</button></div>'+bars(cat,Math.max(1,...data.categories.map(c=>c[1]))))+
 panel('Course levels','<div class="controls"><label>Level<select data-state="datasetLevel">'+opt([['','All levels'],...data.levels.map(([k])=>[k,k])],state.datasetLevel)+'</select></label><button data-expand="levels">Expand</button><button data-download="levels">Download CSV</button></div>'+bars(lev,Math.max(1,...data.levels.map(c=>c[1]))))+'</div>'+
 metrics(data.spending)+
 panel('Course catalog explorer','<form id="catalog" class="controls"><label>Search courses<input name="query" value="'+esc(state.catalogSearch)+'" placeholder="Course or category"></label><button>Search Catalog</button></form>'+(catalog.length?table(['Course','Category','Level','Price','Rating'],catalog):pending('No course records match that search.'))+'<p>Catalog loaded from the local cleaned dataset.</p>')+
 panel('Monthly transaction trend',bars(data.monthly))+'<div class="grid">'+panel('Student age distribution',bars(data.analytics.ages))+panel('Gender distribution',bars(data.analytics.genders))+panel('Spending distribution',bars(data.analytics.spendingBins))+panel('Course price versus course rating',pricePlot())+'</div>'+panel('Feature correlation (eight numeric features)',heatmap());
}
function segmentation(){return header('Student Segmentation','K-Means was selected with two clusters. The strongest silhouette score in the supplied K sweep was 0.2965 at K = 2.')+
 '<div class="grid">'+panel('Elbow Method',line(data.tuning,1,(v,exact)=>exact?v.toFixed(4):Math.round(v).toLocaleString()))+panel('Silhouette Score',line(data.tuning,2,(v,exact)=>v.toFixed(exact?4:3)))+'</div>'+
 panel('K-Means cluster sweep','<button data-download="tuning">Download CSV</button>'+table(['K','Inertia','Silhouette Score'],data.tuning.map(([k,i,s])=>[k,i.toFixed(4),s.toFixed(4)])))+
 '<div class="grid three">'+panel('3D learner clusters',pending('The saved model contains two PCA coordinates. A third PCA axis is not available. See actual 2D results and the separate 3D algorithm illustration.'))+panel('2D PCA scatter plot',pcaPlot())+panel('Hierarchical dendrogram',pending('Tree visualization is not yet connected. The hierarchical model comparison is available under Model Performance.'))+'</div>'+
 '<section class="panel visual"><h3>K-Means algorithm illustration</h3><p>Illustrative points show how assigning points to the nearest centroid and recomputing centroids can stabilize cluster assignments. Drag to rotate, Shift-drag to pan, and scroll to zoom.</p><canvas id="demo" aria-label="Illustrative three-dimensional K-Means points"></canvas><p id="point-info" aria-live="polite">Hover over an illustrative point to inspect its group.</p><div class="controls"><label>Illustrative groups<select id="cluster">'+opt([['both','Both groups'],['0','Group 1'],['1','Group 2']],state.segment)+'</select></label><button id="converge">Animate Centroids</button><span id="convergence-status" role="status"></span></div></section>';}
function pcaPlot(){
 if(data.pageError)return pending(esc(data.pageError));
 if(!data.points.length)return pending('No PCA coordinates available.');
 const rows=data.points;const xs=rows.map(p=>p.PCA1),ys=rows.map(p=>p.PCA2), xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys);
 return '<svg class="chart" viewBox="0 0 400 270" role="img" aria-label="Actual PCA scatter, 3000 learners"><path d="M35 15V235H385" fill="none" stroke="#777"/>'+rows.map(p=>'<circle cx="'+(35+(p.PCA1-xmin)/(xmax-xmin)*350).toFixed(2)+'" cy="'+(235-(p.PCA2-ymin)/(ymax-ymin)*220).toFixed(2)+'" r="2" opacity=".55" fill="'+(p.Cluster?'#ed555c':'#d4af37')+'"><title>'+esc(p.UserID+' · '+p.SegmentName)+'</title></circle>').join('')+'<text x="190" y="260">PCA 1</text><text x="12" y="130" transform="rotate(-90 12 130)">PCA 2</text></svg><p>Gold: Limited-History Learners · Red: Active Explorers. All '+rows.length.toLocaleString()+' saved learner coordinates.</p>';
}
function pricePlot(){const rows=data.catalog;const max=Math.max(1,...rows.map(r=>r.CoursePrice));return '<svg class="chart" viewBox="0 0 400 260" role="img" aria-label="Course price and rating scatter"><path d="M35 15V225H385" stroke="#888" fill="none"/>'+rows.map(r=>'<circle cx="'+(35+r.CoursePrice/max*350)+'" cy="'+(225-r.CourseRating/5*210)+'" r="3.5" fill="#d4af37" opacity=".75"><title>'+esc(r.CourseName+' · '+r.CoursePrice+' · '+r.CourseRating)+'</title></circle>').join('')+'<text x="180" y="250">Course price</text><text x="12" y="130" transform="rotate(-90 12 130)">Rating / 5</text></svg>';}
function heatmap(){const {labels,values}=data.analytics.correlation;return '<div class="tablebox"><table><thead><tr><th>Feature</th>'+labels.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+values.map((row,i)=>'<tr><th>'+esc(labels[i])+'</th>'+row.map(v=>'<td style="background:rgba('+(v<0?'193,18,31':'212,175,55')+','+(Math.abs(v)*.55)+')">'+v.toFixed(2)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p>Correlation from the saved standardized ML feature matrix.</p>';}
const learnerOptions=()=>data.ids.map(id=>[id,id]);
const number=v=>v==null?'—':Number(v).toLocaleString(undefined,{maximumFractionDigits:2});
function learners(){
 const p=data.getLearner(state.profile);
 return header('Learner Explorer','Look up an anonymized learner profile from the local dataset.')+'<form id="lookup" class="controls"><label>UserID<input name="id" placeholder="U00001" value="'+esc(state.profile)+'" required></label><button>Find Learner</button><label>Available learner<select data-state="profile">'+opt([['','Select a learner'],...learnerOptions()],state.profile)+'</select></label></form>'+
 (data.pageError?pending(esc(data.pageError)):p?metrics([['Learner',p.id],['Courses enrolled',p.count],['Preferred category',p.category],['Preferred level',p.level],['Total spending',number(p.spending)],['Average spending',number(p.averageSpending)],['Diversity score',number(p.diversity)],['Learning depth',number(p.depth)]])+'<div class="grid">'+panel(esc(p.segment),'<p>Assigned learner segment</p><a class="btn primary" href="#recommendations">View Personalized Recommendations</a>')+panel('Enrollment frequency','<p>'+esc(number(p.frequency))+' transactions per month (project feature definition)</p>')+'</div>'+panel('Enrollment history',table(['Course','Category','Level','Date','Amount'],p.history.map(x=>[x.CourseName,x.CourseCategory,x.CourseLevel,x.TransactionDate,number(x.Amount)]))):pending('Learner not found. Select a valid learner ID.'));
}
function recommendationCards(){
 const rows=data.getRecommendations();
 if(data.pageError)return pending(esc(data.pageError));
 return rows.length?'<div class="grid three">'+rows.map((c,i)=>{
  const [name,cat,level,price,rating,score,why,art]=c;
  return '<article class="panel course">'+(art?'<img class="course-art" src="course-'+art+'.jpg" alt="" loading="lazy">':'')+'<span class="tag">'+esc(cat)+'</span><h3>'+esc(name)+'</h3><p>'+esc(level)+' · '+number(rating)+' rating · '+(price===0?'Free':number(price))+'</p><p>'+esc(why)+'</p><p><strong class="gold">'+Number(score).toFixed(6)+'</strong> relevance</p><button data-course="'+i+'">Course Details</button></article>';
 }).join('')+'</div>':pending('No unseen courses match these filters.');
}
function recommendations(){
 return header('Course Recommendations','Ranked by the existing Python engine. Relevance is a ranking score, not a probability.')+
 '<div class="controls"><label>Learner<select data-state="profile">'+opt([['','New learner · cold start'],...learnerOptions()],state.profile)+'</select></label><label>Category<select data-state="category">'+opt([['','All categories'],...data.categories.map(([k])=>[k,k])],state.category)+'</select></label><label>Level<select data-state="level">'+opt([['','All levels'],...data.levels.map(([k])=>[k,k])],state.level)+'</select></label><label>Results<select data-state="limit">'+opt([1,3,5,10,15].map(n=>[n,n]),state.limit)+'</select></label><label class="check"><input type="checkbox" data-state="free" '+(state.free?'checked':'')+'> Free courses</label></div>'+recommendationCards()+
 panel('Suggested learning path','<p>Courses are grouped by difficulty. This ordering does not establish prerequisites.</p><div class="grid three">'+['Beginner','Intermediate','Advanced'].map(l=>panel(l,data.getRecommendations().filter(c=>c[2]===l).map(c=>'<p>'+esc(c[0])+'</p>').join('')||'<p>No matching course.</p>')).join('')+'</div>')+
 '<div class="section"><h2>Hybrid ranking signals</h2><div class="pipeline">'+data.signals.map(([name,weight],i)=>'<button data-signal="'+i+'" aria-pressed="'+(i===state.signal)+'">'+name+' <b class="gold">'+weight+'%</b></button>').join('')+'</div>'+panel(data.signals[state.signal][0],'<p>'+data.signals[state.signal][2]+'</p>'+bars(data.signals.map(([n,v])=>[n,v]),100,v=>v+'%'))+'</div>';
}
function comparison(){return header('Segment Comparison','Explore differences in recorded course activity, spending and category breadth.')+
 '<div class="grid">'+panel('Cluster 0 · '+data.segmentNames[0],'<p><strong class="gold">2,410 learners · 80.33%</strong></p><p>Average enrollment is 1.45 courses. Offer a short set of relevant courses and ask about current interests to improve recommendations.</p>')+panel('Cluster 1 · '+data.segmentNames[1],'<p><strong class="gold">590 learners · 19.67%</strong></p><p>Average enrollment is 11.02 courses. Surface courses across adjacent topics and offer a way to filter by depth and difficulty.</p>')+'</div>'+
 '<div class="grid">'+panel('Learner distribution',donut())+panel('Behavior profile',radar([['Courses',1.45,11.02],['Spending',125.82,1030.67],['Diversity',1.45,7.18],['Rating',3.13,3.14],['Depth',1.22,1.15]])+'<p>Each axis is scaled to the larger segment average. <span class="gold">Gold</span> represents Cluster 0 and <span style="color:#ed555c">red</span> represents Cluster 1.</p>')+panel('Average courses',bars([[data.segmentNames[0],1.45],[data.segmentNames[1],11.02]]))+panel('Average diversity score',bars([[data.segmentNames[0],1.45],[data.segmentNames[1],7.18]]))+'</div>'+panel('Segment metrics',table(['Metric',...data.segmentNames],data.segments));}
function performance(){return header('Model Performance','Compare unsupervised clustering results and offline recommendation ranking metrics.')+
 metrics([['Training Learners','2,659'],['Eligible Evaluation Learners','791'],['Cold-Start Test Learners','341'],['Relative Hit Rate Improvement','5.96%']])+
 panel('Clustering evaluation',table(['Algorithm','Silhouette Score','Davies-Bouldin Index','Calinski-Harabasz Score'],data.clustering)+'<p>The K-Means silhouette score of 0.2965 indicates modest separation between segments.</p>')+
 '<div class="grid">'+panel('Offline Hit Rate@5',bars([['Hybrid',20.23],['Popularity Baseline',19.09]],25,v=>v+'%')+'<p>The reported 5.96% relative improvement is an offline engagement proxy. Measuring real-world engagement would require a live study.</p>')+panel('Evaluation context','<p>Sparse learner histories limit the evidence available to rank courses. The temporal split evaluates whether later enrollments appear in earlier recommendations.</p>')+'</div>'+
 panel('Recommendation evaluation','<button data-download="evaluation">Download CSV</button>'+table(['Method','Precision@5','Recall@5','Hit Rate@5','MRR@5'],data.evaluation));}
function architecture(){
 const [name,purpose,tools,input,output]=data.architecture[state.architecture];
 return header('System Architecture','Select a stage to inspect what goes in, what it does and what it produces.')+
 '<div class="pipeline architecture">'+data.architecture.map(([label],i)=>'<button data-stage="'+i+'" aria-pressed="'+(i===state.architecture)+'">'+label+'</button>').join('')+'</div>'+
 panel(name,'<p>'+purpose+'</p>'+table(['Technologies','Inputs','Outputs'],[[tools,input,output]]))+
 '<div class="section"><h2>Technology stack</h2>'+stack()+'</div>';
}
function about(){return header('About Project','Student Segmentation and Personalized Course Recommendation System for EduPro')+
 '<div class="grid">'+panel('Project framework','<p>Unified Mentor · Applied Machine Learning, Educational Data Science, Unsupervised Learning, and Recommendation Systems.</p>')+
 panel('Background and objectives','<p>The project analyzes enrollment and spending patterns to group learners and recommend courses suited to their histories. The objective is to assess learner segments and improve offline ranking over a popularity baseline.</p>')+
 panel('Methodology and findings','<p>The research engineers 20 learner features, compares K-Means and hierarchical clustering, and evaluates a four-signal hybrid recommender with a temporal split. K-Means identifies two behavior-based segments with modest separation.</p>')+
 panel('Limitations and future work','<p>Sparse learner histories limit personalization. The next research steps are to validate cold-start performance and measure engagement in a live study. The 3D trained PCA and hierarchical tree remain pending.</p>')+'</div>'+
 panel('Research resources',table(['Resource','Availability'],[['Research paper','Awaiting supplied document'],['Executive summary','Awaiting supplied document'],['GitHub repository','Awaiting supplied repository URL']]))+
 '<div class="section"><h2>Technology stack</h2>'+stack()+'</div>';}
const views=[overview,dataset,segmentation,learners,recommendations,comparison,performance,architecture,about];
function route(){return location.hash.slice(1);}
function sidebarToggle(){
 const open=matchMedia('(max-width: 900px)').matches?state.expanded:!state.compact;
 const label=open?'Collapse sidebar':'Expand sidebar';
 return '<button id="sidebar" class="sidebar-toggle" aria-controls="dashboard-nav" aria-label="'+label+'" title="'+label+'" aria-expanded="'+open+'"><span aria-hidden="true">'+(open?'‹':'›')+'</span></button>';
}
function draw(keepScroll=false){
 const y=scrollY;
 cleanup?.dispose?.();cleanup=null;
 const current=route(), index=pages.findIndex(p=>p[0]===current);
 if(index<0){
  app.innerHTML=landing();cleanup=neural(document.querySelector('#neural'));
  if(current==='how')requestAnimationFrame(()=>document.querySelector('#how').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
  else if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const items=[...document.querySelectorAll('[data-count]')],start=performance.now();
   let frame;
   function count(now){const progress=Math.min((now-start)/740,1);items.forEach(el=>el.textContent=Math.round(Number(el.dataset.count)*progress).toLocaleString());if(progress<1)frame=requestAnimationFrame(count);}
   frame=requestAnimationFrame(count);
   const illustration=cleanup;cleanup={dispose(){illustration.dispose();cancelAnimationFrame(frame);}};
  }
 }else{
  app.innerHTML='<div class="shell '+(state.compact?'collapsed':'')+' '+(state.expanded?'expanded':'')+'"><aside><div class="sidebar-heading">'+brand+sidebarToggle()+'</div><nav id="dashboard-nav" class="side" aria-label="Dashboard">'+pages.map(([url,label,icon])=>'<a href="#'+url+'" title="'+label+'" aria-label="'+label+'" '+(url===current?'aria-current="page"':'')+'><span aria-hidden="true">'+icon+'</span><span class="navlabel">'+label+'</span></a>').join('')+'</nav></aside><div><header class="top"><strong>'+pages[index][1]+'</strong><button id="search">Search</button><button id="settings">Settings</button></header><main class="content">'+views[index]()+'</main></div></div>';
  if(current==='segmentation'){
   cleanup=neural(document.querySelector('#demo'),true);cleanup.select(state.segment);
   document.querySelector('#cluster').onchange=e=>{state.segment=e.target.value;cleanup.select(state.segment);};
   document.querySelector('#converge').onclick=()=>{const status=document.querySelector('#convergence-status');status.textContent='Moving centroids toward their groups…';cleanup.run(()=>status.textContent='Illustrative centroids converged.');};
  }
 }
 if(keepScroll)scrollTo(0,y);else if(current!=='how')scrollTo(0,0);
}
let renderVersion=0;
async function render(keepScroll=false){
 const version=++renderVersion,current=route();
 let rows=[],error='';
 try{
  if(current==='segmentation')await data.loadClusters();
  if(current==='learners')await data.loadProfile(state.profile);
  if(current==='recommendations')rows=await data.loadRecommendations({...state});
 }catch(e){error=e.message;}
 if(version!==renderVersion)return;
 data.setError(error);
 if(current==='recommendations')data.setRecommendations(rows);
 draw(keepScroll);
}
app.addEventListener('click',e=>{
 const button=e.target.closest('button');if(!button)return;
 const {download:key,expand,tech,course,stage,signal}=button.dataset;
 if(key)download(key);
 if(expand){const [title,head,rows]=downloads[expand];modal(title,bars(rows)+table(head,rows));}
 if(tech!==undefined){const [,name,description]=data.stack[Number(tech)];modal(name,'<p>'+description+'</p>');}
 if(course!==undefined){const [name,cat,level,price,rating,score,why]=data.courses[Number(course)];modal(esc(name),'<p>'+esc(why)+'</p>'+table(['Category','Level','Price','Rating','Relevance'],[[cat,level,number(price),number(rating),Number(score).toFixed(6)]])+'<p>Ranking returned by the local Python engine.</p>');}
 if(stage!==undefined||signal!==undefined){const property=stage!==undefined?'stage':'signal';state[property==='stage'?'architecture':'signal']=Number(button.dataset[property]);render(true).then(()=>document.querySelector('[data-'+property+'="'+button.dataset[property]+'"]')?.focus());}
 if(button.id==='sidebar'){if(matchMedia('(max-width: 900px)').matches)state.expanded=!state.expanded;else state.compact=!state.compact;render(true).then(()=>document.querySelector('#sidebar')?.focus());}
 if(button.id==='settings')modal('Settings','<p>EduPro follows your device’s reduced-motion preference.</p><button id="dialog-sidebar">Toggle Navigation Width</button>');
 if(button.id==='search'){
  modal('Search EduPro','<label>Search pages or learner ID <input id="page-search" placeholder="Search EduPro"></label><div id="search-results" class="pipeline"></div>');
  const input=document.querySelector('#page-search');
  const search=()=>{const v=input.value.trim().toLowerCase(),matches=[...pages,...data.ids.map(id=>['learners',id+' · Learner profile'])].filter(([,name])=>name.toLowerCase().includes(v)).slice(0,30);document.querySelector('#search-results').innerHTML=matches.map(([url,name])=>'<a class="btn" href="#'+url+'" '+(url==='learners'&&name.includes(' · Learner profile')?'data-learner="'+esc(name.split(' · ')[0])+'"':'')+'>'+name+'</a>').join('')||'<p>No matching pages or learners.</p>';};
  input.oninput=search;search();input.focus();
 }
});
app.addEventListener('change',e=>{
 const key=e.target.dataset.state;if(!key)return;
 state[key]=key==='free'?e.target.checked:key==='limit'?Number(e.target.value):e.target.value;
 render(true).then(()=>document.querySelector('[data-state="'+key+'"]')?.focus());
});
app.addEventListener('submit',e=>{
 if(!['lookup','catalog'].includes(e.target.id))return;e.preventDefault();
 const form=new FormData(e.target);
 if(e.target.id==='lookup')state.profile=String(form.get('id')).trim().toUpperCase();
 else state.catalogSearch=String(form.get('query')).trim();
 render(true);
});
dialog.addEventListener('click',e=>{
 if(e.target.closest('#dialog-sidebar')){dialog.close();document.querySelector('#sidebar').click();}
 const link=e.target.closest('a[href^="#"]');
 if(link){if(link.dataset.learner)state.profile=link.dataset.learner;dialog.close();if(link.hash===location.hash)render();}
});
addEventListener('hashchange',()=>{state.expanded=false;render();});
render();

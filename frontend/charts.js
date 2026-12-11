const motion = matchMedia('(prefers-reduced-motion: reduce)');
export function neural(canvas, sample=false) {
 if (!canvas) return () => {};
 const ctx=canvas.getContext('2d');
 const points=Array.from({length:sample?60:94},(_,i)=>{
  const t=i*2.3999632, y=1-2*i/93, r=Math.sqrt(1-y*y);
  if (!sample) return [Math.cos(t)*r,y,Math.sin(t)*r,i%7===0?1:0];
  const group=Number(i>=30);
  return [Math.cos(t)*(.27+i%5*.05)+(group?.56:-.56),Math.sin(t*1.7)*.45,Math.sin(t)*.34,group];
 });
 let angle=.4, tilt=.3, zoom=1, panX=0,panY=0, pointer=null, frame, step=0, chosen='both', projected=[];
 function render(){
  const width=canvas.clientWidth,height=canvas.clientHeight,dpr=Math.min(devicePixelRatio,2);
  if(canvas.width!==Math.floor(width*dpr)||canvas.height!==Math.floor(height*dpr)){canvas.width=width*dpr;canvas.height=height*dpr;}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
  const scale=Math.min(width,height)*.36*zoom;
  projected=points.map(([x,y,z,g],i)=>{
   const x1=x*Math.cos(angle)-z*Math.sin(angle), z1=x*Math.sin(angle)+z*Math.cos(angle);
   const factor=1/(1.6+(z1*Math.cos(tilt)+y*Math.sin(tilt))*.36);
   return [width*.5+panX+x1*scale*factor*1.6,height*.5+panY+(y*Math.cos(tilt)-z1*Math.sin(tilt))*scale*factor*1.6,factor,g,i];
  });
  if(!sample) for(let i=0;i<points.length;i++) for(let j=i+1;j<points.length;j++){
   const a=points[i],b=points[j];
   if(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])>.39)continue;
   ctx.strokeStyle='rgba(245,215,142,.19)';ctx.beginPath();ctx.moveTo(...projected[i].slice(0,2));ctx.lineTo(...projected[j].slice(0,2));ctx.stroke();
  }
  for(const [x,y,f,g] of [...projected].sort((a,b)=>a[2]-b[2])){
   if(chosen!=='both'&&Number(chosen)!==g)continue;
   ctx.fillStyle=g?'#eb3540':'#f5d78e';ctx.globalAlpha=Math.min(1,f+.22);ctx.beginPath();ctx.arc(x,y,f*(g?5:3.5),0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;
  if(sample) for(const group of [0,1]){
   if(chosen!=='both'&&Number(chosen)!==group)continue;
   const x=width*.5+panX+((group?.55:-.55)+(1-step)*.23)*Math.cos(angle)*scale;
   const y=height*.5+panY+(1-step)*(group?.26:-.26)*scale;
   ctx.strokeStyle=group?'#eb3540':'#f5d78e';ctx.strokeRect(x-7,y-7,14,14);
  }
 }
 function tick(){if(!pointer&&!sample)angle+=.003;render();frame=requestAnimationFrame(tick);}
 canvas.onpointerdown=e=>{pointer=e;canvas.setPointerCapture(e.pointerId);};
 canvas.onpointerup=canvas.onpointercancel=()=>{pointer=null;};
 canvas.onpointermove=e=>{
  if(!pointer){if(sample){const near=projected.find(p=>(chosen==='both'||Number(chosen)===p[3])&&Math.hypot(e.offsetX-p[0],e.offsetY-p[1])<8);document.querySelector('#point-info').textContent=near?'Illustrative point '+(near[4]+1)+' · Group '+(near[3]+1):'Hover over an illustrative point to inspect its group.';}return;}
  if(e.shiftKey){panX+=e.clientX-pointer.clientX;panY+=e.clientY-pointer.clientY;}
  else{angle+=(e.clientX-pointer.clientX)*.012;tilt+=(e.clientY-pointer.clientY)*.012;}
  pointer=e;render();
 };
 if(sample)canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.5,Math.min(3,zoom-e.deltaY*.002));render();},{passive:false});
 const observer=new ResizeObserver(render);observer.observe(canvas);
 if(!motion.matches&&!sample)tick();else render();
 let convergence;
 return {dispose(){observer.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(convergence);},select(value){chosen=value;render();},run(finished){cancelAnimationFrame(convergence);const start=performance.now();const advance=now=>{step=motion.matches?1:Math.min((now-start)/1600,1);render();if(step<1)convergence=requestAnimationFrame(advance);else finished();};convergence=requestAnimationFrame(advance);}};
}
export function line(rows,index,format){
 const values=rows.map(r=>r[index]),min=Math.min(...values),max=Math.max(...values);
 const coords=values.map((v,i)=>[65+i*(530/(values.length-1)),145-(v-min)/(max-min)*113]);
 return '<svg class="chart" viewBox="0 0 620 180" role="group" aria-label="Metric by cluster count">'+[0,.5,1].map(f=>'<path d="M65 '+(145-113*f)+'H595" stroke="#36312d"/><text x="5" y="'+(149-113*f)+'">'+format(min+(max-min)*f,false)+'</text>').join('')+'<polyline fill="none" stroke="#d4af37" stroke-width="3" points="'+coords.join(' ')+'"/>'+coords.map(([x,y],i)=>'<circle class="point" tabindex="0" aria-label="K '+rows[i][0]+', '+format(values[i],true)+'" cx="'+x+'" cy="'+y+'" r="5" fill="'+(i===0?'#e8434f':'#f5d78e')+'"><title>K '+rows[i][0]+' · '+format(values[i],true)+'</title></circle><text x="'+(x-4)+'" y="168">'+rows[i][0]+'</text>').join('')+'</svg>';
}
export function radar(rows){
 const coord=(i,f)=>[160+f*73*Math.sin(i*2*Math.PI/rows.length),108-f*73*Math.cos(i*2*Math.PI/rows.length)];
 const polygon=(values,color,opacity)=>'<polygon points="'+values.map((v,i)=>coord(i,v)).join(' ')+'" fill="'+color+'" fill-opacity="'+opacity+'" stroke="'+color+'"/>';
 return '<svg class="chart" viewBox="0 0 320 220" role="img" aria-label="Segment averages normalized to the higher value on each axis">'+[.33,.66,1].map(v=>polygon(rows.map(()=>v),'#534336',0)).join('')+[1,2].map((j)=>polygon(rows.map(r=>r[j]/Math.max(r[1],r[2])),j===1?'#d4af37':'#c1121f',.24)).join('')+rows.map(([name],i)=>{const [x,y]=coord(i,1.23);return '<text x="'+x+'" y="'+y+'" text-anchor="middle">'+name+'</text>';}).join('')+'</svg>';
}

/* Applied after chapter registration. Preserve topic IDs, progress and review schedules. */
const anatomyStudy = (() => {
 const chapters = anatomyReviewData, esc = studyEscape;
 const chapterURL = id => '#/subject/anatomy/chapter/'+id;
 const topicURL = (id,t) => chapterURL(id)+'/topic/'+t;
 const examURL = id => '#/subject/anatomy/quiz/'+id;
 const key='step1-anatomy-exam-v1';
 const read=()=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}};
 const lookup = id => studyChapters.find(c=>c.id===id);
 const examById=new Map();
 const topicLink=(id,t)=>'<a href="'+topicURL(id,t)+'">'+esc(lookup(id).topics.find(p=>p.id===t).title)+'</a>';
 const btn=(url,label)=>'<a class="study-button" href="'+url+'">'+esc(label)+'</a>';
 const share={
  bones:{thorax:'landmarks'},bones3:{glenohumeral:'muscles3/deltoid-cuff','rapid-review':'humerus'},
  bones4:{ankle:'foot-movement','bones4-rapid-review':'knee-ligaments'},
  muscles1:{eyelid:'eye-muscles',palate:'pharynx','rapid-review':'larynx-muscles'},
  muscles2:{'rapid-review':'inguinal-intro'},muscles3:{'rapid-review':'pudendal-neurovascular'}
 };
 const connections=[
 ['bones/foramina','muscles1/orbit-pathways'],['bones/skull','neuro1/hematoma'],['bones2/bones2-disc-lp','neuro1/meninges'],
 ['bones2/bones2-ppf','bones/orbit-nose'],['bones3/humerus','muscles3/posterior-spaces'],['bones3/glenohumeral','muscles3/deltoid-cuff'],
 ['bones3/carpus-hand','muscles4/snuffbox'],['bones4/pelvic-passages','vessels2/iliac'],['bones4/hip-joint','vessels2/anastomosis'],
 ['bones4/ankle','vessels2/leg'],['muscles1/neck-triangles','vessels2/jugular'],['muscles2/scalenes','bones3/ribs-wall'],
 ['muscles2/intercostals','vessels1/intercostal'],['muscles3/axillary-vessels','vessels1/axilla'],['muscles4/adductor-canal','vessels2/femoral'],
 ['muscles4/hand-intrinsics','vessels1/palmar'],['vessels1/renal','vessels2/renal-veins'],['vessels1/willis','neuro1/herniation'],
 ['hist3/bronchi','hist4/segments'],['hist3/slide','hist4/slide'],['hist3/diffusion','hist4/alveoli'],['hist2/compare','hist3/compare'],['hist2/stroma','hist3/thymus'],['hist2/neck','hist3/supply'],['hist2/zones','hist3/white'],['hist1/granules','hist2/gran'],['hist1/platelet','hist2/mega'],['hist1/markers','hist2/helper'],['hist1/mps','hist2/stroma'],['neuro10/epithelium','hist1/special'],['neuro10/bud','hist1/special'],['neuro10/thyroid','hist1/duct'],['neuro10/portal','hist1/ec'],['neuro9/vest','neuro10/macula'],['neuro9/vor','neuro10/nystagmus'],['neuro9/bones','neuro10/nerves'],['neuro9/lateral','neuro10/sella'],['neuro9/hair','neuro10/bundle'],['neuro8/chiasm','neuro9/lateral'],['neuro8/light','neuro9/light'],['neuro8/fields','neuro9/fields'],['neuro8/radiation','neuro9/radiation'],['neuro8/layers','neuro9/supply'],['neuro7/rami','neuro8/rami'],['neuro7/spindle','neuro8/spindle'],['neuro7/neck','neuro8/iris'],['neuro5/dorsal','neuro8/dcml'],['neuro5/pain','neuro8/stt'],['neuro5/motor','neuro8/cst'],['neuro5/hemi','neuro8/half'],['neuro5/corneal','neuro8/blink'],['neuro6/branches','neuro7/hand'],['neuro6/expression','neuro7/face'],['neuro6/communicating','neuro7/rami'],['neuro6/tear','neuro7/cranial'],['neuro5/face','neuro6/fields'],['neuro5/roots','neuro6/rami'],['neuro5/parasym','neuro6/tear'],['neuro5/arches','neuro6/jaw'],['neuro4/dorsal','neuro5/dorsal'],['neuro4/peduncles','neuro5/spino'],['neuro4/pyramid','neuro5/motor'],['neuro4/solitary','neuro5/visceral'],['neuro3/pons','neuro4/proa'],['neuro3/gaze','neuro4/colliculus'],['neuro3/lemnisci','neuro4/dorsal'],['neuro1/herniation','neuro4/lobes'],['neuro2/papez','neuro3/circuits'],['neuro2/indirect','neuro3/nigra'],['neuro1/hydro','neuro3/pineal'],['neuro1/layers','neuro2/stripes'],['neuro1/gray-white','neuro2/fibers'],['vessels1/willis','neuro2/territories'],['vessels1/carotid','neuro2/lacune'],['neuro1/herniation','neuro2/limbic'],
 ['vessels2/sinus','neuro1/folds'],['vessels1/carotid','neuro1/scalp']
 ];
 const notepage=/<figure\b[^>]*>[\s\S]*?<\/figure>/g;
 const refList=[['眼外肌','470534'],['吞嚥','554405'],['腋動脈','482174'],['腦底動脈環','534861'],['胸壁','535414'],['腎靜脈','538298'],['奇靜脈','554430'],['門體循環','6973'],['腹盆腔血管','560486']];
 const sources=(title,num)=>{
  const id='AR'+num;if(!anatomySources.some(s=>s.id===id))anatomySources.push({id,title:'NCBI Bookshelf｜'+title,url:'https://www.ncbi.nlm.nih.gov/books/NBK'+num+'/'});
  return id;
 };
 const extra={muscles1:[0,1],vessels1:[2,3,4],vessels2:[5,6,7,8]};
 let rotation=1;
 for(const [id,g] of Object.entries(chapters)){
  const c=lookup(id),refs=[sources(...g.ref),...(extra[id]||[]).map(i=>sources(...refList[i]))];
  g.exam.forEach(([qid,t,label,why])=>{
   if(!examById.has(qid))examById.set(qid,[]);
   examById.get(qid).push({id,t,label,why});
  });
  const lessons=memoryLessonChapters[id]??={},practice=musclesPractice[id]??={};
  const guide=musclesLearning[id]??={goal:g.title,paths:g.path.map(([n,ts])=>[n,'',ts]),checks:[],tasks:{},related:[]};
  for(const [tid,question,yes,no1,no2,hook,q1,a1,q2,a2,limit] of g.rows){
   const t=c.topics.find(t=>t.id===tid);
   if(hook){
    const task=t.sections.find(s=>s.html.includes('<figure')).html.split('<figure')[0].replace(/<[^>]*>/g,'').trim();
    guide.tasks[tid]=task;
    lessons[tid]=[hook,task+' 試著把每個地標標成分叉、改名或匯合，再逆向走一次。',limit,[[q1,a1],[q2,a2]]];
    t.sections.push({id:'reasoning',title:'換個方向追血管｜'+hook,html:'<h3>'+q1+'</h3><p>'+a1+'</p><h3>'+q2+'</h3><p>'+a2+'</p><p class="study-note">'+limit+'</p>'});
    t.sections.forEach(s=>s.html=s.html.replace('class="anatomy-original"','class="anatomy-original study-figure"'));
   }
   const slot=(rotation++ + tid.length)%3, choices=[no1,no2];choices.splice(slot,0,yes);
   const lesson=lessons[tid];
   practice[tid]={question,correct:slot,choices:choices.map(s=>{const i=s.indexOf('：');return {text:s.slice(0,i),why:s.slice(i+1)}}),hook:lesson[0],limit:lesson[2],sources:[...new Set([...t.sources,...refs])]};
   t.sources=[...new Set([...t.sources,...refs])];
   if(!guide.tasks[tid])guide.tasks[tid]=lesson[1];
  }
  for(const [tid,other] of Object.entries(share[id]||{})){
   const [ch,p]=other.includes('/')?other.split('/'):[id,other];
   const src=lookup(ch).topics.find(t=>t.id===p), t=c.topics.find(t=>t.id===tid);
   const figure=src.sections.flatMap(s=>s.html.match(notepage)||[]).find(f=>f.includes('assets/anatomy-notes'));
   if(figure)t.sections.push({id:'image-compare',title:'奕翔原圖｜相鄰構造對照',html:'<p>對照 '+topicLink(ch,p)+'。先在原圖找出共同地標，再用本頁的說明補上動作或通道。</p>'+figure});
  }
  for(const t of c.topics){
   if(!lessons[t.id])continue;
   const linked=connections.filter(pair=>pair.includes(id+'/'+t.id)).flat().filter(tid=>tid!==id+'/'+t.id);
   if(linked.length)t.sections.push({id:'apply-across',title:'跨章對照｜同一個地標，換個角度看',html:linked.map(dest=>'<p>'+topicLink(...dest.split('/'))+'</p>').join('')});
  }
 }

 function log(qid,ok){
  if(!examById.has(qid))return true;
  try{const results=read();results[qid]=ok;localStorage.setItem(key,JSON.stringify(results));return true;}catch{return false;}
 }
 function examNote(qid){
  const notes=examById.get(qid);
  if(!notes)return '';
  const chapter=location.hash.split('/')[4];
  const x=notes.find(n=>n.id===chapter)||notes[0];
  const links=[x,...notes.filter(n=>n!==x)].map(n=>(notes.length>1?'第 '+lookup(n.id).n+' 章 · ':'')+topicLink(n.id,n.t));
  return '<p><strong>解題思路｜'+esc(x.label)+'</strong></p><p>'+esc(x.why)+'</p>回讀：'+links.join('、');
 }
 const failed=()=>{const results=read();return [...examById.keys()].filter(q=>results[q]===false)};
 function round(name){
  if(name==='retry')return {title:'解剖錯題重練',ids:failed(),url:'#/subject/anatomy'};
  if(!Object.hasOwn(chapters,name))return null;
  return {title:lookup(name).title+'｜章末考古',ids:chapters[name].exam.map(x=>x[0]),url:chapterURL(name)};
 }
 function renderHome(){
  const category=c=>c.id.startsWith('hist')?'histology':c.id.startsWith('embryo')?'embryology':'gross';
  const initial=location.hash.split('/')[2];
  const tabs=[['all','全部'],['gross','解剖'],['histology','組織'],['embryology','胚胎']];
  const match=(c,key)=>key==='all'||category(c)===key;
  const filters='<div role="group" aria-label="教材分類" class="ar-filters">'+tabs.map(([key,label])=>'<button type="button" data-filter="'+key+'">'+label+' '+studyChapters.filter(c=>match(c,key)).length+'</button>').join('')+'</div>';
  const root=document.getElementById('content'),mistakes=failed(),done=studyReadProgress(),results=read();
  root.querySelector('.memory-coach')?.remove();
  root.querySelectorAll('.study-banner').forEach(el=>el.remove());
  const due=studyChapters.flatMap(c=>memoryDue(c.id).map(([k])=>c.id+'/'+k.split(':')[1]));
  const total=Object.values(memoryLessonChapters).reduce((n,x)=>n+Object.keys(x).length,0);
  root.querySelector('.detail-heading .intro').textContent=studyChapters.length+' 章 · '+total+' 個教學主題 · 每個主題有原圖對照、回想卡與情境練習。';
  root.insertAdjacentHTML('beforeend','<section class="ar-panel"><h2>今天要複習什麼？</h2><div class="ar-actions">'+
    (due.length?btn(topicURL(...due[0].split('/')),'到期 '+due.length+' 張，從第一頁開始'):'<span>目前沒有到期卡片</span>')+
    (mistakes.length?btn(examURL('retry'),'重練 '+mistakes.length+' 題錯題'):'<span>章末錯題 0 題</span>')+'</div>'+filters+'<label for="ar-find">搜尋此分類的主題</label><input class="study-search" id="ar-find" placeholder="試試：翼點、腹股溝、ACL、Monro"><div id="ar-results" aria-live="polite"></div></section><div class="ar-list">'+
   studyChapters.map(c=>{
    const id=c.id,g=chapters[id],tids=Object.keys(memoryLessonChapters[id]);
    const n=tids.filter(t=>done[id==='bones'?t:id+':'+t]).length, graded=g.exam.filter(([q])=>q in results),correct=graded.filter(([q])=>results[q]).length;
    return '<section class="ar-item" data-group="'+category(c)+'"><p class="eyebrow">第 '+c.n+' 章 ・ '+c.length+'</p><h2><a href="'+chapterURL(id)+'">'+esc(c.title)+'</a></h2><p>'+g.title+'</p><div class="ar-progress"><progress aria-label="主題已讀" value="'+n+'" max="'+tids.length+'"></progress> 主題已讀 '+n+' / '+tids.length+'</div><p>回想卡到期 '+memoryDue(id).length+' 張　·　'+(graded.length?'最近答對 '+correct+' / 5 題':'章末 5 題未作答')+'</p><div class="ar-actions">'+btn(chapterURL(id),'進入章節')+btn(examURL(id),'章末考古')+'</div></section>';
   }).join('')+'</div>');
  const input=root.querySelector('#ar-find'),box=root.querySelector('#ar-results');
  const list=studyChapters.flatMap(c=>c.topics.filter(t=>memoryLessonChapters[c.id][t.id]).map(t=>[c,t,[t.title,t.english,t.summary,...t.sections.map(s=>s.html.replace(/<[^>]*>/g,' '))].join(' ').toLowerCase()]));
  let group;
  const choose=key=>{
   group=key;
   root.querySelectorAll('.ar-filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===key)));
   root.querySelectorAll('.ar-item').forEach(el=>el.hidden=key!=='all'&&key!==el.dataset.group);
   input.oninput();
  };
  input.oninput=()=>{const q=input.value.trim().toLowerCase(),rows=q?list.filter(x=>match(x[0],group)&&x[2].includes(q)):[];
   box.innerHTML=q?'<p>符合 '+rows.length+' 個教學主題</p>'+rows.map(([c,t])=>'<p>'+c.n+'　'+topicLink(c.id,t.id)+'</p>').join(''):'';};
  root.querySelectorAll('.ar-filters button').forEach(b=>b.onclick=()=>choose(b.dataset.filter));
  choose(['histology','embryology'].includes(initial)?initial:'all');
 }
 function renderChapter(c,g){
  const root=document.getElementById('content'),id=c.id,done=studyReadProgress(), due=memoryDue(id),results=read();
  const next=g.path.flatMap(x=>x[1]).find(t=>!done[id==='bones'?t:id+':'+t]);
  const head=root.querySelector('.detail-heading');
  head.querySelector('.intro').textContent=g.title;
  const search=root.querySelector('#study-search');
  search.placeholder='搜尋本章，例如：'+g.exam.slice(0,2).map(x=>x[2]).join('、');
  const coach=root.querySelector('.memory-coach'),guide=root.querySelector('.muscle-learning-guide');
  const detail=document.createElement('details');detail.className='ar-panel';
  detail.innerHTML='<summary>進階讀圖任務與回想卡排程</summary>';
  for(const node of [guide,root.querySelector('.muscle-practice-intro'),coach])if(node)detail.append(node);
  if(!musclesLearning[id].checks.length)guide?.remove();
  root.append(detail);
  const acts=btn(topicURL(id,next||g.path[0][1][0]),next?'接著讀未讀主題':'從頭複習')+btn(examURL(id),'章末考古 5 題')+
     (due.length?btn(topicURL(id,due[0][0].split(':')[1]),'到期 '+due.length+' 張'):'');
  const index=g.exam.map(([qid,t,label])=>{const [yr,s,,no]=qid.split('-');return '<li>'+yr+' 年第 '+s+' 次 · 第 '+no+' 題　'+label+'　'+(results[qid]===false?'待重練':results[qid]?'已答對':'')+'<br>'+topicLink(id,t)+'</li>'}).join('');
  head.insertAdjacentHTML('afterend','<section class="ar-panel"><div class="ar-actions">'+acts+'</div><p>'+g.lead+'</p><details><summary>換個條件，還能推回去嗎？</summary><p>'+g.flip+'</p></details></section><section class="ar-route"><h2>分 '+g.path.length+' 段讀完這章</h2>'+g.path.map(([name,ts],i)=>'<details><summary>0'+(i+1)+'　'+name+' · '+ts.length+' 頁</summary><ol>'+ts.map(t=>'<li>'+topicLink(id,t)+'</li>').join('')+'</ol></details>').join('')+'<details><summary>章末考點與回讀索引 · 5 題</summary><p>選自站內醫學（一）歷屆試題，依考點選題，不代表出題頻率。</p><ol>'+index+'</ol></details></section>');
 }

 function renderTopic(c,t){
  const root=document.getElementById('content'),lesson=root.querySelector('article.lesson');
  const coach=root.querySelector('.memory-coach'),practice=root.querySelector('.muscle-practice');
  if(!coach||!practice||!lesson)return;
  const after=root.querySelector('.reading-nav'),img=lesson.querySelector('img[src*="assets/anatomy-notes"]')||lesson.querySelector('img');
  const jumps=document.createElement('div');jumps.className='ar-actions ar-jump';
  const jump=(title,target)=>{if(!target)return;const b=document.createElement('button');b.className='study-button';b.textContent=title;b.onclick=()=>{target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'})};jumps.append(b)};
  jump('看奕翔原圖',img?.closest('figure')||img);jump('回想卡',coach);jump('情境題',practice);
  jumps.insertAdjacentHTML('beforeend',btn(examURL(c.id),'章末考古'));
  root.querySelector('.reading-layout').previousElementSibling.after(jumps);
  after.before(coach,practice);
  coach.querySelector('#memory-to-lesson').textContent='回正文與圖表 ↑';
  const a=practice.querySelector('[data-practice-image]');if(a){a.textContent='回原圖定位 ↑';a.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();(img||lesson).scrollIntoView({block:'start'})},true)}
  const task=coach.querySelector('.muscle-image-task');
  if(task){task.querySelector('.memory-foot')?.remove();lesson.prepend(task)}
 }
 const renderBaseAnatomy=renderAnatomy;
 renderAnatomy=function(parts){
  renderBaseAnatomy(parts);
  if(parts.length===2){renderHome();return}
  const c=studyChapter,g=chapters[c.id],t=c.topics.find(x=>x.id===parts[5]);
  if(t)renderTopic(c,t);else if(g)renderChapter(c,g);
 };
 return {examNote,round,log,failed};
})();

const $=s=>document.querySelector(s),day=(d=new Date())=>d.toLocaleDateString('en-CA');
let S={done:{},log:{},apps:[],start:0},page='Today';
try{Object.assign(S,JSON.parse(localStorage.getItem('levelup'))||{})}catch(e){}
const save=()=>{try{localStorage.setItem('levelup',JSON.stringify(S))}catch(e){toast('Could not save. Use another browser.')}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(tt);tt=setTimeout(()=>t.className='',2500)}
const entry=()=>S.log[day()]??={min:0,p:0,t:0};
const sum=k=>Object.values(S.log).reduce((a,x)=>a+(x[k]||0),0);
const count=()=>Object.keys(S.done).length;
const xp=()=>count()*50+sum('p')*10+Math.floor(sum('min')/10)*5+S.apps.length*20;
const active=k=>{const x=S.log[k];return x&&(x.min>=10||x.p>0||x.t>0)};
function streak(){let n=0,d=new Date();if(!active(day(d)))d.setDate(d.getDate()-1);
for(let i=0;i<400;i++){if(active(day(d)))n++;else if(d.getDay())break;d.setDate(d.getDate()-1)}return n}
const link=t=>{const L=[[/CS50P/,'https://cs50.harvard.edu/python/'],[/CS50 SQL/,'https://cs50.harvard.edu/sql/'],[/Full Stack|^Part/,'https://fullstackopen.com/en/'],[/CS50 AI/,'https://cs50.harvard.edu/ai/'],[/Hugging/,'https://huggingface.co/learn/agents-course/unit0/introduction'],[/Git game/,'https://learngitbranching.js.org/'],[/problems solved/,'https://neetcode.io']].find(x=>x[0].test(t));return L?` <a href="${L[1]}" target="_blank" rel="noopener">Open</a>`:''};
const task=(i,j)=>{const t=M[i][2].split('|')[j],k=i+'-'+j;return `<label><input type="checkbox" data-k="${k}" ${S.done[k]?'checked':''}>${t}${link(t)}</label>`};
const next=()=>{for(let i=0;i<12;i++)for(let j=0;j<4;j++)if(!S.done[i+'-'+j])return[i,j]};
const bar=(v,max)=>`<div class="bar"><i style="width:${Math.min(100,v/max*100)}%"></i></div>`;
const card=(h,b,c='')=>`<section class="card ${c}"><h2>${h}</h2>${b}</section>`;
const views={
Today(){const n=next(),x=S.log[day()]||{min:0,p:0},lv=Math.floor(xp()/500)+1,sun=!new Date().getDay();
return card(sun?'Sunday: rest and recharge':'Hi, ready for one small win?',`<div class="big">Level ${lv}</div>${bar(xp()%500,500)}<p>${xp()} XP, ${streak()} day streak</p><small>Sundays never break your streak.</small>`,'hero')
+card('Your next quest',n?`<small>${M[n[0]][0]}</small>${task(...n)}<p>${M[n[0]][1]}</p>`:'All 48 quests are complete. Brilliant work!')
+`<div class="grid">`+card('Focus timer',`<div class="big" id="clock">00:00</div>${S.start?'<button class="go" data-a="stop">Stop and save</button>':'<button class="go" data-a="start">Start focusing</button>'}<p><small>${x.min} minutes today. Break after 45.</small></p>`)
+card('Coding problems',`<div class="big">${sum('p')} / 240</div><button class="go" data-a="solve">I solved one</button> <button data-a="undo">Undo</button><p><small>${x.p} today</small></p>`)+`</div>`
+card('Low energy today?','<p>Do just 20 minutes: rewatch one short part or redo one solved problem. That counts. Then stop without guilt.</p>')},
Journey(){const n=next();return M.map((m,i)=>{const d=[0,1,2,3].filter(j=>S.done[i+'-'+j]).length;return `<details class="card" ${n&&n[0]==i?'open':''}><summary>${d==4?'🏆':'🗺️'} ${m[0]} (${d}/4)</summary>${bar(d,4)}<p>${m[1]}</p>${[0,1,2,3].map(j=>task(i,j)).join('')}</details>`}).join('')},
Progress(){let h='';const d=new Date();d.setDate(d.getDate()-83);let w=0,p=0;for(let i=0;i<84;i++){const k=day(d),x=S.log[k];h+=`<i title="${k}" class="${active(k)?'y':''}"></i>`;if(i>76&&x){w+=x.min;p+=x.p}d.setDate(d.getDate()+1)}
return card('Last 7 days',`<div class="big">${(w/60).toFixed(1)} h, ${p} problems</div><p>${w<300?'Small steps count. Aim for one more session than last week.':'Strong week. Keep this pace and keep your rest day.'}</p>`,'hero')
+card('Your last 12 weeks',`<div class="heat">${h}</div>`)+card('Roadmap',`${bar(count(),48)}<p>${count()} of 48 quests</p>`)
+card('Badges',`<div class="grid">${[['First step',count()>0],['7 day streak',streak()>=7],['50 problems',sum('p')>=50],['100 focus hours',sum('min')>=6000],['Halfway',count()>=24],['Job hunter',S.apps.length>=20]].map(b=>`<div class="card badge ${b[1]?'y':''}">🏅 ${b[0]}</div>`).join('')}</div>`)
+card('Keep your data safe','<p>Download a backup every Sunday.</p><button data-a="backup">Download backup</button> <label>Restore a backup <input type="file" id="restore" accept=".json"></label>')},
Projects(){return [['Money Detective','Feb to Mar','Python expense tracker with a database, tests and spending alerts.'],['Campus Exchange','Apr to Jul','Students share used books. React, FastAPI, PostgreSQL, login, deployed. Get 10 real users.'],['Exam Buddy','Aug to Oct','Ask questions about your notes, with page references and a 50-question accuracy test.']].map(p=>card(p[0],`<small>${p[1]}</small><p>${p[2]}</p><p>Finish line: live link or demo, README, tests, one bug story.</p>`)).join('')},
Jobs(){return card('Add an application',`<input id="co" placeholder="Company and role" aria-label="Company and role"> <button class="go" data-a="apply">Add</button>`)
+card(`Applications (${S.apps.length})`,S.apps.map((a,i)=>`<p><b>${esc(a.n)}</b> <small>${a.d}</small> <select data-i="${i}" aria-label="Status">${['Applied','Test','Interview','Offer','Closed'].map(s=>`<option ${s==a.s?'selected':''}>${s}</option>`).join('')}</select> ${a.s=='Applied'&&Date.now()-a.at>6048e5?'⏰ Follow up':''}</p>`).join('')||'Your first application goes here. February is a good time to start.')
+card('Interview practice','<p>Say your approach aloud before coding. Revise OOP, DBMS, OS and networks. Prepare five true stories: teamwork, failure, conflict, learning and your best project.</p>')}};
function draw(){$('#nav').innerHTML=Object.keys(views).map(v=>`<button data-p="${v}" class="${v==page?'on':''}">${v}</button>`).join('');$('#view').innerHTML=views[page]();tick()}
function tick(){const c=$('#clock');if(c&&S.start){const s=Math.floor((Date.now()-S.start)/1000);c.textContent=String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0');if(s==2700)toast('45 minutes done. Take a short break.')}}
setInterval(tick,1000);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p){page=b.dataset.p;return draw()}const a=b.dataset.a;
if(a=='start')S.start=Date.now();
if(a=='stop'){const m=Math.min(180,Math.round((Date.now()-S.start)/60000));entry().min+=m;S.start=0;toast(m+' minutes saved. Well done!')}
if(a=='solve'){entry().p++;toast('+10 XP. You are getting sharper.')}
if(a=='undo'&&entry().p)entry().p--;
if(a=='apply'){const n=$('#co').value.trim();if(!n)return toast('Type the company name first.');S.apps.unshift({n,d:day(),at:Date.now(),s:'Applied'});toast('Brave step. Application saved.')}
if(a=='backup'){const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));l.download='levelup-backup.json';l.click();return}
save();draw()});
document.addEventListener('change',e=>{const t=e.target;
if(t.dataset.k){if(t.checked){S.done[t.dataset.k]=day();entry().t++;toast('Quest complete! +50 XP 🎉')}else{delete S.done[t.dataset.k];if(entry().t)entry().t--}}
else if(t.dataset.i)S.apps[t.dataset.i].s=t.value;
else if(t.id=='restore'){t.files[0].text().then(x=>{const d=JSON.parse(x);if(!d.done||!d.log||!Array.isArray(d.apps))throw 0;S=d;save();draw();toast('Backup restored.')}).catch(()=>toast('That is not a LevelUp backup.'));return}else return;
save();draw()});
draw();

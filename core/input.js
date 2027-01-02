/* 콩콩마을 · 답을 직접 쓰는 문제 틀 (보기에서 찍지 않게)
   num   : 숫자판으로 답 쓰기. frame 또는 layout 안의 빈칸을 눌러 골라요.
           frame에서 숫자(0, 1…)는 빈칸 번호, 보여 줄 수는 글자('24')로 써요
   spell : 글자·낱말 카드를 차례로 눌러 답 만들기 (헷갈리는 카드가 섞여 있어요)
   pick  : 긴 글을 읽고 고르기. multi면 맞는 것을 모두 골라요
   map   : 지도에서 칸을 직접 누르기
   route : 화살표로 길 만들기 (바위를 피해 닿기만 하면 정답)
   paint : 칸을 칠해서 모양 만들기
   space : 띄어 쓸 곳에 표시하기 */
'use strict';
(()=>{
const $=K.$;
K.css(`
.nq{font-size:20px;line-height:1.65}
.nq b{font-family:var(--f-disp);font-weight:400;color:var(--orange-d)}
.rdq{appearance:none;border:0;background:var(--s-blue2);color:var(--blue-d);border-radius:999px;font-size:15px;padding:4px 10px;margin-left:6px;cursor:pointer;font-family:var(--f-disp);vertical-align:2px;white-space:nowrap}
.nfig{overflow-wrap:anywhere;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;font-size:30px;line-height:1.35;text-align:center}
.nfig .txt,.passage{font-family:var(--f-body);font-size:19px;line-height:1.75;background:var(--s-cream);border-radius:16px;padding:12px 14px;text-align:left;width:100%}
.nfig .txt.en{font-family:'Fredoka','Jua',sans-serif;font-size:23px;line-height:1.6}
.enbar{display:flex;gap:8px;margin-bottom:8px;font-family:var(--f-disp)}
.enbar button{appearance:none;border:0;border-radius:999px;background:var(--blue);color:#fff;box-shadow:0 4px 0 var(--blue-d);font-family:inherit;font-size:18px;line-height:1.2;padding:10px 16px;cursor:pointer;touch-action:manipulation;white-space:nowrap}
.enbar button+button{background:var(--paper);color:var(--blue-d);box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--line)}
.enbar button:active{transform:translateY(3px)}
.ens{cursor:pointer;border-radius:8px;padding:2px 4px;margin:0 -4px;-webkit-box-decoration-break:clone;box-decoration-break:clone;text-decoration:underline dotted var(--blue) 2px;text-underline-offset:5px}
.ens.now{background:var(--s-yellow2)}
.entip{font-family:var(--f-body);font-size:14px;line-height:1.4;color:var(--muted);margin-top:6px}
.nfr{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;font-family:var(--f-disp);font-size:30px;color:var(--ink);line-height:1.3}
.nb{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-width:64px;height:58px;padding:0 10px;border:3px dashed var(--blue);border-radius:16px;background:var(--s-blue);font-family:var(--f-disp);font-size:32px;color:var(--ink);cursor:pointer;vertical-align:middle}
.nb.on{border-style:solid;box-shadow:0 0 0 4px rgba(74,159,232,.25)}
.nb.on:empty::after{content:'';width:3px;height:30px;background:var(--blue);animation:cur 1s steps(1) infinite}
@keyframes cur{50%{opacity:0}}
.keypad{display:grid!important;grid-template-columns:repeat(5,1fr);gap:8px}
.keypad button{appearance:none;border:0;border-radius:14px;background:var(--paper);box-shadow:0 4px 0 var(--s-stk);font-family:var(--f-disp);font-size:28px;height:54px;color:var(--blue-d);cursor:pointer;touch-action:manipulation}
.keypad button:active{transform:translateY(3px);box-shadow:0 1px 0 var(--s-stk)}
.keypad .wide{grid-column:span 5;font-size:18px;height:44px;color:var(--orange-d)}
.vert{display:inline-grid;grid-template-columns:auto auto;column-gap:14px;font-family:var(--f-disp);font-size:36px;text-align:right;line-height:1.3;align-items:center}
.vert .ln{grid-column:1/-1;border-top:4px solid var(--ink);margin:4px 0}
.dig{display:inline-flex;gap:5px;justify-content:flex-end}.dig>span{width:46px;text-align:center}
.dig .nb{min-width:46px;width:46px;height:50px;padding:0;border-radius:12px}
.sp-slots{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;font-family:var(--f-disp);font-size:22px}
.sp-slots button{appearance:none;min-width:48px;height:56px;padding:0 9px;border:3px dashed var(--blue);border-radius:14px;background:var(--s-blue);font-family:var(--f-disp);font-size:26px;color:var(--ink);cursor:pointer}
.sp-slots button.f{border-style:solid;background:var(--paper)}
.sp-slots.en button,.cards.en button{font-family:'Fredoka','Jua',sans-serif;font-weight:600}
.sp-slots.open{min-height:64px;border:3px dashed var(--blue);border-radius:18px;background:var(--s-blue);padding:6px}
.cards button{appearance:none;border:0;border-radius:14px;background:var(--paper);box-shadow:0 4px 0 var(--s-stk);min-width:52px;min-height:52px;padding:6px 12px;font-family:var(--f-disp);font-size:25px;color:var(--ink);cursor:pointer;touch-action:manipulation}
.cards button:active{transform:translateY(3px)}.cards button.used{opacity:.22;pointer-events:none}
.pks{display:flex;flex-direction:column;gap:9px}
.pks button{appearance:none;border:0;text-align:left;border-radius:16px;background:var(--s-white);box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--line);padding:12px 14px;font-family:var(--f-body);font-size:18px;line-height:1.45;color:var(--ink);cursor:pointer;display:flex;gap:10px;align-items:center}
.pks button i{flex:none;width:26px;height:26px;border-radius:50%;box-shadow:inset 0 0 0 3px var(--line);font-style:normal;display:flex;align-items:center;justify-content:center;font-size:15px;color:#fff}
.pks.multi button i{border-radius:8px}
.pks button.on{box-shadow:inset 0 0 0 3px var(--blue),0 4px 0 var(--blue-d);background:var(--s-blue)}.pks button.on i{background:var(--blue);box-shadow:none}
.gmap{display:grid;gap:4px;margin:0 auto;width:min(100%,390px)}
.gmap .c{appearance:none;border:0;padding:0;aspect-ratio:1/1;border-radius:10px;background:var(--grass);font-size:clamp(20px,6.5vw,32px);line-height:1;display:flex;align-items:center;justify-content:center;font-family:var(--f-emoji);color:var(--ink);position:relative;min-width:0}
.gmap button.c{cursor:pointer}
.gmap .c.st{background:var(--s-yellow2)}.gmap .c.on{box-shadow:0 0 0 4px var(--blue)}.gmap .c.go{background:var(--s-orange2)}
.gmap .c.p{background:var(--s-white);box-shadow:inset 0 0 0 2px var(--line)}.gmap .c.p.k{background:var(--blue);box-shadow:none}.gmap .c.p.k2{background:var(--orange);box-shadow:none}
.compass{display:inline-grid;grid-template-columns:repeat(3,30px);text-align:center;font-family:var(--f-disp);font-size:17px;line-height:26px;color:var(--ink)}
.pair{display:flex;gap:12px;align-items:center;justify-content:center;width:100%}.pair .gmap{width:44%;max-width:230px}
.dtab{border-collapse:separate;border-spacing:0;margin:0 auto;font-size:18px;border-radius:14px;overflow:hidden;box-shadow:inset 0 0 0 2px var(--line)}
.dtab td,.dtab th{padding:8px 12px;border-bottom:1px solid var(--line);border-right:1px solid var(--line);text-align:center;font-weight:400}
.dtab th{background:var(--s-yellow);font-family:var(--f-disp)}
.sudo{display:inline-grid;grid-template-columns:repeat(4,58px);gap:4px;background:var(--ink);padding:5px;border-radius:14px}
.sudo>*{width:58px!important;height:58px!important;min-width:0!important;border-radius:6px!important;background:var(--s-white);display:flex;align-items:center;justify-content:center;font-family:var(--f-disp);font-size:30px;color:var(--ink)}
.sudo>.nb{background:var(--s-blue)}.sudo>:nth-child(4n+2){margin-right:0;box-shadow:3px 0 0 var(--orange)}.sudo>:nth-child(n+5):nth-child(-n+8){box-shadow:0 3px 0 var(--orange)}.sudo>:nth-child(6){box-shadow:3px 0 0 var(--orange),0 3px 0 var(--orange),3px 3px 0 var(--orange)}.sudo>.nb.on{box-shadow:0 0 0 4px var(--sun)!important;position:relative;z-index:1}
.stepup{font-size:13px}
`);
const strip=h=>String(h||'').replace(/<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]+>/g,' ').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/\s+/g,' ').trim();
K.plain=strip;
/* 영어 지문(p.enText): 문장 목록. 처음에 저절로 읽어 주고, 🔊로 다시 듣고, 문장을 누르면 그 문장만 들어요 */
const enBox=p=>`<div class="nfig" id="show"><div class="txt en"><div class="enbar"><button id="enp">🔊 영어 듣기</button><button id="ens">🐢 천천히</button></div>${p.enText.map((s,i)=>`<span class="ens" role="button" tabindex="0" data-e="${i}">${s}</span>`).join(p.enBr?'<br>':' ')}<div class="entip">👆 문장을 누르면 그 문장만 들려요.</div></div></div>`;
function wireEn(p){const el=i=>$(`.ens[data-e="${i}"]`);
  const play=(ids,rate,queue)=>K.speakLang(ids.map(i=>p.enText[i]),'en-US',rate,{queue,on:(k,st)=>{const e=el(ids[k]);if(e)e.classList.toggle('now',st)}});
  const all=p.enText.map((_,i)=>i);$('#enp').onclick=()=>play(all,.85);$('#ens').onclick=()=>play(all,.55);
  all.forEach(i=>{el(i).onclick=()=>play([i],.75);el(i).onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();play([i],.75)}}});
  /* 콩이 말이 끝나면 이어서. 목소리를 꺼 두었으면 눌러야 들려요 */
  K.later(()=>{if(K.S.voice)play(all,.85,true)},400)}
/* 문제 글 + 🔊. 글은 화면에 있고, 읽기 힘들 때만 눌러서 들어요 */
const head=p=>`<div class="nq"><span class="tag q">문제</span> ${p.prompt}${p.noread?'':' <button class="rdq" id="rdq">🔊 듣기</button>'}</div>
  ${p.listen?`<div class="listen-row"><button class="listen" id="lsn" aria-label="다시 듣기">🔊</button><button class="listen slow" id="lsn2" aria-label="천천히 듣기">천천히</button></div>`:''}${p.enText?enBox(p):''}${p.show?`<div class="nfig" id="show">${p.show}</div>`:''}`;
function wire(p,G){
  if(p.enText)wireEn(p);
  const r=$('#rdq');if(r)r.onclick=()=>K.speakLang(strip(p.read||p.prompt),'ko-KR',.9);
  if(p.listen){const L=p.listen,play=v=>K.speakLang(L.text,L.lang||'ko-KR',v);$('#lsn').onclick=()=>play(.85);$('#lsn2').onclick=()=>play(.55);K.later(()=>play(.85),700)}}
const hintFns=(p,G)=>(p.hints||[]).map(h=>typeof h==='function'?()=>h(G):()=>G.say(h));

/* ---------- num ---------- */
function num(p,G){
  const ans=p.ans,n=ans.length,v=Array(n).fill('');const frame=p.frame||(n===1?[0,p.unit||'']:ans.map((_,i)=>i));
  const max=p.len||Math.max(2,...ans.map(a=>String(a).length))+(p.one?-1:0);const lim=p.one?1:max;
  const box=i=>`<button class="nb" data-b="${i}" aria-label="빈칸 ${i+1}"></button>`;
  const lay=p.layout?`<div class="nfr">${p.layout.replace(/\{\{(\d+)\}\}/g,(m,i)=>box(+i))}</div>`:`<div class="nfr">${frame.map(x=>typeof x==='number'?box(x):`<span>${x}</span>`).join('')}</div>`;
  G.html(head(p)+lay);wire(p,G);let cur=0;
  const bx=i=>G.board.querySelector(`.nb[data-b="${i}"]`);
  const draw=()=>{for(let i=0;i<n;i++){const b=bx(i);b.textContent=v[i];b.classList.toggle('on',i===cur&&!G.P.done)}};
  const put=d=>{if(G.P.done)return;if(v[cur].length>=lim){if(lim===1)v[cur]='';else return}v[cur]=(v[cur]==='0'?'':v[cur])+d;K.sfx.count();if(lim===1&&cur<n-1&&!v[cur+1])cur++;draw();G.edit()};
  const del=()=>{if(G.P.done)return;if(!v[cur]&&cur>0&&lim===1)cur--;v[cur]=v[cur].slice(0,-1);K.sfx.pick();draw();G.edit()};
  G.board.addEventListener('click',e=>{const b=e.target.closest('.nb[data-b]');if(!b||G.P.done)return;cur=+b.dataset.b;K.sfx.pick();draw()});
  G.tray.className='tray keypad';G.tray.innerHTML=[1,2,3,4,5,6,7,8,9,0].map(d=>`<button data-k="${d}">${d}</button>`).join('')+'<button class="wide" data-k="x">⌫ 지우기</button>';
  G.tray.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;K.ac();b.dataset.k==='x'?del():put(b.dataset.k)};
  const key=e=>{if(!G.board.isConnected){document.removeEventListener('keydown',key);return}if(document.querySelector('.modal-bg'))return;
    if(/^\d$/.test(e.key))put(e.key);else if(e.key==='Backspace'){e.preventDefault();del()}else if(e.key==='Tab'&&n>1){e.preventDefault();cur=(cur+1)%n;draw()}
    else if(e.key==='Enter'&&!G.P.done&&!e.target.closest('button')){const c=$('#chk');if(c&&!c.disabled)G.submit()}};
  document.addEventListener('keydown',key);
  G.answer({ready:()=>v.every(x=>x!==''),hints:hintFns(p,G),check:()=>{const g=v.map(Number);const ok=p.test?p.test(g):g.every((x,i)=>x===ans[i]);
    if(ok){K.later(draw,0);return {ok:true,line:p.line||'맞았어!'}}
    return {ok:false,note:g.join(', '),why:(p.why&&p.why(g))||''}}});
  draw();G.say(p.say||K.pick(['답을 숫자판으로 써 봐!','천천히 읽고, 답을 직접 써 봐!','어떻게 풀지 먼저 생각해 보고 써 봐!']))}
K.ANSKEY.num=p=>p.ans.join(',');

/* ---------- spell ---------- */
function spell(p,G){
  const A=p.ans,n=A.length,got=[];const en=p.en?' en':'';
  G.html(head(p)+`<div class="sp-slots${en}${p.open?' open':''}" id="slots"></div>`);wire(p,G);
  G.tray.className='tray cards'+en;G.tray.innerHTML=`<div class="lbl">${p.label||'카드를 차례로 눌러요. 놓은 카드를 누르면 빠져요'}</div>`+p.cards.map((c,i)=>`<button data-c="${i}">${c}</button>`).join('');
  const sl=$('#slots');
  const draw=()=>{const k=p.open?got.filter(x=>x!=null).length:n;sl.innerHTML=(p.pre||'')+Array.from({length:k},(_,i)=>`${i&&p.sep?`<span>${p.sep}</span>`:''}<button data-s="${i}" class="${got[i]!=null?'f':''}">${got[i]!=null?p.cards[got[i]]:''}</button>`).join('')+(p.post||'');
    G.tray.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('used',got.includes(+b.dataset.c)))};
  G.tray.onclick=e=>{const b=e.target.closest('[data-c]');if(!b||G.P.done)return;const c=+b.dataset.c;if(got.includes(c))return;K.ac();let i=0;while(got[i]!=null)i++;if(!p.open&&i>=n)return;got[i]=c;K.sfx.drop();draw();G.edit()};
  sl.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b||G.P.done)return;const i=+b.dataset.s;if(got[i]==null)return;p.open?got.splice(i,1):got[i]=null;K.sfx.pick();draw();G.edit()});
  const join=a=>a.join(p.join!=null?p.join:'');
  G.answer({ready:()=>p.open?got.length>0:Array.from({length:n},(_,i)=>got[i]!=null).every(Boolean),hints:hintFns(p,G),
    check:()=>{const g=got.map(i=>p.cards[i]);const s=join(g);if([A].concat(p.alts||[]).some(a=>join(a)===s))return {ok:true,line:p.line||'맞았어!'};return {ok:false,note:s,why:(p.why&&p.why(g))||''}}});
  draw();G.say(p.say||'카드를 눌러서 답을 만들어 봐!')}
K.ANSKEY.spell=p=>p.ans.join('');

/* ---------- pick ---------- */
function pick(p,G){const on=new Set();const ans=[].concat(p.ans);const multi=p.multi;
  G.html(head(p)+`<div class="pks ${multi?'multi':''}" id="pks">${p.opts.map((o,i)=>`<button data-i="${i}"><i></i><span>${o}</span></button>`).join('')}</div>`);wire(p,G);G.hideTray();
  $('#pks').onclick=e=>{const b=e.target.closest('[data-i]');if(!b||G.P.done)return;const i=+b.dataset.i;K.ac();if(multi)on.has(i)?on.delete(i):on.add(i);else{on.clear();on.add(i)}
    G.board.querySelectorAll('.pks button').forEach((x,j)=>{x.classList.toggle('on',on.has(j));x.querySelector('i').textContent=on.has(j)?'✔':''});K.sfx.pick();G.edit()};
  G.answer({ready:()=>on.size>0,hints:hintFns(p,G),check:()=>{const g=[...on].map(i=>p.opts[i]);const ok=g.length===ans.length&&ans.every(a=>g.includes(a));
    return ok?{ok:true,line:p.line||'맞았어!'}:{ok:false,note:g.map(strip).join(' / '),why:multi&&g.every(x=>ans.includes(x))?'맞는 것이 더 있어!':(p.why&&p.why(g))||''}}});
  G.say(p.say||(multi?'맞는 것을 <b>모두</b> 골라 봐!':p.listen?'잘 듣고 하나를 골라 봐!':'잘 읽고 하나를 골라 봐!'))}
K.ANSKEY.pick=p=>[].concat(p.ans).join('|');

/* ---------- 지도 ---------- */
const at=(x,y)=>x+','+y;
K.gridHTML=(m,tag='div')=>`<div class="gmap" style="grid-template-columns:repeat(${m.w},1fr)">${Array.from({length:m.w*m.h},(_,i)=>{const x=i%m.w,y=Math.floor(i/m.w),k=at(x,y);const it=(m.items&&m.items[k])||'';
  return `<${tag} class="c ${m.start&&at(...m.start)===k?'st':''} ${(m.cls&&m.cls[k])||''}" data-k="${k}">${it}</${tag}>`}).join('')}</div>`;
function map(p,G){let sel=null;G.html(head(p)+K.gridHTML(p.map,'button'));wire(p,G);G.hideTray();
  G.board.querySelector('.gmap').onclick=e=>{const c=e.target.closest('.c');if(!c||G.P.done)return;K.ac();sel=c.dataset.k;G.board.querySelectorAll('.gmap .c').forEach(x=>x.classList.toggle('on',x===c));K.sfx.pick();G.edit()};
  G.answer({ready:()=>!!sel,hints:hintFns(p,G),check:()=>sel===p.ans?{ok:true,line:p.line||'맞았어!'}:{ok:false,note:(p.map.items[sel]||'빈칸'),why:p.why?p.why(sel):''}});
  G.say(p.say||'손가락으로 따라가 보고, 도착한 칸을 눌러!')}
const DV={'⬆️':[0,-1],'⬇️':[0,1],'⬅️':[-1,0],'➡️':[1,0]};
function route(p,G){const path=[];const m=p.map;const [sx,sy]=m.start;
  G.html(head(p)+K.gridHTML(m)+'<div class="sp-slots open" id="slots"></div>');wire(p,G);
  G.tray.className='tray cards';G.tray.innerHTML=Object.keys(DV).map(d=>`<button data-d="${d}">${d}</button>`).join('')+'<button data-d="x">⌫</button>';
  const draw=()=>{$('#slots').innerHTML=path.map(d=>`<span style="font-size:26px">${d}</span>`).join('')||'<span class="muted" style="font-size:16px">화살표를 눌러 길을 만들어요</span>'};
  G.tray.onclick=e=>{const b=e.target.closest('[data-d]');if(!b||G.P.done)return;K.ac();if(b.dataset.d==='x')path.pop();else{if(path.length>=p.max){K.toast(`화살표는 ${p.max}개까지 쓸 수 있어요`);return}path.push(b.dataset.d)}K.sfx.drop();draw();G.edit()};
  G.answer({ready:()=>path.length>0,hints:hintFns(p,G),check:()=>{let x=sx,y=sy,why='';const cells=[at(x,y)];
    for(const d of path){x+=DV[d][0];y+=DV[d][1];if(x<0||y<0||x>=m.w||y>=m.h){why='앗, 지도 밖으로 나갔어!';break}if(m.items[at(x,y)]===p.rock){why='쿵! 바위에 부딪혔어.';break}cells.push(at(x,y))}
    G.board.querySelectorAll('.gmap .c').forEach(c=>c.classList.toggle('go',cells.includes(c.dataset.k)));
    const vis=(p.via||[]).every(k=>cells.includes(k));
    if(!why&&at(x,y)!==p.goal)why='도착하는 곳이 달라. 색칠된 칸을 보고 고쳐 봐!';else if(!why&&!vis)why='꼭 들러야 하는 곳을 빠뜨렸어!';
    return why?{ok:false,note:path.join(''),why}:{ok:true,line:p.line||'도착! 길을 잘 찾았어!'}}});
  draw();G.say(p.say||`화살표를 <b>${p.max}개까지</b> 써서 길을 만들어 봐!`)}
K.ANSKEY.map=p=>p.ans+(p.map.items[p.ans]||'');K.ANSKEY.route=p=>p.goal+at(...p.map.start);

/* ---------- paint ---------- */
function paint(p,G){const on=new Set();const {w,h}=p;const cells=(f,tag)=>`<div class="gmap" style="grid-template-columns:repeat(${w},1fr)">${Array.from({length:w*h},(_,i)=>`<${tag} class="c p ${f(i)}" data-i="${i}"></${tag}>`).join('')}</div>`;
  G.html(head(p)+`<div class="pair">${cells(i=>p.src.includes(i)?'k':'','div')}<span style="font-size:26px">${p.mid||'➡️'}</span>${cells(()=>'','button')}</div>`);wire(p,G);G.hideTray();
  const g=G.board.querySelectorAll('.gmap')[1];g.onclick=e=>{const c=e.target.closest('.c');if(!c||G.P.done)return;K.ac();const i=+c.dataset.i;on.has(i)?on.delete(i):on.add(i);c.classList.toggle('k2',on.has(i));K.sfx.pick();G.edit()};
  G.answer({ready:()=>on.size>0,hints:hintFns(p,G),check:()=>{const bad=[...new Set([...on,...p.ans])].filter(i=>on.has(i)!==p.ans.includes(i));
    return bad.length?{ok:false,note:`${bad.length}칸이 다름`,why:`<b>${bad.length}칸</b>이 달라.`}:{ok:true,line:p.line||'똑같이 칠했어!'}}});
  G.say(p.say||'오른쪽 칸을 눌러서 색칠해 봐!')}
K.ANSKEY.paint=p=>p.ans.join(',');

/* ---------- 띄어쓰기 ---------- */
K.css(`
.sp-row{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:10px;padding:6px 0}
.sp-ch{font-family:var(--f-disp);font-size:32px;line-height:1;color:var(--ink);padding:6px 0}
.sp-gap{appearance:none;border:0;background:transparent;width:20px;height:54px;border-radius:10px;cursor:pointer;position:relative;padding:0}
.sp-gap::after{content:'';position:absolute;left:50%;top:10px;bottom:10px;width:2px;background:var(--line);transform:translateX(-50%)}
.sp-gap.on{width:34px;background:var(--s-blue);box-shadow:inset 0 0 0 3px var(--blue)}
.sp-gap.on::after{content:'∨';width:auto;background:none;top:auto;bottom:-4px;color:var(--blue-d);font-family:var(--f-disp);font-size:22px}
.sp-gap.bad{box-shadow:inset 0 0 0 3px var(--red)}
`);
function space(p,G){const chars=[...p.word.replace(/ /g,'')];const ans=new Set();let k=0;[...p.word].forEach(c=>{if(c===' ')ans.add(k);else k++});const on=new Set();
  G.html(head(p)+`<div class="sp-row" id="sp">${chars.map((c,i)=>(i?`<button class="sp-gap" data-g="${i}" aria-label="${i}번째 사이"></button>`:'')+`<span class="sp-ch">${c}</span>`).join('')}</div>`);wire(p,G);G.hideTray();
  $('#sp').onclick=e=>{const b=e.target.closest('.sp-gap');if(!b||G.P.done)return;const g=+b.dataset.g;on.has(g)?on.delete(g):on.add(g);b.classList.toggle('on');b.classList.remove('bad');K.sfx.pick();G.edit()};
  G.answer({ready:()=>on.size>0,hints:hintFns(p,G),check:()=>{const bad=[...new Set([...on,...ans])].filter(g=>on.has(g)!==ans.has(g));G.board.querySelectorAll('.sp-gap').forEach(b=>b.classList.remove('bad'));
    if(!bad.length)return {ok:true,line:`맞아! "${p.word}"`};if(G.P.wrong>=1)bad.forEach(g=>{const b=G.board.querySelector(`.sp-gap[data-g="${g}"]`);b&&b.classList.add('bad')});
    return {ok:false,note:chars.map((c,i)=>(on.has(i)?' ':'')+c).join(''),why:G.P.wrong>=1?'빨간 곳을 다시 봐!':`${bad.length}군데가 달라. 소리 내서 끊어 읽어 볼까?`}}});
  G.say('글자 사이를 눌러서 띄어 쓸 곳에 ∨를 표시해 봐!')}
Object.assign(K.TYPES,{num,spell,pick,map,route,paint,space});
})();

/* 길콩 · 위치와 방향 (단계 2 기준: 오른쪽 3칸, 위로 2칸, 왼쪽 1칸 간 곳 찾기) */
'use strict';
(()=>{
const {ri,pick,pickN,shuffle,josa}=K;const b=n=>`<b>${n}</b>`;
const PL=['🏫','🏥','🏪','🌳','⛲','🏦','🎡','🐶','🐱','🐰','🍎','🚌','📮','⛪','🏠','🚒','🍞','📚','🐻','🌷'];
const DR=[['위로','⬆️',0,-1],['오른쪽으로','➡️',1,0],['아래로','⬇️',0,1],['왼쪽으로','⬅️',-1,0]];const CP=['북쪽','동쪽','남쪽','서쪽'];
const at=(x,y)=>x+','+y;const NM=['민지','준우','서연','지호','하은','도윤','수아','예준'];const kid=()=>K.kidName(pick(NM));
/* 지도 위를 걸어요: 같은 방향이나 바로 되돌아가는 방향은 연달아 안 나와요 */
function walk(w,h,n,mx,turny){for(;;){let x=ri(0,w-1),y=ri(0,h-1);const s=[x,y],mv=[],seen=new Set([at(x,y)]);let last=-1,ok=true;for(let i=0;i<n;i++){const c=shuffle([0,1,2,3]).filter(d=>last<0||(d-last)%2!==0).map(d=>{const m=d%2?(DR[d][2]>0?w-1-x:x):(DR[d][3]>0?h-1-y:y);return [d,Math.min(mx,m)]}).filter(d=>d[1]>0);if(!c.length){ok=false;break}const [d,m]=c[0];const k=ri(1,m);x+=DR[d][2]*k;y+=DR[d][3]*k;mv.push([d,k]);last=d}
  if(ok&&at(x,y)!==at(...s))return {s,e:[x,y],mv}}}
const fill=(w,h,keep,n)=>{const items={};const ks=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(at(x,y)!==keep)ks.push(at(x,y));const pl=shuffle(PL);pickN(ks,Math.min(n,pl.length)).forEach((k,i)=>items[k]=pl[i]);return items};
const mvTxt=mv=>mv.map(([d,k])=>`${DR[d][0]} ${b(k)}칸`).join(', ');
const size=st=>[0,[4,4],[5,4],[5,5],[6,6]][st];
function find(st){const [w,h]=size(st);const W=walk(w,h,st+1,3);const items=fill(w,h,at(...W.s),w*h-3);items[at(...W.s)]='🧒';const ans=at(...W.e);if(!items[ans]){const left=PL.filter(p=>!Object.values(items).includes(p));if(left.length)items[ans]=left[0];else{const k=Object.keys(items).find(k=>items[k]!=='🧒');items[ans]=items[k];delete items[k]}}
  return {type:'map',prompt:`🧒에서 출발해 ${mvTxt(W.mv)} 간 곳을 눌러요`,map:{w,h,items,start:W.s},ans,sig:at(...W.s)+W.mv.join('|')+w,text:`🧒에서 ${K.plain(mvTxt(W.mv))}`,hints:['손가락으로 한 칸씩 짚으며 가 봐. 출발한 칸은 세지 않아!',`첫 번째로 ${DR[W.mv[0][0]][0]} ${W.mv[0][1]}칸 가면 어디지?`],line:`맞아! ${items[ans]}에 도착!`}}
function back(st){const [w,h]=size(st);const W=walk(w,h,Math.max(2,st),3);const items=fill(w,h,at(...W.e),w*h-3);items[at(...W.e)]='🚩';const ans=at(...W.s);if(!items[ans]){const left=PL.filter(p=>!Object.values(items).includes(p));if(left.length)items[ans]=left[0];else{const k=Object.keys(items).find(k=>items[k]!=='🚩');items[ans]=items[k];delete items[k]}}
  return {type:'map',prompt:`어떤 곳에서 출발해 ${mvTxt(W.mv)} 갔더니 🚩에 도착했어요. <b>출발한 곳</b>을 눌러요`,map:{w,h,items,start:W.e},ans,sig:'b'+at(...W.e)+W.mv.join('|')+w,text:`${K.plain(mvTxt(W.mv))} 가서 🚩에 도착. 출발한 곳은?`,say:'거꾸로 되짚어 가 봐!',hints:['🚩에서 <b>반대로</b> 되돌아가 봐.',`마지막에 ${DR[W.mv[W.mv.length-1][0]][0]} 갔으니까, 먼저 반대쪽으로 ${W.mv[W.mv.length-1][1]}칸!`],line:`맞아! ${items[ans]}에서 출발했어!`}}
function route(st){const w=[0,4,5,5,6][st],h=[0,4,4,5,6][st],rk=[0,3,5,8,12][st];for(let t=0;t<200;t++){const ks=shuffle(Array.from({length:w*h},(_,i)=>at(i%w,Math.floor(i/w))));const [s,g,v]=ks;const rocks=ks.slice(3,3+rk);const bfs=(a,z)=>{const D={[a]:0},q=[a];while(q.length){const c=q.shift();if(c===z)return D[c];const [x,y]=c.split(',').map(Number);DR.forEach(d=>{const nx=x+d[2],ny=y+d[3],n=at(nx,ny);if(nx<0||ny<0||nx>=w||ny>=h||rocks.includes(n)||n in D)return;D[n]=D[c]+1;q.push(n)})}return Infinity};
   const via=st>=3;const d=via?bfs(s,v)+bfs(v,g):bfs(s,g);if(!isFinite(d)||d<st+3||d>st*2+5)continue;const [sx,sy]=s.split(',').map(Number),[gx,gy]=g.split(',').map(Number);if(st>=2&&!via&&d===Math.abs(sx-gx)+Math.abs(sy-gy)&&Math.random()<.6)continue;const [e,f]=pickN(PL,2);const items={};rocks.forEach(r=>items[r]='🪨');items[s]='🧒';items[g]=e;if(via)items[v]=f;
   return {type:'route',prompt:`바위 🪨를 피해 ${via?`${f}에 <b>들렀다가</b> `:''}${e}까지 가는 길을 만들어요. 화살표는 <b>${d}개까지</b> 쓸 수 있어요`,map:{w,h,items,start:[sx,sy]},goal:g,via:via?[v]:[],rock:'🪨',max:d,ans:g,sig:s+g+rocks.join()+v,text:`바위 피해 길 만들기 (${d}칸)`,hints:['도착하는 곳에서 거꾸로 길을 찾아봐.',via?'들르는 곳까지 먼저 가고, 거기서 다시 출발해!':'바위에 막히면 돌아가는 길을 찾아봐.']}}return find(st)}
function turn(st){let d=ri(0,3);const s=d;const n=st;const TT=[['오른쪽으로',1],['왼쪽으로',3]].concat(st>=2?[['뒤로',2]]:[]);const ts=[];for(let i=0;i<n;i++){const t=pick(TT);if(i&&ts[i-1][1]===2&&t[1]===2){i--;continue}ts.push(t);d=(d+t[1])%4}
  if(st>=3&&Math.random()<.5){return {type:'spell',prompt:`${kid()}가 ${ts.map(t=>b(t[0])).join(', ')} 돌았더니 ${b(CP[d])}을 보고 있어요. <b>처음</b>에는 어느 쪽을 보고 있었을까요?`,show:comp,ans:[CP[s]],cards:CP.slice(),label:'방향을 눌러요',sig:'tb'+d+ts.map(t=>t[1]).join(),hints:['맨 끝에서부터 거꾸로 돌아 봐. 오른쪽의 반대는 왼쪽!',`마지막에 ${ts[n-1][0]} 돌기 전에는 어느 쪽이었을까?`],line:`맞아! 처음에는 ${CP[s]}!`}}
  return {type:'spell',prompt:`${b(CP[s])}을 보고 서 있어요. ${ts.map(t=>b(t[0])).join(', ')} 차례로 돌면 어느 쪽을 보게 될까요?`,show:comp,ans:[CP[d]],cards:CP.slice(),label:'방향을 눌러요',sig:'t'+s+ts.map(t=>t[1]).join(),hints:['일어나서 진짜로 돌아 봐!',`한 번 돌면 ${CP[(s+ts[0][1])%4]}이야.`],line:`맞아! ${CP[d]}!`}}
const comp='<span class="compass"><span></span><span>북</span><span></span><span>서</span><span>🧭</span><span>동</span><span></span><span>남</span><span></span></span><div class="muted" style="font-size:14px;width:100%">한 번 돌 때마다 옆쪽으로 반의반 바퀴씩 돌아요</div>';
function dist(st){const a=ri(2,st+5),c=ri(2,st+6),e=ri(1,st+3);
  if(st===1)return {prompt:`집에서 동쪽으로 ${b(a+e)}칸 가고, 다시 <b>서쪽</b>으로 ${b(e)}칸 왔어요. 집까지 몇 칸 떨어져 있을까요?`,ans:[a],unit:'칸',hints:['서쪽은 동쪽의 반대야. 되돌아온 거야!','종이에 칸을 그려 봐.'],line:`맞아! ${a}칸!`};
  if(st===2)return {prompt:`집에서 동쪽으로 ${b(a)}칸, 북쪽으로 ${b(c)}칸 갔어요. 집으로 돌아가려면 적어도 몇 칸을 가야 할까요? (옆이나 위아래로만 갈 수 있어요)`,ans:[a+c],unit:'칸',hints:['온 만큼 되돌아가면 돼.',`서쪽으로 ${a}칸, 남쪽으로 몇 칸?`],line:`맞아! ${a+c}칸!`};
  if(st===3||Math.random()<.4)return {prompt:`집에서 북쪽으로 ${b(a)}칸, 동쪽으로 ${b(c)}칸, 다시 남쪽으로 ${b(a+e)}칸 갔어요. 집으로 돌아가려면 적어도 몇 칸을 가야 할까요?`,ans:[c+e],unit:'칸',hints:['북쪽과 남쪽은 서로 지워져!',`남쪽으로 ${e}칸 더 내려온 셈이야.`],line:`맞아! ${c+e}칸!`};
  return {prompt:`북쪽을 보고 ${b(a)}칸 가고, 오른쪽으로 돌아 ${b(c)}칸, 다시 오른쪽으로 돌아 ${b(a+e)}칸 갔어요. 처음 자리로 가려면 적어도 몇 칸을 가야 할까요?`,ans:[c+e],unit:'칸',hints:['오른쪽으로 두 번 돌면 남쪽을 보게 돼.',`위아래로는 ${e}칸, 옆으로는 ${c}칸 떨어져 있어.`],line:`맞아! ${c+e}칸!`}}
function lift(st){let f=ri(2,8);const s=f,mv=[];for(let i=0;i<st+1;i++){let up,k;for(;;){up=Math.random()<.5;k=ri(2,st+4);if(i&&mv[i-1][0]===up)continue;if(up||f-k>=1)break;if(!up&&i&&mv[i-1][0]===true){k=Math.max(1,Math.min(k,f-1));break}}if(!up&&f-k<1)return lift(st);f+=up?k:-k;mv.push([up,k])}
  const g=kid();const tx=mv.map(([u,k])=>`${b(k)}층 ${u?'올라가고':'내려가고'}`).join(', ').replace(/고$/,'');
  if(st>=2&&Math.random()<.5)return {prompt:`${g}는 승강기를 타고 ${tx.replace(/가$/,'갔더니')} ${b(f)}층이었어요. 처음에 탄 곳은 몇 층일까요?`,ans:[s],unit:'층',hints:['끝에서부터 거꾸로! 올라간 것은 내려가고, 내려간 것은 올라가.',`마지막에 움직이기 전에는 ${mv[mv.length-1][0]?f-mv[mv.length-1][1]:f+mv[mv.length-1][1]}층이었어.`],line:`맞아! ${s}층!`};
  return {prompt:`${g}는 ${b(s)}층에서 승강기를 타고 ${tx.replace(/가$/,'갔어요')}. 지금 몇 층일까요?`,ans:[f],unit:'층',hints:['올라가면 더하고, 내려가면 빼.',`처음 움직이면 ${mv[0][0]?s+mv[0][1]:s-mv[0][1]}층이야.`],line:`맞아! ${f}층!`}}
/* 사물함·책장 자리 */
function shelf(st){const w=st+2,h=Math.min(4,st+2);const items={};const pl=shuffle(PL);let i=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(i<pl.length)items[at(x,y)]=pl[i++];const ks=Object.keys(items);const g=pick(ks),[x,y]=g.split(',').map(Number);const O=['','첫','두','세','네','다섯','여섯'];const U=Math.random()<.5,L=Math.random()<.5;const base=`${U?'위에서':'아래에서'} ${b(O[U?y+1:h-y]+' 번째')}, ${L?'왼쪽에서':'오른쪽에서'} ${b(O[L?x+1:w-x]+' 번째')}`;let ans=g,p=`책장에서 ${base} 칸을 눌러요`,hint=['줄을 먼저 찾고, 그 줄에서 옆으로 세어 봐.',U?'위에서부터 줄을 세어 봐.':'아래에서부터 줄을 세어 봐.'];
  if(st>=2){const d=pick(DR.map((q,j)=>j).filter(j=>items[at(x+DR[j][2],y+DR[j][3])]));ans=at(x+DR[d][2],y+DR[d][3]);p=`책장에서 ${base} 칸을 찾고, 그 <b>${['바로 위','바로 오른쪽','바로 아래','바로 왼쪽'][d]}</b> 칸을 눌러요`;hint=[hint[0],`먼저 찾을 칸에는 ${items[g]} 그림이 있어.`]}
  return {type:'map',prompt:p,map:{w,h,items},ans,sig:p+w+h+items[ans],text:K.plain(p),say:'천천히 줄부터 찾아봐!',hints:hint,line:`맞아! ${items[ans]}!`}}
const sl=s=>`<div class="say-line">${s}</div>`;
K.newArea('way',{id:'map',name:'지도 놀이',desc:'따라가고, 되짚고, 길 만들기',emoji:'🗺️',color:'#E3F0FF',hello:'지도를 펴 볼까? 손가락으로 따라가 봐!',
  tip:{t:'출발한 칸은 세지 않아요',b:`<p>가장 많이 하는 실수는 출발한 칸을 1로 세는 거예요.</p>${sl('한 칸 움직일 때마다 하나!')}`},
  levels:[{id:'find',name:'보물 찾기',desc:'3칸, 2칸, 1칸 가면?',emoji:'🎁',mk:find},{id:'back',name:'출발한 곳 찾기',desc:'거꾸로 되짚기',emoji:'🚩',mk:back},{id:'route',name:'길 만들기',desc:'바위를 피해서',emoji:'🪨',mk:route},{id:'shelf',name:'책장 자리 찾기',desc:'위에서 두 번째, 왼쪽에서…',emoji:'📚',mk:shelf}]});
K.newArea('way',{id:'dir',name:'방향과 거리',desc:'돌고, 오르고, 돌아오기',emoji:'🧭',color:'#E3F6E0',hello:'일어나서 같이 돌아 볼까? 북쪽, 동쪽!',
  tip:{t:'몸으로 돌아 보기',b:`<p>책상에 앉아서보다 일어나서 직접 돌아 보면 훨씬 쉬워요.</p>${sl('북쪽을 보다가 오른쪽으로 돌면 어디가 보여?')}`},
  levels:[{id:'turn',name:'방향 바꾸기',desc:'오른쪽으로, 뒤로',emoji:'🧭',mk:turn},{id:'dist',name:'얼마나 떨어졌을까',desc:'돌아오는 길은 몇 칸?',emoji:'📏',mk:dist},{id:'lift',name:'승강기',desc:'올라가고 내려가고',emoji:'🛗',mk:lift}]});
})();

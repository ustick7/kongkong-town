/* 생각콩 · 창의사고력 (단계 2 기준: 1, 2, 4, 7, 11, □ → 16) */
'use strict';
(()=>{
const {ri,pick,pickN,shuffle,josa}=K;const b=n=>`<b>${n}</b>`;
const R=(p,ans,o)=>Object.assign({prompt:p,ans:[].concat(ans)},o);
const NM=['민지','준우','서연','지호','하은','도윤','수아','예준','유나','시우'];
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x].concat(p)));

/* ---------- 규칙 ---------- */
function seq(st){const s=ri(1,9);let a=[],h,why;const inc=(d,k,n=6)=>{a=[s];for(let i=1;i<n;i++)a.push(a[i-1]+d+(i-1)*k)};
  const T={1:[()=>{const d=ri(2,6);inc(d,0);h=['옆 수로 갈 때 얼마씩 커지는지 봐.',`${a[0]}에서 ${a[1]}까지 ${d} 커졌어.`]},()=>{const d=ri(2,5);inc(d,0);a.reverse();h=['점점 작아지고 있어.',`한 번에 ${d}씩 작아져.`]}],
   2:[()=>{const d=ri(1,4),k=ri(1,2);inc(d,k);h=['커지는 만큼이 똑같지 않아! 사이마다 적어 봐.',`${d}, ${d+k}, ${d+2*k}… 커지는 만큼도 커져.`]},()=>{const p=ri(3,7),m=ri(1,2);a=[s+3];for(let i=1;i<6;i++)a.push(a[i-1]+(i%2?p:-m));h=['커졌다가 작아졌다가! 두 가지를 번갈아 해.',`${p}만큼 커지고 ${m}만큼 작아져.`]},()=>{const d=ri(6,9);inc(d,0);h=['얼마씩 커질까?',`${a[0]}에서 ${a[1]}까지 얼마나 커졌지?`]}],
   3:[()=>{const p=ri(2,4),q=ri(3,6),t=ri(10,20);a=[];for(let i=0;i<8;i++)a.push(i%2?t+q*(i>>1):s+p*(i>>1));h=['한 칸씩 <b>건너뛰어서</b> 봐. 두 줄이 섞여 있어!',`${a[0]}, ${a[2]}, ${a[4]}…는 ${p}씩 커져.`]},()=>{a=[ri(1,4)];for(let i=1;i<6;i++)a.push(a[i-1]*2);h=['똑같은 수를 한 번 더 더하면?',`${a[1]}은 ${a[0]}이 두 번!`]},()=>{const d=ri(9,12),k=ri(1,2);a=[ri(60,80)];for(let i=1;i<6;i++)a.push(a[i-1]-(d-(i-1)*k));h=['작아지는 만큼이 달라져.',`처음엔 ${d}, 다음엔 ${d-k} 작아졌어.`]}],
   4:[()=>{a=[ri(1,3),ri(2,5)];for(let i=2;i<7;i++)a.push(a[i-1]+a[i-2]);h=['앞의 <b>두 수</b>를 보면 다음 수를 알 수 있어.',`${a[0]}, ${a[1]} 다음에 ${a[2]}. 어떻게 나왔을까?`]},()=>{a=[ri(1,4)];for(let i=1;i<5;i++)a.push(a[i-1]*2+1);h=['두 배를 한 다음에 무언가를 더 해.',`${a[0]}의 두 배는 ${a[0]*2}. 그런데 ${a[1]}이네?`]}]};
  pick(T[st])();const k=st===1||Math.random()<.6?a.length-1:ri(2,a.length-2);const f=[];a.forEach((x,i)=>{if(i)f.push(',');f.push(i===k?0:`${x}`)});
  return R('규칙을 찾아 빈칸에 알맞은 수를 써요',a[k],{frame:f,sig:a.join()+k,hints:h,line:`맞아! ${a.join(', ')}!`})}
const SHP=['🔴','🔵','🟡','🟢','🔺','🟦','⭐','🌙','🍎','🍋'];
function nth(st){const len=st===1?3:st===2?pick([3,4]):pick([4,5]);let cyc;do{cyc=Array.from({length:len},()=>0).map((_,i)=>ri(0,st<3?1:2))}while(new Set(cyc).size<2||(len===4&&cyc[0]===cyc[2]&&cyc[1]===cyc[3]));const S=pickN(SHP,3);const show=Array.from({length:len*2+1},(_,i)=>S[cyc[i%len]]).join('&#8203;')+' …';
  if(st>=2&&Math.random()<.5){const n=st===2?ri(10,16):ri(15,30);const t=cyc[ri(0,len-1)];let c=0;for(let i=0;i<n;i++)if(cyc[i%len]===t)c++;return R(`이 규칙으로 ${b(n)}번째까지 놓으면 ${S[t]} 모양은 모두 몇 개일까요?`,c,{show,sig:cyc+'c'+n+t,unit:'개',hints:[`몇 개씩 되풀이될까? 한 묶음에 ${S[t]}이 몇 개인지 세어 봐.`,`${len}개씩 되풀이돼.`]})}
  const n=st===1?ri(8,12):st===2?ri(12,20):ri(20,40);const used=[...new Set(cyc)].map(i=>S[i]);return {type:'spell',prompt:`같은 규칙으로 계속 놓으면 ${b(n)}번째에는 무엇이 올까요?`,show,sig:cyc+'n'+n,ans:[S[cyc[(n-1)%len]]],cards:shuffle(used.concat(pickN(SHP.filter(x=>!used.includes(x)),4-used.length))),label:'알맞은 모양을 눌러요',say:'되풀이되는 묶음을 먼저 찾아봐!',hints:[`${len}개씩 되풀이돼.`,`${len}, ${2*len}, ${3*len}번째는 묶음의 마지막 모양이야.`],line:'맞아! 규칙을 찾았어!'}}
function boxRule(st){const k=ri(3,9);const F={1:[[x=>x+k,`몇을 더했을까?`],[x=>x-k,'작아졌네! 몇을 뺐을까?']],2:[[x=>x+k+8,'얼마가 커졌는지 살펴봐.'],[x=>x*2,'자기 자신을 한 번 더 더한 것 같아!'],[x=>30-x,'위와 아래를 더해 봐. 늘 같은 수야!']],3:[[x=>x*2+1,'두 배보다 조금 커.'],[x=>x*3,'같은 수를 세 번!'],[x=>50-x,'위와 아래를 더해 봐.'],[x=>x*2-1,'두 배보다 조금 작아.']],4:[[x=>x*3+1,'세 배보다 조금 커.'],[x=>x*x,'자기 자신을 곱했어.'],[x=>100-2*x,'두 배를 100에서 뺐어.']]}[st];
  const [f,h]=pick(F);const xs=pickN(Array.from({length:st===4?8:11},(_,i)=>i+(st===1?10:2)),4);const rev=st>=2&&Math.random()<.35;const y=xs.map(f);
  const cell=t=>`<td>${t}</td>`;return R('위의 수가 요술 상자를 지나면 아래 수가 돼요 🎩 빈칸에 알맞은 수를 써요',rev?xs[3]:y[3],{layout:`<table class="dtab"><tr><th>넣은 수</th>${xs.map((x,i)=>cell(rev&&i===3?'{{0}}':x)).join('')}</tr><tr><th>나온 수</th>${y.map((x,i)=>cell(!rev&&i===3?'{{0}}':x)).join('')}</tr></table>`,q:xs.map((x,i)=>x+'→'+y[i]).join(', '),sig:xs.join()+y.join()+rev,hints:['세 상자에 모두 맞는 규칙이어야 해.',h],line:'맞아! 요술 상자의 비밀을 찾았어!'})}

/* ---------- 무게와 그림 식 ---------- */
const FR=[['🍉','수박'],['🍈','멜론'],['🍎','사과'],['🍓','딸기'],['🍍','파인애플'],['🍋','레몬'],['🥝','키위'],['🍑','복숭아']];
function weigh(st){const [A,B,C]=pickN(FR,3);const m=st===1?2:ri(2,3),n=st===1?ri(2,3):ri(2,st+2),k=ri(1,3);const rep=(f,x)=>f[0].repeat(x);const row=(l,r)=>`<div style="width:100%">${l} <b>=</b> ${r}</div>`;
  const show=row(A[0],rep(B,m))+row(B[0],rep(C,n));const base=`${A[1]} 1개는 ${B[1]} ${m}개와, ${B[1]} 1개는 ${C[1]} ${n}개와 무게가 같아요. `;
  const T=[()=>R(base+`${A[1]} 1개는 ${C[1]} 몇 개와 무게가 같을까요?`,m*n,{hints:[`${A[1]} 자리에 ${B[1]}${josa(B[1],'을')} 놓아 봐.`,`${B[1]} 하나하나를 ${C[1]} ${n}개로 바꿔 봐.`]})];
  if(st>=2)T.push(()=>R(base+`${A[1]} 1개와 ${C[1]} ${k}개를 함께 올리면 ${C[1]} 몇 개와 무게가 같을까요?`,m*n+k,{hints:[`먼저 ${A[1]}만 ${C[1]}${josa(C[1],'로')} 바꿔 봐.`,`${A[1]} 1개는 ${C[1]} ${m*n}개야.`]}));
  if(st>=3)T.splice(0,1,()=>R(base+`${A[1]} 1개와 ${B[1]} 1개를 함께 올리면 ${C[1]} 몇 개와 무게가 같을까요?`,m*n+n,{hints:['둘 다 같은 과일로 바꿔서 세어 봐.',`${A[1]}은 ${C[1]} ${m*n}개!`]}));
  if(st===4)T.push(()=>R(base+`${A[1]} 1개와 ${C[1]} ${k}개는, ${B[1]} 1개와 ${C[1]} 몇 개의 무게와 같을까요?`,m*n+k-n,{hints:[`모두 ${C[1]}${josa(C[1],'로')} 바꾸면 왼쪽은 ${m*n+k}개야.`,`오른쪽 ${B[1]}${josa(B[1],'은')} ${C[1]} ${n}개니까 나머지는?`]}));
  return Object.assign(pick(T)(),{show,unit:'개',line:'맞아! 바꿔서 생각하는 힘이 대단해!'})}
function sym(st){const [A,B,C]=pickN(FR,3),x=ri(2,st*4+2),y=ri(2,st*4+2),z=ri(2,st*3+2);const row=s=>`<div style="width:100%">${s}</div>`;const q=st<=2?B:C;let rows;
  if(st===1)rows=[`${A[0]} + ${A[0]} = ${2*x}`,`${A[0]} + ${B[0]} = ${x+y}`];else if(st===2)rows=pick([[`${A[0]} + ${A[0]} + ${A[0]} = ${3*x}`,`${A[0]} + ${B[0]} = ${x+y}`],[`${A[0]} + ${A[0]} = ${2*x}`,`${B[0]} − ${A[0]} = ${y}`]]);
  else rows=[`${A[0]} + ${A[0]} = ${2*x}`,`${A[0]} + ${B[0]} + ${B[0]} = ${x+2*y}`,`${B[0]} + ${C[0]} = ${y+z}`];
  let ans=st<=2?(rows[1].includes('−')?x+y:y):z;if(st===4){rows=[`${A[0]} + ${B[0]} = ${x+y}`,`${B[0]} + ${C[0]} = ${y+z}`,`${A[0]} + ${B[0]} + ${C[0]} = ${x+y+z}`]}
  return R(`같은 그림은 같은 수예요. ${q[0]}에 알맞은 수는 무엇일까요?`,ans,{show:rows.map(row).join(''),frame:[q[0],'=',0],q:rows.map(r=>r.replace(new RegExp(A[0],'gu'),'가').replace(new RegExp(B[0],'gu'),'나').replace(new RegExp(C[0],'gu'),'다')).join(' / '),hints:st===4?['맨 아래 식과 맨 위 식을 견주어 봐. 무엇이 더 있지?',`${A[0]} + ${B[0]}가 ${x+y}인데 ${C[0]}까지 더하면 ${x+y+z}야.`]:['한 가지 그림만 있는 식부터 풀어 봐.',`${A[0]}는 ${x}!`],line:`맞아! ${q[0]}는 ${ans}!`})}
function ways(st){const x=ri(2,st+2),y=ri(2,st+2),C=pick([['윗옷','벌','바지','벌','옷을 입는'],['빵','가지','음료수','가지','간식을 고르는'],['모자','개','목도리','개','모자와 목도리를 고르는'],['아이스크림','가지','뿌려 먹는 가루','가지','아이스크림을 만드는']]);
  const T=[()=>R(`${C[0]} ${b(x)}${C[1]}, ${C[2]} ${b(y)}${C[3]}${josa(C[3],'이')} 있어요. 하나씩 골라 ${C[4]} 방법은 모두 몇 가지일까요?`,x*y,{unit:'가지',hints:[`${C[0]} 하나를 정하고 짝을 지어 줄을 그어 봐.`,`${C[0]} 하나마다 ${y}가지씩 있어.`],why:g=>g[0]===x+y?'더하면 물건의 수야. 짝을 지어 세어 봐!':''})];
  if(st>=2)T.push(()=>{const n=ri(3,st+2);const w=pick(['악수를','가위바위보를','하이파이브를']);return R(`친구 ${b(n)}명이 모두 서로 한 번씩 ${w} 해요. ${w} 모두 몇 번 하게 될까요?`,n*(n-1)/2,{unit:'번',hints:['친구를 점으로 그리고 줄로 이어 봐.',`첫 번째 친구는 ${n-1}번 해. 다음 친구는 이미 한 번 했으니까…`],why:g=>g[0]===n*(n-1)?'같은 짝을 두 번 셌어!':''})},
    ()=>{const p=pickN(NM,3);return R(`${p.join(', ')} 세 사람이 한 줄로 서는 방법은 모두 몇 가지일까요?`,6,{unit:'가지',sig:'perm3',hints:['맨 앞사람을 먼저 정해 봐.','맨 앞이 한 명 정해지면 뒤는 2가지야.']})});
  if(st>=3)T.push(()=>{const n=ri(6,12);let c=0;for(let i=1;i<=n/2;i++)c++;return R(`똑같은 사탕 ${b(n)}개를 접시 2개에 나누어 담아요. 접시는 똑같이 생겼고 빈 접시는 없어요. 담는 방법은 몇 가지일까요?`,c,{unit:'가지',hints:[`1과 ${n-1}, 2와 ${n-2}… 차례로 적어 봐.`,`1과 ${n-1}, ${n-1}과 1은 같은 방법이야.`]})});
  return pick(T)()}

/* ---------- 추리 ---------- */
function lineUp(st){const n=st===1?3:st===2?4:st===3?4:5;const ps=pickN(NM,n);const all=perms(ps);const ord=['첫','두','세','네','다섯'];const jn=x=>K.kidName(x);const sol=pick(all);const ix=(o,x)=>o.indexOf(x);
  const C=[];ps.forEach(x=>{const i=ix(sol,x);if(st<=2)C.push([`${jn(x)}는 앞에서 ${ord[i]} 번째예요.`,o=>ix(o,x)===i,3]);if(i>0&&i<n-1)C.push([`${jn(x)}는 맨 앞도 맨 뒤도 아니에요.`,o=>ix(o,x)>0&&ix(o,x)<n-1,1]);
    ps.forEach(y=>{if(x===y)return;const j=ix(sol,y);if(j===i+1)C.push([`${jn(x)} 바로 뒤에 ${jn(y)}가 있어요.`,o=>ix(o,y)===ix(o,x)+1,2]);if(i<j)C.push([`${jn(x)}는 ${jn(y)}보다 앞에 있어요.`,o=>ix(o,x)<ix(o,y),1]);if(j===i+2)C.push([`${jn(x)}와 ${jn(y)} 사이에는 한 명이 있어요.`,o=>Math.abs(ix(o,x)-ix(o,y))===2,2])})});
  let cl=null;for(let t=0;t<300;t++){let left=all;const cs=[];let abs=0;for(const c of shuffle(C)){if(c[2]===3&&abs>=1)continue;const nx=left.filter(c[1]);if(nx.length===left.length)continue;cs.push(c);if(c[2]===3)abs++;left=nx;if(left.length===1)break}
    const min=cs.filter((c,i)=>all.filter(o=>cs.every((d,j)=>j===i||d[1](o))).length>1);if(all.filter(o=>min.every(c=>c[1](o))).length===1&&min.length>=2&&min.length<=n){cl=min;break}}
  if(!cl)return lineUp(st);return {type:'spell',prompt:'친구들이 한 줄로 서 있어요. 단서를 읽고 <b>앞에서부터</b> 차례로 놓아요',show:`<div class="txt">${cl.map(c=>'🔎 '+c[0]).join('<br>')}</div>`,read:cl.map(c=>c[0]).join(' '),text:'줄 서기 추리: '+cl.map(c=>c[0]).join(' '),ans:sol,sep:'→',join:' → ',cards:shuffle(ps),label:'앞에 선 친구부터 눌러요',hints:['자리가 정해지는 단서부터 찾아봐.','카드를 놓아 보고, 단서를 하나씩 확인해 봐.'],line:`맞아! ${sol.join(' → ')}!`}}
function match(st){const n=st<=2?3:4;const ps=pickN(NM,n);const [set,ask]=pick([[['사과','포도','딸기','귤'],'좋아하는 과일'],[['강아지','고양이','토끼','햄스터'],'기르는 동물'],[['빨간색','파란색','노란색','초록색'],'모자 색'],[['축구','수영','태권도','피아노'],'배우는 것']]);const th=pickN(set,n);const jn=x=>K.kidName(x);
  const all=perms(th);const sol=pick(all);const C=[];ps.forEach((p,i)=>{C.push([`${jn(p)}는 ${sol[i]}예요.`.replace(/([가-힣]+)예요/,(m,w)=>w+(josa(w,'야')==='이야'?'이에요':'예요')),o=>o[i]===sol[i],st===1?2:3]);
    const no=th.filter(x=>x!==sol[i]);no.forEach(x=>C.push([`${jn(p)}는 ${x}${josa(x,'이')} 아니에요.`,o=>o[i]!==x,1]));if(st>=2)no.forEach((x,k)=>no.slice(k+1).forEach(y=>C.push([`${jn(p)}는 ${x}도 ${y}도 아니에요.`,o=>o[i]!==x&&o[i]!==y,1])))});
  let cl=null;for(let t=0;t<300&&!cl;t++){let left=all;const cs=[];let d=0;for(const c of shuffle(C)){if(c[2]===3||(c[2]===2&&d))continue;const nx=left.filter(c[1]);if(nx.length===left.length)continue;cs.push(c);if(c[2]===2)d++;left=nx;if(left.length===1)break}const min=cs.filter((c,i)=>all.filter(o=>cs.every((e,j)=>j===i||e[1](o))).length>1);if(min.length>=2&&all.filter(o=>min.every(c=>c[1](o))).length===1)cl=min}
  if(!cl)return match(st);return {type:'spell',prompt:`친구마다 <b>${ask}</b>${josa(ask,'이')} 모두 달라요. ${ps.join(', ')} 차례로 놓아요`,show:`<div class="txt">${ask}: ${th.slice().sort().join(', ')}<br>${cl.map(c=>'🔎 '+c[0]).join('<br>')}</div>`,read:cl.map(c=>c[0]).join(' '),text:ask+' 추리: '+cl.map(c=>c[0]).join(' '),ans:sol,sep:',',join:', ',cards:shuffle(th),label:`${ps.join(' → ')} 차례로 눌러요`,hints:['표를 그려서 아닌 것에 ✕ 해 봐.','한 사람의 것이 정해지면 다른 사람은 그것이 아니야!'],line:`맞아! ${ps.map((p,i)=>p+' '+sol[i]).join(', ')}!`}}
function sudoku(st){const g0=[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]];const m=shuffle([1,2,3,4]);let g=g0.map(r=>r.map(x=>m[x-1]));if(Math.random()<.5)g=[g[1],g[0],g[2],g[3]];if(Math.random()<.5)g=[g[2],g[3],g[0],g[1]];if(Math.random()<.5)g=g.map(r=>[r[1],r[0],r[2],r[3]]);if(Math.random()<.5)g=g[0].map((_,i)=>g.map(r=>r[i]));
  const flat=g.flat();const ok=(a,i,v)=>{const r=i>>2,c=i&3;for(let k=0;k<16;k++)if(a[k]===v&&k!==i&&((k>>2)===r||(k&3)===c||((k>>3)===(i>>3)&&((k&3)>>1)===(c>>1))))return false;return true};const cnt=a=>{const i=a.indexOf(0);if(i<0)return 1;let n=0;for(let v=1;v<=4&&n<2;v++)if(ok(a,i,v)){a[i]=v;n+=cnt(a);a[i]=0}return n};
  const want=[0,4,6,8,10][st];const p=flat.slice();const hid=[];for(const i of shuffle([...Array(16).keys()])){if(hid.length>=want)break;const v=p[i];p[i]=0;if(cnt(p.slice())===1)hid.push(i);else p[i]=v}hid.sort((a,c)=>a-c);
  return R('가로줄, 세로줄, 굵은 네 칸 묶음마다 <b>1, 2, 3, 4</b>가 한 번씩 들어가요',hid.map(i=>flat[i]),{one:true,sig:p.join(''),text:'숫자 스도쿠 '+p.join(''),layout:`<div class="sudo">${p.map((v,i)=>v?`<span>${v}</span>`:`{{${hid.indexOf(i)}}}`).join('')}</div>`,hints:['숫자가 <b>세 개</b> 채워진 줄부터 찾아봐.','한 칸에 들어갈 수 없는 숫자를 하나씩 지워 봐.'],why:g=>`<b>${g.filter((x,i)=>x!==flat[hid[i]]).length}칸</b>이 달라.`,line:'스도쿠 완성! 대단해!'})}

/* ---------- 공간 ---------- */
function iso(hs){const R0=hs.length,C0=hs[0].length,s=26,dx=s*.87,dy=s*.5;const P=[];let minx=0,maxx=0,miny=0,maxy=0;const pt=(c,r,z)=>{const x=(c-r)*dx,y=(c+r)*dy-z*s;minx=Math.min(minx,x);maxx=Math.max(maxx,x);miny=Math.min(miny,y);maxy=Math.max(maxy,y);return x.toFixed(1)+','+y.toFixed(1)};
  const f=(pts,col)=>P.push(`<polygon points="${pts.join(' ')}" fill="${col}" stroke="#7A4E1E" stroke-width="1.6" stroke-linejoin="round"/>`);
  for(let r=0;r<R0;r++)for(let c=0;c<C0;c++)for(let z=0;z<hs[r][c];z++){f([pt(c,r+1,z),pt(c+1,r+1,z),pt(c+1,r+1,z+1),pt(c,r+1,z+1)],'#E0A25C');f([pt(c+1,r,z),pt(c+1,r+1,z),pt(c+1,r+1,z+1),pt(c+1,r,z+1)],'#C5823C');f([pt(c,r,z+1),pt(c+1,r,z+1),pt(c+1,r+1,z+1),pt(c,r+1,z+1)],'#F6CE93')}
  return `<svg viewBox="${minx-4} ${miny-4} ${maxx-minx+8} ${maxy-miny+8}" style="width:min(250px,70%);max-height:230px" role="img" aria-label="쌓기나무">${P.join('')}</svg>`}
function blocks(st){const [r,c,h]=[[2,2,2],[2,3,3],[3,3,3],[3,3,4]][st-1];const hs=Array.from({length:r},()=>Array(c).fill(0));
  /* 뒤로 갈수록 높거나 같게 쌓아서 모든 줄의 윗면이 보여요 */
  for(let i=r-1;i>=0;i--)for(let j=c-1;j>=0;j--){const lo=Math.max(i<r-1?hs[i+1][j]:0,j<c-1?hs[i][j+1]:0);hs[i][j]=Math.min(h,Math.max(lo,lo+pick([0,0,1,1,2])))}
  if(hs[0][0]===0)hs[0][0]=1;const tot=hs.flat().reduce((a,x)=>a+x,0);if(tot<[0,4,7,11,14][st]||hs.flat().every(x=>x===hs[0][0]))return blocks(st);const o={show:iso(hs),sig:hs.join('|'),q:hs.map(x=>x.join('')).join('/')};
  if(st===4&&Math.random()<.5){const H=Math.max(...hs.flat());return R(`쌓기나무를 더 쌓아서 빈틈없는 <b>큰 상자 모양</b>(${c}칸, ${r}칸, ${H}층)을 만들려고 해요. 몇 개가 더 필요할까요?`,r*c*H-tot,Object.assign(o,{unit:'개',sig:o.sig+'x',hints:[`큰 상자에는 한 층에 ${r*c}개씩 ${H}층이 들어가.`,`지금 있는 것은 ${tot}개야.`]}))}
  return R('쌓기나무는 모두 몇 개일까요? 위에 있는 나무 아래에는 꼭 나무가 있어요',tot,Object.assign(o,{unit:'개',hints:['<b>숨은 나무</b>도 세어야 해! 층마다 나누어 세어 봐.',`1층에는 ${hs.flat().filter(x=>x>0).length}개가 있어.`],why:g=>g[0]<tot?'숨어 있는 나무가 더 있어!':'너무 많이 셌어.'}))}
function mirror(st){const w=st===1?3:4,h=st===1?3:st===2?4:4,n=[0,4,6,7,7][st];const cells=pickN([...Array(w*h).keys()],n+ri(0,1)).sort((a,c)=>a-c);const X=i=>i%w,Y=i=>Math.floor(i/w);const at=(x,y)=>y*w+x;
  const M={lr:['거울을 <b>옆에</b> 세우면 어떤 모양이 보일까요?',i=>at(w-1-X(i),Y(i)),'🪞','왼쪽 끝은 오른쪽 끝으로 가.'],ud:['거울을 <b>아래에</b> 놓으면 어떤 모양이 보일까요?',i=>at(X(i),h-1-Y(i)),'🪞','맨 윗줄은 맨 아랫줄이 돼.'],r90:['모양을 <b>오른쪽으로 반의반 바퀴</b> ↻ 돌리면 어떤 모양이 될까요?',i=>at(h-1-Y(i),X(i)),'↻','맨 윗줄이 맨 오른쪽 줄이 돼.'],r180:['모양을 <b>반 바퀴</b> 돌리면 어떤 모양이 될까요?',i=>at(w-1-X(i),h-1-Y(i)),'🔄','위아래도 바뀌고 왼쪽 오른쪽도 바뀌어.']};
  const k=pick(st===1?['lr']:st===2?['lr','ud']:st===3?['ud','r180']:['r90','r180']);const [t,f,mid,h1]=M[k];const ans=cells.map(f).sort((a,c)=>a-c);if(ans.join()===cells.join())return mirror(st);
  return {type:'paint',prompt:t+' 오른쪽 칸을 칠해요',w,h,src:cells,ans,mid,sig:k+w+cells.join(),text:K.plain(t),hints:[h1,'한 칸씩 짝을 지어 옮겨 봐.'],line:'똑같아! 머릿속으로 돌리기 성공!'}}

const say=s=>`<div class="say-line">${s}</div>`;
K.newArea('think',{id:'rule',name:'규칙 찾기',desc:'수, 모양, 요술 상자',emoji:'🔮',color:'#FFE3C7',hello:'숨은 규칙을 찾아라! 어떤 놀이를 해 볼까?',
  tip:{t:'사이를 적어 보기',b:`<p>수와 수 사이에 얼마나 커졌는지 적어 보면 규칙이 보여요.</p>${say('1에서 2는 1, 2에서 4는 2. 그다음은?')}`},
  levels:[{id:'seq',name:'수 규칙',desc:'1, 2, 4, 7, 11, □',emoji:'🔢',mk:seq},{id:'nth',name:'몇 번째 모양',desc:'되풀이되는 묶음',emoji:'🔴',mk:nth},{id:'box',name:'요술 상자',desc:'넣은 수와 나온 수',emoji:'🎩',mk:boxRule}]});
K.newArea('think',{id:'swap',name:'바꾸어 생각하기',desc:'무게, 그림 식, 가짓수',emoji:'⚖️',color:'#FFD9E2',
  tip:{t:'같은 것으로 바꾸기',b:`<p>수박을 멜론으로, 멜론을 사과로 바꾸어 그려 보게 해 주세요.</p>${say('수박 자리에 멜론을 놓으면 저울이 그대로일까?')}`},
  levels:[{id:'weigh',name:'무게 바꾸기',desc:'수박은 사과 몇 개?',emoji:'⚖️',mk:weigh},{id:'sym',name:'그림 식',desc:'그림에 숨은 수',emoji:'🍎',mk:sym},{id:'ways',name:'몇 가지 방법',desc:'빠짐없이 세기',emoji:'👕',mk:ways}]});
K.newArea('think',{id:'infer',name:'추리',desc:'단서를 읽고 찾아요',emoji:'🕵️',color:'#E8DEFF',hello:'탐정이 되어 볼까? 단서를 하나씩 읽어 봐!',
  tip:{t:'확실한 단서부터',b:`<p>자리가 딱 정해지는 단서를 먼저 찾게 해 주세요.</p>${say('이 단서만 보고 바로 알 수 있는 게 있어?')}`},
  levels:[{id:'line',name:'줄 서기 추리',desc:'누가 맨 앞일까?',emoji:'🧍',mk:lineUp},{id:'match',name:'누구의 것일까',desc:'아닌 것을 지워요',emoji:'🔎',mk:match},{id:'sudo',name:'숫자 스도쿠',desc:'1부터 4까지',emoji:'🔢',mk:sudoku,n:4}]});
K.newArea('think',{id:'space',name:'머릿속 그림',desc:'쌓기나무, 거울, 돌리기',emoji:'🧊',color:'#D6ECFF',
  tip:{t:'진짜로 만들어 보기',b:`<p>어려워하면 블록으로 똑같이 쌓아 보거나 종이에 그려 거울을 대 보세요.</p>${say('이 나무 아래에는 뭐가 있을까?')}`},
  levels:[{id:'block',name:'쌓기나무',desc:'숨은 나무까지',emoji:'🧱',mk:blocks},{id:'mirror',name:'거울과 돌리기',desc:'칸을 칠해요',emoji:'🪞',mk:mirror}]});
})();

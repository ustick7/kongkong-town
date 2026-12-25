/* 셈콩 · 구구단 마스터
   - 단마다(2·5·3·4·6·7·8·9단) 놀이가 있고, 곱셈 하나하나(예: 7×8)의 실력을 따로 기억해요.
   - 실력 상자(0~5): 혼자 맞히면 한 칸 올라가고, 틀리면 내려가요. 2칸부터는 시간이 지나 다시 맞혀야 올라가요(간격 반복).
     그래서 한 번에 몰아서 외운 것이 아니라 며칠 뒤에도 기억하는 것만 '마스터'가 돼요.
   - 문제는 약한 곱셈 위주로 뽑고, 같은 곱셈을 연달아 내지 않고, 모양(묶음·배열·뛰어 세기·식·빈칸·이야기·순서 바꾸기·크기 비교)을 바꿔 가며 내요.
   - 틀린 곱셈은 몇 문제 뒤에 다른 모양으로 한 번 더 나와요.
   - 한 단의 9개를 모두 마스터하면 🏅 배지와 콩알 10개. 구구단 판에서 전체 실력을 보고, 눌러서 구구 외우는 말(삼칠 이십일)을 들어요.
   - 번개 도전: 1분 동안 몇 개 맞히나. 빨리(4초 안에) 맞힌 것만 실력이 올라가요. */
'use strict';
(()=>{
const {quiz}=K.TYPES;const S=K.S;
K.css(`
.ggrp{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:360px;margin:0 auto}
.ggrp span{display:flex;flex-wrap:wrap;gap:0;justify-content:center;border:3px dashed var(--orange);border-radius:12px;padding:3px 4px;font-size:19px;line-height:1.1;font-family:var(--f-emoji);max-width:78px}
.garr{display:inline-grid;gap:5px;padding:8px;background:var(--s-yellow2);border-radius:14px}
.garr i{width:18px;height:18px;border-radius:50%;display:block}
.gsk{display:flex;align-items:center;gap:4px;font-size:26px}
.gstory{font-family:var(--f-body);font-size:19px;line-height:1.65;background:var(--s-cream);border-radius:16px;padding:10px 14px;text-align:left}
.gstory b{font-family:var(--f-disp);font-weight:400;color:var(--orange-d)}
.gagain{display:inline-block;background:var(--s-yellow2);color:var(--ink);border-radius:999px;font-size:13px;padding:1px 8px;margin-left:4px;vertical-align:middle}
.gx{font-family:var(--f-disp);font-size:26px;color:var(--ink)}
.gspd{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%}
.gspd .gtbar{width:100%;height:14px;border-radius:7px;background:var(--line);overflow:hidden}.gspd .gtbar i{display:block;height:100%;width:100%;background:var(--orange);transition:width .1s linear}
.gspd .gsc{font-family:var(--f-disp);font-size:24px}
.gspd .gsq{font-family:var(--f-disp);font-size:52px;color:var(--ink);min-height:70px;display:flex;align-items:center}
.gspd .gsq.bad{color:var(--red)}
.gspd .gsbtns{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:360px}
.gspd .gsbtns button{appearance:none;border:0;border-radius:18px;background:var(--paper);box-shadow:0 5px 0 var(--line);font-family:var(--f-disp);font-size:34px;padding:12px 0;color:var(--ink);cursor:pointer}
.gspd .gsbtns button:active{transform:translateY(4px);box-shadow:0 1px 0 var(--line)}
.gb{width:100%;overflow-x:auto}
.gb table{border-collapse:separate;border-spacing:3px;margin:0 auto}
.gb th{font-family:var(--f-disp);font-weight:400;font-size:15px;color:var(--muted);padding:0 2px}
.gb th.dan{cursor:pointer;color:var(--ink);white-space:nowrap}
.gb td{width:32px;height:32px;border-radius:8px;text-align:center;font-family:var(--f-disp);font-size:15px;cursor:pointer;background:var(--s-white);box-shadow:inset 0 0 0 2px var(--line);color:var(--muted)}
.gb td.b1{background:#FFE9C7;color:var(--ink);box-shadow:none}.gb td.b2{background:#FFD27A;color:var(--ink);box-shadow:none}
.gb td.b3,.gb td.b4{background:#8FD873;color:#1F4D14;box-shadow:none}.gb td.b5{background:#FFC845;color:#6B4A00;box-shadow:inset 0 0 0 2px #E0A800}
.gb td.weak{box-shadow:inset 0 0 0 3px var(--red)}
.gbadges{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.gbadges span{display:flex;flex-direction:column;align-items:center;min-width:54px;background:var(--paper);border-radius:14px;padding:6px 4px;box-shadow:0 3px 0 var(--line);font-size:26px;font-family:var(--f-emoji)}
.gbadges span small{font-family:var(--f-disp);font-size:13px;color:var(--ink)}
.gbadges span.off{opacity:.45;filter:grayscale(1)}
.glegend{display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:center;font-size:13px;color:var(--muted)}
.glegend i{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:3px}
`);

/* ---------- 실력 기록 ---------- */
const st=()=>{const g=S.gugu||(S.gugu={});g.f=g.f||{};g.badge=g.badge||{};g.best=g.best||0;return g};
const fk=(a,b)=>a+'x'+b;
const F=(a,b)=>st().f[fk(a,b)]||{box:0,n:0};
const H=3600e3,DAY=24*H;
/* 상자 box에서 한 칸 올라가려면 마지막으로 올라간 뒤 이만큼 지나야 해요 */
const GAP=[0,0,3*H,DAY,3*DAY];
const MASTER=3;
const DANS=[2,5,3,4,6,7,8,9];
const due=f=>f.box<5&&Date.now()-(f.up||0)>=(GAP[f.box]||0);
function upd(a,b,res,sec){const g=st();const k=fk(a,b);const f=g.f[k]||(g.f[k]={box:0,n:0,ok:0,up:0});f.n++;f.t=Date.now();
  if(res==='solo'){f.ok++;f.bad=0;if(sec!=null&&sec<=4)f.fast=(f.fast||0)+1;if(due(f)){f.box=Math.min(5,f.box+1);f.up=Date.now()}}
  else if(res==='hint'){f.bad=0}
  else if(res==='retry'||res==='hintretry'){f.box=Math.max(0,f.box-1);f.bad=1}
  else if(res==='fail'){f.box=Math.max(0,f.box-2);f.bad=1}
  else return;
  checkBadge(a)}
const danDone=d=>{for(let b=1;b<=9;b++)if(F(d,b).box<MASTER)return false;return true};
const danCount=d=>{let n=0;for(let b=1;b<=9;b++)if(F(d,b).box>=MASTER)n++;return n};
function checkBadge(d){const g=st();if(g.badge[d]||!danDone(d))return;g.badge[d]=Date.now();S.beans=(S.beans||0)+10;K.save();
  setTimeout(()=>{K.confetti(120);K.sfx.good();K.toast(`🏅 ${d}단 마스터! 콩알 10개 선물!`)},1900)}
/* 풀이 기록을 남길 때 곱셈 실력도 함께 바꿔요 */
const _log=K.logProb;
K.logProb=(P,ok,line,res)=>{_log&&_log(P,ok,line,res);const p=P&&P.p;if(p&&p.fact&&res&&res!=='practice'&&res!=='pending')upd(p.fact[0],p.fact[1],res,(Date.now()-P.t0)/1000);K.save()};

/* ---------- 구구 외우는 말 (삼칠 이십일) ---------- */
const SINO=['','일','이','삼','사','오','육','칠','팔','구'];
const sino=n=>{const t=Math.floor(n/10),u=n%10;return (t?(t>1?SINO[t]:'')+'십':'')+SINO[u]};
const chant=(a,b)=>{const c=a*b,x=SINO[a]+SINO[b];return c<10?`${x}${K.josa(SINO[b],'은')} ${sino(c)}`:`${x} ${sino(c)}`};

/* ---------- 문제 고르기: 약한 곱셈일수록 자주 ---------- */
function weight(a,b){const f=F(a,b);let w=1+Math.max(0,4-f.box)*1.5;if(f.bad)w+=3;if(f.box>=2&&due(f))w+=2;if(f.box>=5)w=.4;if(b===1)w*=.4;return w}
function wpick(list,n){const pool=list.slice(),out=[];while(out.length<n&&pool.length){const ws=pool.map(([a,b])=>weight(a,b));let r=Math.random()*ws.reduce((x,y)=>x+y,0),i=0;
  for(;i<ws.length-1;i++){r-=ws[i];if(r<=0)break}out.push(pool.splice(i,1)[0])}return out}
/* 같은 답(값)이 연달아 오지 않게 섞어요 */
function spread(list){for(let t=0;t<30;t++){const s=K.shuffle(list);if(s.every((x,i)=>!i||x[0]*x[1]!==s[i-1][0]*s[i-1][1]))return s}return K.shuffle(list)}

/* ---------- 보기와 도움말 ---------- */
const nb=n=>`<span class="nbox">${n}</span>`,op=o=>`<span class="op">${o}</span>`;
const num=n=>({v:n,html:K.numHtml(n)});
const uniq=a=>[...new Set(a)];
function optsFor(a,b){const c=a*b;
  const near=uniq([a*(b-1),a*(b+1),(a-1)*b,(a+1)*b].filter(x=>x>0&&x!==c));
  const odd=uniq([a+b,c+1,c-1,c+a,c-a,c+10,c-10].filter(x=>x>0&&x!==c&&!near.includes(x)));
  const pick=K.pickN(near,2).concat(K.pickN(odd,1));while(pick.length<3){const x=K.pick(odd.concat(near));if(!pick.includes(x))pick.push(x)}
  return K.shuffle([c].concat(pick)).sort((x,y)=>x-y).map(num)}
function nearDigit(n){const pool=[];for(let d=-3;d<=3;d++){const x=n+d;if(x>=1&&x<=9)pool.push(x)}return K.opts(n,pool,4).sort((x,y)=>x-y).map(num)}
/* 답을 알려 주지 않고 '생각하는 방법'만 */
function tip(a,b){const c=b;
  if(b===1)return `× 1은 그 수가 <b>딱 한 번</b>만 있는 거야.`;
  if(a===2)return `2단은 같은 수 두 개 더하기야. <b>${b} + ${b}</b>는?`;
  if(b===2)return `${a} × 2는 <b>${a} + ${a}</b>야!`;
  if(a===5)return '5단은 손가락! 한 손에 5개씩 세어 봐. 답의 끝자리는 0 아니면 5야.';
  if(a===9)return `9는 10보다 1 작아. ${c} × 10 = ${c*10}에서 ${c}를 빼 봐!`;
  if(a===4)return `4단은 2단의 두 배야. 2 × ${b} = ${2*b}를 두 번 더해 봐.`;
  if(a===8)return `8단은 4단의 두 배야. 4 × ${b} = ${4*b}를 두 번 더해 봐.`;
  if(a===6)return `6단은 5단보다 한 묶음 더! 5 × ${b} = ${5*b}에 ${b}를 더해 봐.`;
  return `${a} × ${b-1} = ${a*(b-1)}, 여기에 ${a}만 더 하면 돼!`}
function tip2(a,b){if(b<a&&b>1)return `순서를 바꿔도 답은 같아! <b>${b} × ${a}</b>로 생각해 봐.`;
  if(b>1)return `${a}씩 뛰어 세어 봐: ${Array.from({length:Math.min(b-1,3)},(_,i)=>a*(i+1)).join(', ')}, … 손가락을 ${b}개 접을 때까지!`;
  return `${a}가 하나 있으면 몇이야?`}
function why(a,b){return g=>{const x=g[0];if(x===a+b)return '더하기를 했구나! 곱하기는 같은 수를 <b>여러 번</b> 더하는 거야.';
  if(x===a*(b-1)||x===a*(b+1))return `한 묶음 차이야! ${a}씩 <b>${b}번</b>인지 다시 세어 봐.`;
  if(x===(a-1)*b||x===(a+1)*b)return `한 묶음에 <b>${a}개</b>씩인지 확인해 봐.`;return ''}}

/* ---------- 이야기 ---------- */
const STORY={
 2:[['🚲','자전거 한 대에는 바퀴가 {a}개 있어요. 자전거 {b}대의 바퀴는 모두 몇 개일까요?','개'],['🧦','양말 한 켤레는 {a}짝이에요. 양말 {b}켤레는 모두 몇 짝일까요?','짝'],['🐰','토끼 한 마리는 귀가 {a}개예요. 토끼 {b}마리의 귀는 모두 몇 개일까요?','개']],
 3:[['🛺','세발자전거 한 대에는 바퀴가 {a}개 있어요. 세발자전거 {b}대의 바퀴는 모두 몇 개일까요?','개'],['☘️','클로버 하나에는 잎이 {a}장 있어요. 클로버 {b}개의 잎은 모두 몇 장일까요?','장']],
 4:[['🐶','강아지 한 마리는 다리가 {a}개예요. 강아지 {b}마리의 다리는 모두 몇 개일까요?','개'],['🚗','자동차 한 대에는 바퀴가 {a}개 있어요. 자동차 {b}대의 바퀴는 모두 몇 개일까요?','개'],['🍀','네잎클로버 하나에는 잎이 {a}장 있어요. 네잎클로버 {b}개의 잎은 모두 몇 장일까요?','장']],
 5:[['🖐️','한 손에는 손가락이 {a}개 있어요. 손 {b}개의 손가락은 모두 몇 개일까요?','개'],['⭐','불가사리 한 마리는 팔이 {a}개예요. 불가사리 {b}마리의 팔은 모두 몇 개일까요?','개'],['🌸','꽃 한 송이에 꽃잎이 {a}장 있어요. 꽃 {b}송이의 꽃잎은 모두 몇 장일까요?','장']],
 6:[['🐜','개미 한 마리는 다리가 {a}개예요. 개미 {b}마리의 다리는 모두 몇 개일까요?','개'],['🐞','무당벌레 한 마리는 다리가 {a}개예요. 무당벌레 {b}마리의 다리는 모두 몇 개일까요?','개']],
 7:[['📅','일주일은 {a}일이에요. {b}주일은 모두 며칠일까요?','일'],['🌈','무지개 하나는 {a}가지 색이에요. 무지개 {b}개를 그리려면 색칠을 모두 몇 번 해야 할까요?','번']],
 8:[['🐙','문어 한 마리는 다리가 {a}개예요. 문어 {b}마리의 다리는 모두 몇 개일까요?','개'],['🕷️','거미 한 마리는 다리가 {a}개예요. 거미 {b}마리의 다리는 모두 몇 개일까요?','개']],
 9:[['⚾','야구 한 팀은 {a}명이에요. {b}팀이 모이면 모두 몇 명일까요?','명']],
};
const GEN=[['🍓','한 접시에 딸기를 {a}개씩 담았어요. 접시 {b}개에 담은 딸기는 모두 몇 개일까요?','개'],['🍡','꼬치 하나에 떡이 {a}개씩 꽂혀 있어요. 꼬치 {b}개에는 떡이 모두 몇 개일까요?','개'],
 ['🖍️','크레파스가 한 상자에 {a}개씩 들어 있어요. {b}상자에는 크레파스가 모두 몇 개일까요?','개'],['🪑','의자를 한 줄에 {a}개씩 {b}줄 놓았어요. 의자는 모두 몇 개일까요?','개'],
 ['🍪','친구 {b}명에게 쿠키를 {a}개씩 나눠 주었어요. 나눠 준 쿠키는 모두 몇 개일까요?','개'],['🎈','풍선을 한 묶음에 {a}개씩, {b}묶음 샀어요. 풍선은 모두 몇 개일까요?','개'],
 ['🚌','작은 버스 한 대에 {a}명씩 탔어요. 버스 {b}대에 탄 사람은 모두 몇 명일까요?','명'],['📚','책을 하루에 {a}쪽씩 {b}일 동안 읽었어요. 모두 몇 쪽 읽었을까요?','쪽'],
 ['🌷','화분 하나에 꽃이 {a}송이씩 피었어요. 화분 {b}개의 꽃은 모두 몇 송이일까요?','송이'],['🥚','둥지 하나에 알이 {a}개씩 있어요. 둥지 {b}개의 알은 모두 몇 개일까요?','개'],
 ['🧁','상자 하나에 컵케이크가 {a}개씩 들어 있어요. {b}상자에는 모두 몇 개일까요?','개'],['🪙','저금통에 하루에 동전을 {a}개씩 {b}일 동안 넣었어요. 동전은 모두 몇 개일까요?','개']];
const EM=['🍎','🍓','🐤','⭐','🍪','🎈','🐟','🌷','🍬','🍒','🐞','🍩'];
const COL=['#FF8A3D','#4A9FE8','#4CB963','#F2665E','#9B7BE0','#E8A200','#3FA7B5','#E46A8F','#8B5A2B'];

/* ---------- 문제 모양 ---------- */
const MK={
 /* 묶음 그림: a개씩 b묶음 */
 group(a,b){const e=K.pick(EM);return {prompt:`${e} <b>${a}개씩 ${b}묶음</b>은 모두 몇 개일까요?`,show:`<div class="ggrp">${Array.from({length:b},()=>`<span>${e.repeat(a)}</span>`).join('')}</div>`,showSm:true,
   frame:[nb(a),op('×'),nb(b),op('='),0],hints:[`묶음마다 ${a}씩 뛰어 세어 봐! 점선 동그라미 하나에 ${a}개야.`,tip(a,b)]}},
 /* 배열: 한 줄에 a개씩 b줄 */
 array(a,b){const cs=K.pickN(COL,2);return {prompt:`한 줄에 <b>${a}개씩 ${b}줄</b>이에요. 점은 모두 몇 개일까요?`,
   show:`<div class="garr" style="grid-template-columns:repeat(${a},18px)">${Array.from({length:a*b},(_,i)=>`<i style="background:${cs[Math.floor(i/a)%2]}"></i>`).join('')}</div>`,
   frame:[nb(a),op('×'),nb(b),op('='),0],hints:[`줄마다 색이 바뀌어. 한 줄씩 ${a}, ${a*2}, … 하고 세어 봐!`,tip(a,b)]}},
 /* 뛰어 세기 */
 skip(a,b){const from=Math.max(1,Math.min(b-K.ri(1,3),9-4)),seq=Array.from({length:5},(_,i)=>from+i).filter(x=>x<=9);
   return {prompt:`🐸 개구리가 <b>${a}씩</b> 뛰어요. 빈칸에 들어갈 수는?`,frame:seq.map(x=>x===b?0:nb(a*x)),
   hints:[`옆 수끼리 <b>${a}씩</b> 커져. 바로 앞의 수에 ${a}를 더해 봐.`,`빈칸 뒤의 수에서 ${a}를 빼도 돼.`],line:`맞아! ${a} × ${b} = ${a*b}!`}},
 /* 식 */
 expr(a,b){return {prompt:'곱셈을 해 봐요',frame:[nb(a),op('×'),nb(b),op('='),0],hints:[tip(a,b),tip2(a,b)]}},
 /* 빈칸 곱하기 (나눗셈 준비) */
 blank(a,b){const c=a*b;if(Math.random()<.5)return {prompt:'빈칸에 알맞은 수를 써요',frame:[nb(a),op('×'),0,op('='),nb(c)],ans:[b],opts:nearDigit(b),
     hints:[`${a}씩 몇 번 뛰어야 <b>${c}</b>가 될까? ${a}, ${a*2}, … 하고 세어 봐.`,`${a}단을 처음부터 외워 봐: ${a}×1=${a}, ${a}×2=${a*2}, …`],why:()=>''};
   return {prompt:'빈칸에 알맞은 수를 써요',frame:[0,op('×'),nb(b),op('='),nb(c)],ans:[a],opts:nearDigit(a),
     hints:[`${b}개씩 몇 묶음? 아니면 무엇을 ${b}번 더하면 <b>${c}</b>가 될까?`,`순서를 바꿔서 ${b} × ? = ${c}로 생각해도 돼.`],why:()=>''}},
 /* 이야기 */
 story(a,b){const own=STORY[a]||[];const t=K.pick(own.concat(own,GEN));const [e,tx,u]=t;
   const html=tx.replace('{a}',`<b>${a}</b>`).replace('{b}',`<b>${b}</b>`),plain=html.replace(/<[^>]+>/g,'');
   return {prompt:'이야기를 읽고 곱셈으로 풀어요',show:`<div class="gstory">${e} ${html}</div>`,showSm:true,listen:{text:plain,lang:'ko-KR',rate:.9},
   frame:[0,`<span class="op" style="font-size:24px">${u}</span>`],hints:[`'${a}씩 ${b}번'이야. 곱셈식으로 쓰면 ${a} × ${b}!`,tip(a,b)],line:`맞아! ${a} × ${b} = ${a*b}. 모두 ${a*b}${u}!`}},
 /* 순서 바꾸기 */
 swap(a,b){if(a===b)return MK.which(a,b);const c=a*b;
   const ex=(x,y)=>({v:`${x}×${y}`,html:`<span class="gx">${x} × ${y}</span>`,note:`${x}×${y}`});
   const cand=[[a,b+1],[a,b-1],[b,a+1],[b,a-1],[a+1,b],[b+1,a-1]].filter(([x,y])=>x>0&&y>0&&x*y!==c);
   const bad=K.pickN(uniq(cand.map(String)).map(s=>s.split(',').map(Number)),2).map(([x,y])=>ex(x,y));
   const plus={v:`${a}+${b}`,html:`<span class="gx">${a} + ${b}</span>`,note:`${a}+${b}`};
   return {prompt:`<b>${a} × ${b}</b> 하고 답이 똑같은 것을 골라요`,frame:[0],ans:[`${b}×${a}`],opts:K.shuffle([ex(b,a)].concat(bad,a+b!==c?[plus]:[])),wide:true,
   hints:[`곱셈은 <b>순서를 바꿔도</b> 답이 같아. ${a}개씩 ${b}묶음과 ${b}개씩 ${a}묶음은 개수가 같거든!`,'숫자 두 개가 똑같이 들어 있는 곱셈을 찾아봐.'],
   line:`맞아! ${a} × ${b}도, ${b} × ${a}도 ${c}!`,why:g=>String(g[0]).includes('+')?'더하기는 곱하기와 달라! 곱셈식을 찾아봐.':''}},
 /* 이 값이 나오는 곱셈 */
 which(a,b){const c=a*b;const ex=(x,y)=>({v:`${x}×${y}`,html:`<span class="gx">${x} × ${y}</span>`,note:`${x}×${y}`});
   const cand=[[a,b+1],[a,b-1],[a+1,b],[a-1,b],[a+1,b-1],[a-1,b+1]].filter(([x,y])=>x>1&&y>0&&x<=9&&y<=9&&x*y!==c);
   const bad=K.pickN(uniq(cand.map(String)).map(s=>s.split(',').map(Number)),3).map(([x,y])=>ex(x,y));
   return {prompt:`답이 <b>${c}</b>인 곱셈을 골라요`,frame:[0],ans:[`${a}×${b}`],opts:K.shuffle([ex(a,b)].concat(bad)),wide:true,
   hints:[`하나씩 계산해 봐. ${tip(a,b)}`,`${a}단을 외워 보면 ${c}가 나와?`],line:`맞아! ${a} × ${b} = ${c}! ${chant(a,b)}!`}},
 /* 크기 비교 */
 cmp(a,b){const c=a*b;const opts2=[[b,a],[a,b+1],[a,b-1],[a+1,b],[a-1,b],[b+1,a],[b,a+1]].filter(([x,y])=>x>0&&y>0&&x<=9&&y<=9);let [x,y]=K.pick(opts2);const d=x*y;
   const s=c>d?'>':c<d?'<':'=';const SG=[{v:'>',html:'<span class="ko" style="font-size:36px">&gt;</span>',note:'>'},{v:'<',html:'<span class="ko" style="font-size:36px">&lt;</span>',note:'<'},{v:'=',html:'<span class="ko" style="font-size:36px">=</span>',note:'='}];
   return {prompt:'두 곱셈의 답을 비교해서 &gt;, &lt;, = 중에 놓아요',frame:[`<span class="gx">${a}×${b}</span>`,0,`<span class="gx">${x}×${y}</span>`],ans:[s],opts:SG,
   hints:['🐊 악어 입은 <b>큰 쪽</b>으로 벌려! 두 곱셈을 먼저 계산해 봐.',x===b&&y===a?'두 곱셈에 같은 숫자가 들어 있어. 순서만 바뀌었네?':`한 묶음 차이인지 살펴봐. 하나는 ${a}×${b}, 다른 하나는 ${x}×${y}.`],
   line:`맞아! ${a}×${b}=${c}, ${x}×${y}=${d}!`,why:()=>''}},
};
const FNAME={group:'묶음 그림',array:'배열',skip:'뛰어 세기',expr:'곱셈식',blank:'빈칸',story:'이야기',swap:'순서 바꾸기',which:'답 보고 식 찾기',cmp:'크기 비교'};
/* 실력 상자에 맞는 문제 모양 */
const FORMS=[['group','array','skip'],['array','skip','expr','story','group'],['expr','blank','story','skip'],['expr','blank','swap','story','which','cmp'],['blank','swap','story','which','cmp','expr'],['blank','which','cmp','story','swap']];
function mkProb(a,b,form,again){const p=MK[form](a,b);const c=a*b;
  const q=Object.assign({type:'quiz',skill:'d'+a,fact:[a,b],form,ans:[c],opts:optsFor(a,b),nums:true,why:why(a,b),line:`맞아! ${a} × ${b} = ${c}! ${chant(a,b)}!`,say:K.pick(['천천히 생각해 보고 답을 써 봐!','어떻게 셀지 먼저 생각해 봐!'])},p);
  if(typeof q.ans[0]!=='number')q.nums=false;else{q.type='num';delete q.opts}
  /* 리포트에 어떤 곱셈이었는지 남겨요 */
  q.text=`${a} × ${b} = ${c} · ${FNAME[form]}`;
  if(again)q.prompt=`<span class="gagain">🔁 아까 그 곱셈</span> `+q.prompt;
  /* 틀리면 몇 문제 뒤에 같은 곱셈을 다른 모양으로 한 번 더 */
  const w0=q.why;q.why=g=>{requeue(q);return w0?w0(g):''};
  return q}
function requeue(p){if(p._rq||p.again)return;p._rq=1;const ps=K.ctx.probs;if(!ps||K.ctx.retry||(ps._rq||0)>=3)return;ps._rq=(ps._rq||0)+1;
  const [a,b]=p.fact;const f=K.pick(['group','array','expr','story','skip'].filter(x=>x!==p.form));const np=mkProb(a,b,f,true);np.again=true;
  ps.splice(Math.min(K.ctx.pi+3,ps.length),0,np)}
function build(facts){let prev='';return spread(facts).map(([a,b])=>{const box=F(a,b).box;let fs=FORMS[Math.min(box,5)].filter(x=>x!==prev);
  if(a===b)fs=fs.filter(x=>x!=='swap');const f=K.pick(fs);prev=f;return mkProb(a,b,f)})}

/* 한 단 놀이: 그 단에서 7개 + 앞에서 배운 단의 약한 곱셈 1~2개 */
function genDan(d){const facts=Array.from({length:9},(_,i)=>[d,i+1]);
  const before=DANS.slice(0,DANS.indexOf(d)).flatMap(x=>Array.from({length:9},(_,i)=>[x,i+1])).filter(([a,b])=>{const f=F(a,b);return f.n>0&&(f.box<MASTER||f.bad||due(f))});
  const rev=wpick(before,Math.min(2,before.length));return build(wpick(facts,8-rev.length).concat(rev))}
/* 섞어서: 해 본 단 전체에서 약한 것 위주로 10개 */
function genMix(){const all=DANS.flatMap(x=>Array.from({length:9},(_,i)=>[x,i+1]));let pool=all.filter(([a,b])=>F(a,b).n>0);if(pool.length<12)pool=all.filter(([a,b])=>b>1);
  return build(wpick(pool,10))}

/* ---------- 번개 도전 ---------- */
function speed(p,G){G.hideTray();const g=st();let score=0,miss=[],q=null,qt=0,run=false,endAt=0,hist=[];
  const all=DANS.flatMap(x=>Array.from({length:8},(_,i)=>[x,i+2]));const seen=all.filter(([a,b])=>F(a,b).n>0);const pool=seen.length>=10?seen:all;
  G.html(`<div class="qline"><span class="tag q">문제</span>1분 동안 몇 개나 맞힐 수 있을까? 내 최고 기록은 <b>${g.best}</b>개!</div>
   <div class="gspd"><div class="gtbar"><i id="tb"></i></div><div class="gsc">⚡ <b id="sc">0</b>개</div><div class="gsq" id="sq">준비됐어?</div><div class="gsbtns" id="sb"></div></div>`);
  const sq=K.$('#sq'),sb=K.$('#sb');
  const next=()=>{let f;for(let t=0;t<20;t++){f=wpick(pool,1)[0];if(!hist.includes(fk(f[0],f[1])))break}hist.push(fk(f[0],f[1]));if(hist.length>4)hist.shift();
    if(Math.random()<.5)f=[f[1],f[0]];q=f;const [a,b]=f;sq.classList.remove('bad');sq.textContent=`${a} × ${b}`;
    sb.innerHTML=optsFor(a,b).map(o=>`<button data-v="${o.v}">${o.v}</button>`).join('');qt=Date.now()};
  sb.addEventListener('click',e=>{const bt=e.target.closest('button');if(!bt||!run||!q)return;K.ac();const [a,b]=q;const sec=(Date.now()-qt)/1000;
    if(+bt.dataset.v===a*b){score++;K.$('#sc').textContent=score;K.sfx.count();upd(a,b,sec<=4?'solo':'hint',sec);next()}
    else{K.sfx.soft();upd(a,b,'retry');miss.push(`${a}×${b}`);sq.classList.add('bad');sq.textContent=`${a} × ${b} = ${a*b}`;q=null;sb.innerHTML='';K.later(()=>{if(run)next()},1300)}});
  const tick=()=>{if(!run)return;const left=endAt-Date.now();K.$('#tb').style.width=Math.max(0,left/600)+'%';if(left<=0)return end();K.later(tick,100)};
  const end=()=>{run=false;sb.innerHTML='';const rec=score>g.best;if(rec)g.best=score;K.save();G.P.picks=miss.slice();G.P.wrong=score>=8?0:1;
    sq.textContent=`⚡ ${score}개!`;
    G.success(`${score}개 맞혔어!${rec?' 새 기록이야! 🎉':''}${miss.length?` 헷갈린 곱셈은 ${uniq(miss).slice(0,4).join(', ')}. 구구단 판에서 다시 볼 수 있어.`:''}`)};
  const start=()=>{if(run)return;run=true;endAt=Date.now()+60000;K.$('#acts').innerHTML='';K.say('시작! 빨리, 하지만 정확하게!');next();tick()};
  G.actions([['⚡ 시작!','green big pulse',start]]);
  G.say('맞힐 때마다 번개가 하나씩! 틀려도 괜찮아, 바로 다음 문제가 나와. 4초 안에 맞힌 곱셈은 실력이 쑥 올라가!')}

/* ---------- 구구단 판 ---------- */
function board(el){const g=st();const tot=DANS.reduce((s,d)=>s+danCount(d),0);
  const cell=(a,b)=>{const f=F(a,b);return `<td class="${f.n?'b'+Math.max(1,f.box):''} ${f.bad?'weak':''}" data-a="${a}" data-b="${b}">${f.n?a*b:'·'}</td>`};
  el.innerHTML=`<div class="sheet" style="display:flex;flex-direction:column;gap:12px">
   <div style="text-align:center;font-family:var(--f-disp);font-size:20px">마스터한 곱셈 <b>${tot}</b> / 72</div>
   <div class="gbadges">${DANS.map(d=>`<span class="${g.badge[d]?'':'off'}">${g.badge[d]?'🏅':'🔒'}<small>${d}단 ${danCount(d)}/9</small></span>`).join('')}</div>
   <div class="gb"><table><tr><th>×</th>${[1,2,3,4,5,6,7,8,9].map(b=>`<th>${b}</th>`).join('')}</tr>
    ${[2,3,4,5,6,7,8,9].map(a=>`<tr><th class="dan" data-d="${a}">🔊${a}단</th>${[1,2,3,4,5,6,7,8,9].map(b=>cell(a,b)).join('')}</tr>`).join('')}</table></div>
   <div class="glegend"><span><i style="background:var(--s-white);box-shadow:inset 0 0 0 2px var(--line)"></i>아직</span><span><i style="background:#FFE9C7"></i>시작</span><span><i style="background:#FFD27A"></i>거의</span><span><i style="background:#8FD873"></i>마스터</span><span><i style="background:#FFC845"></i>완전 정복</span><span><i style="box-shadow:inset 0 0 0 3px var(--red)"></i>최근에 틀림</span></div>
   <p class="muted" style="font-size:14px;margin:0">칸을 누르면 구구 외우는 말을 들려줘요. 한 번에 다 맞히는 것보다, <b>며칠 뒤에 다시 맞혀야</b> 초록색(마스터)이 돼요.</p>
   <button class="btn green big" id="gmix">🔀 헷갈리는 것 연습하기</button></div>`;
  el.querySelectorAll('td[data-a]').forEach(t=>t.onclick=()=>{const a=+t.dataset.a,b=+t.dataset.b;K.sfx.tap(b);K.say(`${a} × ${b} = ${a*b}. ${chant(a,b)}!`)});
  el.querySelectorAll('th.dan').forEach(t=>t.onclick=()=>{const d=+t.dataset.d;K.sfx.pick();K.say(`${d}단! `+Array.from({length:9},(_,i)=>chant(d,i+1)).join(', '))});
  el.querySelector('#gmix').onclick=()=>K.play(MIX);
  const weak=DANS.flatMap(d=>Array.from({length:9},(_,i)=>[d,i+1])).filter(([a,b])=>F(a,b).bad).slice(0,3);
  K.say(tot===72?'구구단 완전 마스터! 정말 대단해!':weak.length?`요즘 헷갈리는 곱셈은 ${weak.map(([a,b])=>a+' × '+b).join(', ')}! 같이 연습해 볼까?`:tot?`벌써 ${tot}개 마스터했어! 초록 칸을 더 늘려 보자.`:'2단부터 시작해 볼까? 칸을 누르면 구구 외우는 말을 들을 수 있어.')}

/* ---------- 등록 ---------- */
const NAME={2:['둘씩 짝짝','🧦'],5:['손가락 다섯씩','🖐️'],3:['셋씩 껑충','☘️'],4:['2단의 두 배','🐶'],6:['5단에 한 묶음 더','🐜'],7:['일주일은 7일','📅'],8:['문어 다리 8개','🐙'],9:['10에서 하나 빼기','⚾']};
const lv=d=>{const l={id:'d'+d,no:`${d}단`,name:NAME[d][0],emoji:NAME[d][1],age:9,gen:()=>genDan(d)};
  Object.defineProperty(l,'desc',{get:()=>st().badge[d]?'🏅 마스터!':`마스터 ${danCount(d)}/9`});return l};
const MIX={id:'mix',no:'복습',name:'섞어서 복습',desc:'헷갈리는 곱셈 콕콕',emoji:'🔀',age:9,gen:genMix};
const skills={};DANS.forEach(d=>skills['d'+d]=d+'단');skills.speed='번개 도전';
K.area('math',{id:'gugu',name:'구구단 마스터',desc:'2단부터 9단까지',emoji:'✖️',color:'#FFE3C2',badge:'NEW',hello:'구구단 마스터 놀이야! 단을 하나씩 정복하고 🏅 배지를 모아 보자!',
  types:{quiz,num:K.TYPES.num,speed},skills,
  tip:{t:'외우기보다 이해하고, 며칠에 걸쳐 굳히기',b:`<p>처음엔 <b>묶음·배열·뛰어 세기</b> 그림으로 "${'3개씩 4묶음'}"의 뜻을 보고, 익숙해지면 식·빈칸·이야기·순서 바꾸기로 바뀌어요. 곱셈마다 실력을 따로 기억해서 <b>헷갈리는 곱셈이 더 자주</b> 나오고, 틀린 곱셈은 몇 문제 뒤에 다른 모양으로 다시 나와요.</p>
   <p>한 번에 몰아서 맞혀도 바로 '마스터'가 되지 않아요. <b>몇 시간~며칠 뒤에 다시 맞혀야</b> 초록색이 돼요. 하루 5분씩 여러 날 하는 게 가장 잘 남아요.</p>
   <p>순서는 2단, 5단 → 3단, 4단 → 6단 → 7·8·9단이 쉬워요. 4단은 2단의 두 배, 6단은 5단에 한 묶음 더, 9단은 10단에서 하나씩 빼기처럼 <b>아는 것에서 모르는 것 만들기</b>를 말해 주세요.</p>
   <div class="say-line">7 × 8이 기억 안 나면, 7 × 7은 알아? 거기에 7을 더하면?</div>`},
  levels:[{id:'board',no:'📋',name:'구구단 판',desc:'내 실력과 배지 보기',emoji:'🏆',free:board}].concat(DANS.map(lv),[MIX,
    {id:'speed',no:'⚡',name:'번개 도전',desc:'1분 동안 몇 개?',emoji:'⚡',age:10,gen:()=>[{type:'speed',skill:'speed',prompt:'번개 도전: 1분 구구단'}]}])});
K.GUGU={st,F,upd,chant,genDan,genMix,MK,mkProb};
})();

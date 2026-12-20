/* 셈콩 3 · 학교에서 배우는 모양과 비교 (초1 수학 '여러 가지 모양', '비교하기' 단원)
   입체 모양(상자·둥근기둥·공), 평면 모양(꼭짓점·변, 본뜬 모양, 자르기), 무게·넓이·담을 수 있는 양 */
'use strict';
(()=>{
const {quiz}=K.TYPES;
K.css(`
.solid-row{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.solid-row .ob{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:46px;line-height:1.1;font-family:var(--f-emoji)}
.solid-row .ob b{font-family:var(--f-disp);font-weight:400;font-size:15px;color:var(--muted)}
.mixpile{display:flex;flex-wrap:wrap;gap:6px 10px;justify-content:center;max-width:330px;margin:0 auto;font-size:40px;line-height:1.15;font-family:var(--f-emoji)}
.mixpile span{cursor:pointer;border-radius:12px;padding:0 2px}.mixpile span.done{opacity:.3;box-shadow:inset 0 0 0 3px var(--green)}
.gridcmp{display:flex;gap:22px;justify-content:center;align-items:flex-end;flex-wrap:wrap}
.gridcmp .g{display:flex;flex-direction:column;align-items:center;gap:6px}
.gridcmp .g b{font-family:var(--f-disp);font-weight:400;font-size:24px}
.gridcmp .cells{display:grid;gap:2px}
.gridcmp .cells i{width:22px;height:22px;border-radius:4px;display:block}
.cups{display:flex;gap:18px;justify-content:center}
.cups .c{display:flex;flex-direction:column;align-items:center;gap:4px}
.cups .c b{font-family:var(--f-disp);font-weight:400;font-size:24px}
`);
const num=n=>({v:n,html:K.numHtml(n)});
const near=(ans,lo,hi,k=5)=>{const pool=[];for(let d=-3;d<=3;d++){const x=ans+d;if(x>=lo&&x<=hi)pool.push(x)}return K.opts(ans,pool,Math.min(k,pool.length)).sort((a,b)=>a-b).map(num)};
const lab=['가','나','다','라'];
const labOpt=x=>({v:x,html:`<span class="ko" style="font-size:30px">${x}</span>`});

/* ---------- 입체 모양 ---------- */
const SOLID={box:'상자 모양',cyl:'둥근기둥 모양',ball:'공 모양'};
const solidSvg=(k,sz=52)=>{let b;
  if(k==='box')b=`<path d="M10 18 L30 8 L50 18 L30 28Z" fill="#FFD37A"/><path d="M10 18 L30 28 L30 52 L10 42Z" fill="#F2A93B"/><path d="M50 18 L30 28 L30 52 L50 42Z" fill="#E08A1E"/>`;
  else if(k==='cyl')b=`<path d="M12 14 V44 A18 7 0 0 0 48 44 V14Z" fill="#6FB3F0"/><ellipse cx="30" cy="14" rx="18" ry="7" fill="#A9D3FA"/><path d="M14 18 V42" stroke="#fff" stroke-width="3" opacity=".5"/>`;
  else b=`<defs><radialGradient id="sg${sz}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#C9F0B8"/><stop offset="1" stop-color="#4CB963"/></radialGradient></defs><circle cx="30" cy="30" r="22" fill="url(#sg${sz})"/>`;
  return `<svg viewBox="0 0 60 60" width="${sz}" height="${sz}" style="display:block;margin:auto">${b}</svg>`};
const solidOpt=k=>({v:k,html:solidSvg(k,40),label:SOLID[k]});
const OBJ={box:[['📦','택배 상자'],['🎲','주사위'],['🧊','얼음'],['📕','두꺼운 책'],['🧃','주스 팩'],['🎁','선물 상자'],['🧱','벽돌'],['🍱','도시락'],['🗄️','서랍장'],['🧈','버터']],
 cyl:[['🥫','통조림'],['🕯️','양초'],['🥁','북'],['🧻','두루마리 휴지'],['🔋','건전지'],['🪵','통나무'],['🛢️','드럼통'],['🎂','둥근 케이크'],['🥛','우유 컵'],['🪙','동전 여러 개 쌓은 것']],
 ball:[['⚽','축구공'],['🏀','농구공'],['🍊','귤'],['🌍','지구본'],['🎱','당구공'],['🔮','구슬'],['🎾','테니스공'],['🫧','비눗방울'],['🧶','털실 뭉치'],['🍈','멜론']]};
const SK=Object.keys(SOLID);
/* 물건 → 무슨 모양? / 모양 → 어느 물건? */
function mkSolidWhich(){if(Math.random()<.5){const k=K.pick(SK),o=K.pick(OBJ[k]);
    return {type:'quiz',skill:'solid1',prompt:`<b>${o[1]}</b>${K.josa(o[1],'은')} 어떤 모양일까요?`,show:`<span class="big">${o[0]}</span>`,frame:[0],ans:[k],opts:SK.map(solidOpt),wide:true,
      hints:['뾰족한 곳이 있는지, 둥근 곳이 있는지 살펴봐.',k==='box'?'평평한 면만 있고 뾰족한 곳이 있어!':k==='cyl'?'위아래는 평평하고 옆은 둥글어.':'어디를 봐도 둥글둥글해.'],
      line:`맞아! ${o[1]}${K.josa(o[1],'은')} ${SOLID[k]}이야.`}}
  const k=K.pick(SK),right=K.pick(OBJ[k]),others=SK.filter(x=>x!==k).map(x=>K.pick(OBJ[x]));const all=K.shuffle([right].concat(others));
  return {type:'quiz',skill:'solid1',prompt:`<span style="display:inline-block;vertical-align:middle">${solidSvg(k,34)}</span> <b>${SOLID[k]}</b>인 물건을 칸에 놓아요`,frame:[0],ans:[right[1]],
    opts:all.map(o=>({v:o[1],html:`<span class="em">${o[0]}</span>`,label:o[1]})),wide:true,
    hints:[`${SOLID[k]}은 ${k==='box'?'뾰족한 곳과 평평한 면이 있어.':k==='cyl'?'평평한 면과 둥근 옆면이 있어.':'평평한 곳 없이 둥글어.'}`,'물건을 손에 들었다고 생각하고 굴려 봐!'],line:`맞아! ${right[1]}${K.josa(right[1],'은')} ${SOLID[k]}!`}}
/* 모양의 성질 */
const PROP=[['어느 쪽으로 굴려도 <b>잘 굴러가는</b> 것','ball'],['<b>평평한 부분이 없는</b> 것','ball'],['<b>쌓기 어려운</b> 것','ball'],
 ['평평한 부분과 <b>둥근 부분이 모두 있는</b> 것','cyl'],['눕히면 굴러가고 <b>세우면 쌓을 수 있는</b> 것','cyl'],
 ['<b>뾰족한 부분</b>이 있는 것','box'],['평평한 부분만 있어서 <b>굴러가지 않는</b> 것','box'],['<b>어느 쪽으로 놓아도 잘 쌓을 수 있는</b> 것','box']];
function mkSolidProp(){const [q,k]=K.pick(PROP);const objs=SK.map(x=>[x,K.pick(OBJ[x])]);const right=objs.find(o=>o[0]===k)[1];
  return {type:'quiz',skill:'solid2',prompt:`${q}${K.josa('것','은')} 무엇일까요?`,show:`<div class="solid-row">${K.shuffle(objs).map(([x,o])=>`<span class="ob">${o[0]}<b>${o[1]}</b></span>`).join('')}</div>`,showSm:true,
    frame:[0],ans:[right[1]],opts:objs.map(([,o])=>({v:o[1],html:`<span class="em">${o[0]}</span>`,label:o[1]})),wide:true,
    hints:['상자 모양, 둥근기둥 모양, 공 모양 중 어느 것인지 먼저 생각해 봐.',k==='ball'?'공은 평평한 곳이 없어서 어디로든 굴러가.':k==='cyl'?'둥근기둥은 눕히면 데굴데굴, 세우면 차곡차곡!':'상자는 평평한 면만 있어서 잘 쌓이고 안 굴러가.'],
    line:`맞아! ${right[1]}${K.josa(right[1],'은')} ${SOLID[k]}이라서 그래.`}}
/* 섞인 물건 중 한 모양 세기 */
function mkSolidCount(){const k=K.pick(SK),n=K.ri(2,5);const list=[];for(let i=0;i<n;i++)list.push(K.pick(OBJ[k])[0]);
  const m=K.ri(4,7);for(let i=0;i<m;i++)list.push(K.pick(OBJ[K.pick(SK.filter(x=>x!==k))])[0]);const all=K.shuffle(list);
  return {type:'quiz',skill:'solid3',sig:'sc:'+k+':'+all.slice().sort().join(''),prompt:`<span style="display:inline-block;vertical-align:middle">${solidSvg(k,30)}</span> <b>${SOLID[k]}</b>은 모두 몇 개일까요?`,
    show:`<div class="mixpile" id="mp">${all.map(e=>`<span>${e}</span>`).join('')}</div>`,frame:[0,'<span class="op">개</span>'],ans:[n],opts:near(n,1,10),nums:true,
    onShow:G=>{const p=K.$('#mp');p&&p.addEventListener('click',e=>{const s=e.target.closest('span');if(s&&!G.P.done){s.classList.toggle('done');K.sfx.pick()}})},
    hints:['찾은 것을 하나씩 <b>눌러서</b> 표시하면서 세어 봐.',`${SOLID[k]} 물건은 ${OBJ[k].slice(0,3).map(o=>o[0]).join(' ')} 같은 거야.`],line:`맞아! ${SOLID[k]}은 ${n}개!`}}

/* ---------- 평면 모양 ---------- */
const POLY={tri:['세모',3],sq:['네모',4],rect:['네모',4],circle:['동그라미',0]};
const SCOL=['#FF8A3D','#4A9FE8','#4CB963','#F2665E','#9B7BE0'];
function polySvg(k,rot,col,sz=120){let s;
  if(k==='tri')s='<polygon points="60,14 106,96 14,96"/>';else if(k==='sq')s='<rect x="22" y="22" width="76" height="76"/>';
  else if(k==='rect')s='<rect x="10" y="32" width="100" height="56"/>';else s='<circle cx="60" cy="60" r="44"/>';
  return `<svg viewBox="0 0 120 120" width="${sz}" height="${sz}" style="display:block;margin:auto"><g transform="rotate(${rot} 60 60)" fill="${col}" stroke="#3D2E28" stroke-width="3" stroke-linejoin="round">${s}</g></svg>`}
function mkCorner(){const k=K.pick(['tri','tri','sq','rect','circle']),ask=K.pick(['꼭짓점','변']),rot=K.pick([0,15,30,45,180,200]),col=K.pick(SCOL);const [nm,c]=POLY[k];
  return {type:'quiz',skill:'corner',sig:`co:${k}:${ask}:${rot}`,prompt:ask==='꼭짓점'?`이 모양에서 <b>뾰족한 곳(꼭짓점)</b>은 몇 개일까요?`:`이 모양에서 <b>곧은 선(변)</b>은 몇 개일까요?`,
    show:polySvg(k,rot,col),frame:[0,'<span class="op">개</span>'],ans:[c],opts:[0,2,3,4,5].map(num),nums:true,
    hints:[ask==='꼭짓점'?'뾰족한 곳을 하나씩 손가락으로 짚으면서 세어 봐.':'곧은 선을 따라 손가락으로 그리면서 세어 봐.',k==='circle'?'동그라미는 뾰족한 곳도 곧은 선도 없어!':`${nm}${k==='tri'?'는 셋':'는 넷'}과 친해!`],
    line:k==='circle'?'맞아! 동그라미는 꼭짓점도 변도 없어!':`맞아! ${nm}의 ${ask}${K.josa(ask,'은')} ${c}개!`}}
const STAMP=[['🥫','통조림','circle'],['🕯️','양초','circle'],['🥁','북','circle'],['🧻','두루마리 휴지','circle'],['🎂','둥근 케이크','circle'],['🪙','동전','circle'],['🥛','컵','circle'],
 ['🎲','주사위','sq'],['🧊','네모 얼음','sq'],['📦','상자','sq'],['📕','책','sq'],['🧃','주스 팩','sq'],['🧱','벽돌','sq'],
 ['🍙','삼각김밥','tri'],['🧀','치즈 조각','tri'],['🍰','케이크 한 조각','tri'],['🔺','세모 블록','tri']];
const plOpt=k=>({v:k,html:polySvg(k,0,'#FFC845',40),label:POLY[k][0]});
function mkStamp(){const [e,nm,k]=K.pick(STAMP);
  return {type:'quiz',skill:'stamp',prompt:`<b>${nm}</b>${K.josa(nm,'을')} 종이 위에 놓고 바닥을 따라 그리면 어떤 모양이 나올까요?`,show:`<span class="big">${e}</span>`,frame:[0],ans:[k],opts:['tri','sq','circle'].map(plOpt),wide:true,
    hints:['물건의 <b>바닥</b>(닿는 면)만 생각해 봐.',k==='circle'?'바닥이 둥글어!':k==='sq'?'바닥에 뾰족한 곳이 4개야.':'바닥에 뾰족한 곳이 3개야.'],line:`맞아! ${nm} 바닥을 따라 그리면 ${POLY[k][0]}!`}}
/* 점선을 따라 자르기 */
const CUT=[['d1','세모 2개','<line x1="14" y1="14" x2="106" y2="106"/>'],['d2','세모 4개','<line x1="14" y1="14" x2="106" y2="106"/><line x1="106" y1="14" x2="14" y2="106"/>'],
 ['v1','네모 2개','<line x1="60" y1="10" x2="60" y2="110"/>'],['h1','네모 2개','<line x1="10" y1="60" x2="110" y2="60"/>'],['x1','네모 4개','<line x1="60" y1="10" x2="60" y2="110"/><line x1="10" y1="60" x2="110" y2="60"/>'],
 ['v2','네모 3개','<line x1="44" y1="10" x2="44" y2="110"/><line x1="76" y1="10" x2="76" y2="110"/>']];
const CUTOPT=['세모 2개','세모 4개','네모 2개','네모 3개','네모 4개','세모 3개'];
function mkCut(){const [id,a,lines]=K.pick(CUT),col=K.pick(SCOL);
  const svg=`<svg viewBox="0 0 120 120" width="140" height="140" style="display:block;margin:auto"><rect x="14" y="14" width="92" height="92" fill="${col}" stroke="#3D2E28" stroke-width="3"/><g stroke="#3D2E28" stroke-width="3" stroke-dasharray="6 5">${lines}</g><text x="108" y="12" font-size="16">✂️</text></svg>`;
  const opts=K.shuffle([a].concat(K.pickN(CUTOPT.filter(x=>x!==a),3)));
  return {type:'quiz',skill:'cut',sig:'cut:'+id,prompt:'네모 종이를 <b>점선을 따라</b> 자르면 어떤 모양이 몇 개 생길까요?',show:svg,frame:[0],ans:[a],opts:opts.map(x=>({v:x,html:`<span class="ko" style="font-size:20px">${x}</span>`})),wide:true,
    hints:['점선으로 나뉜 조각을 하나씩 손가락으로 짚어 봐.','조각 하나의 뾰족한 곳을 세어 봐. 3개면 세모, 4개면 네모!'],line:`맞아! ${a}가 생겨!`}}

/* ---------- 비교하기: 무게, 넓이, 담을 수 있는 양 ---------- */
const HEAVY=[['🪶','깃털'],['🍃','나뭇잎'],['🎈','풍선'],['📄','종이 한 장'],['✏️','연필'],['🍓','딸기'],['🍎','사과'],['📕','책'],['🍉','수박'],['🐕','강아지'],['🧒','어린이'],['🐄','소'],['🚗','자동차'],['🐘','코끼리'],['🚌','버스']];
function mkHeavy(){const three=Math.random()<.35;let idx;
  for(;;){idx=K.pickN(HEAVY.map((_,i)=>i),three?3:2).sort((a,b)=>a-b);if(idx.every((x,i)=>!i||x-idx[i-1]>=3))break}
  const heavy=Math.random()<.5,it=idx.map(i=>HEAVY[i]),a=heavy?it[it.length-1]:it[0],word=three?(heavy?'가장 무거운':'가장 가벼운'):(heavy?'더 무거운':'더 가벼운');
  return {type:'quiz',skill:'heavy',prompt:`<b>${word}</b> 것을 칸에 놓아요`,show:`<div class="solid-row">${K.shuffle(it).map(o=>`<span class="ob">${o[0]}<b>${o[1]}</b></span>`).join('')}</div>`,showSm:true,
    frame:[0],ans:[a[1]],opts:K.shuffle(it).map(o=>({v:o[1],html:`<span class="em">${o[0]}</span>`,label:o[1]})),wide:true,
    hints:['두 손에 하나씩 들었다고 생각해 봐. 어느 손이 더 힘들까?','시소에 앉히면 어느 쪽이 내려갈까?'],line:`맞아! ${a[1]}${K.josa(a[1],'이')} ${word} 거야.`}}
function cellsHtml(w,h,col){return `<div class="cells" style="grid-template-columns:repeat(${w},22px)">${`<i style="background:${col}"></i>`.repeat(w*h)}</div>`}
function mkWide(){let a,b;for(;;){a=[K.ri(2,5),K.ri(2,4)];b=[K.ri(2,5),K.ri(2,4)];if(a[0]*a[1]!==b[0]*b[1])break}
  const A=a[0]*a[1],B=b[0]*b[1],kind=K.pick(['wide','narrow','diff']);const big=A>B?'가':'나',small=A>B?'나':'가';
  const show=`<div class="gridcmp"><div class="g">${cellsHtml(a[0],a[1],'#FF9DB5')}<b>가</b></div><div class="g">${cellsHtml(b[0],b[1],'#7EC8E3')}<b>나</b></div></div>`;
  if(kind==='diff')return {type:'quiz',skill:'wide',sig:`wd:${a}:${b}`,prompt:'작은 네모 칸으로 넓이를 비교해요. 넓은 쪽이 <b>몇 칸 더</b> 넓을까요?',show,frame:[0,'<span class="op">칸 더 넓어요</span>'],ans:[Math.abs(A-B)],opts:near(Math.abs(A-B),1,15),nums:true,
    hints:['가와 나의 칸을 각각 세어 봐.',`가는 ${A}칸, 나는 ${B}칸이야. 차이는?`],line:`맞아! ${Math.max(A,B)}칸과 ${Math.min(A,B)}칸, ${Math.abs(A-B)}칸 더 넓어!`};
  const ans=kind==='wide'?big:small;
  return {type:'quiz',skill:'wide',sig:`w:${kind}:${a}:${b}`,prompt:`어느 쪽이 더 <b>${kind==='wide'?'넓을까요':'좁을까요'}</b>?`,show,frame:[0],ans:[ans],opts:['가','나'].map(labOpt),
    hints:['모양이 달라도 <b>칸 수</b>로 비교하면 돼.',`칸을 세어 봐. 가는 ${A}칸, 나는 ${B}칸!`],line:`맞아! ${ans}${K.josa(ans,'가')} 더 ${kind==='wide'?'넓어':'좁아'}. (가 ${A}칸, 나 ${B}칸)`}}
const HOLD=[['🥄','숟가락'],['🥚','달걀 껍데기'],['☕','컵'],['🫖','주전자'],['🪣','양동이'],['🛁','욕조'],['🏊','수영장']];
const cupSvg=(lv,col='#6FB3F0')=>`<svg viewBox="0 0 50 70" width="56" height="78"><path d="M6 6 L10 64 H40 L44 6" fill="#fff" stroke="#3D2E28" stroke-width="3"/><path d="M${6+4*(1-lv)} ${64-58*lv} L10 62 H40 L${44-4*(1-lv)} ${64-58*lv}Z" fill="${col}" opacity=".85"/></svg>`;
function mkHold(){if(Math.random()<.5){/* 같은 컵, 물 높이 비교 */const lv=K.pickN([.2,.35,.5,.65,.8],3),most=Math.random()<.6;const t=most?Math.max(...lv):Math.min(...lv),a=lab[lv.indexOf(t)];
    return {type:'quiz',skill:'hold',sig:'cup:'+most+':'+lv.join(','),prompt:`똑같은 컵이에요. 물이 <b>${most?'가장 많이':'가장 적게'}</b> 들어 있는 컵은?`,show:`<div class="cups">${lv.map((l,i)=>`<div class="c">${cupSvg(l)}<b>${lab[i]}</b></div>`).join('')}</div>`,
      frame:[0],ans:[a],opts:lab.slice(0,3).map(labOpt),hints:['컵 크기가 같으니까 <b>물 높이</b>만 보면 돼.','물이 가장 '+(most?'높이':'낮게')+' 올라간 컵을 찾아.'],line:`맞아! ${a} 컵에 물이 ${most?'가장 많아':'가장 적어'}!`}}
  let i,j;for(;;){[i,j]=K.pickN(HOLD.map((_,k)=>k),2).sort((x,y)=>x-y);if(j-i>=2)break}const more=Math.random()<.5,a=more?HOLD[j]:HOLD[i],it=[HOLD[i],HOLD[j]];
  return {type:'quiz',skill:'hold',prompt:`물을 <b>${more?'더 많이':'더 적게'}</b> 담을 수 있는 것은?`,show:`<div class="solid-row">${K.shuffle(it).map(o=>`<span class="ob">${o[0]}<b>${o[1]}</b></span>`).join('')}</div>`,showSm:true,
    frame:[0],ans:[a[1]],opts:K.shuffle(it).map(o=>({v:o[1],html:`<span class="em">${o[0]}</span>`,label:o[1]})),wide:true,
    hints:['그릇이 클수록 물이 많이 들어가.','물을 가득 부으면 어느 쪽이 먼저 넘칠까?'],line:`맞아! ${a[1]}${K.josa(a[1],'이')} 물을 ${more?'더 많이':'더 적게'} 담아.`}}

const S=(n,fn)=>()=>K.makeSet(n,fn);
/* 한 묶음 안에서 쉬운 것 → 어려운 것 차례로 */
const mixed=(n,fns)=>()=>K.makeSet(n,i=>fns[Math.min(fns.length-1,Math.floor(i*fns.length/n))]());
K.area('math',{id:'solid',name:'여러 가지 모양',desc:'상자·둥근기둥·공 모양',emoji:'📦',color:'#FFF1B8',hello:'주변 물건은 어떤 모양일까? 굴려 보고 쌓아 보자!',types:{quiz},
  skills:{solid1:'입체 모양 알기',solid2:'모양의 성질',solid3:'모양 찾아 세기',corner:'꼭짓점과 변',stamp:'본뜬 모양',cut:'잘라서 생기는 모양'},
  tip:{t:'직접 굴리고 쌓기',b:`<p>초등 1학년 '여러 가지 모양' 단원이에요. 집에 있는 상자, 휴지심, 공을 <b>직접 굴리고 쌓아</b> 보게 해 주세요.</p><div class="say-line">이건 왜 안 굴러갈까? 뾰족한 데가 있어서!</div><p>본뜬 모양은 컵이나 상자 바닥을 종이에 대고 연필로 따라 그려 보면 금방 이해해요.</p>`},
  levels:[{id:'v1',name:'무슨 모양일까',desc:'상자·둥근기둥·공',emoji:'📦',age:6,gen:S(6,mkSolidWhich)},
   {id:'v2',name:'굴러갈까 쌓일까',desc:'모양의 성질',emoji:'⚽',age:7,gen:S(6,mkSolidProp)},
   {id:'v3',name:'같은 모양 세기',desc:'섞인 물건에서 찾기',emoji:'🧻',age:7,gen:S(6,mkSolidCount)},
   {id:'v4',name:'꼭짓점과 변',desc:'뾰족한 곳, 곧은 선',emoji:'🔺',age:7,gen:S(6,mkCorner)},
   {id:'v5',name:'본뜨고 자르기',desc:'바닥 모양, 점선 자르기',emoji:'✂️',age:8,gen:mixed(6,[mkStamp,mkCut])},
   {id:'v6',name:'모양 종합 문제',desc:'단원 마무리',emoji:'🏅',age:8,gen:mixed(8,[mkSolidWhich,mkSolidProp,mkCorner,mkStamp,mkCut,mkSolidCount])}]});
K.area('math',{id:'compare',name:'비교하기',desc:'무게, 넓이, 담을 수 있는 양',emoji:'⚖️',color:'#E3F0FF',hello:'어느 쪽이 더 무겁고, 더 넓고, 더 많이 담을까?',types:{quiz},
  skills:{heavy:'무게 비교',wide:'넓이 비교',hold:'담을 수 있는 양'},
  tip:{t:'말로 비교하기',b:`<p>초등 1학년 '비교하기' 단원이에요. "더 무겁다/더 가볍다", "더 넓다/더 좁다", "더 많다/더 적다"처럼 <b>비교하는 말</b>을 정확히 쓰게 해 주세요.</p><div class="say-line">가는 나보다 더 넓어. 나는 가보다 더 좁아.</div>`},
  levels:[{id:'w1',name:'무게 비교',desc:'더 무거운 것, 가벼운 것',emoji:'🐘',age:6,gen:S(6,mkHeavy)},
   {id:'w2',name:'넓이 비교',desc:'칸을 세어 비교해요',emoji:'🟪',age:7,gen:S(6,mkWide)},
   {id:'w3',name:'담을 수 있는 양',desc:'물이 더 많이 들어가는 것',emoji:'🪣',age:7,gen:S(6,mkHold)},
   {id:'w4',name:'비교 종합 문제',desc:'단원 마무리',emoji:'🏅',age:8,gen:mixed(6,[mkHeavy,mkHold,mkWide])}]});
})();

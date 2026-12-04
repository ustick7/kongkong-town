/* 셈콩 3 · 초1~3 수준: 큰 수(자릿값), 두·세 자리 덧셈과 뺄셈, □ 구하기와 세 수 계산, 이야기 문제, 나눗셈·분수, 길이(m·cm)
   모든 문제는 숫자를 새로 뽑아 만들고, 아이가 자주 하는 실수(받아올림 잊기, 거꾸로 빼기)를 보기에 섞어요. */
'use strict';
(()=>{
const {quiz}=K.TYPES;
K.css(`
.vcalc{display:inline-grid;column-gap:12px;row-gap:2px;font-family:var(--f-disp);font-size:36px;line-height:1.1;background:var(--s-cream);border-radius:16px;padding:8px 18px;color:var(--ink)}
.vcalc span{text-align:center;min-width:22px}
.vcalc .ln{border-top:3px solid var(--ink);margin-top:2px}
.eq{font-family:var(--f-disp);font-size:28px;color:var(--ink);white-space:nowrap}
.frac{display:inline-flex;flex-direction:column;align-items:center;line-height:1;font-family:var(--f-disp);font-size:26px;color:var(--ink);vertical-align:middle}
.frac i{display:block;width:100%;min-width:22px;height:3px;background:currentColor;margin:3px 0;border-radius:2px}
.cmpbox .frac{font-size:24px}
.fbar{display:flex;width:min(280px,90%);height:46px;border:3px solid var(--ink);border-radius:8px;overflow:hidden;margin:0 auto}
.fbar i{flex:1;border-right:2px solid var(--ink)}.fbar i:last-child{border-right:0}.fbar i.on{background:#FFB347}
.share{display:flex;flex-direction:column;gap:6px;align-items:center}
.share .who{font-size:34px;letter-spacing:6px}
.share .its{display:flex;flex-wrap:wrap;gap:2px;justify-content:center;max-width:320px;font-size:26px;font-family:var(--f-emoji)}
`);
const num=n=>({v:n,html:K.numHtml(n)});
/* 숫자 보기: 정답 + 헷갈리는 후보 중 3개 */
/* 칸이 두 개일 때: 정답 두 개는 꼭 넣고 헷갈리는 수 2개 */
const opts2=(x,y,cands)=>{const pool=[...new Set(cands.filter(v=>Number.isInteger(v)&&v>=0&&v!==x&&v!==y))];return [x,y].concat(K.pickN(pool,3)).sort((a,b)=>a-b).map(num)};
const optsN=(ans,cands,k=4)=>{const pool=[...new Set(cands.filter(x=>Number.isInteger(x)&&x>=0&&x!==ans))];return K.opts(ans,pool,Math.min(k,pool.length+1)).sort((a,b)=>a-b).map(num)};
const nb=n=>`<span class="nbox">${n}</span>`,eq=t=>`<span class="eq">${t}</span>`;
const digits=n=>String(n).split('').map(Number);
/* 세로셈 */
const vcalc=(a,b,op)=>{const A=String(a),B=String(b),w=Math.max(A.length,B.length);
  const row=(lead,s)=>`<span>${lead}</span>`+Array.from({length:w},(_,i)=>i<w-s.length?'<span></span>':`<span>${s[i-(w-s.length)]}</span>`).join('');
  return `<div class="vcalc" style="grid-template-columns:repeat(${w+1},auto)">${row('',A)}${row(op,B)}<span class="ln" style="grid-column:1/-1"></span></div>`};
/* 자리마다 따로 계산(받아올림·받아내림을 잊었을 때 나오는 답) */
const noCarry=(a,b)=>{let r=0,p=1;while(a||b){r+=((a%10+b%10)%10)*p;a=Math.floor(a/10);b=Math.floor(b/10);p*=10}return r};
const flipSub=(a,b)=>{let r=0,p=1;while(a||b){r+=Math.abs(a%10-b%10)*p;a=Math.floor(a/10);b=Math.floor(b/10);p*=10}return r};
const carries=(a,b)=>{let c=0,n=0;while(a||b){const s=a%10+b%10+c;c=s>=10?1:0;n+=c;a=Math.floor(a/10);b=Math.floor(b/10)}return n};
const borrows=(a,b)=>{let c=0,n=0;while(a){const d=a%10-c-b%10;c=d<0?1:0;n+=c;a=Math.floor(a/10);b=Math.floor(b/10)}return n};

/* ---------- 덧셈: 1 받아올림 없는 두 자리 / 2 받아올림 있는 두 자리 / 3 세 자리 ---------- */
function mkAdd2(t){let a,b;
  if(t===1)do{a=K.ri(11,78);b=K.ri(t===1&&Math.random()<.3?2:11,88)}while(carries(a,b)||a+b>=100);
  else if(t===2)do{a=K.ri(15,79);b=K.ri(Math.random()<.3?3:12,69)}while(carries(a,b)!==1||a+b>=100);
  else do{a=K.ri(105,689);b=K.ri(Math.random()<.3?15:108,389)}while(a+b>=1000||!carries(a,b));
  const s=a+b,nc=noCarry(a,b);
  return {type:'quiz',skill:['add2a','add2b','add3'][t-1],prompt:'덧셈을 해요',show:vcalc(a,b,'+'),frame:[eq(`${a} + ${b} =`),0],wide:true,ans:[s],nums:true,
    opts:optsN(s,[s-10,s+10,s-1,s+1,nc,t===3?s-100:s+11,t===3?s+100:s-11]),
    hints:t===1?['<b>일의 자리</b>끼리 먼저 더하고, 그다음 <b>십의 자리</b>끼리 더해 봐.',`${a%10} + ${b%10} 은? 그다음 ${Math.floor(a/10)%10} + ${Math.floor(b/10)%10} 은?`]
      :['일의 자리부터 더해. 합이 <b>10이 넘으면</b> 10을 윗자리로 올려 보내(받아올림). 윗자리 위에 작은 1을 써 두면 안 잊어!',`일의 자리: ${a%10} + ${b%10} = ${a%10+b%10}. ${a%10+b%10>=10?'10이 넘었으니 일의 자리에는 '+(a%10+b%10-10)+'을 쓰고 1을 올려.':''}`],
    line:`맞아! ${a} 더하기 ${b}는 ${s}!`,why:g=>g[0]===nc&&nc!==s?'아깝다! <b>받아올림한 1</b>을 윗자리에 더하는 걸 잊었나 봐.':g[0]===s-10||g[0]===s-100?'받아올린 1을 더했는지 다시 봐!':''}}

/* ---------- 뺄셈: 1 받아내림 없는 두 자리 / 2 받아내림 있는 두 자리 / 3 세 자리 ---------- */
function mkSub2(t){let a,b;
  if(t===1)do{a=K.ri(25,99);b=K.ri(Math.random()<.3?2:11,a-5)}while(borrows(a,b));
  else if(t===2)do{a=K.ri(31,98);b=K.ri(Math.random()<.3?4:12,a-3)}while(borrows(a,b)!==1);
  else do{a=K.ri(301,987);b=K.ri(Math.random()<.3?18:105,a-20)}while(!borrows(a,b));
  const r=a-b,fl=flipSub(a,b);
  return {type:'quiz',skill:['sub2a','sub2b','sub3'][t-1],prompt:'뺄셈을 해요',show:vcalc(a,b,'−'),frame:[eq(`${a} − ${b} =`),0],wide:true,ans:[r],nums:true,
    opts:optsN(r,[r-10,r+10,r-1,r+1,fl,a+b<1000?a+b:r+20,t===3?r+100:r-11]),
    hints:t===1?['<b>일의 자리</b>끼리 먼저 빼고, 그다음 <b>십의 자리</b>끼리 빼 봐.',`${a%10} − ${b%10} 은? 그다음 ${Math.floor(a/10)%10} − ${Math.floor(b/10)%10} 은?`]
      :['일의 자리에서 뺄 수 없으면(위가 더 작으면) 윗자리에서 <b>10을 빌려 와</b>(받아내림). 빌려 준 자리는 1 작아져!',`일의 자리 ${a%10}에서 ${b%10}을 뺄 수 있어? ${a%10<b%10?`없으면 10을 빌려 와서 ${a%10+10} − ${b%10}!`:''}`],
    line:`맞아! ${a} 빼기 ${b}는 ${r}!`,why:g=>g[0]===fl&&fl!==r?'앗, 위아래를 바꿔서 <b>큰 숫자에서 작은 숫자</b>를 뺐구나! 위가 작으면 10을 빌려 와야 해.':g[0]===a+b?'더하기를 했어! 빼기 기호(−)를 봐.':g[0]===r+10||g[0]===r+100?'빌려 준 윗자리를 1 작게 했는지 봐!':''}}

/* ---------- □ 구하기와 세 수 계산 ---------- */
function mkBox(t){
  if(t===3){/* 세 수 계산: 앞에서부터 차례로 */let a,b,c,r,ops;
    do{a=K.ri(12,60);b=K.ri(5,39);c=K.ri(4,29);ops=K.pick([['+','−'],['−','+'],['+','+'],['−','−']]);
      const m1=ops[0]==='+'?a+b:a-b;r=ops[1]==='+'?m1+c:m1-c}while(r<0||r>=100||(ops[0]==='−'&&a-b<0));
    const m1=ops[0]==='+'?a+b:a-b,wrong=ops[0]==='−'&&ops[1]==='+'?a-(b+c):null;
    return {type:'quiz',skill:'three',prompt:'세 수를 계산해요. <b>앞에서부터</b> 차례로!',frame:[eq(`${a} ${ops[0]} ${b} ${ops[1]} ${c} =`),0],wide:true,ans:[r],nums:true,
      opts:optsN(r,[r+1,r-1,r+10,r-10,wrong!=null&&wrong>=0?wrong:r+2,m1]),
      hints:[`먼저 ${a} ${ops[0]} ${b} 를 계산해서 적어 둬.`,`${a} ${ops[0]} ${b} = ${m1}. 이제 ${m1} ${ops[1]} ${c} 를 해 봐!`],line:`맞아! ${a} ${ops[0]} ${b} = ${m1}, ${m1} ${ops[1]} ${c} = ${r}!`,
      why:g=>g[0]===m1?'반만 계산했어! 마지막 수까지 계산해 봐.':g[0]===wrong?'뒤의 두 수를 먼저 계산했구나. 세 수 계산은 <b>앞에서부터</b>야.':''}}
  const big=t===2;const kind=K.pick(big?['a+?','?+b','a-?','?-b']:['a+?','?+b','a-?']);let a,b,c,x;
  if(kind==='a+?'||kind==='?+b'){a=big?K.ri(14,68):K.ri(3,12);x=big?K.ri(11,31):K.ri(2,9);c=a+x}
  else if(kind==='a-?'){a=big?K.ri(40,95):K.ri(10,18);x=big?K.ri(11,a-12):K.ri(2,9);c=a-x}
  else{b=K.ri(12,45);x=K.ri(b+8,95);c=x-b}
  const box='<span class="eq" style="color:var(--orange-d)">□</span>';let parts,line,hint2;
  if(kind==='a+?'){parts=[eq(`${a} +`),0,eq(`= ${c}`)];line=`${a} + ${x} = ${c}`;hint2=`${c} − ${a} 를 계산해 봐.`}
  else if(kind==='?+b'){parts=[0,eq(`+ ${a} = ${c}`)];line=`${x} + ${a} = ${c}`;hint2=`${c} − ${a} 를 계산해 봐.`}
  else if(kind==='a-?'){parts=[eq(`${a} −`),0,eq(`= ${c}`)];line=`${a} − ${x} = ${c}`;hint2=`${a} − ${c} 를 계산해 봐.`}
  else{parts=[0,eq(`− ${b} = ${c}`)];line=`${x} − ${b} = ${c}`;hint2=`□에서 ${b}를 뺐더니 ${c}이 남았으면, □는 ${c} + ${b}야.`}
  const opp=kind==='?-b'?c-b:kind==='a-?'?a+c:a+c;
  return {type:'quiz',skill:big?'box2':'box1',prompt:`${box}에 알맞은 수를 놓아요`,frame:parts,wide:true,ans:[x],nums:true,
    opts:optsN(x,[x+1,x-1,x+10,x-10,opp,x+2]),
    hints:['덧셈과 뺄셈은 서로 <b>거꾸로</b>야. 거꾸로 계산하면 □를 찾을 수 있어.',hint2],line:`맞아! ${line}. 넣어서 확인해도 딱 맞지?`,
    why:g=>g[0]===opp?'식에 있는 두 수를 그냥 계산했구나. □를 넣고 식이 맞는지 확인해 봐!':''}}

/* ---------- 큰 수와 자릿값 ---------- */
const PV=['일','십','백','천'];
function mkPlace(t){
  if(t===1){if(Math.random()<.5){const a=K.ri(2,9),b=K.ri(0,9),n=a*10+b;
      return {type:'quiz',skill:'pv2',prompt:`10이 <b>${a}개</b>, 1이 <b>${b}개</b>인 수는?`,show:`<span style="font-size:28px">${'🔟'.repeat(a)}${b?' '+'🟡'.repeat(b):''}</span>`,showSm:true,frame:[0],ans:[n],nums:true,
        opts:optsN(n,[b*10+a,a+b,n+10,n-10,n+1]),hints:['10이 몇 개인지가 <b>십의 자리</b>, 1이 몇 개인지가 <b>일의 자리</b>야.',`10이 ${a}개면 ${a*10}. 거기에 ${b}을(를) 더하면?`],line:`맞아! 10이 ${a}개면 ${a*10}, 1이 ${b}개 더 있으니 ${n}!`,
        why:g=>g[0]===b*10+a?'자리를 바꿨어! 10이 몇 개인지가 앞자리야.':''}}
    const n=K.ri(21,98);const d=Math.floor(n/10);
    return {type:'quiz',skill:'pv2',prompt:`<b>${n}</b>에서 숫자 <b>${d}</b>는 얼마를 나타낼까요?`,frame:[0],ans:[d*10],nums:true,opts:optsN(d*10,[d,d*100,n,n%10]),
      hints:[`${d}는 <b>십의 자리</b>에 있어.`,`십의 자리 숫자 ${d}는 10이 ${d}개라는 뜻이야.`],line:`맞아! ${n}의 ${d}는 ${d*10}을 나타내!`}}
  const D=t===2?3:4;const n=K.ri(10**(D-1),10**D-1);const ds=digits(n);
  const v=K.pick(['make','value','cmp','skip']);
  if(v==='make'){const ps=ds.map((x,i)=>`${10**(D-1-i)}이 <b>${x}개</b>`).join(', ');
    const sw=Number(ds.slice().reverse().join(''));const zero=ds.includes(0);
    return {type:'quiz',skill:'pv'+D,prompt:`${ps}인 수는?`,frame:[0],wide:true,ans:[n],nums:true,opts:optsN(n,[sw,n+10**(D-1),n-10**(D-2),n+10**(D-2),Number(ds.filter(x=>x).join(''))]),
      hints:['가장 큰 자리부터 차례로 숫자를 써 봐.',zero?'0개인 자리에는 <b>0</b>을 꼭 써야 해!':'각 자리에 몇 개인지만 차례로 쓰면 돼.'],line:`맞아! ${n}!`,
      why:g=>zero&&g[0]===Number(ds.filter(x=>x).join(''))?'0개인 자리에 <b>0</b>을 써야 자리가 맞아!':''}}
  if(v==='value'){let i;do{i=K.ri(0,D-2)}while(!ds[i]);const val=ds[i]*10**(D-1-i);
    return {type:'quiz',skill:'pv'+D,prompt:`<b>${n}</b>에서 ${PV[D-1-i]}의 자리 숫자 <b>${ds[i]}</b>는 얼마를 나타낼까요?`,frame:[0],wide:true,ans:[val],nums:true,opts:optsN(val,[ds[i],val*10,val/10,n]),
      hints:[`오른쪽 끝이 일의 자리, 그다음이 십, 백, 천의 자리야.`,`${PV[D-1-i]}의 자리 숫자 ${ds[i]}는 ${10**(D-1-i)}이 ${ds[i]}개라는 뜻이야.`],line:`맞아! ${ds[i]}는 ${val}을 나타내!`}}
  if(v==='cmp'){let m;do{const e=digits(n);const j=K.ri(1,D-1);e[j]=K.ri(0,9);m=Number(e.join(''))}while(m===n||String(m).length!==D);
    const big2=Math.max(n,m),sm=Math.min(n,m);
    return {type:'quiz',skill:'cmp'+D,prompt:'둘 중에 <b>더 큰 수</b>를 칸에 놓아요',show:`${nb(n)} ${nb(m)}`,frame:[0],wide:true,ans:[big2],nums:true,opts:K.shuffle([num(n),num(m)]),
      hints:['<b>가장 높은 자리</b>부터 차례로 비교해 봐.','같은 자리 숫자가 같으면 바로 아래 자리를 비교해.'],line:`맞아! ${big2}이(가) ${sm}보다 커!`}}
  const step=D===3?K.pick([10,100]):K.pick([100,1000]);const back=Math.random()<.35;const lo=10**(D-1),hi=10**D-1;const st=back?K.ri(lo+4*step,hi):K.ri(lo,hi-4*step);
  const seq=Array.from({length:5},(_,i)=>st+(back?-1:1)*i*step).filter(x=>x>0);const h=K.ri(1,seq.length-2),ans=seq[h];
  return {type:'quiz',skill:'skip'+D,prompt:`${step}씩 ${back?'<b>거꾸로</b> ':''}뛰어 세어요. 빈칸에 들어갈 수는?`,frame:seq.map((x,i)=>i===h?0:`<span class="eq" style="font-size:${D===4?17:20}px">${x}</span>`),tight:true,ans:[ans],nums:true,
    opts:optsN(ans,[ans+step/10,ans-step/10,ans+step,ans-step,ans+1]),hints:[`${step}씩 ${back?'작아지면':'커지면'} ${PV[String(step).length-1]}의 자리 숫자만 하나씩 바뀌어.`,`빈칸 앞의 수 ${seq[h-1]}에서 ${step} ${back?'작은':'큰'} 수!`],line:'맞아! 뛰어 세기 성공!'}}

/* ---------- 이야기 문제 (두 자리, 두 단계) ---------- */
const ST1=[['줄넘기를 어제 {a}번, 오늘 {b}번 했어요. 모두 몇 번 했을까요?','번','+'],['도서관에 동화책이 {a}권, 과학책이 {b}권 있어요. 책은 모두 몇 권일까요?','권','+'],
 ['운동장에 1학년이 {a}명, 2학년이 {b}명 있어요. 모두 몇 명일까요?','명','+'],['구슬을 {a}개 가지고 있었는데 형이 {b}개를 더 주었어요. 구슬은 모두 몇 개일까요?','개','+'],
 ['색종이 {a}장 중에서 {b}장을 썼어요. 남은 색종이는 몇 장일까요?','장','−'],['딸기가 {a}개 있었는데 가족이 {b}개를 먹었어요. 남은 딸기는 몇 개일까요?','개','−'],
 ['버스에 {a}명이 타고 있었는데 {b}명이 내렸어요. 버스에 남은 사람은 몇 명일까요?','명','−'],['스티커 {a}장 중에서 친구에게 {b}장을 주었어요. 남은 스티커는 몇 장일까요?','장','−'],
 ['과수원에서 사과를 {a}개 땄고 배를 {b}개 땄어요. 모두 몇 개 땄을까요?','개','+'],['종이학을 {a}마리 접었는데 {b}마리를 동생에게 주었어요. 남은 종이학은 몇 마리일까요?','마리','−']];
const ST2=[['우리 반은 {a}명이고 그중 남학생이 {b}명이에요. 여학생은 몇 명일까요?','명','a-b'],['형은 딱지가 {a}개, 나는 {b}개 있어요. 형이 몇 개 더 많을까요?','개','a-b'],
 ['어떤 수에 {b}를 더했더니 {a}가 되었어요. 어떤 수는 얼마일까요?','','a-b'],['어떤 수에서 {b}를 뺐더니 {a}가 되었어요. 어떤 수는 얼마일까요?','','a+b'],
 ['빨간 풍선은 {a}개이고, 파란 풍선은 빨간 풍선보다 {b}개 적어요. 파란 풍선은 몇 개일까요?','개','a-b'],['나는 {a}쪽을 읽었고, 언니는 나보다 {b}쪽 더 읽었어요. 언니는 몇 쪽 읽었을까요?','쪽','a+b'],
 ['줄넘기를 언니는 {a}번, 나는 {b}번 했어요. 언니가 몇 번 더 많이 했을까요?','번','a-b']];
const ST3=[['버스에 {a}명이 타고 있었어요. 정류장에서 {b}명이 내리고 {c}명이 탔어요. 지금 버스에는 몇 명일까요?','명','a-b+c'],
 ['사탕 {a}개가 있었어요. 동생에게 {b}개를 주고, 엄마께 {c}개를 받았어요. 사탕은 몇 개가 되었을까요?','개','a-b+c'],
 ['저금통에 {a}원이 있었어요. 할머니께 {c}원을 받고, {b}원짜리 공책을 샀어요. 남은 돈은 얼마일까요?','원','a+c-b'],
 ['연필이 {a}자루 있었어요. {c}자루를 더 사고, 친구들에게 {b}자루를 나눠 주었어요. 남은 연필은 몇 자루일까요?','자루','a+c-b'],
 ['닭장에 달걀이 {a}개 있었어요. 아침에 {b}개를 꺼내 먹고, 오후에 닭이 {c}개를 더 낳았어요. 달걀은 몇 개일까요?','개','a-b+c'],
 ['주차장에 차가 {a}대 있었어요. {b}대가 나가고 또 {c}대가 나갔어요. 남은 차는 몇 대일까요?','대','a-b-c']];
const fillS=(s,o)=>s.replace(/\{(\w)\}/g,(m,k)=>`<b>${o[k]}</b>`);
function mkStory2(t){let tpl,a,b,c,ans,expr;
  if(t===1){tpl=K.pick(ST1);do{a=K.ri(14,68);b=K.ri(11,45)}while(tpl[2]==='+'?a+b>=100:b>=a-3);ans=tpl[2]==='+'?a+b:a-b;expr=`${a} ${tpl[2]} ${b}`}
  else if(t===2){tpl=K.pick(ST2);do{a=K.ri(20,90);b=K.ri(6,a-8)}while(tpl[2]==='a+b'&&a+b>=100);ans=tpl[2]==='a+b'?a+b:a-b;expr=tpl[2]==='a+b'?`${a} + ${b}`:`${a} − ${b}`}
  else{tpl=K.pick(ST3);do{a=K.ri(20,60);b=K.ri(5,a-5);c=K.ri(5,30);ans=tpl[2]==='a-b+c'?a-b+c:tpl[2]==='a+c-b'?a+c-b:a-b-c}while(ans<1||ans>=100);
    if(/원/.test(tpl[1])){a*=100;b*=100;c*=100;ans*=100}expr=tpl[2].replace(/a/,a).replace(/b/,b).replace(/c/,c).replace(/-/g,' − ').replace(/\+/g,' + ')}
  const o={a,b,c};const txt=fillS(tpl[0],o);const u=tpl[1];
  const wrongs=t===1?[tpl[2]==='+'?Math.abs(a-b):a+b]:t===2?[tpl[2]==='a+b'?a-b:a+b]:[a+b+c,Math.abs(a-b-c),a-b];
  return {type:'quiz',skill:['story2','story2b','story3'][t-1],prompt:'이야기를 읽고 답을 구해요',show:`<div class="story">${txt}</div>`,showSm:true,
    frame:[0,u?`<span class="op">${u}</span>`:''].filter(Boolean),wide:true,ans:[ans],nums:true,listen:{text:txt.replace(/<[^>]+>/g,''),lang:'ko-KR',rate:.9},
    opts:optsN(ans,wrongs.concat([ans+10,ans-10,ans+1,ans-1].map(x=>u==='원'?ans+(x-ans)*100:x))),
    hints:t===3?['일이 일어난 <b>순서대로</b> 하나씩 계산해 봐. 늘었으면 더하기, 줄었으면 빼기!',`식으로 쓰면 ${expr} 이야.`]
      :['"모두", "더"는 더하기, "남은", "적어요", "차이"는 빼기야. 어떤 말이 있는지 찾아 봐.',`식으로 쓰면 ${expr} 이야.`],
    line:`맞아! ${expr} = ${ans}${u}!`,why:g=>wrongs.includes(g[0])?'계산은 했는데 더하기·빼기를 바꿨나 봐. 이야기를 다시 들어 볼까?':''}}

/* ---------- 나눗셈과 분수 (초3) ---------- */
const SE=['🍪','🍬','🍓','🧸','⚽','🍙','🎈','🖍️'];
function mkShare(kind){const p=K.ri(2,kind==='div'?9:5),q=K.ri(2,kind==='div'?9:6),tot=p*q,e=K.pick(SE);
  if(kind==='share')return {type:'quiz',skill:'share',prompt:`${e} <b>${tot}개</b>를 <b>${p}명</b>이 똑같이 나눠 가지면, 한 명이 몇 개씩 가질까요?`,
    show:`<div class="share"><div class="who">${'🙂'.repeat(p)}</div><div class="its">${e.repeat(tot)}</div></div>`,showSm:true,frame:[0,'<span class="op">개씩</span>'],ans:[q],nums:true,
    opts:optsN(q,[p,q+1,q-1,tot-p,q+2]),hints:[`한 명에게 하나씩 차례로 나눠 줘 봐. ${p}명에게 한 바퀴 돌면 ${p}개가 줄어.`,`${p} × □ = ${tot}, □는 몇일까?`],line:`맞아! ${tot} ÷ ${p} = ${q}, 한 명이 ${q}개씩!`,
    why:g=>g[0]===p?'사람 수를 골랐구나! 한 명이 <b>몇 개씩</b> 갖는지 물어봤어.':''};
  if(kind==='group')return {type:'quiz',skill:'groupdiv',prompt:`${e} <b>${tot}개</b>를 <b>${q}개씩</b> 봉지에 담으면 몇 봉지가 될까요?`,show:`<div class="share"><div class="its">${e.repeat(tot)}</div></div>`,showSm:true,
    frame:[0,'<span class="op">봉지</span>'],ans:[p],nums:true,opts:optsN(p,[q,p+1,p-1,tot-q,p+2]),hints:[`${q}개씩 손가락으로 묶어 가며 세어 봐.`,`${q}씩 뛰어 세서 ${tot}이 될 때까지 몇 번 뛰는지 세어 봐.`],
    line:`맞아! ${tot} ÷ ${q} = ${p}, ${p}봉지!`};
  return {type:'quiz',skill:'diveq',prompt:'나눗셈을 해요',frame:[eq(`${tot} ÷ ${p} =`),0],ans:[q],nums:true,opts:optsN(q,[p,q+1,q-1,tot-p,q+2]),
    hints:[`나눗셈은 곱셈을 거꾸로 하는 거야. ${p} × □ = ${tot}`,`${p}단을 외워 봐: ${p}, ${p*2}, ${p*3}… ${tot}은 몇 번째?`],line:`맞아! ${p} × ${q} = ${tot}이니까 ${tot} ÷ ${p} = ${q}!`}}
const fr=(k,n)=>`<span class="frac"><span>${k}</span><i></i><span>${n}</span></span>`;
const frOpt=(k,n)=>({v:`${k}/${n}`,html:fr(k,n)});
const fbar=(k,n)=>`<div class="fbar">${Array.from({length:n},(_,i)=>`<i class="${i<k?'on':''}"></i>`).join('')}</div>`;
function mkFrac(kind){
  if(kind==='read'){const n=K.ri(2,8),k=K.ri(1,n-1);const c=[[k,n],[n,k],[n-k,n],[k,n+1],[k+1,n]].filter(([a,b])=>a>0&&b>0);const seen=new Set(),opts=[];
    c.forEach(([a,b])=>{const v=a+'/'+b;if(!seen.has(v)){seen.add(v);opts.push(frOpt(a,b))}});
    return {type:'quiz',skill:'fracread',prompt:'색칠한 부분은 전체의 얼마일까요?',show:fbar(k,n),frame:[0],ans:[`${k}/${n}`],opts:K.shuffle(opts.slice(0,4)),
      hints:[`전체를 <b>똑같이 몇 칸</b>으로 나눴는지 세어 봐. 그게 아래 숫자(분모)야.`,`색칠한 칸이 몇 개인지가 위 숫자(분자)야.`],line:`맞아! ${n}칸 중에 ${k}칸, ${n}분의 ${k}!`,
      why:g=>g[0]===`${n}/${k}`?'위아래가 바뀌었어! 전체 칸 수가 <b>아래</b>야.':g[0]===`${n-k}/${n}`?'색칠 안 한 부분을 셌구나!':''}}
  const SIGN=[{v:'>',html:'<span class="ko" style="font-size:36px">&gt;</span>'},{v:'<',html:'<span class="ko" style="font-size:36px">&lt;</span>'},{v:'=',html:'<span class="ko" style="font-size:36px">=</span>'}];
  let a,b,c,d;if(Math.random()<.5){a=1;c=1;b=K.ri(2,9);do{d=K.ri(2,9)}while(d===b)}else{b=d=K.ri(3,9);a=K.ri(1,b-1);do{c=K.ri(1,b-1)}while(c===a)}
  const s=a/b>c/d?'>':'<';const unit=a===1&&c===1;
  return {type:'quiz',skill:'fraccmp',prompt:'두 분수의 크기를 비교해서 &gt;, &lt; 중 알맞은 것을 놓아요',show:`${fbar(a,b)}${fbar(c,d)}`,frame:[`<span class="cmpbox">${fr(a,b)}</span>`,0,`<span class="cmpbox">${fr(c,d)}</span>`],ans:[s],opts:SIGN,
    hints:unit?['피자를 <b>많은 사람</b>이 나눠 먹을수록 한 조각은 어떻게 될까?','위의 막대 그림에서 색칠한 길이를 비교해 봐.']:['아래 숫자(전체 칸 수)가 같으면, 색칠한 칸이 많은 쪽이 커.','위의 막대 그림에서 색칠한 길이를 비교해 봐.'],
    line:`맞아! ${b}분의 ${a} ${s==='>'?'&gt;':'&lt;'} ${d}분의 ${c}`,why:g=>unit&&g[0]!==s?'아래 숫자가 크면 더 잘게 나눈 거라 한 조각은 <b>작아져</b>!':''}}

/* ---------- 길이: m와 cm ---------- */
const UNITS=[['✏️','연필의 길이',15,'cm'],['📏','30cm 자의 길이',30,'cm'],['💅','엄지손톱의 길이',1,'cm'],['🚌','버스의 길이',10,'m'],['🧒','2학년 친구의 키',125,'cm'],['🏫','교실 긴 쪽의 길이',9,'m'],
 ['🏃','운동장 한 바퀴',200,'m'],['📱','휴대폰의 길이',15,'cm'],['🐜','개미의 길이',5,'mm'],['🛏️','침대의 길이',2,'m'],['📚','공책 짧은 쪽의 길이',18,'cm'],['🐳','고래의 길이',20,'m'],['🪙','동전 두께',2,'mm']];
const uOpt=u=>({v:u,html:`<span class="ko" style="font-size:28px">${u}</span>`});
function mkLen(kind){
  if(kind==='conv'){const m=K.ri(1,4);let c;do{c=K.ri(1,95)}while(c===m);const tot=m*100+c;
    if(Math.random()<.5)return {type:'quiz',skill:'mcm',prompt:`<b>${m}m ${c}cm</b>는 몇 cm일까요?`,frame:[eq(`${m}m ${c}cm =`),0,eq('cm')],wide:true,ans:[tot],nums:true,opts:optsN(tot,[m+c,m*10+c,tot+100,tot-100,m*1000+c]),
      hints:['<b>1m = 100cm</b>야.',`${m}m는 ${m*100}cm. 거기에 ${c}cm를 더해!`],line:`맞아! ${m}m ${c}cm = ${tot}cm!`,why:g=>g[0]===m+c||g[0]===m*10+c?'1m는 <b>100cm</b>야. 10cm가 아니야!':''};
    return {type:'quiz',skill:'mcm',prompt:`<b>${tot}cm</b>는 몇 m 몇 cm일까요?`,frame:[eq(`${tot}cm =`),0,eq('m'),1,eq('cm')],ans:[m,c],nums:true,opts:opts2(m,c,[m+1,m+2,c+10,c-10,c+1,Math.floor(tot/10)]),
      hints:['100cm가 1m야. 100cm 묶음이 몇 개인지 세어 봐.',`${tot}에서 백의 자리 ${m}이 m, 나머지 ${c}가 cm야.`],line:`맞아! ${tot}cm = ${m}m ${c}cm!`}}
  if(kind==='calc'){const add=Math.random()<.55;let m1,c1,m2,c2;
    do{m1=K.ri(1,5);c1=K.ri(10,80);m2=K.ri(1,4);c2=K.ri(10,80)}while(add?c1+c2>=100:(m1<=m2||c1<c2));
    const rm=add?m1+m2:m1-m2,rc=add?c1+c2:c1-c2;if(rm===rc)return mkLen('calc');
    return {type:'quiz',skill:'lencalc',prompt:`길이를 ${add?'더해요':'빼요'}`,frame:[eq(`${m1}m ${c1}cm ${add?'+':'−'} ${m2}m ${c2}cm =`),0,eq('m'),1,eq('cm')],wrapf:true,ans:[rm,rc],nums:true,
      opts:opts2(rm,rc,[rm+1,rm-1,rc+10,rc-10,rc+1]),hints:['<b>m는 m끼리, cm는 cm끼리</b> 계산해.',`cm끼리: ${c1} ${add?'+':'−'} ${c2} = ${rc}`],line:`맞아! ${rm}m ${rc}cm!`}}
  const u=K.pick(UNITS);const us=['mm','cm','m'];
  return {type:'quiz',skill:'unitpick',prompt:`<b>${u[1]}</b>는 약 ${u[2]} 무엇일까요?`,show:`<span class="big">${u[0]}</span>`,frame:[eq(`약 ${u[2]}`),0],ans:[u[3]],opts:us.map(uOpt),
    hints:['1cm는 손톱 너비쯤, 1m는 두 팔을 벌린 만큼쯤이야. mm는 1cm를 10칸으로 나눈 아주 작은 길이야.',`${u[2]}cm와 ${u[2]}m를 머릿속에 그려 봐. 어느 쪽이 ${u[1]}와 비슷해?`],line:`맞아! ${u[1]}는 약 ${u[2]}${u[3]}!`}}

const S=(n,fn)=>()=>K.makeSet(n,fn);
K.area('math',{id:'add2',name:'큰 수 덧셈',desc:'두 자리, 세 자리 더하기',emoji:'➕',color:'#E3F6E0',hello:'일의 자리부터 차례로 더해 볼까?',types:{quiz},
  skills:{add2a:'두 자리 덧셈',add2b:'받아올림 있는 덧셈',add3:'세 자리 덧셈'},
  tip:{t:'받아올림',b:`<p>일의 자리 합이 10을 넘으면 10을 윗자리로 올려요. 처음엔 윗자리 위에 <b>작은 1</b>을 써 두게 하면 실수가 줄어요. 받아올림을 잊은 답을 고르면 콩이가 알려 줘요.</p><div class="say-line">일의 자리끼리 더하면 몇이야? 10이 넘었니?</div>`},
  levels:[{id:'a1',name:'두 자리 덧셈',desc:'23 + 45',emoji:'🌱',age:8,gen:S(6,()=>mkAdd2(1))},{id:'a2',name:'받아올림 덧셈',desc:'38 + 47',emoji:'🌿',age:9,gen:S(6,()=>mkAdd2(2))},
   {id:'a3',name:'세 자리 덧셈',desc:'345 + 278',emoji:'🌳',age:10,gen:S(6,()=>mkAdd2(3))}]});
K.area('math',{id:'sub2',name:'큰 수 뺄셈',desc:'두 자리, 세 자리 빼기',emoji:'➖',color:'#FFE6E6',hello:'일의 자리에서 뺄 수 없으면 빌려 와!',types:{quiz},
  skills:{sub2a:'두 자리 뺄셈',sub2b:'받아내림 있는 뺄셈',sub3:'세 자리 뺄셈'},
  tip:{t:'받아내림',b:`<p>아이들이 제일 많이 하는 실수는 52 − 27에서 일의 자리를 <b>7 − 2</b>로 거꾸로 빼는 거예요. 이 답을 고르면 콩이가 짚어 줘요.</p><div class="say-line">위에 있는 2에서 7을 뺄 수 있어? 없으면 어떻게 하지?</div>`},
  levels:[{id:'b1',name:'두 자리 뺄셈',desc:'68 − 25',emoji:'🍪',age:8,gen:S(6,()=>mkSub2(1))},{id:'b2',name:'받아내림 뺄셈',desc:'52 − 27',emoji:'🍩',age:9,gen:S(6,()=>mkSub2(2))},
   {id:'b3',name:'세 자리 뺄셈',desc:'503 − 178',emoji:'🎂',age:10,gen:S(6,()=>mkSub2(3))}]});
K.area('math',{id:'box',name:'□ 구하기',desc:'모르는 수와 세 수 계산',emoji:'🔲',color:'#F0E6FF',hello:'□ 안에 숨은 수를 찾아볼까?',types:{quiz},
  skills:{box1:'□ 구하기 (20까지)',box2:'□ 구하기 (100까지)',three:'세 수 계산'},
  tip:{t:'거꾸로 계산하기',b:`<p>□가 있는 식은 덧셈과 뺄셈의 관계를 이용해요. 답을 찾으면 □에 넣어서 식이 맞는지 <b>확인</b>하는 습관을 들여 주세요.</p><div class="say-line">□에 그 수를 넣으면 식이 맞니?</div>`},
  levels:[{id:'x1',name:'□ 찾기',desc:'7 + □ = 15',emoji:'🔎',age:8,gen:S(6,()=>mkBox(1))},{id:'x2',name:'큰 수 □ 찾기',desc:'27 + □ = 45',emoji:'🕵️',age:9,gen:S(6,()=>mkBox(2))},
   {id:'x3',name:'세 수 계산',desc:'25 + 16 − 9',emoji:'🧮',age:9,gen:S(6,()=>mkBox(3))}]});
K.area('math',{id:'place',name:'큰 수',desc:'자릿값, 비교, 뛰어 세기',emoji:'🏢',color:'#DCEEFF',hello:'수는 자리마다 뜻이 달라! 알아볼까?',types:{quiz},
  skills:{pv2:'두 자리 자릿값',pv3:'세 자리 수',cmp3:'세 자리 수 비교',skip3:'10씩·100씩 뛰어 세기',pv4:'네 자리 수',cmp4:'네 자리 수 비교',skip4:'100씩·1000씩 뛰어 세기'},
  tip:{t:'자릿값',b:`<p>같은 숫자라도 <b>어느 자리에 있느냐</b>에 따라 나타내는 값이 달라요. 307처럼 0이 있는 수를 특히 헷갈려해요.</p><div class="say-line">이 3은 무엇이 3개라는 뜻이야?</div>`},
  levels:[{id:'p1',name:'몇십몇',desc:'10이 몇 개, 1이 몇 개',emoji:'🔟',age:8,gen:S(6,()=>mkPlace(1))},{id:'p2',name:'세 자리 수',desc:'백, 십, 일',emoji:'💯',age:9,gen:S(6,()=>mkPlace(2))},
   {id:'p3',name:'네 자리 수',desc:'천, 백, 십, 일',emoji:'🏙️',age:9,gen:S(6,()=>mkPlace(3))}]});
K.area('math',{id:'story2',name:'이야기 문제 2',desc:'큰 수, 두 번 계산',emoji:'📚',color:'#FFF1B8',hello:'이야기를 잘 읽고 식을 세워 볼까?',types:{quiz},
  skills:{story2:'두 자리 이야기 문제',story2b:'비교·어떤 수 이야기',story3:'두 번 계산하는 이야기'},
  tip:{t:'식 세우기',b:`<p>답만 구하지 말고 <b>식을 먼저 말해 보게</b> 해 주세요. 두 단계 문제는 일어난 순서대로 하나씩 계산하면 돼요.</p><div class="say-line">처음에 몇 개였어? 그다음에 늘었어, 줄었어?</div>`},
  levels:[{id:'t1',name:'큰 수 이야기',desc:'두 자리 더하기·빼기',emoji:'📖',age:9,gen:S(6,()=>mkStory2(1))},{id:'t2',name:'비교하기·어떤 수',desc:'몇 개 더 많을까, 어떤 수',emoji:'⚖️',age:9,gen:S(6,()=>mkStory2(2))},
   {id:'t3',name:'두 번 계산',desc:'내리고 또 타고',emoji:'🚌',age:10,gen:S(6,()=>mkStory2(3))}]});
K.area('math',{id:'divfrac',name:'나눗셈·분수',desc:'똑같이 나누기',emoji:'🍕',color:'#FFE6F0',hello:'똑같이 나누면 몇 개씩일까?',types:{quiz},
  skills:{share:'똑같이 나누기',groupdiv:'몇 묶음인지',diveq:'나눗셈식',fracread:'분수 읽기',fraccmp:'분수 크기 비교'},
  tip:{t:'똑같이 나누기',b:`<p>나눗셈은 <b>똑같이 나누기</b>예요. 과자를 하나씩 돌아가며 나눠 주는 놀이부터 해 보세요. 분수는 '전체를 똑같이 몇으로 나눈 것 중 몇'이라고 말해 주세요.</p><div class="say-line">똑같이 몇 칸으로 나눴어? 그중에 몇 칸을 색칠했어?</div>`},
  levels:[{id:'v1',name:'똑같이 나누기',desc:'한 명이 몇 개씩?',emoji:'🍪',age:9,gen:S(6,()=>mkShare('share'))},{id:'v2',name:'몇 묶음',desc:'3개씩 담으면?',emoji:'🛍️',age:10,gen:S(6,()=>mkShare('group'))},
   {id:'v3',name:'나눗셈식',desc:'24 ÷ 4',emoji:'➗',age:10,gen:S(6,()=>mkShare('div'))},{id:'v4',name:'분수 알기',desc:'전체의 얼마?',emoji:'🍫',age:10,gen:S(6,()=>mkFrac('read'))},
   {id:'v5',name:'분수 크기 비교',desc:'어느 쪽이 클까?',emoji:'🍕',age:10,gen:S(6,()=>mkFrac('cmp'))}]});
K.area('math',{id:'len2',name:'m와 cm',desc:'길이의 단위',emoji:'📐',color:'#E3F0FF',hello:'1m는 몇 cm일까? 길이 단위를 알아보자!',types:{quiz},
  skills:{unitpick:'알맞은 단위',mcm:'m와 cm 바꾸기',lencalc:'길이 더하기·빼기'},
  tip:{t:'몸으로 재기',b:`<p>1cm는 손톱 너비, 1m는 두 팔을 벌린 길이쯤이에요. 집에서 줄자로 물건을 직접 재 보면 단위 감각이 생겨요.</p>`},
  levels:[{id:'u1',name:'알맞은 단위',desc:'cm? m?',emoji:'📏',age:9,gen:S(6,()=>mkLen('unit'))},{id:'u2',name:'m와 cm 바꾸기',desc:'1m 30cm = 130cm',emoji:'🔁',age:9,gen:S(6,()=>mkLen('conv'))},
   {id:'u3',name:'길이 계산',desc:'m는 m끼리, cm는 cm끼리',emoji:'➕',age:9,gen:S(6,()=>mkLen('calc'))}]});
})();

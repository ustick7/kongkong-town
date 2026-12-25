/* 셈콩 · 수와 셈
   단계 2가 초2 기준이에요: 사탕 24개 중 9개를 먹고 5개를 더 받으면? / □ + 17 = 32 */
'use strict';
(()=>{
const {ri,pick,pickN,shuffle,josa}=K;
const NM=['민지','준우','서연','지호','하은','도윤','수아','예준','유나','시우','지아','건우'];
const two=()=>pickN(NM,2);const kid=n=>K.kidName(n);
const TH=[['사탕','개'],['구슬','개'],['딱지','장'],['스티커','장'],['쿠키','개'],['색종이','장'],['밤','개'],['젤리','개'],['풍선','개'],['블록','개'],['조개껍데기','개'],['초콜릿','개']];
const b=n=>`<b>${n}</b>`;
const R=(p,ans,o)=>Object.assign({prompt:p,ans:[].concat(ans)},o);
/* 세로셈 */
const vert=(x,op,y)=>`<span class="vert"><span></span><span>${x}</span><span>${op}</span><span>${y}</span><span class="ln"></span><span></span><span>{{0}}</span></span>`;

/* ---------- 덧셈과 뺄셈 ---------- */
const carry=(x,y)=>x%10+y%10>=10,borrow=(x,y)=>x%10<y%10;
function pairAdd(st){let x,y;do{[x,y]=st===1?[ri(15,79),ri(4,9)]:st===2?[ri(15,69),ri(13,59)]:st===3?[ri(36,89),ri(27,89)]:[ri(125,680),ri(48,289)]}while(!carry(x,y)||(st===2&&x+y>99)||(st===3&&x+y<100));return [x,y]}
function pairSub(st){let x,y;do{[x,y]=st===1?[ri(21,85),ri(3,9)]:st===2?[ri(31,95),ri(13,78)]:st===3?[ri(101,160),ri(18,89)]:[ri(210,820),ri(56,389)]}while(!borrow(x,y)||x-y<(st===1?10:6));return [x,y]}
function add2(st){const plus=Math.random()<.5,[x,y]=plus?pairAdd(st):pairSub(st),a=plus?x+y:x-y,op=plus?'+':'−';
  const o=Math.random()<.5?{layout:vert(x,op,y)}:{frame:[`${x}`,op,`${y}`,'=',0]};
  return R(plus?'덧셈을 해요':'뺄셈을 해요',a,Object.assign({q:`${x} ${op} ${y}`,sig:`${x}${op}${y}`,hints:plus?['일의 자리부터! 10이 넘으면 십의 자리로 <b>1을 올려</b> 줘.',`일의 자리는 ${x%10} + ${y%10}부터 해 봐.`]:['일의 자리끼리 못 빼면 십의 자리에서 <b>10을 빌려</b> 와.',`${x%10}에서 ${y%10}${josa(sino(y%10),'을')} 못 빼니까 ${10+x%10}에서 빼 봐.`],line:`맞아! ${x} ${op} ${y} = ${a}!`,
    why:g=>plus&&g[0]===a-10?'받아올린 1을 빠뜨렸어!':!plus&&g[0]===a+10?'십의 자리에서 1을 빌려준 걸 잊었어!':''},o))}
function blank(st){const hi=[0,18,50,95,95][st],lo=[0,8,22,45,45][st];const T=ri(lo,hi),x=ri(Math.max(2,Math.floor(T*.25)),Math.max(3,Math.floor(T*.75))),y=T-x;
  if(st===4&&Math.random()<.5){const n=ri(30,60),d=ri(6,25);return R(`어떤 수에서 ${b(d)}${josa(sino(d),'을')} 빼야 하는데 잘못해서 더했더니 ${b(n+d)}${josa(sino(n+d),'이')} 됐어요. 바르게 계산하면 얼마일까요?`,n-d,{hints:['먼저 <b>어떤 수</b>를 찾아야 해.',`어떤 수 + ${d} = ${n+d}`],line:`맞아! 어떤 수는 ${n}, 바르게 빼면 ${n-d}!`})}
  if(st>=3&&Math.random()<.5){const c=ri(12,40),d=ri(12,40),e=ri(8,c+d-5);return R('양쪽이 같아지게 빈칸을 채워요',c+d-e,{frame:[0,'+',`${e}`,'=',`${c}`,'+',`${d}`],hints:['계산할 수 있는 쪽부터 먼저 해 봐.',`오른쪽은 ${c+d}야. ${e}에 얼마를 더해야 할까?`],line:`맞아! 양쪽 다 ${c+d}!`})}
  const k=ri(0,2);const f=[[0,'+',`${y}`,'=',`${T}`],[`${T}`,'−',0,'=',`${y}`],[0,'−',`${x}`,'=',`${y}`]][k];const a=[x,x,T][k];
  return R('빈칸에 알맞은 수를 써요',a,{frame:f,sig:f.join(''),hints:[k===2?'빼기 전의 수는 남은 수보다 <b>커</b>. 거꾸로 생각해 봐!':'전체에서 아는 수를 빼면 모르는 수가 나와.',k===2?`${y}에 ${x}${josa(sino(x),'을')} 다시 더하면?`:`${T}에서 ${T-a}${josa(sino(T-a),'을')} 빼 봐.`],
    line:`맞아! 빈칸은 ${a}!`,why:g=>k<2&&g[0]===T+(T-a)?'더했구나! 전체는 '+T+'인데 너무 커졌어.':''})}
function sino(n){const D=['영','일','이','삼','사','오','육','칠','팔','구'];if(n<10)return D[n];const u=n%10;if(u)return D[u];return n%100?'십':n%1000?'백':'천'}
function three(st){const m=[0,1,2,4,4][st];let x,y,z,ops,r;for(;;){x=ri(8*m+4,14*m+8);y=ri(3,6*m+4);z=ri(3,6*m+4);ops=pick([['−','+'],['+','−'],['−','−'],['+','+']]);r=ops[0]==='+'?x+y:x-y;const mid=r;r=ops[1]==='+'?r+z:r-z;if(mid>2&&r>2&&r<(st<3?70:130)&&y!==z)break}
  if(st===4)return R('빈칸에 알맞은 수를 써요',z,{frame:[`${x}`,ops[0],`${y}`,ops[1],0,'=',`${r}`],hints:['앞의 두 수부터 계산해 봐.',`${x} ${ops[0]} ${y} = ${ops[0]==='+'?x+y:x-y}`],line:`맞아! ${z}!`});
  return R('차례대로 계산해요',r,{frame:[`${x}`,ops[0],`${y}`,ops[1],`${z}`,'=',0],hints:['<b>앞에서부터</b> 두 수씩 차례로 계산해.',`먼저 ${x} ${ops[0]} ${y}부터!`],line:`맞아! ${r}!`})}
function digits(st){const plus=Math.random()<.5;const [x,y]=plus?pairAdd(Math.min(3,Math.max(2,st))):pairSub(st<3?2:3);const r=plus?x+y:x-y;const rows=[x,y,r].map(n=>[...String(n)]);const spots=[];rows.forEach((d,i)=>d.forEach((c,j)=>spots.push([i,j])));
  const op=plus?'+':'−';const hide=st<=1?1:st<=3?2:3;let ch;
  /* 답이 하나뿐인지 모두 넣어 보며 확인해요 */
  const sols=ch=>{let n=0;for(let c=0;c<10**ch.length;c++){const d=String(c).padStart(ch.length,'0');const t=rows.map(r=>r.slice());ch.forEach(([i,j],k)=>t[i][j]=d[k]);if(t.some(r=>r[0]==='0'))continue;const [X,Y,Z]=t.map(r=>+r.join(''));if((plus?X+Y:X-Y)===Z&&++n>1)break}return n};
  for(let t=0;t<60;t++){ch=pickN(spots,hide).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(new Set(ch.map(c=>rows[c[0]].length-c[1])).size>=Math.min(2,hide)&&sols(ch)===1)break;ch=null}
  if(!ch)return digits(st);const at=(i,j)=>ch.findIndex(c=>c[0]===i&&c[1]===j);
  const row=i=>`<span class="dig">${rows[i].map((c,j)=>at(i,j)>=0?`{{${at(i,j)}}}`:`<span>${c}</span>`).join('')}</span>`;
  return R('벌레가 숫자를 먹었어요 🐛 빈칸에 알맞은 숫자를 써요',ch.map(([i,j])=>+rows[i][j]),{one:true,noread:true,layout:`<span class="vert"><span></span>${row(0)}<span>${op}</span>${row(1)}<span class="ln"></span><span></span>${row(2)}</span>`,sig:`${x}${op}${y}${ch}`,text:`벌레 먹은 셈 ${x} ${op} ${y} = ${r}`,
    hints:['<b>일의 자리</b>부터 살펴봐. 받아올림이나 받아내림이 있을까?','숫자를 하나 넣어 보고 맞는지 계산해 봐.'],line:`맞아! ${x} ${op} ${y} = ${r}!`})}

/* ---------- 이야기 문제 ---------- */
const sc=(st,a,z)=>ri(Math.round(a*[0,.6,1,1.8,2.4][st]),Math.round(z*[0,.6,1,1.8,2.4][st]));
function story2(st){const [t,u]=pick(TH),[A]=two(),x=sc(st,5,12),y0=sc(st,4,11),y=y0===x?y0+2:y0,n=Math.max(sc(st,18,38),x+y+ri(3,9));const U=n=>`${b(n)}${u}`;const jt=josa(t,'을');
  const T=[()=>[`${kid(A)}는 ${t} ${U(n)} 중에서 ${U(x)}${josa(u,'을')} 동생에게 주고 ${U(y)}${josa(u,'을')} 새로 샀어요. 지금 ${t}${josa(t,'은')} 몇 ${u}일까요?`,n-x+y,['주면 줄어들고, 사면 늘어나!',`먼저 ${n} − ${x}부터 해 봐.`]],
   ()=>[`버스에 ${b(n)}명이 타고 있었어요. 이번 정류장에서 ${b(x)}명이 내리고 ${b(y)}명이 탔어요. 버스에는 지금 몇 명이 있을까요?`,n-x+y,['내리면 줄고, 타면 늘어.',`먼저 ${n} − ${x}!`],'명'],
   ()=>[`${t}${josa(t,'이')} ${U(n)} 있었어요. 어제 ${U(x)}, 오늘 ${U(y)}${josa(u,'을')} 썼어요. 남은 ${t}${josa(t,'은')} 몇 ${u}일까요?`,n-x-y,['두 번 줄어들어.',`어제와 오늘 쓴 것을 먼저 더해도 돼: ${x} + ${y}`]],
   ()=>[`상자에 ${t}${josa(t,'이')} ${U(x+8)}, 바구니에 ${U(y+9)} 있어요. 그중 ${U(7)}${josa(u,'을')} 꺼냈어요. 남은 것은 모두 몇 ${u}일까요?`,x+8+y+9-7,['먼저 모두 모으면 몇일까?','모은 다음 꺼낸 수를 빼면 돼.']],
   ()=>[`놀이터에 아이가 ${b(x+6)}명 있었어요. ${b(y+3)}명이 더 오고, 잠시 뒤 ${b(5)}명이 집에 갔어요. 지금 몇 명일까요?`,x+6+y+3-5,['더 오면 늘고, 가면 줄어.',`먼저 ${x+6} + ${y+3}!`],'명'],
   ()=>[`${kid(A)}는 책을 어제 ${b(x+7)}쪽, 오늘 ${b(y+8)}쪽 읽었어요. 책이 모두 ${b(x+y+15+n)}쪽이면 몇 쪽이 남았을까요?`,n,['읽은 쪽수를 먼저 모아 봐.','전체에서 읽은 쪽수를 빼면 남은 쪽수야.'],'쪽']];
  const q=pick(T)();return R(q[0],q[1],{unit:q[3]||u,hints:q[2],line:`맞아! 답은 ${q[1]}${q[3]||u}!`})}
function storyBack(st){const [t,u]=pick(TH),[A,B]=two(),n=sc(st,9,24),x=sc(st,6,16),y=sc(st,4,9);const T=[
   ()=>[`${kid(A)}가 ${t} ${b(x)}${u}${josa(u,'을')} 친구에게 주었더니 ${b(n)}${u}${josa(u,'이')} 남았어요. 처음에 있던 ${t}${josa(t,'은')} 몇 ${u}일까요?`,n+x,['거꾸로 생각해 봐! 준 것을 다시 돌려받으면?',`${n}${josa(sino(n),'와')} ${x}${josa(sino(x),'을')} 모아 봐.`]],
   ()=>[`${kid(A)}가 ${t} ${b(n)}${u}${josa(u,'을')} 가지고 있었는데, 몇 ${u}${josa(u,'을')} 더 받아서 ${b(n+x)}${u}${josa(u,'이')} 됐어요. 받은 ${t}${josa(t,'은')} 몇 ${u}일까요?`,x,['늘어난 만큼 받은 거야.',`${n+x}에서 ${n}${josa(sino(n),'을')} 빼 봐.`]],
   ()=>[`바구니에 ${t} ${b(n+x)}${u}${josa(u,'이')} 있었어요. 몇 ${u}${josa(u,'을')} 꺼냈더니 ${b(n)}${u}${josa(u,'이')} 남았어요. 꺼낸 ${t}${josa(t,'은')} 몇 ${u}일까요?`,x,['전체에서 남은 것을 빼면 꺼낸 거야.',`${n+x} − ${n}`]]];
  if(st>=3)T.push(()=>[`버스에 ${b(n+x)}명이 타고 있었어요. ${b(x)}명이 내리고 몇 명이 새로 탔더니 ${b(n+y)}명이 됐어요. 새로 탄 사람은 몇 명일까요?`,y,['먼저 내린 다음 몇 명인지 구해 봐.',`내린 뒤에는 ${n}명이었어.`],'명'],
    ()=>[`${kid(A)}가 구슬 ${b(y)}개를 잃어버리고 ${b(x)}개를 새로 샀더니 ${b(n+x)}개가 됐어요. 처음에는 몇 개였을까요?`,n+y,['맨 끝에서부터 거꾸로! 산 것을 빼고, 잃어버린 것을 더해.',`새로 사기 전에는 ${n}개였어.`],'개']);
  const q=pick(st>=3?T.slice(-3):T)();return R(q[0],q[1],{unit:q[3]||u,hints:q[2],line:`맞아! 답은 ${q[1]}${q[3]||u}!`})}
function storyCmp(st){const [t,u]=pick(TH),[A,B]=two(),n=sc(st,12,28),d=sc(st,4,9);const T=[
   ()=>[`${kid(A)}는 ${t}${josa(t,'이')} ${b(n)}${u} 있고, ${kid(B)}는 ${kid(A)}보다 ${b(d)}${u} 더 많아요. 두 사람의 ${t}${josa(t,'은')} 모두 몇 ${u}일까요?`,n+n+d,[`${kid(B)}의 ${t} 수부터 구해 봐.`,'두 사람 것을 모으면 돼.']],
   ()=>[`${kid(A)}는 ${t}${josa(t,'이')} ${b(n+d)}${u}, ${kid(B)}는 ${b(n)}${u} 있어요. ${kid(A)}가 ${kid(B)}보다 몇 ${u} 더 많을까요?`,d,['차이를 구하는 문제야.',`큰 수 ${n+d}에서 작은 수를 빼 봐.`]],
   ()=>{const a=ri(7,9),k=ri(2,5),f=ri(27,33);return [`${kid(A)}는 ${b(a)}살이에요. 형은 ${kid(A)}보다 ${b(k)}살 많고, 이모는 형보다 ${b(f-k)}살 많아요. 이모는 몇 살일까요?`,a+f,['형의 나이부터 구해 봐.',`형은 ${a+k}살이야.`],'살']}];
  if(st===1)T.splice(0,1,()=>[`${kid(A)}는 ${t}${josa(t,'이')} ${b(n)}${u} 있어요. ${kid(B)}는 ${kid(A)}보다 ${b(d)}${u} 적어요. ${kid(B)}의 ${t}${josa(t,'은')} 몇 ${u}일까요?`,n-d,['적다고 했으니 더 작은 수야.',`${n} − ${d}`]]);
  if(st>=3)T.push(()=>{const k=ri(2,6);return [`${kid(A)}는 ${t}${josa(t,'이')} ${b(n+2*k)}${u}, ${kid(B)}는 ${b(n)}${u} 있어요. 두 사람이 똑같아지려면 ${kid(A)}가 ${kid(B)}에게 몇 ${u}${josa(u,'을')} 주어야 할까요?`,k,['주면 한 명은 줄고 한 명은 늘어. 차이를 <b>반으로</b> 나눠 봐.',`차이는 ${2*k}${u}야.`]]},
    ()=>{const k=ri(1,4);return [`${kid(A)}와 ${kid(B)}가 ${t} ${b(2*d+2*k)}${u}${josa(u,'을')} 나누어 가졌어요. ${kid(A)}가 ${b(2*k)}${u} 더 많이 가졌다면 ${kid(A)}는 몇 ${u}${josa(u,'을')} 가졌을까요?`,d+2*k,['먼저 더 많은 만큼을 빼놓고 똑같이 나눠 봐.',`${2*d}${u}${josa(u,'을')} 둘로 나누면 ${d}${u}씩이야.`]]});
  const q=pick(T)();return R(q[0],q[1],{unit:q[3]||u,hints:q[2],line:`맞아! 답은 ${q[1]}${q[3]||u}!`})}
function line(st){const A=pick(NM),f=ri(3,4+st*2),k=ri(3,4+st*2);const T=[
   ()=>[`아이들이 한 줄로 서 있어요. ${kid(A)}는 앞에서 ${b(f)}번째, 뒤에서 ${b(k)}번째예요. 줄을 선 아이는 모두 몇 명일까요?`,f+k-1,'명',[`${kid(A)}를 두 번 세지 않게 조심해!`,'동그라미로 줄을 그려 봐.']],
   ()=>[`한 줄로 선 아이 ${b(f+k)}명 중에 ${kid(A)}는 앞에서 ${b(f)}번째예요. ${kid(A)}의 뒤에는 몇 명이 있을까요?`,k,'명',[`${kid(A)}까지 세면 ${f}명이야.`,'전체에서 앞쪽을 빼 봐.']],
   ()=>[`달리기에서 ${kid(A)}는 ${b(f+2)}등이에요. ${kid(A)} 바로 앞에 들어온 아이는 몇 등일까요?`,f+1,'등',['앞에 들어왔으면 등수 숫자는 더 작아.','한 명만 앞이야.']]];
  if(st>=2)T.splice(2,1,()=>[`${b(f)}번 의자와 ${b(f+k+1)}번 의자 사이에는 의자가 몇 개 있을까요?`,k,'개',['두 의자는 빼고 <b>사이</b>만 세는 거야.',`${f+1}번부터 ${f+k}번까지야.`]],
     ()=>{const n=ri(3,4+st*2);return [`길 한쪽에 나무 ${b(n)}그루를 한 줄로 심었어요. 나무와 나무 사이마다 의자를 1개씩 놓으면 의자는 몇 개 필요할까요?`,n-1,'개',['나무 3그루를 그리고 사이를 세어 봐.','사이의 수는 나무 수보다 하나 적어.']]});
  if(st>=3)T.push(()=>{const n=ri(4,8);return [`통나무 하나를 ${b(n)}도막으로 자르려면 몇 번 잘라야 할까요?`,n-1,'번',['한 번 자르면 몇 도막이 될까?','2도막은 1번, 3도막은 2번!']]},()=>[`아이들이 한 줄로 서 있어요. ${kid(A)} 앞에 ${b(f)}명, 뒤에 ${b(k)}명이 있어요. 모두 몇 명일까요?`,f+k+1,'명',[`${kid(A)}도 세었니?`,'앞, 뒤, 그리고 나!']]);
  const q=pick(T)();return R(q[0],q[1],{unit:q[2],hints:q[3],line:`맞아! ${q[1]}${q[2]}!`})}

/* ---------- 수 놀이 ---------- */
function place(st){const t=ri(2,7),o=ri(11,19),h=ri(1,5);if(st===1)return R(`10이 ${b(t)}개, 1이 ${b(o-10)}개인 수는 얼마일까요?`,t*10+o-10,{hints:['10이 모이면 몇십이지?',`10이 ${t}개면 ${t*10}.`]});
  if(st===2)return pick([()=>R(`10이 ${b(t)}개, 1이 ${b(o)}개인 수는 얼마일까요?`,t*10+o,{hints:['1이 10개 모이면 10이 하나 더 생겨!',`${t*10}에 ${o}${josa(sino(o),'을')} 더해 봐.`]}),()=>{const n=ri(3,9)*10+ri(1,9);return R(`${b(n)}보다 ${b(10)} 작은 수와 ${b(n)}보다 ${b(1)} 큰 수를 차례로 써요`,[n-10,n+1],{layout:'<div style="display:grid;grid-template-columns:auto auto;gap:8px 14px;align-items:center;text-align:right"><span>10 작은 수</span>{{0}}<span>1 큰 수</span>{{1}}</div>',hints:['10 작으면 십의 자리가 하나 줄어.','1 크면 바로 다음 수야.']})}])();
  if(st===3)return R(`100이 ${b(h)}개, 10이 ${b(t)}개, 1이 ${b(o)}개인 수는 얼마일까요?`,h*100+t*10+o,{hints:['1이 10개면 10, 10이 10개면 100이야.',`${h*100} + ${t*10} + ${o}`]});
  return R(`100이 ${b(h)}개, 10이 ${b(t+9)}개, 1이 ${b(o)}개인 수는 얼마일까요?`,h*100+(t+9)*10+o,{hints:['10이 10개 모이면 100이 돼!',`10이 ${t+9}개면 ${(t+9)*10}.`]})}
function cards(st){const n=st<=2?3:4;const ds=pickN([1,2,3,4,5,6,7,8,9].concat(st>=2?[0]:[]),n);const len=st<=2?2:3;const all=[];const rec=(cur,left)=>{if(cur.length===len){if(cur[0]!==0)all.push(+cur.join(''));return}left.forEach((d,i)=>rec(cur.concat(d),left.filter((_,j)=>j!==i)))};rec([],ds);all.sort((a,c)=>a-c);
  const show=ds.map(d=>`<span class="nb" style="border-style:solid;background:var(--s-yellow)">${d}</span>`).join('');const W=len===2?'두 자리 수':'세 자리 수';const base=`숫자 카드 ${n}장 중에서 ${len}장을 골라 한 번씩 써서 ${W}를 만들어요. `;
  const T=[['가장 <b>큰</b> 수는?',all[all.length-1]],['가장 <b>작은</b> 수는?',all[0]]];if(st>=2)T.push(['<b>두 번째로 큰</b> 수는?',all[all.length-2]],['<b>두 번째로 작은</b> 수는?',all[1]],['가장 큰 수와 가장 작은 수의 <b>차</b>는?',all[all.length-1]-all[0]]);
  if(st>=4){const m=pick(ds.filter(d=>d>2))*100;T.splice(0,3,[`<b>${m}</b>보다 큰 수는 모두 몇 개일까요?`,all.filter(x=>x>m).length],['짝수는 모두 몇 개일까요?',all.filter(x=>x%2===0).length])}
  const q=pick(T);return R(base+q[0],q[1],{show,q:ds.slice().sort().join(','),sig:base+q[0]+ds.slice().sort(),hints:['<b>맨 앞자리</b>에 어떤 숫자가 오면 좋을까?',ds.includes(0)?'0은 맨 앞에 올 수 없어!':'만들 수 있는 수를 차례로 적어 봐.'],line:`맞아! ${q[1]}!`})}
function cond(st){for(;;){const lo=ri(2,8)*10,s=ri(4,13),A=[];const span=st<=2?10:20;for(let n=lo+1;n<lo+span;n++)A.push(n);const sm=n=>[...String(n)].reduce((x,c)=>x+ +c,0),df=n=>Math.floor(n/10)-n%10;
   const C=[[`각 자리 숫자의 합은 ${s}`,n=>sm(n)===s],['짝수',n=>n%2===0],['홀수',n=>n%2===1],[`일의 자리 숫자가 ${s%8+1}보다 큰 수`,n=>n%10>s%8+1],['십의 자리 숫자가 일의 자리 숫자보다 큰 수',n=>df(n)>0],['십의 자리와 일의 자리 숫자가 같은 수',n=>df(n)===0],['5씩 뛰어 셀 때 나오는 수',n=>n%5===0]];
   const cs=pickN(C,st===1?1:st===4?3:2);const ok=A.filter(n=>cs.every(c=>c[1](n)));if(ok.length!==1)continue;if(cs.some((c,i)=>cs.length>1&&A.filter(n=>cs.every((d,j)=>j===i||d[1](n))).length===1))continue;
   return R('조건에 모두 맞는 수를 찾아요',ok[0],{show:`<div class="txt">• ${lo}보다 크고 ${lo+span}보다 작아요<br>${cs.map(c=>'• '+c[0]+(/합/.test(c[0])?'이에요':'예요')).join('<br>')}</div>`,q:`${lo}~${lo+span}, ${cs.map(c=>c[0]).join(', ')}`,hints:['첫 번째 조건에 맞는 수를 줄지어 적어 봐.','하나씩 지워 나가면 하나만 남아!'],line:`맞아! ${ok[0]}!`})}}
function skip(st){const d=pick(st===1?[2,5,10]:st===2?[3,4,5,10]:[6,7,8,15,25]),n=ri(3,st+3),back=st>=2&&Math.random()<.4,s=back?ri(d*n+3,d*n+30):ri(3,st*20);const a=back?s-d*n:s+d*n;
  return R(`${b(s)}에서 시작해 ${b(d)}씩 ${b(n)}번 ${back?'<b>거꾸로</b> ':''}뛰어 세면 어떤 수가 나올까요?`,a,{hints:[back?'거꾸로 뛰면 수가 작아져.':'한 번 뛸 때마다 손가락을 하나씩 접어 봐.',`한 번 뛰면 ${back?s-d:s+d}!`],line:`맞아! ${a}!`,why:g=>g[0]===(back?a+d:a-d)?'한 번 덜 뛰었어!':''})}

/* ---------- 묶음과 나누기 ---------- */
const BX=[['접시','딸기','개'],['봉지','귤','개'],['상자','도넛','개'],['꽃병','장미','송이'],['바구니','감자','개'],['필통','연필','자루']];
function mul(st){const [bx,t,u]=pick(BX),x=pick(st===1?[2,5]:st===2?[2,3,4,5]:[6,7,8,9]),n=ri(3,st===1?6:9),r=ri(2,x+2);
  if(st===1)return R(`한 ${bx}에 ${t}${josa(t,'이')} ${b(x)}${u}씩 있어요. ${bx} ${b(n)}개에는 모두 몇 ${u} 있을까요?`,x*n,{unit:u,hints:[`${x}씩 ${n}번 뛰어 세어 봐.`,`${Array.from({length:3},(_,i)=>x*(i+1)).join(', ')}, …`]});
  return pick([()=>R(`한 ${bx}에 ${t}${josa(t,'이')} ${b(x)}${u}씩 ${b(n)}개의 ${bx}에 있고, 따로 ${b(r)}${u} 더 있어요. 모두 몇 ${u}일까요?`,x*n+r,{unit:u,hints:[`먼저 ${x}씩 ${n}묶음을 구해 봐.`,`${x} × ${n} = ${x*n}`]}),
    ()=>R(`${t}${josa(t,'이')} ${b(x)}${u}씩 든 ${bx}${josa(bx,'이')} ${b(n)}개 있어요. 그중 ${b(r)}${u}${josa(u,'을')} 꺼내면 몇 ${u} 남을까요?`,x*n-r,{unit:u,hints:['먼저 모두 몇인지 구해 봐.',`${x} × ${n} = ${x*n}`]}),
    ()=>{const c=ri(2,4),d=ri(2,st+3);return R(`세발자전거 ${b(d)}대와 두발자전거 ${b(c)}대가 있어요. 바퀴는 모두 몇 개일까요?`,d*3+c*2,{unit:'개',hints:['세발자전거 바퀴는 3개, 두발자전거 바퀴는 2개!',`세발자전거 바퀴는 모두 ${d*3}개야.`]})}])()}
function div(st){const [bx,t,u]=pick(BX),x=ri(2,st+2),n=ri(st===1?2:3,st===1?5:st===2?6:9),r=ri(1,x-1||1);
  const T=[()=>R(`${t} ${b(x*n)}${u}${josa(u,'을')} ${b(x)}명이 똑같이 나누어 가지면 한 명이 몇 ${u}씩 가질까요?`,n,{unit:u+'씩',hints:['한 명에게 하나씩 차례로 나누어 준다고 생각해 봐.',`${x}에 몇을 곱하면 ${x*n}?`]}),
   ()=>R(`${t} ${b(x*n)}${u}${josa(u,'을')} 한 ${bx}에 ${b(x)}${u}씩 담으려면 ${bx}${josa(bx,'은')} 몇 개 필요할까요?`,n,{unit:'개',hints:[`${x*n}에서 ${x}씩 몇 번 뺄 수 있을까?`,`${x}, ${2*x}, ${3*x}… 하고 세어 봐.`]})];
  if(st>=3&&x>1)T.push(()=>R(`${t} ${b(x*n+r)}${u}${josa(u,'을')} 한 ${bx}에 ${b(x)}${u}씩 담아요. 모두 담으려면 ${bx}${josa(bx,'은')} 적어도 몇 개 필요할까요?`,n+1,{unit:'개',hints:['남는 것도 담아야 해!',`${n}개에 담으면 ${r}${u}${josa(u,'이')} 남아.`]}),()=>R(`${t} ${b(x*n+r)}${u}${josa(u,'을')} ${b(x)}명이 똑같이 나누면 몇 ${u}씩 갖고 몇 ${u}${josa(u,'이')} 남을까요?`,[n,r],{frame:[0,u+'씩, 남는 것',1,u],hints:['똑같이 나눌 수 있을 만큼만 나눠 봐.',`${x}의 단에서 ${x*n+r}보다 작은 수를 찾아봐.`]}));
  return pick(T)()}

/* ---------- 모양·길이·표 ---------- */
const SH=[['삼각형',3],['사각형',4],['오각형',5],['육각형',6]];
const rectCount=(r,c)=>r*(r+1)/2*c*(c+1)/2;
function shape(st){const [p,q]=pickN(SH.slice(0,st===1?2:4),2),x=ri(1,st+1),y=ri(1,st+1),w=pick(['변','꼭짓점']);
  if(st>=2&&Math.random()<.25){const [r,c]=pick(st===2?[[1,2],[1,3],[1,4]]:[[1,5],[2,2],[2,3],[1,4]]);return R('크고 작은 사각형은 모두 몇 개 있을까요? 여러 칸을 합친 것도 세어요',rectCount(r,c),{noread:false,q:`${r}×${c}칸`,sig:`rect${r}${c}`,unit:'개',show:`<svg viewBox="0 0 ${c*50+6} ${r*50+6}" style="width:${c*56}px;max-width:90%">${Array.from({length:r*c},(_,i)=>`<rect x="${3+i%c*50}" y="${3+Math.floor(i/c)*50}" width="50" height="50" fill="var(--s-blue2)" stroke="var(--ink)" stroke-width="3"/>`).join('')}</svg>`,
    hints:['1칸짜리부터 세고, 2칸짜리, 3칸짜리도 세어 봐.',`1칸짜리는 ${r*c}개야. 더 큰 것은?`],line:`맞아! 모두 ${rectCount(r,c)}개!`,why:g=>g[0]===r*c?'1칸짜리만 셌구나! 합친 사각형도 있어.':''})}
  if(st>=3&&Math.random()<.4){const n=ri(2,5),e=ri(2,9);return R(`${p[0]} ${b(n)}개를 만들려고 해요. 변 하나에 빨대를 1개씩 쓰고, 서로 붙이지 않아요. 빨대 ${b(n*p[1]+e)}개가 있으면 몇 개 남을까요?`,e,{unit:'개',hints:[`${p[0]}의 변은 ${p[1]}개야.`,`${n}개를 만들려면 ${n*p[1]}개가 필요해.`]})}
  return R(`${p[0]} ${b(x)}개와 ${q[0]} ${b(y)}개가 있어요. <b>${w}</b>${josa(w,'은')} 모두 몇 개일까요?`,x*p[1]+y*q[1],{unit:'개',hints:[`${p[0]}의 ${w}은 몇 개지? 이름에 답이 있어!`,`${p[0]} ${x}개의 ${w}은 ${x*p[1]}개야.`]})}
function len(st){const x=sc(st,20,45),y=sc(st,8,18),z=ri(2,9);const T=[()=>R(`길이가 ${b(x+y)}cm인 끈에서 ${b(y)}cm를 잘라 썼어요. 남은 끈은 몇 cm일까요?`,x,{unit:'cm',hints:['잘라 쓰면 짧아져.',`${x+y} − ${y}`]}),
   ()=>R(`연필의 한쪽 끝이 자의 ${b(z)}cm에, 다른 쪽 끝이 ${b(z+y)}cm에 있어요. 연필의 길이는 몇 cm일까요?`,y,{unit:'cm',hints:['0에서 시작하지 않았어! <b>사이</b>의 길이를 재야 해.',`${z}부터 ${z+y}까지는 몇 칸일까?`],why:g=>g[0]===z+y?'0cm부터 잰 게 아니야!':''})];
  if(st>=2)T.push(()=>R(`길이가 ${b(x)}cm인 색 테이프 2장을 ${b(z)}cm 겹쳐서 이어 붙였어요. 전체 길이는 몇 cm일까요?`,2*x-z,{unit:'cm',hints:['겹친 만큼 짧아져!',`두 장을 그냥 이으면 ${2*x}cm야.`],why:g=>g[0]===2*x?'겹친 부분을 빼야 해!':''}),()=>{const m=ri(1,3),c=ri(5,95);return R(`${b(m)}m ${b(c)}cm는 몇 cm일까요?`,m*100+c,{unit:'cm',hints:['1m는 <b>100cm</b>야.',`${m}m는 ${m*100}cm!`]})});
  if(st>=3)T.push(()=>{const a=ri(105,160),d=ri(6,28);return R(`${kid(pick(NM))}의 키는 ${b(a)}cm이고 동생은 ${b(d)}cm 더 작아요. 동생의 키는 몇 cm일까요?`,a-d,{unit:'cm',hints:['작다고 했으니 빼면 돼.',`${a} − ${d}`]})});
  return pick(T)()}
function table(st){const it=pickN([['🍎','사과'],['🍇','포도'],['🍓','딸기'],['🍊','귤'],['🍌','바나나'],['🍉','수박']],st>=3?4:3);const m=st===1?6:st===2?9:15;const v=pickN(Array.from({length:m-1},(_,i)=>i+2),it.length);const tot=v.reduce((a,c)=>a+c,0);const i=v.indexOf(Math.max(...v)),j=v.indexOf(Math.min(...v));
  const T=[['조사한 학생은 모두 몇 명일까요?',tot,['모든 칸을 더해 봐.','10이 되는 두 수를 먼저 더하면 쉬워.']],[`가장 많은 과일과 가장 적은 과일의 차이는 몇 명일까요?`,v[i]-v[j],['가장 큰 수와 가장 작은 수를 찾아봐.',`가장 많은 것은 ${v[i]}명이야.`]]];
  if(st>=2)T.push([`${it[0][1]}${josa(it[0][1],'와')} ${it[1][1]}${josa(it[1][1],'을')} 좋아하는 학생은 모두 몇 명일까요?`,v[0]+v[1],['필요한 칸만 골라 봐.','두 수를 더해!']]);
  const hide=st>=2&&Math.random()<.4;if(hide){const h=ri(0,it.length-1);return R(`좋아하는 과일을 조사했어요. 학생이 모두 ${b(tot)}명일 때, 빈칸에 알맞은 수를 써요`,v[h],{layout:tab(it,v.map((x,k)=>k===h?'{{0}}':x),tot),q:v.map((x,k)=>k===h?'?':x).join(','),hints:['아는 수를 먼저 모두 더해 봐.',`아는 수의 합은 ${tot-v[h]}야.`]})}
  const q=pick(T);return R('좋아하는 과일을 조사했어요. '+q[0],q[1],{show:tab(it,v),q:v.join(','),unit:'명',hints:q[2]})}
const tab=(it,v,tot)=>`<table class="dtab"><tr>${it.map(x=>`<th>${x[0]} ${x[1]}</th>`).join('')}${tot?'<th>모두</th>':''}</tr><tr>${v.map(x=>`<td>${x}</td>`).join('')}${tot?`<td>${tot}</td>`:''}</tr></table>`;

const say=s=>`<div class="say-line">${s}</div>`;
K.newArea('math',{id:'calc',name:'덧셈과 뺄셈',desc:'받아올림, 빈칸, 벌레 먹은 셈',emoji:'➕',color:'#E3F6E0',
  tip:{t:'손가락 대신 10을 만들기',b:`<p>8 + 7은 8에 2를 먼저 더해 10을 만들고 5를 더하는 방법으로 생각하게 해 주세요.</p>${say('10을 먼저 만들려면 몇이 필요할까?')}`},
  levels:[{id:'add2',name:'덧셈·뺄셈',desc:'받아올림과 받아내림',emoji:'➕',mk:add2},{id:'blank',name:'빈칸 채우기',desc:'□ + 17 = 32',emoji:'❓',mk:blank},{id:'three',name:'세 수 계산',desc:'24 − 9 + 5',emoji:'3️⃣',mk:three},{id:'digit',name:'벌레 먹은 셈',desc:'숨은 숫자 찾기',emoji:'🐛',mk:digits}]});
K.newArea('math',{id:'word',name:'이야기 문제',desc:'두 번 생각하는 문제',emoji:'📖',color:'#FFF1B8',hello:'이야기를 끝까지 읽고 무엇을 묻는지 찾아봐!',
  tip:{t:'식보다 그림 먼저',b:`<p>바로 식을 쓰지 말고 동그라미나 줄로 그려 보게 해 주세요.</p>${say('늘어났을까, 줄어들었을까? 그림으로 그려 볼래?')}`},
  levels:[{id:'two',name:'두 번 생각하기',desc:'주고, 사고, 내리고, 타고',emoji:'🚌',mk:story2},{id:'back',name:'거꾸로 생각하기',desc:'처음에는 몇 개?',emoji:'⏪',mk:storyBack},{id:'cmp',name:'비교하기',desc:'더 많이, 더 적게',emoji:'⚖️',mk:storyCmp},{id:'line',name:'순서와 사이',desc:'앞에서 몇 번째?',emoji:'🧍',mk:line}]});
K.newArea('math',{id:'num',name:'수 놀이',desc:'수 카드, 조건, 뛰어 세기',emoji:'🔢',color:'#E3F0FF',
  tip:{t:'차례로 적어 보기',b:`<p>찍지 않고 빠짐없이 적어 보는 습관이 중요해요.</p>${say('맨 앞자리에 뭘 놓으면 가장 커질까?')}`},
  levels:[{id:'card',name:'숫자 카드',desc:'가장 큰 수 만들기',emoji:'🃏',mk:cards},{id:'cond',name:'조건에 맞는 수',desc:'나는 누구일까?',emoji:'🕵️',mk:cond},{id:'place',name:'10과 1이 몇 개',desc:'자릿값',emoji:'🔟',mk:place},{id:'skip',name:'뛰어 세기',desc:'앞으로, 거꾸로',emoji:'🐸',mk:skip}]});
K.newArea('math',{id:'mul',name:'묶음과 나누기',desc:'몇씩 몇 묶음, 똑같이 나누기',emoji:'🧺',color:'#FFE6F0',
  tip:{t:'묶어서 세기',b:`<p>곱셈은 같은 수를 여러 번 더하는 것이에요. 구구단은 '구구단 마스터'에서 연습해요.</p>${say('4씩 3번이면 4 더하기 4 더하기 4!')}`},
  levels:[{id:'mul',name:'몇씩 몇 묶음',desc:'묶고 더하고 빼기',emoji:'🧺',mk:mul},{id:'div',name:'똑같이 나누기',desc:'한 명에 몇 개씩?',emoji:'🍪',mk:div}]});
K.newArea('math',{id:'geo',name:'모양·길이·표',desc:'변, cm, 조사한 표',emoji:'📐',color:'#F0E6FF',
  tip:{t:'직접 재어 보기',b:`<p>집에 있는 물건을 자로 재어 보면 길이 문제가 쉬워져요.</p>${say('0이 아니라 3에서 시작하면 어떻게 잴까?')}`},
  levels:[{id:'shape',name:'변과 꼭짓점',desc:'모양을 세어요',emoji:'🔺',mk:shape},{id:'len',name:'길이',desc:'cm와 m',emoji:'📏',mk:len},{id:'table',name:'표 읽기',desc:'누가 몇 명?',emoji:'📊',mk:table}]});
})();

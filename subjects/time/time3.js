/* 시콩 3 · 초2~3 시간 계산: 시간과 분 바꾸기, 몇 분 뒤 시각, 걸린 시간, 분과 초 */
'use strict';
(()=>{
const {quiz}=K.TYPES;
const num=n=>({v:n,html:K.numHtml(n)});
const eq=t=>`<span class="eq" style="font-family:var(--f-disp);font-size:26px;white-space:nowrap">${t}</span>`;
const opts2=(x,y,c)=>{const pool=[...new Set(c.filter(v=>Number.isInteger(v)&&v>=0&&v!==x&&v!==y))];return [x,y].concat(K.pickN(pool,3)).sort((a,b)=>a-b).map(num)};
const optsN=(ans,c)=>{const pool=[...new Set(c.filter(x=>Number.isInteger(x)&&x>=0&&x!==ans))];return K.opts(ans,pool,Math.min(4,pool.length+1)).sort((a,b)=>a-b).map(num)};
const hm=(h,m)=>`${h}시${m?' '+m+'분':''}`;
const tOpt=s=>({v:s,html:`<span class="ko" style="font-size:20px;white-space:nowrap">${s}</span>`});
const clock=(h,m)=>`<span style="display:inline-block;font-family:var(--f-disp);font-size:34px;background:#2B2D42;color:#7CF29A;border-radius:12px;padding:4px 14px;letter-spacing:2px">${h}:${String(m).padStart(2,'0')}</span>`;

function mkHM(){if(Math.random()<.5){const h=K.ri(1,3),m=K.pick([10,15,20,25,30,40,45,50]);const tot=h*60+m;
    return {type:'quiz',skill:'hm',prompt:`<b>${h}시간 ${m}분</b>은 몇 분일까요?`,frame:[eq(`${h}시간 ${m}분 =`),0,eq('분')],wide:true,ans:[tot],nums:true,opts:optsN(tot,[h*100+m,h+m,tot+60,tot-60,h*10+m]),
      hints:['<b>1시간 = 60분</b>이야.',`${h}시간은 ${h*60}분. 거기에 ${m}분을 더해!`],line:`맞아! ${h}시간 ${m}분 = ${tot}분!`,why:g=>g[0]===h*100+m?'1시간은 100분이 아니라 <b>60분</b>이야!':''}}
  const tot=K.ri(65,170),h=Math.floor(tot/60),m=tot%60;if(!m||m===h)return mkHM();
  return {type:'quiz',skill:'hm',prompt:`<b>${tot}분</b>은 몇 시간 몇 분일까요?`,frame:[eq(`${tot}분 =`),0,eq('시간'),1,eq('분')],ans:[h,m],nums:true,opts:opts2(h,m,[h+1,m+10,tot-100,m-10,m+1]),
    hints:['60분이 1시간이야. 60분 묶음이 몇 개 들어가는지 봐.',`${tot}에서 60을 빼고, 또 뺄 수 있으면 또 빼 봐. 뺀 횟수가 시간!`],line:`맞아! ${tot}분 = ${h}시간 ${m}분!`,
    why:g=>g[0]===Math.floor(tot/100)?'100분이 1시간이 아니야. <b>60분</b>이 1시간!':''}}
function mkAfter(){const h=K.ri(1,10),m=K.pick([20,25,30,35,40,45,50]),d=K.pick([15,20,25,30,35,40,45,50]);
  if(m+d<60)return mkAfter();
  const t=m+d,H=h+Math.floor(t/60),M=t%60;const ans=hm(H,M);
  const cand=[hm(h,t),hm(h,M),hm(H+1,M),hm(H,(M+10)%60||10),hm(H,Math.abs(M-5))].filter(x=>x!==ans);
  const opts=K.shuffle([ans].concat(K.pickN([...new Set(cand)],3))).map(tOpt);
  return {type:'quiz',skill:'after',prompt:`지금은 <b>${hm(h,m)}</b>이에요. <b>${d}분 뒤</b>는 몇 시 몇 분일까요?`,show:clock(h,m),frame:[0],wide:true,ans:[ans],opts,
    hints:[`먼저 ${hm(h+1,0)}까지 몇 분이 남았는지 봐. 60 − ${m} = ${60-m}분!`,`${60-m}분이 지나면 ${h+1}시. 남은 ${d-(60-m)}분을 더 가면 돼.`],line:`맞아! ${hm(h,m)}에서 ${d}분 뒤는 ${ans}!`,
    why:g=>g[0]===hm(h,t)?`앗, ${t}분은 없어! 60분이 되면 <b>1시간</b>이 늘어나.`:g[0]===hm(h,M)?'60분을 넘으면 <b>시</b>도 하나 늘어나야 해!':''}}
function mkTook(){const h=K.ri(1,9),m=K.pick([10,20,30,40,50]);const d=K.pick([40,50,70,80,90,100,110]);const t=h*60+m+d;const H=Math.floor(t/60),M=t%60;
  const dh=Math.floor(d/60),dm=d%60;const two=d>=60&&dm>0&&dh!==dm;
  if(two)return {type:'quiz',skill:'took',prompt:`<b>${hm(h,m)}</b>에 시작해서 <b>${hm(H,M)}</b>에 끝났어요. 걸린 시간은?`,show:`${clock(h,m)} <span class="op">→</span> ${clock(H,M)}`,frame:[0,eq('시간'),1,eq('분')],ans:[dh,dm],nums:true,
    opts:opts2(dh,dm,[dh+1,dm+10,dm-10,H-h,dm+5]),hints:[`${hm(h,m)}에서 1시간 뒤는 ${hm(h+1,m)}야.`,`${hm(h+1,m)}에서 ${hm(H,M)}까지는 몇 분일까?`],line:`맞아! ${dh}시간 ${dm}분 걸렸어!`};
  return {type:'quiz',skill:'took',prompt:`<b>${hm(h,m)}</b>에 시작해서 <b>${hm(H,M)}</b>에 끝났어요. 몇 분 걸렸을까요?`,show:`${clock(h,m)} <span class="op">→</span> ${clock(H,M)}`,frame:[0,eq('분')],wide:true,ans:[d],nums:true,
    opts:optsN(d,[d+10,d-10,Math.abs(M-m),d+40,d+60]),hints:[`먼저 ${hm(h+1,0)}까지 몇 분인지 세어 봐.`,'정각까지 걸린 시간과 정각 뒤에 걸린 시간을 더해!'],line:`맞아! ${d}분 걸렸어!`,
    why:g=>g[0]===Math.abs(M-m)?'분만 뺐구나! 시가 바뀐 것도 생각해야 해.':''}}
function mkSec(){if(Math.random()<.5){const m=K.ri(1,4),s=K.pick([5,10,15,20,30,40,45,50]);const tot=m*60+s;
    return {type:'quiz',skill:'sec',prompt:`<b>${m}분 ${s}초</b>는 몇 초일까요?`,frame:[eq(`${m}분 ${s}초 =`),0,eq('초')],wide:true,ans:[tot],nums:true,opts:optsN(tot,[m*100+s,m+s,tot+60,tot-60]),
      hints:['<b>1분 = 60초</b>야.',`${m}분은 ${m*60}초. 거기에 ${s}초를 더해!`],line:`맞아! ${m}분 ${s}초 = ${tot}초!`,why:g=>g[0]===m*100+s?'1분은 <b>60초</b>야!':''}}
  const a=K.ri(1,3),b=K.pick([20,30,40,45,50]),c=K.ri(1,2),d=K.pick([15,20,25,30,35]);const tot=(a+c)*60+b+d,M=Math.floor(tot/60),Sx=tot%60;if(Sx===M)return mkSec();
  return {type:'quiz',skill:'sec',prompt:'시간을 더해요',frame:[eq(`${a}분 ${b}초 + ${c}분 ${d}초 =`),0,eq('분'),1,eq('초')],wrapf:true,ans:[M,Sx],nums:true,opts:opts2(M,Sx,[a+c,b+d,M+1,Sx+10,Sx-10]),
    hints:['분은 분끼리, 초는 초끼리 더해.',`초끼리 더하면 ${b+d}초. ${b+d>=60?'60초가 넘었으니 1분으로 바꿔!':''}`],line:`맞아! ${M}분 ${Sx}초!`,
    why:g=>g.includes(b+d)&&b+d>=60?'60초는 <b>1분</b>으로 바꿔야 해!':''}}

const S=(n,fn)=>()=>K.makeSet(n,fn);
K.area('clock',{id:'calc',name:'시간 계산',desc:'몇 분 뒤, 걸린 시간',emoji:'⏳',color:'#FFF1B8',hello:'1시간은 60분! 시간 계산을 해 볼까?',types:{quiz},
  skills:{hm:'시간과 분',after:'몇 분 뒤 시각',took:'걸린 시간',sec:'분과 초'},
  tip:{t:'60이 한 묶음',b:`<p>시간은 10이 아니라 <b>60</b>이 모이면 윗단위로 올라가요. 아이들이 '3시 70분'처럼 답하면 60분이 1시간이 된다는 걸 시계로 직접 보여 주세요.</p><div class="say-line">정각까지 몇 분 남았어? 그다음엔 몇 분 더 가야 해?</div>`},
  levels:[{id:'c1',name:'시간과 분',desc:'1시간 20분 = 80분',emoji:'⏱️',age:9,gen:S(6,mkHM)},{id:'c2',name:'몇 분 뒤',desc:'3시 40분의 30분 뒤',emoji:'⏩',age:9,gen:S(6,mkAfter)},
   {id:'c3',name:'걸린 시간',desc:'시작부터 끝까지',emoji:'🏁',age:10,gen:S(6,mkTook)},{id:'c4',name:'분과 초',desc:'1분 = 60초',emoji:'⏲️',age:10,gen:S(6,mkSec)}]});
})();

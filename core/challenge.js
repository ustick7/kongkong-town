/* 🎯 섞어서 도전: 여러 집 문제를 아이 실력에 맞춰 하나씩. 모든 과목 파일 다음에 불러와요 */
'use strict';
(()=>{
const stOf=K.stateOf;
K.css(`.gradebtn{display:flex;align-items:center;justify-content:center;gap:8px}.gradebtn small{font-size:14px;opacity:.85}`);
const all=f=>K.subjects.flatMap(s=>s.areas).flatMap(a=>a.levels).filter(l=>l.mk&&!l.solo&&f(l));
K.genOne=l=>{K.genOnly=1;try{return K.levelProbs(l)[0]}finally{K.genOnly=0}};
function mixSet(f,n=10){const bySub={};K.shuffle(all(f)).forEach(l=>(bySub[l.area.subject.id]=bySub[l.area.subject.id]||[]).push(l));
  const last=l=>stOf(l).last||0;const q=Object.values(bySub).map(a=>a.sort((x,y)=>last(x)-last(y)));const out=[];let i=0;
  while(out.length<n&&q.some(a=>a.length)){const a=q[i++%q.length];const l=a.shift();if(!l)continue;const p=K.genOne(l);if(!p)continue;p._lv=l;out.push(p);K.setState(l,Object.assign({},stOf(l),{last:Date.now()}))}
  K.save();return K.shuffle(out)}
const isM=l=>['math','think'].includes(l.area.subject.id);
const area=K.area('math',{id:'challenge',name:'🎯 섞어서 도전',desc:'여러 집 문제를 하나씩',emoji:'🎯',color:'#FFE3B3',types:K.TYPES,
  hello:'여러 집 문제가 섞여 나와! 문제를 끝까지 읽어 보자.',
  tip:{t:'섞어 풀기',b:'<p>여러 집에서 문제를 하나씩 가져와요. 놀이마다 기억해 둔 <b>아이 실력 단계</b>에 맞춰서 나와요.</p><div class="say-line">무엇을 묻는 문제일까? 먼저 말로 설명해 볼래?</div>'},
  levels:[{id:'all',no:'10문제',name:'골고루 섞어서',desc:'9개 집에서 하나씩',emoji:'🎲',gen:()=>mixSet(()=>true)},
   {id:'math',no:'10문제',name:'셈과 생각',desc:'셈콩, 생각콩',emoji:'🔢',gen:()=>mixSet(isM)},
   {id:'etc',no:'10문제',name:'셈 말고 섞어서',desc:'국어, 영어, 시계, 돈…',emoji:'📖',gen:()=>mixSet(l=>!isM(l))}]});
const ms=area.subject.areas;ms.unshift(ms.pop());
const baseVillage=K.views.village;
K.views.village=a=>{baseVillage(a);const pg=a.querySelector('#pg');if(!pg)return;const b=document.createElement('button');b.className='btn big green gradebtn';
  b.innerHTML='🎯 섞어서 도전 <small>여러 집 문제 10개</small>';b.onclick=()=>{K.sfx.pick();K.play(area.levels[0],{area,subj:area.subject})};pg.parentNode.insertBefore(b,pg)};
})();

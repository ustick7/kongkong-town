/* 학년 맞춤
   - 부모님 설정의 학년(7세·초1·초2·초3)에 맞는 단계에 '추천' 표시, 너무 쉬운 단계는 흐리게
   - 🎯 학년 도전: 여러 놀이에서 학년에 맞는 문제를 한 문제씩 섞어 내요.
     놀이마다 아이 실력 단계를 기억해서, 혼자 2번 연속 맞히면 한 단계 어렵게, 못 풀거나 두 번 연속 고쳐 맞히면 한 단계 쉽게 바꿔요.
   이 파일은 모든 과목 파일 다음에 불러와요. */
'use strict';
(()=>{
const S=K.S,$=K.$,$$=K.$$;
K.grade=()=>(S.parent&&S.parent.grade)||9;
K.css(`
.tile.easy{opacity:.55}
.tile .agechip.rec{background:#FFC845;color:#5A4000}
.tile .agechip.hard{background:rgba(255,255,255,.75)}
.gradebtn{display:flex;align-items:center;justify-content:center;gap:8px}
.gradebtn small{font-size:14px;opacity:.85}
`);

/* 단계 표시: 추천(학년 -1 ~ 학년) / 쉬워요(그보다 아래) / 도전(위) */
K.levelFit=l=>{if(!l||!l.age)return '';const g=K.grade();return l.age<g-1?'easy':l.age>g?'hard':'rec'};
const baseArea=K.views.area;
K.views.area=a=>{baseArea(a);const ar=K.ctx.area;
  $$('.tile').forEach(t=>{const l=ar.levels[+t.dataset.i];const f=K.levelFit(l);if(!f)return;const chip=t.querySelector('.agechip');
    if(f==='easy')t.classList.add('easy');if(chip){chip.classList.add(f);if(f==='rec')chip.textContent='⭐ '+K.AGE_NAME(l.age);else if(f==='hard')chip.textContent='💪 '+K.AGE_NAME(l.age)}})};
/* 과목 안: 학년에 맞는 단계가 있는 놀이를 앞으로 */
const baseSubject=K.views.subject;
K.views.subject=a=>{const s=K.ctx.subj;if(s&&s.areas){const fit=ar=>ar.id==='challenge'?3:ar.levels.some(l=>K.levelFit(l)==='rec')?2:ar.levels.some(l=>K.levelFit(l)==='hard')?1:0;
    const ord=s.areas.map((ar,i)=>({ar,i,f:fit(ar)}));ord.sort((x,y)=>y.f-x.f||x.i-y.i);s.areas.splice(0,s.areas.length,...ord.map(o=>o.ar))}
  baseSubject(a)};

/* ---------- 학년 도전 ---------- */
const SAFE=[K.TYPES.quiz,K.TYPES.sort];
const safe=ar=>ar.id!=='challenge'&&Object.values(ar.types||{}).every(f=>SAFE.includes(f));
const akey=ar=>ar.subject.id+'/'+ar.id;
const band=ar=>{const g=K.grade();return ar.levels.filter(l=>K.hasProbs(l)&&!l.free&&l.age&&l.age>=g-1&&l.age<=g+1)};
const ad=()=>S.adapt||(S.adapt={});
const stOf=ar=>{const b=band(ar),k=akey(ar);let st=ad()[k];
  if(!st){const g=K.grade();let i=b.findIndex(l=>l.age>=g);if(i<0)i=b.length-1;st=ad()[k]={i:Math.max(0,i),run:0,last:0}}
  st.i=Math.max(0,Math.min(b.length-1,st.i));return st};
const pool=pick=>K.subjects.filter(s=>!s.soon&&!s.href).flatMap(s=>s.areas).filter(ar=>safe(ar)&&pick(ar)&&band(ar).length);
K.genOne=l=>{K.genOnly=1;try{const a=K.levelProbs(l);return a&&a.length?a[0]:null}catch(e){return null}finally{K.genOnly=0}};
function challengeSet(pick,n=10){const areas=pool(pick);if(!areas.length)return [];
  /* 최근에 덜 한 놀이부터, 같은 놀이는 되도록 한 번씩 */
  const order=K.shuffle(areas).sort((x,y)=>stOf(x).last-stOf(y).last);const out=[];let k=0,guard=0;
  while(out.length<n&&guard++<n*4){const ar=order[k++%order.length];const st=stOf(ar),l=band(ar)[st.i];const p=K.genOne(l);if(!p)continue;
    delete p.guided;p._lv=l;p._adapt=akey(ar);st.last=Date.now();out.push(p)}
  K.save();return K.shuffle(out)}
const findAr=k=>{const [s,a]=k.split('/');const sj=K.subjects.find(x=>x.id===s);return sj&&sj.areas.find(x=>x.id===a)};
/* 결과에 따라 단계 올리고 내리기 */
const baseLog=K.logProb;
K.logProb=(P,ok,line,res)=>{baseLog(P,ok,line,res);const p=P.p||{};if(!p._adapt||res==='practice'||res==='pending')return;
  const ar=findAr(p._adapt);if(!ar)return;const st=stOf(ar),b=band(ar);
  if(res==='solo'){st.run=st.run>0?st.run+1:1;if(st.run>=2&&st.i<b.length-1){st.i++;st.run=0;K.later(()=>K.toast(`💪 ${ar.name}: 한 단계 어려워졌어요!`),1900)}}
  else if(res==='hint')st.run=0;
  else{const down=res==='fail'||res==='hintretry'||st.run<0;st.run=down?0:-1;if(down&&st.i>0){st.i--;K.later(()=>K.toast(`🌱 ${ar.name}: 조금 쉬운 문제로 연습해요`),1900)}}
  K.save()};

const isMath=ar=>ar.subject.id==='math';
const area=K.area('math',{id:'challenge',name:'🎯 학년 도전',desc:'학년에 맞게 섞어서',emoji:'🎯',color:'#FFE3B3',
  hello:'여러 가지 문제가 섞여 나와! 잘 맞히면 점점 어려워져. 도전!',types:K.TYPES,
  tip:{t:'학년 맞춤 섞어 풀기',b:`<p>부모님 설정의 <b>학년</b>에 맞는 문제를 여러 놀이에서 하나씩 섞어 내요. 같은 문제만 반복해서 외우는 걸 막고, 놀이마다 아이 실력에 맞춰 <b>혼자 2번 연속 맞히면 한 단계 어렵게</b>, 못 풀면 한 단계 쉽게 바뀌어요.</p><div class="say-line">이번엔 무슨 문제가 나올까? 문제를 끝까지 읽어 보자!</div>`},
  levels:[{id:'all',name:'골고루 섞어서',desc:'셈, 국어, 시계, 돈, 영어…',emoji:'🎲',badge:'맞춤',gen:()=>challengeSet(()=>true,10)},
   {id:'math',name:'셈만 섞어서',desc:'덧셈, 뺄셈, 큰 수, 나눗셈…',emoji:'🔢',badge:'맞춤',gen:()=>challengeSet(isMath,10)},
   {id:'etc',name:'셈 말고 섞어서',desc:'국어, 시계, 돈, 길, 영어',emoji:'📖',badge:'맞춤',gen:()=>challengeSet(ar=>!isMath(ar),10)}]});
const ms=area.subject.areas;ms.unshift(ms.pop());

/* 마을: 학년 도전 바로 가기 */
const baseVillage=K.views.village;
K.views.village=a=>{baseVillage(a);const pg=a.querySelector('#pg');if(!pg)return;const b=document.createElement('button');b.className='btn big green gradebtn';
  b.innerHTML=`🎯 학년 도전 <small>${K.AGE_NAME(K.grade())} · 섞어 풀기</small>`;b.onclick=()=>{K.sfx.pick();K.play(area.levels[0],{area,subj:area.subject})};pg.parentNode.insertBefore(b,pg)};
})();

/* 골고루 놀기: 아이가 해 본 놀이만 계속 하지 않도록, 벌 대신 '더 큰 상'으로 다른 놀이를 권해요
   - ✨ 오늘의 추천 놀이: 최근 2주 동안 덜 한 놀이 3개(서로 다른 집)를 날마다 골라, 거기서 맞히면 콩알 두 배
   - 🏠 골고루 도장: 하루에 서로 다른 집 3곳에서 문제를 맞히면 보너스 콩알
   - 🔁 같은 놀이를 연달아 여러 번 다시 하면 콩알이 1개로 줄고(0개는 아니에요), 콩이가 추천 놀이를 권해요
     처음 깨는 단계로 넘어가는 건 '다시 하기'로 세지 않아요 */
(()=>{
const S=K.S,$=K.$,$$=K.$$;
const REC_N=3,REC_DAYS=14,MIX_GOAL=3,MIX_BONUS=5,REPEAT_MAX=3;
K.css(`
.mixbox{background:var(--paper);border-radius:20px;padding:10px 12px;box-shadow:0 4px 0 var(--line);display:flex;flex-direction:column;gap:8px}
.mixbox .hd{display:flex;justify-content:space-between;align-items:center;gap:8px;font-family:var(--f-disp);font-size:17px;flex-wrap:wrap}
.mixbox .stamps{font-size:15px;color:var(--muted)}.mixbox .stamps b{font-size:20px;letter-spacing:2px}
.mixbox .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.mixbox .rec{appearance:none;border:0;cursor:pointer;border-radius:16px;padding:8px 6px;background:color-mix(in srgb,var(--c,#FFF1B8) 60%,#fff);font-family:var(--f-disp);font-size:15px;line-height:1.25;display:flex;flex-direction:column;align-items:center;gap:2px;position:relative;color:inherit}
.mixbox .rec .em{font-size:24px}.mixbox .rec small{font-size:12px;color:var(--muted)}
.mixbox .rec.did{opacity:.55}.mixbox .rec.did:after{content:"✔";position:absolute;right:6px;top:4px;color:var(--green-d,#2F8A3F)}
.tile .x2,.rec .x2{position:absolute;left:10px;top:10px;background:#FFC845;color:#5A4000;font-size:12px;border-radius:999px;padding:2px 8px;font-family:var(--f-disp)}
.rec .x2{left:auto;right:-4px;top:-8px}.tiles .tile .x2{left:auto;right:10px;top:auto;bottom:44px}
.house{position:relative}.house .x2h{position:absolute;right:2px;top:0;font-size:20px;animation:tapme 1.2s ease-in-out infinite}
@media (max-width:370px){.mixbox .recs{grid-template-columns:1fr}}
`);

const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const t0=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const akey=ar=>ar.subject.id+'/'+ar.id;
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const playable=()=>K.subjects.filter(s=>!s.soon&&!s.href).flatMap(s=>s.areas.filter(a=>a.id!=='challenge'&&a.levels.some(l=>K.hasProbs(l))));
const findArea=k=>playable().find(a=>akey(a)===k);

/* 하루치 상태. 날이 바뀌면 새로 골라요 */
const mix=()=>{const d=today();if(!S.mix||S.mix.day!==d||!S.mix.rec.every(findArea)){
    const since=t0()-REC_DAYS*864e5,cnt={};(S.log||[]).forEach(r=>{if(r.t>=since&&r.t<t0()&&r.res!=='practice'){const k=r.s+'/'+r.a;cnt[k]=(cnt[k]||0)+1}});
    const all=playable().map(a=>({k:akey(a),s:a.subject.id,n:cnt[akey(a)]||0,r:hash(d+akey(a))})).sort((x,y)=>x.n-y.n||x.r-y.r);
    const rec=[],subs=[];for(const a of all){if(rec.length>=REC_N)break;if(subs.includes(a.s))continue;rec.push(a.k);subs.push(a.s)}
    const o=S.mix&&S.mix.day===d?S.mix:{};S.mix={day:d,rec,subs:o.subs||[],got:!!o.got,last:'',run:0};K.save()}
  return S.mix};
K.mixRec=()=>mix().rec.map(findArea).filter(Boolean);
const isRec=ar=>!!ar&&mix().rec.includes(akey(ar));
const curArea=()=>K.ctx.level&&K.ctx.level.area;
const repeating=()=>{const m=mix(),ar=curArea();return !!ar&&m.last===akey(ar)&&m.run>=REPEAT_MAX};
const didToday=ar=>(S.log||[]).some(r=>r.t>=t0()&&r.ok&&r.s===ar.subject.id&&r.a===ar.id);
const goArea=ar=>K.go('area',{area:ar,subj:ar.subject});

/* 콩알 주기 (home.js의 기본을 바꿔요) */
K.onSolved=stars=>{const m=mix(),ar=curArea();let n=stars,msg;
  if(repeating()){n=1;msg='🫘 콩알 1개 · 다른 놀이를 하면 더 많이 받아요'}
  else if(isRec(ar)){n=stars*2;msg=`🫘 콩알 ${n}개! ✨ 추천 놀이라 두 배`}
  else msg=`🫘 콩알 ${n}개 받았어요!`;
  S.beans+=n;
  if(ar&&!m.subs.includes(ar.subject.id))m.subs.push(ar.subject.id);
  if(!m.got&&m.subs.length>=MIX_GOAL){m.got=true;S.beans+=MIX_BONUS;K.save();K.toast(`${msg} 🏠 골고루 도장 ${MIX_GOAL}개 보너스 +${MIX_BONUS}`);K.later(()=>K.confetti(60),300);return}
  K.save();K.toast(msg)};

/* 같은 놀이 연달아 세기: 결과 화면에서 */
const baseResult=K.views.result;
K.views.result=a=>{const l=K.ctx.level,ar=l.area,m=mix(),k=akey(ar);const fresh=!K.levelStars(l);
  if(m.last===k)m.run+=fresh?0:1;else{m.last=k;m.run=fresh?0:1}K.save();
  baseResult(a);
  const recs=K.mixRec().filter(x=>akey(x)!==k&&!didToday(x));const r=recs[0]||K.mixRec().find(x=>akey(x)!==k);
  if(!r)return;
  const b=document.createElement('button');b.className='btn big '+(m.run>=REPEAT_MAX?'green pulse':'ghost');b.innerHTML=`✨ 추천: ${r.subject.emoji} ${r.name} <small>(콩알 두 배)</small>`;b.onclick=()=>{K.sfx.pick();goArea(r)};
  const again=$('#again');if(m.run>=REPEAT_MAX){again.parentNode.insertBefore(b,$('#nx')||again);
    K.later(()=>K.say(`${ar.name}${K.josa(ar.name,'은')} 정말 잘하네! 이번엔 <b>${r.name}</b> 해 볼까? 거기서 맞히면 콩알이 두 배야!`),2600)}
  else again.parentNode.insertBefore(b,$('#mp'))};

/* 마을: 오늘의 추천 놀이와 골고루 도장 */
const baseVillage=K.views.village;
K.views.village=a=>{baseVillage(a);const m=mix(),recs=K.mixRec();if(!recs.length)return;
  const box=document.createElement('div');box.className='mixbox';
  box.innerHTML=`<div class="hd"><span>✨ 오늘의 추천 놀이 <small class="muted">맞히면 콩알 두 배</small></span>
    <span class="stamps">골고루 도장 <b>${'🏠'.repeat(Math.min(MIX_GOAL,m.subs.length))}${'○'.repeat(Math.max(0,MIX_GOAL-m.subs.length))}</b>${m.got?' 완료!':''}</span></div>
   <div class="recs">${recs.map((r,i)=>`<button class="rec ${didToday(r)?'did':''}" data-r="${i}" style="--c:${r.color||r.subject.color}"><span class="x2">×2</span><span class="em">${r.emoji}</span>${r.name}<small>${r.subject.emoji} ${r.subject.name}</small></button>`).join('')}</div>`;
  const anchor=a.querySelector('.village');anchor.parentNode.insertBefore(box,anchor);
  box.querySelectorAll('.rec').forEach(b=>b.onclick=()=>{K.sfx.pick();goArea(recs[+b.dataset.r])});
  /* 추천 놀이가 있는 집에 반짝 표시 */
  $$('.house').forEach(h=>{const s=K.subjects[+h.dataset.i];if(s&&recs.some(r=>r.subject===s)){const i=document.createElement('span');i.className='x2h';i.textContent='✨';h.appendChild(i)}});
  if(!m.subs.length)K.later(()=>K.say(`오늘의 추천 놀이는 <b>${recs.map(r=>r.name).join(', ')}</b>! 여기서 맞히면 콩알이 두 배야.`),2500)};

/* 집 안: 추천 놀이 타일에 ×2 표시 */
const baseSubject=K.views.subject;
K.views.subject=a=>{baseSubject(a);const s=K.ctx.subj;$$('.tile').forEach(t=>{const ar=s.areas[+t.dataset.i];if(isRec(ar)){const x=document.createElement('span');x.className='x2';x.textContent='✨ 콩알 ×2';t.appendChild(x)}})};

/* 같은 놀이를 많이 하고 들어오면 콩이가 살짝 권해요 (막지는 않아요) */
const baseArea=K.views.area;
K.views.area=a=>{baseArea(a);const ar=K.ctx.area,m=mix();
  if(isRec(ar)&&!(m.last===akey(ar)&&m.run>=REPEAT_MAX))K.later(()=>K.say('오늘의 <b>추천 놀이</b>야! 여기서 맞히면 콩알이 두 배!'),1800);
  else if(m.last===akey(ar)&&m.run>=REPEAT_MAX){const r=K.mixRec().find(x=>!didToday(x))||K.mixRec()[0];if(r)K.later(()=>K.say(`이 놀이는 벌써 많이 했네! 지금은 콩알이 1개씩이야. <b>${r.name}</b>에 가면 두 배로 받을 수 있어!`),1800)}};
})();

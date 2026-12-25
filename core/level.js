/* 실력 단계
   - 놀이마다 1~4단계가 있고, 2단계가 '초2 기준 수준'이에요. 부모님 설정의 학년으로 시작 단계가 정해져요.
   - 힌트 없이 한 번에 연달아 맞혀야 한 단계 올라가고(3번 → 4번 → 6번), 못 풀거나 고쳐 맞히기가 두 번 이어지면 한 단계 내려가요.
   - 단계가 바뀌면 그 판의 남은 문제도 바로 새 단계로 바꿔요.
   K.newArea(과목, {levels:[{id,name,desc,emoji,mk:단계=>문제}]}) 로 놀이를 등록해요. */
'use strict';
(()=>{
const S=K.S,$=K.$,$$=K.$$;
K.AGE_NAME=a=>a<=7?a+'세':'초'+(a-7);
K.grade=()=>(S.parent&&S.parent.grade)||9;
const MAX=4,NEED=[0,3,4,6];
const ad=()=>S.adapt||(S.adapt={});
const start=()=>K.grade()<=8?1:K.grade()===9?2:3;
const stOf=l=>{const k=K.levelKey(l);const o=ad()[k];return o&&o.st?o:{st:start(),run:0}};
K.stepOf=l=>Math.max(1,Math.min(MAX,stOf(l).st));
K.css(`.tile .no{letter-spacing:0}`);

const build=(l,st)=>{const p=l.mk(st);if(!p)return null;p.type=p.type||(p.opts?'pick':p.cards?'spell':'num');p.skill=p.skill||l.id;p._st=st;
  if(!p.text&&!p.word){const fr=p.frame?p.frame.map(x=>typeof x==='number'?'□':K.plain(x)).join(' '):'';p.text=(K.plain(p.prompt)+' '+(p.q||'')+' '+fr).trim()}return p};
K.newArea=(sid,d)=>{const lv=d.levels;d.types=K.TYPES;d.skills=Object.fromEntries(lv.map(l=>[l.id,l.name]));d.hello=d.hello||'하고 싶은 문제를 골라 봐! 잘 풀면 점점 어려워져.';
  lv.forEach(l=>{if(!l.mk&&!l.set)return;l.gen=l.set?()=>{const st=K.stepOf(l);return l.set(st).map(p=>Object.assign(p,{_st:st,skill:p.skill||l.id}))}:()=>K.makeSet(l.n||6,()=>build(l,K.stepOf(l)));
    Object.defineProperty(l,'no',{get:()=>`실력 ${'●'.repeat(K.stepOf(l))}${'○'.repeat(MAX-K.stepOf(l))}`})});
  return K.area(sid,d)};

/* 결과에 따라 단계 바꾸기 */
const baseLog=K.logProb;
K.logProb=(P,ok,line,res)=>{baseLog(P,ok,line,res);const p=P.p||{},l=p._lv||K.ctx.level;if(!l||!(l.mk||l.set)||!p._st||res==='practice'||res==='pending')return;
  const o=Object.assign({},stOf(l)),was=K.stepOf(l);
  /* 다른 단계에서 만든 문제(다시 풀기 등)는 실력에 넣지 않아요 */
  if(p._st!==was)return;
  if(res==='solo'){o.run=Math.max(0,o.run)+1;if(o.st<MAX&&o.run>=NEED[o.st]*(l.set?2:1)){o.st++;o.run=0}}
  else if(res==='hint')o.run=0;
  else if(o.run<0){if(o.st>1)o.st--;o.run=0}
  else o.run=-1;
  ad()[K.levelKey(l)]=o;K.save();if(o.st===was)return;
  const c=K.ctx;if(l.mk&&!c.retry&&c.level===l&&c.probs){const left=c.probs.length-c.pi-1;if(left>0){const sig=new Set(c.probs.slice(0,c.pi+1).map(x=>x._sig));const fresh=K.levelProbs(l).filter(x=>!sig.has(x._sig)).slice(0,left);c.probs.splice(c.pi+1,fresh.length,...fresh)}}
  setTimeout(()=>K.toast(o.st>was?`💪 ${l.name}: 실력 ${o.st}단계가 됐어요!`:`🌱 ${l.name}: 조금 쉬운 문제로 다져요`),1900)};
K.stateOf=stOf;K.setState=(l,o)=>{ad()[K.levelKey(l)]=o};
})();

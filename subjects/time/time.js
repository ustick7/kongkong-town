/* 시콩 · 시계와 시간 (단계 2 기준: 3시 40분에서 50분 뒤는?) */
'use strict';
(()=>{
const {ri,pick,pickN,shuffle,josa}=K;const b=n=>`<b>${n}</b>`;
const R=(p,ans,o)=>Object.assign({prompt:p,ans:[].concat(ans)},o);
K.css(`.clk{width:min(210px,58vw);height:auto}.clk text{font-family:var(--f-disp);font-size:19px;fill:var(--ink)}.clks{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:nowrap}.clks .clk{width:min(150px,38vw)}`);
const clock=(h,m)=>{const A=(d,r)=>[100+r*Math.sin(d*Math.PI/180),100-r*Math.cos(d*Math.PI/180)].map(x=>x.toFixed(1));let s='<svg class="clk" viewBox="0 0 200 200" role="img" aria-label="시계"><circle cx="100" cy="100" r="93" fill="var(--s-white)" stroke="var(--ink)" stroke-width="5"/>';
  for(let i=0;i<60;i++){const [x,y]=A(i*6,i%5?84:80),[p,q]=A(i*6,89);s+=`<line x1="${x}" y1="${y}" x2="${p}" y2="${q}" stroke="var(--ink)" stroke-width="${i%5?1.4:3.4}"/>`}for(let i=1;i<=12;i++){const [x,y]=A(i*30,66);s+=`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${i}</text>`}
  const [hx,hy]=A((h%12)*30+m/2,42),[mx,my]=A(m*6,74);return s+`<line x1="100" y1="100" x2="${hx}" y2="${hy}" stroke="var(--orange)" stroke-width="9" stroke-linecap="round"/><line x1="100" y1="100" x2="${mx}" y2="${my}" stroke="var(--blue)" stroke-width="5.5" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="var(--ink)"/></svg>`};
const T=t=>{t=((t%720)+720)%720;return [Math.floor(t/60)||12,t%60]};const say=t=>{const [h,m]=T(t);return m?`${h}시 ${m}분`:`${h}시`};
const TM=(p,t,o)=>{const a=T(t);return R(p,a,Object.assign({frame:[0,'시',1,'분'],line:`맞아! ${say(t)}!`},o,{why:g=>g[0]===a[0]&&g[1]!==a[1]?'시는 맞았어! 분을 다시 봐.':g[1]===a[1]?'분은 맞았어! 시를 다시 봐.':(o&&o.w?o.w(g):'')}))};
const NM=['민지','준우','서연','지호','하은','도윤','수아','예준'];const kid=()=>K.kidName(pick(NM));

function read(st){const h=ri(1,12),m=st===1?ri(1,11)*5:ri(1,59);const t=h*60+m;
  if(st>=3&&Math.random()<.5){const k=pick([5,10,15]);const tt=h*60-k;return pick([()=>R(`${b(h+'시 '+k+'분 전')}은 몇 시 몇 분일까요?`,T(tt),{frame:[0,'시',1,'분'],hints:[`${h}시가 되려면 아직 ${k}분이 남았어.`,'60분에서 빼 봐.'],line:`맞아! ${say(tt)}!`}),()=>R(`시계가 ${b(say(tt))}을 가리켜요. 몇 시 몇 분 전이라고 할 수 있을까요?`,[h,k],{frame:[0,'시',1,'분 전'],hints:['다음 정각까지 몇 분 남았을까?',`60 − ${60-k}`],line:`맞아! ${h}시 ${k}분 전!`})])()}
  if(st===4){const d=pick([20,25,35,40]);return TM(`시계가 ${b(d)}분 느려요(실제보다 늦은 시각을 가리켜요). 지금 진짜 시각은?`,t+d,{show:clock(h,m),sig:'slow'+t+d,q:say(t),hints:['느린 시계는 진짜 시각보다 <b>앞 시각</b>을 가리켜.',`시계는 ${say(t)}이야. ${d}분을 더해!`]})}
  return TM('시계를 읽어요',t,{show:clock(h,m),sig:'r'+t,q:say(t),hints:['<b>짧은</b> 주황 바늘이 지나온 숫자가 몇 시야.','긴바늘은 큰 눈금 하나에 5분, 작은 눈금 하나에 1분이야.'],w:g=>g[0]===Math.ceil(m/5)?'두 바늘을 바꿔 읽었을지도 몰라. 짧은 바늘이 시야!':''})}
const EV=['숙제를','그림 그리기를','피아노 연습을','책 읽기를','축구를','블록 놀이를','청소를','만화 보기를'];
function after(st){const d=st===1?pick([10,15,20,30]):st===2?pick([25,30,35,40,45,50]):st===3?pick([65,70,80,90,100]):ri(5,11)*5;const h=ri(1,11),m=st===1?ri(1,Math.floor((55-d)/5))*5:ri(2,11)*5;const t=h*60+m;const ds=d>=60?`${Math.floor(d/60)}시간${d%60?' '+d%60+'분':''}`:d+'분';
  if(st===4){const e=pick([15,20,25]);const s=TM(`${b(say(t))}에 시작한 영화를 ${b('1시간 '+d+'분')} 동안 보고, ${b(e+'분')} 걸려 집에 왔어요. 집에 도착한 시각은 몇 시 몇 분일까요?`,t+60+d+e,{hints:['영화가 끝난 시각부터 구해 봐.',`영화는 ${say(t+60+d)}에 끝났어.`]});return s}
  const back=st>=2&&Math.random()<.4,z=back?t-d:t+d;const h2=back?[d>=60?'거꾸로! 1시간을 먼저 빼 봐.':'시곗바늘을 거꾸로 돌려 봐.',d%60>m?`${say(t)}에서 ${m}분을 빼면 ${say(t-m)}. 거기서 ${d%60-m}분을 더 빼 볼까?`:`${m}분에서 ${d%60}분을 빼 봐.`]:['60분이 되면 1시간이 늘어나.',m+d%60>=60?`${say(t)}에서 ${60-m}분이 지나면 ${say(t+60-m)}야.`:`${m}분에 ${d%60}분을 더해 봐.`];
  if(!back&&Math.random()<.4)return TM(`${kid()}는 ${pick(EV)} ${b(say(t))}에 시작해서 ${b(ds)} 동안 했어요. 끝난 시각은 몇 시 몇 분일까요?`,z,{hints:h2});
  return TM(`${b(say(t))}에서 ${b(ds)} ${back?'<b>전</b>은':'뒤는'} 몇 시 몇 분일까요?`,z,{hints:h2})}
function dur(st){const h=ri(1,10),m=ri(0,11)*5,d=st===1?pick([10,20,30,40]):st===2?ri(5,11)*5:st===3?ri(13,22)*5:ri(20,34)*5;const t=h*60+m;const e=kid();
  if(st===1&&m+d>60)return dur(st);const H=['시작한 시각에서 끝난 시각까지 바늘을 움직여 봐.',m+d>60?`먼저 ${say(t)}에서 ${say(t+60-m)}까지는 ${60-m}분!`:`${m}분에서 ${m+d}분까지야.`];
  const p=`${e}는 ${pick(EV)} ${b(say(t))}에 시작해서 ${b(say(t+d))}에 끝냈어요. `;
  return st<=2?R(p+'몇 분 동안 했을까요?',d,{unit:'분',hints:H,line:`맞아! ${d}분!`}):R(p+'몇 시간 몇 분 동안 했을까요?',[Math.floor(d/60),d%60],{frame:[0,'시간',1,'분'],hints:['1시간씩 먼저 세어 봐.',`${say(t)}에서 1시간 뒤는 ${say(t+60)}!`],line:`맞아! ${Math.floor(d/60)}시간 ${d%60}분!`})}
function conv(st){const h=ri(1,st+1),m=st===1?pick([10,20,30]):ri(2,11)*5;const t=h*60+m;const a=[()=>R(`${b(h)}시간 ${b(m)}분은 몇 분일까요?`,t,{unit:'분',hints:['1시간은 <b>60분</b>이야.',`${h}시간은 ${h*60}분!`]})];
  if(st>=2)a.push(()=>R(`${b(t)}분은 몇 시간 몇 분일까요?`,[h,m],{frame:[0,'시간',1,'분'],hints:['60분씩 묶어 봐.',`${t} − 60 = ${t-60}`]}),()=>{const s=ri(8,11),e=ri(1,5);return R(`${b('오전 '+s+'시')}부터 ${b('오후 '+e+'시')}까지는 몇 시간일까요?`,12-s+e,{unit:'시간',hints:['낮 12시까지 먼저 세어 봐.',`오전 ${s}시부터 낮 12시까지는 ${12-s}시간이야.`]})});
  if(st>=3)a.push(()=>{const d=ri(1,3),k=ri(2,20);return R(`${b(d)}일 ${b(k)}시간은 모두 몇 시간일까요?`,d*24+k,{unit:'시간',hints:['하루는 <b>24시간</b>이야.',`${d}일은 ${d*24}시간!`]})});return pick(a)()}
const D=['일요일','월요일','화요일','수요일','목요일','금요일','토요일'];const DM=[31,28,31,30,31,30,31,31,30,31,30,31];
const dayCard=(p,i,o)=>Object.assign({type:'spell',prompt:p,ans:[D[i]],cards:D.slice(1).concat(D[0]),label:'요일을 눌러요',say:'요일을 골라 봐!',line:`맞아! ${D[i]}!`},o);
function calHTML(m,f,n){let s='<table class="dtab" style="font-size:15px"><tr>'+['일','월','화','수','목','금','토'].map(x=>`<th style="padding:4px 8px">${x}</th>`).join('')+'</tr><tr>'+'<td></td>'.repeat(f);for(let d=1;d<=n;d++){s+=`<td style="padding:4px 6px">${d}</td>`;if((f+d)%7===0&&d<n)s+='</tr><tr>'}const r=(f+n)%7;if(r)s+='<td></td>'.repeat(7-r);return `<div style="width:100%;font-size:18px;font-family:var(--f-disp)">${m}월</div>`+s+'</tr></table>'}
function cal(st){const w=ri(0,6),d=ri(1,14),m=ri(1,12);const T1=[()=>{const n=st===1?ri(2,6):st===2?ri(8,14):ri(15,40);return dayCard(`오늘은 ${b(D[w])}이에요. ${b(n)}일 뒤는 무슨 요일일까요?`,(w+n)%7,{hints:['7일이 지나면 <b>같은 요일</b>이야!',n>=7?`${n}일은 ${Math.floor(n/7)}주와 ${n%7}일이야.`:'하루씩 차례로 세어 봐.']})},
   ()=>{const k=st===1?1:ri(2,3);const a=d+7*k;return a>28?cal(st):R(`오늘은 ${b(m)}월 ${b(d)}일이에요. ${b(k)}주일 뒤는 몇 월 며칠일까요?`,[m,a],{frame:[0,'월',1,'일'],hints:['1주일은 <b>7일</b>이야.',`${k}주일은 ${7*k}일!`]})}];
  if(st>=2)T1.push(()=>{const f=ri(0,6),i=ri(0,6),k=ri(2,3);const first=(i-f+7)%7+1;const a=first+7*(k-1);return R(`달력을 보고 답해요. ${b(m)}월의 ${b(['','첫','두','세'][k])} 번째 ${b(D[i])}은 며칠일까요?`,a,{show:calHTML(m,f,DM[m-1]),sig:'cal'+[m,f,i,k],unit:'일',hints:[`${D[i]} 줄을 세로로 따라가 봐.`,`첫 번째 ${D[i]}은 ${first}일이야.`]})},
    ()=>{const x=ri(3,9),y=x+ri(8,18);return R(`방학이 ${b(m)}월 ${b(x)}일에 시작해서 ${b(m)}월 ${b(y)}일에 끝나요. 방학은 모두 며칠일까요?`,y-x+1,{unit:'일',hints:['시작하는 날과 끝나는 날도 <b>모두</b> 방학이야!','3일부터 5일까지는 3, 4, 5. 며칠이지?'],why:g=>g[0]===y-x?'시작하는 날도 세어야 해!':''})});
  if(st>=3)T1.push(()=>{const mm=pick([1,3,4,5,6,7,8,9,10]),x=DM[mm-1]-ri(2,8),n=ri(10,16);return R(`${b(mm)}월은 ${b(DM[mm-1])}일까지 있어요. ${b(mm)}월 ${b(x)}일에서 ${b(n)}일 뒤는 몇 월 며칠일까요?`,[mm+1,x+n-DM[mm-1]],{frame:[0,'월',1,'일'],hints:[`${mm}월이 끝나려면 ${DM[mm-1]-x}일 남았어.`,'남은 날은 다음 달에서 세어 봐.']})});
  return pick(T1)()}
/* 학교 끝난 뒤의 계획표라서 오후 1시~3시에 시작해요 */
const PL=[['간식 먹기','🍪'],['놀이터','🛝'],['축구','⚽'],['피아노','🎹'],['숙제','📝'],['그림 그리기','🎨'],['방 청소','🧹'],['책 읽기','📖']];
function plan(st){const n=st===1?3:4;const it=pickN(PL,n).sort((x,y)=>PL.indexOf(x)-PL.indexOf(y));let t=ri(1,3)*60+ri(0,5)*(st===1?30:10);const row=it.map(x=>{const d=(st===1?pick([30,60]):pick([20,30,40,50,70]));const r=[x,t,t+d];t+=d+(st>=3?pick([0,10]):0);return r});
  const show=`<table class="dtab" style="font-size:16px"><tr><th>할 일</th><th>시작</th><th>끝</th></tr>${row.map(r=>`<tr><td>${r[0][1]} ${r[0][0]}</td><td>${say(r[1])}</td><td>${say(r[2])}</td></tr>`).join('')}</table>`;const base={show,q:row.map(r=>r[0][0]+' '+say(r[1])+'~'+say(r[2])).join(', '),sig:row.map(r=>r[0][0]+r[1]).join()};
  const i=ri(0,n-1),len=row.map(r=>r[2]-r[1]);const Q=[()=>R(`계획표를 보고 답해요. ${b(row[i][0][0])}${josa(row[i][0][0],'은')} 몇 분 동안 할까요?`,len[i],Object.assign({},base,{sig:base.sig+i,unit:'분',hints:['그 줄의 시작과 끝을 찾아봐.',`${say(row[i][1])}부터 ${say(row[i][2])}까지야.`]}))];
  if(st>=2)Q.push(()=>R('계획표를 보고 답해요. 가장 오래 하는 일은 몇 분 동안 할까요?',Math.max(...len),Object.assign({},base,{sig:base.sig+'m',unit:'분',hints:['줄마다 몇 분인지 적어 봐.',`첫 번째 일은 ${len[0]}분!`]})),()=>{const [x,y]=pickN([...Array(n).keys()],2);return R(`계획표를 보고 답해요. ${b(row[x][0][0])}${josa(row[x][0][0],'와')} ${b(row[y][0][0])}에 쓰는 시간은 모두 몇 분일까요?`,len[x]+len[y],Object.assign({},base,{sig:base.sig+x+y,unit:'분',hints:['두 일의 시간을 따로 구해 봐.',`${row[x][0][0]}${josa(row[x][0][0],'은')} ${len[x]}분!`]}))});
  return pick(Q)()}
const sl=s=>`<div class="say-line">${s}</div>`;
K.newArea('clock',{id:'time',name:'시계와 시간',desc:'몇 분 뒤, 몇 분 동안',emoji:'⏰',color:'#FFE6F0',hello:'째깍째깍! 시계를 돌려 볼까?',
  tip:{t:'60분이 되면 1시간',b:`<p>3시 40분에서 50분 뒤는 20분을 먼저 보내 4시를 만들고, 남은 30분을 더하면 쉬워요.</p>${sl('4시가 되려면 몇 분이 더 지나야 할까?')}`},
  levels:[{id:'after',name:'몇 분 뒤, 몇 분 전',desc:'3시 40분에서 50분 뒤',emoji:'⏩',mk:after},{id:'read',name:'시계 읽기',desc:'1분까지 정확히',emoji:'🕒',mk:read},{id:'dur',name:'걸린 시간',desc:'얼마 동안 했을까?',emoji:'⏳',mk:dur},{id:'conv',name:'시간과 분',desc:'1시간은 60분',emoji:'🔄',mk:conv}]});
K.newArea('clock',{id:'date',name:'달력과 계획표',desc:'며칠 뒤, 무슨 요일',emoji:'🗓️',color:'#E3F6E0',
  tip:{t:'7일마다 같은 요일',b:`<p>진짜 달력을 놓고 손가락으로 짚어 보면 좋아요.</p>${sl('일주일 뒤는 무슨 요일일까?')}`},
  levels:[{id:'cal',name:'날짜와 요일',desc:'10일 뒤는 무슨 요일?',emoji:'🗓️',mk:cal},{id:'plan',name:'계획표 읽기',desc:'언제 무엇을 할까?',emoji:'📋',mk:plan}]});
})();

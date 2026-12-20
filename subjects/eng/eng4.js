/* 영콩 4 · 읽고 쓰는 힘 (학습지 단골 문제): 빠진 글자 채우기, 바른 철자 고르기, 낱말 순서로 문장 만들기, 읽고 수수께끼 풀기 */
'use strict';
(()=>{
const {quiz}=K.TYPES;
const W={cat:['🐱','고양이'],dog:['🐶','강아지'],pig:['🐷','돼지'],fox:['🦊','여우'],bee:['🐝','벌'],hen:['🐔','암탉'],ant:['🐜','개미'],bus:['🚌','버스'],hat:['🎩','모자'],
 cup:['☕','컵'],pen:['🖊️','펜'],bed:['🛏️','침대'],box:['📦','상자'],bag:['🎒','가방'],map:['🗺️','지도'],egg:['🥚','달걀'],sun:['🌞','해'],car:['🚗','자동차'],bug:['🐛','벌레'],
 cap:['🧢','야구모자'],leg:['🦵','다리'],six:['6️⃣','여섯'],ten:['🔟','열'],net:['🥅','그물'],jet:['✈️','제트기'],log:['🪵','통나무'],fan:['🪭','부채'],pan:['🍳','프라이팬'],
 frog:['🐸','개구리'],duck:['🦆','오리'],fish:['🐟','물고기'],bird:['🐦','새'],cake:['🎂','케이크'],milk:['🥛','우유'],star:['⭐','별'],tree:['🌳','나무'],ball:['⚽','공'],
 book:['📖','책'],kite:['🪁','연'],ship:['🚢','배'],moon:['🌙','달'],lion:['🦁','사자'],bear:['🐻','곰'],corn:['🌽','옥수수'],hand:['✋','손'],nose:['👃','코'],sock:['🧦','양말'],
 door:['🚪','문'],rain:['🌧️','비'],king:['🤴','왕'],bell:['🔔','종'],boat:['⛵','돛단배'],coat:['🧥','외투'],crab:['🦀','게'],drum:['🥁','북'],gift:['🎁','선물'],goat:['🐐','염소'],
 leaf:['🍃','잎'],ring:['💍','반지'],rose:['🌹','장미'],tent:['⛺','텐트'],wolf:['🐺','늑대'],bike:['🚲','자전거'],
 apple:['🍎','사과'],grape:['🍇','포도'],bread:['🍞','빵'],horse:['🐴','말'],tiger:['🐯','호랑이'],zebra:['🦓','얼룩말'],juice:['🧃','주스'],pizza:['🍕','피자'],mouse:['🐭','생쥐'],
 snake:['🐍','뱀'],sheep:['🐑','양'],whale:['🐳','고래'],robot:['🤖','로봇'],train:['🚆','기차'],house:['🏠','집'],chair:['🪑','의자'],clock:['🕰️','시계'],lemon:['🍋','레몬'],
 piano:['🎹','피아노'],spoon:['🥄','숟가락'],panda:['🐼','판다'],candy:['🍬','사탕'],cloud:['☁️','구름']};
const KEYS=Object.keys(W),AB='abcdefghijklmnopqrstuvwxyz',VOW='aeiou';
const en=t=>`<span class="en">${t}</span>`;
const sayEn=(t,r=.8)=>({text:t,lang:'en-US',rate:r});
const letter=c=>({v:c,html:en(c)});
const card=w=>`<span class="big">${W[w][0]}</span><div class="muted" style="font-size:16px;width:100%;text-align:center">${W[w][1]}</div>`;

/* 빠진 글자 채우기: 그림 보고 c _ t, 단계가 오를수록 가운데·두 글자 */
function mkMiss(lv){const pool=KEYS.filter(w=>lv===1?w.length===3:lv===2?w.length===4:w.length===5);const w=K.pick(pool);
  let holes;if(lv===1)holes=[1];else if(lv===2)holes=[K.ri(1,2)];else{const a=K.ri(0,4);let b=K.ri(0,4);while(b===a)b=K.ri(0,4);holes=[a,b].sort()}
  const ans=holes.map(i=>w[i]);const isV=c=>VOW.includes(c);
  const pool2=[...new Set(ans.flatMap(c=>(isV(c)?VOW:'bcdfghklmnprstw').split('')))].filter(c=>!ans.includes(c));
  const opts=K.shuffle([...new Set(ans)].concat(K.pickN(pool2,4-new Set(ans).size+(holes.length>1?1:0)))).map(letter);
  let k=0;const frame=w.split('').map((c,i)=>holes.includes(i)?k++:`<span class="word en" style="font-size:38px">${c}</span>`);
  return {type:'quiz',skill:lv===1?'miss3':lv===2?'miss4':'miss5',word:w,prompt:'그림을 보고 <b>빠진 글자</b>를 칸에 놓아요',listen:sayEn(w),show:card(w),tight:true,frame,ans,opts,join:'',
    hints:[()=>{K.speakLang(w,'en-US',.5);K.say('천천히 들어 봐. 빈칸 자리에서 무슨 소리가 나?')},()=>K.say(`${holes.length>1?'첫 빈칸':'빈칸'}은 ${isV(ans[0])?'모음(a, e, i, o, u)':'자음'} 소리야.`)],
    line:`맞아! ${w.split('').join('-')}, ${w}!`,speak:sayEn(w)}}
/* 바르게 쓴 낱말 고르기: 한 글자만 바꾼 가짜 철자와 섞어요 */
const twist=w=>{for(let t=0;t<30;t++){const i=K.ri(0,w.length-1),c=w[i];const pool=(VOW.includes(c)?VOW:'bcdfgklmnprstvw').split('').filter(x=>x!==c);const x=w.slice(0,i)+K.pick(pool)+w.slice(i+1);if(x!==w&&!W[x])return x}
  return w.split('').reverse().join('')};
function mkRight(){const w=K.pick(KEYS);const wr=new Set();for(let t=0;t<40&&wr.size<2;t++)wr.add(twist(w));
  if(Math.random()<.35&&w.length>3){const sw=w.slice(0,1)+w[2]+w[1]+w.slice(3);if(sw!==w&&!W[sw])wr.add(sw)}
  const opts=K.shuffle([w].concat([...wr].slice(0,2)));
  return {type:'quiz',skill:'rightsp',word:w,prompt:'그림 이름을 <b>바르게 쓴 것</b>을 칸에 놓아요',show:card(w),frame:[0],ans:[w],wide:true,opts:opts.map(x=>({v:x,html:`<span class="en" style="font-size:26px">${x}</span>`})),
    hints:[()=>{K.speakLang(w,'en-US',.55);K.say('천천히 들려줄게. 글자 하나하나 소리를 맞춰 봐.')},`첫 글자는 ${en(w[0])}, 끝 글자는 ${en(w[w.length-1])}야.`],
    line:`맞아! ${w}!`,speak:sayEn(w),why:g=>`${g[0]}? 한 글자가 달라. 소리 내어 비교해 봐!`}}
/* 낱말 순서로 문장 만들기 */
const SENT=[['I like apples.','🍎','나는 사과를 좋아해요.'],['I see a cat.','🐱','고양이가 보여요.'],['I have a ball.','⚽','나는 공이 있어요.'],['It is big.','🐘','그건 커요.'],
 ['I can swim.','🏊','나는 헤엄칠 수 있어요.'],['I am happy.','😄','나는 기뻐요.'],['The sun is hot.','🌞','해가 뜨거워요.'],['I like red.','🟥','나는 빨간색을 좋아해요.'],
 ['This is my dog.','🐶','이건 내 강아지예요.'],['I can run fast.','🏃','나는 빨리 달릴 수 있어요.'],['The bird can fly.','🐦','새는 날 수 있어요.'],['I see two cats.','🐱🐱','고양이 두 마리가 보여요.'],
 ['It is a fish.','🐟','그건 물고기예요.'],['I have a red hat.','🎩','나는 빨간 모자가 있어요.'],['The frog is green.','🐸','개구리는 초록색이에요.'],['I am seven.','7️⃣','나는 일곱 살이에요.'],
 ['I like to read.','📖','나는 읽는 걸 좋아해요.'],['The cake is big.','🎂','케이크가 커요.'],['I see the moon.','🌙','달이 보여요.'],['My bag is blue.','🎒','내 가방은 파란색이에요.'],
 ['The dog can jump.','🐕','강아지는 뛸 수 있어요.'],['I eat bread.','🍞','나는 빵을 먹어요.'],['I drink milk.','🥛','나는 우유를 마셔요.'],['The ball is round.','⚽','공은 둥글어요.'],
 ['I love my mom.','👩','나는 엄마를 사랑해요.'],['Look at the star.','⭐','별을 봐요.'],['Open the door.','🚪','문을 열어요.'],['The lion is strong.','🦁','사자는 힘이 세요.'],
 ['I have three pens.','🖊️','나는 펜이 세 개 있어요.'],['It is cold today.','❄️','오늘은 추워요.'],
 ['I see a dog.','🐶','강아지가 보여요.'],['I like cake.','🎂','나는 케이크를 좋아해요.'],['I have a kite.','🪁','나는 연이 있어요.'],['I can jump.','🦘','나는 뛸 수 있어요.'],['I am hungry.','🤤','나는 배고파요.'],
 ['It is small.','🐭','그건 작아요.'],['It is red.','🍎','그건 빨개요.'],['I love you.','💗','사랑해요.'],['I like bananas.','🍌','나는 바나나를 좋아해요.'],['I see a bus.','🚌','버스가 보여요.'],
 ['I can sing.','🎤','나는 노래할 수 있어요.'],['I am tired.','😩','나는 피곤해요.'],['It is hot.','🔥','그건 뜨거워요.'],['I have a cat.','🐱','나는 고양이가 있어요.'],['I can dance.','💃','나는 춤출 수 있어요.'],
 ['The cat is black.','🐈‍⬛','고양이는 까매요.'],['I like my school.','🏫','나는 우리 학교가 좋아요.'],['The tree is tall.','🌳','나무가 키가 커요.'],['I can ride a bike.','🚲','나는 자전거를 탈 수 있어요.'],
 ['She has a doll.','🪆','그 아이는 인형이 있어요.'],['He is my friend.','🧒','그 아이는 내 친구예요.'],['The duck can swim.','🦆','오리는 헤엄칠 수 있어요.'],['I see a big ship.','🚢','큰 배가 보여요.']];
function mkOrder(lv){const pool=SENT.filter(s=>{const n=s[0].split(' ').length;return lv===1?n===3:n>=4});const [t,e,ko]=K.pick(pool);const ws=t.split(' ');
  const fr=[];ws.forEach((_,i)=>{fr.push(i)});
  return {type:'quiz',skill:lv===1?'order3':'order4',word:t,prompt:`낱말을 순서대로 놓아 문장을 만들어요 <span class="muted">(${ko})</span>`,show:`<span class="big">${e}</span>`,listen:sayEn(t),
    frame:fr,ans:ws,opts:K.shuffle([...new Set(ws)]).map(x=>({v:x,html:`<span class="en" style="font-size:22px">${x}</span>`})),join:' ',
    hints:[()=>{K.speakLang(t,'en-US',.6);K.say('문장을 천천히 들려줄게!')},`문장은 대문자로 시작해. 첫 낱말은 <b>${en(ws[0])}</b>야. 마침표(.)가 있는 낱말은 맨 끝!`],
    line:`맞아! ${t}`,speak:sayEn(t)}}
/* 읽고 수수께끼 풀기 */
const RID=[['It is yellow. Monkeys like it.','banana','🍌',['🍎','🍇','🥕']],['It is red. It is a fruit.','apple','🍎',['🍌','🥦','🍋']],['It can fly. It says tweet.','bird','🐦',['🐟','🐶','🐢']],
 ['It can swim. It lives in water.','fish','🐟',['🐦','🐱','🐴']],['It is big. It has a long nose.','elephant','🐘',['🐭','🐰','🐸']],['It is hot. It is in the sky.','sun','🌞',['❄️','🌧️','🌳']],
 ['It says meow. It likes fish.','cat','🐱',['🐶','🐮','🐷']],['It says woof. It likes bones.','dog','🐶',['🐱','🐔','🐑']],['You read it. It has pages.','book','📖',['⚽','🎩','🚗']],
 ['You wear it on your head.','hat','🎩',['🧦','👟','🧤']],['It has four wheels. You ride in it.','car','🚗',['🚲','⛵','✈️']],['It is white and cold. It falls in winter.','snow','❄️',['🌞','🌈','🍂']],
 ['It is green. It jumps. It says ribbit.','frog','🐸',['🐢','🐍','🐊']],['It is long. It has no legs.','snake','🐍',['🐛','🦎','🐌']],['You sleep in it.','bed','🛏️',['🪑','🛁','🚪']],
 ['It is sweet. You eat it on your birthday.','cake','🎂',['🍞','🥚','🧀']],['It is white. You drink it.','milk','🥛',['🍞','🍕','🍳']],['It has black and white stripes.','zebra','🦓',['🐴','🐼','🐯']],
 ['It tells the time.','clock','🕰️',['📻','📺','💡']],['It is in the sky at night. It shines.','moon','🌙',['🌞','☁️','🌈']],['It is orange. Rabbits like it.','carrot','🥕',['🍆','🌽','🥒']],
 ['It has eight legs. It makes webs.','spider','🕷️',['🐜','🐝','🦋']],['You use it when it rains.','umbrella','☂️',['🕶️','🧢','🧤']],['It is a big animal. It says moo.','cow','🐮',['🐷','🐑','🐴']]];
function mkRiddle(){const [t,w,e,wrong]=K.pick(RID);const opts=K.shuffle([e].concat(wrong));
  return {type:'quiz',skill:'riddle',word:w,prompt:'영어 문장을 읽고 무엇인지 맞혀요',show:`<span class="word en" style="font-size:26px;line-height:1.4">${t}</span>`,listen:sayEn(t,.75),frame:[0],ans:[e],
    opts:opts.map(x=>({v:x,html:`<span class="em">${x}</span>`})),hints:[()=>{K.speakLang(t,'en-US',.6);K.say('천천히 읽어 줄게. 아는 낱말을 찾아 봐!')},`정답은 ${en(w[0])}로 시작하는 낱말이야.`],
    line:`맞아! It is a ${w}!`,speak:sayEn(w)}}

const S=(n,fn)=>()=>K.makeSet(n,fn);
K.area('eng',{id:'wordwork',name:'읽고 쓰기',desc:'빠진 글자, 철자, 문장 만들기',emoji:'📝',color:'#FFE6F0',hello:'영어 낱말과 문장을 읽고 써 볼까?',types:{quiz},
  skills:{miss3:'빠진 글자(3글자)',miss4:'빠진 글자(4글자)',miss5:'빠진 글자 두 개',rightsp:'바른 철자 고르기',order3:'문장 만들기(3낱말)',order4:'문장 만들기(4낱말)',riddle:'읽고 수수께끼'},
  tip:{t:'소리와 글자 잇기',b:`<p>학습지에서 많이 나오는 <b>빠진 글자, 바른 철자, 문장 순서</b> 문제예요. 맞힌 뒤에는 낱말이나 문장을 꼭 소리 내어 읽게 해 주세요.</p><div class="say-line">c, a, t… 빨리 읽으면? cat!</div><p>문장 만들기는 '대문자로 시작, 마침표로 끝'을 알려 주면 순서를 쉽게 찾아요.</p>`},
  levels:[{id:'m1',name:'빠진 글자 (3글자)',desc:'c _ t',emoji:'🐱',age:6,gen:S(6,()=>mkMiss(1))},
   {id:'m2',name:'빠진 글자 (4글자)',desc:'fr _ g',emoji:'🐸',age:7,gen:S(6,()=>mkMiss(2))},
   {id:'m3',name:'빠진 글자 두 개',desc:'a _ p _ e',emoji:'🍎',age:8,gen:S(5,()=>mkMiss(3))},
   {id:'r1',name:'바른 철자 고르기',desc:'cat? cet? cot?',emoji:'✅',age:7,gen:S(6,mkRight)},
   {id:'o1',name:'문장 만들기',desc:'I / like / apples.',emoji:'🧩',age:7,gen:S(5,()=>mkOrder(1))},
   {id:'o2',name:'긴 문장 만들기',desc:'4~5낱말 문장',emoji:'🧱',age:8,gen:S(5,()=>mkOrder(2))},
   {id:'q1',name:'읽고 수수께끼',desc:'It is yellow…',emoji:'🕵️',age:8,gen:S(5,mkRiddle)}]});
})();

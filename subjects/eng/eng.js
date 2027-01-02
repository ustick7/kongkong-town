/* 영콩 · 영어
   - 네 걸음 영어: 한 낱말을 듣기 → 따라 말하기 → 쓰기 → 문장 읽기 → 문장 말하기로 이어서 배워요
   - 이야기 영어: 짧은 이야기를 듣고, 따라 말하고, 읽고, 문장을 만들어요
   - 듣기 / 말하기 / 읽기 / 쓰기를 따로 골라 할 수도 있어요 */
'use strict';
(()=>{
const {ri,pick,pickN,shuffle}=K;
/* [낱말, 그림, 뜻, 문장, 문장 뜻] : 단계마다 */
const W={1:[
['cat','🐱','고양이','I have a cat.','나는 고양이가 있어요.'],['dog','🐶','개','The dog is big.','그 개는 커요.'],['sun','☀️','해','The sun is hot.','해는 뜨거워요.'],['bus','🚌','버스','I see a red bus.','빨간 버스가 보여요.'],['egg','🥚','달걀','I like eggs.','나는 달걀을 좋아해요.'],
['hat','🎩','모자','This is my hat.','이것은 내 모자예요.'],['pig','🐷','돼지','The pig is pink.','그 돼지는 분홍색이에요.'],['box','📦','상자','Open the box.','상자를 열어요.'],['cup','🥤','컵','I have two cups.','나는 컵이 두 개 있어요.'],['bed','🛏️','침대','The cat is on the bed.','고양이가 침대 위에 있어요.'],
['milk','🥛','우유','I drink milk.','나는 우유를 마셔요.'],['fish','🐟','물고기','Fish can swim.','물고기는 헤엄칠 수 있어요.'],['ball','⚽','공','Kick the ball.','공을 차요.'],['book','📖','책','I read a book.','나는 책을 읽어요.'],['star','⭐','별','I see many stars.','별이 많이 보여요.'],
['tree','🌳','나무','The bird is in the tree.','새가 나무에 있어요.'],['cake','🍰','케이크','This cake is good.','이 케이크는 맛있어요.'],['duck','🦆','오리','The duck is yellow.','그 오리는 노란색이에요.'],['frog','🐸','개구리','A frog can jump.','개구리는 뛸 수 있어요.'],['moon','🌙','달','Look at the moon.','달을 봐요.'],
['rain','🌧️','비','I do not like rain.','나는 비를 좋아하지 않아요.'],['door','🚪','문','Close the door.','문을 닫아요.']],
2:[
['apple','🍎','사과','I have two red apples.','나는 빨간 사과가 두 개 있어요.'],['water','💧','물','I want some water.','나는 물을 좀 마시고 싶어요.'],['happy','😊','행복한','I am happy today.','나는 오늘 행복해요.'],['house','🏠','집','My house is small.','우리 집은 작아요.'],['chair','🪑','의자','The cat is under the chair.','고양이가 의자 아래에 있어요.'],
['bread','🍞','빵','I eat bread and milk.','나는 빵과 우유를 먹어요.'],['tiger','🐯','호랑이','The tiger runs fast.','호랑이는 빨리 달려요.'],['mouse','🐭','쥐','The mouse is very small.','그 쥐는 아주 작아요.'],['green','🟩','초록색','I have a green hat.','나는 초록색 모자가 있어요.'],['sleep','😴','자다','I sleep at nine.','나는 아홉 시에 자요.'],
['train','🚆','기차','We go by train.','우리는 기차를 타고 가요.'],['grape','🍇','포도','She likes grapes.','그 여자아이는 포도를 좋아해요.'],['snow','❄️','눈','I play in the snow.','나는 눈 속에서 놀아요.'],['ship','🚢','배','The ship is on the sea.','배가 바다 위에 있어요.'],['bird','🐦','새','The bird can fly.','그 새는 날 수 있어요.'],
['hand','✋','손','Wash your hands.','손을 씻어요.'],['shoes','👟','신발','My shoes are new.','내 신발은 새것이에요.'],['clock','⏰','시계','The clock is on the desk.','시계가 책상 위에 있어요.'],['lunch','🍱','점심','We eat lunch at school.','우리는 학교에서 점심을 먹어요.'],['mother','👩','어머니','My mother is a doctor.','우리 어머니는 의사예요.'],
['horse','🐴','말','The horse is brown.','그 말은 갈색이에요.'],['music','🎵','음악','I like music.','나는 음악을 좋아해요.'],['robot','🤖','로봇','He has a robot.','그 남자아이는 로봇이 있어요.'],['zebra','🦓','얼룩말','A zebra is black and white.','얼룩말은 검은색과 흰색이에요.']],
3:[
['school','🏫','학교','I go to school at eight.','나는 여덟 시에 학교에 가요.'],['friend','🧒','친구','Tom is my best friend.','톰은 나의 가장 친한 친구예요.'],['rabbit','🐰','토끼','The rabbit has long ears.','그 토끼는 귀가 길어요.'],['orange','🍊','오렌지','There are five oranges.','오렌지가 다섯 개 있어요.'],['yellow','🟨','노란색','She has a yellow bag.','그 여자아이는 노란 가방이 있어요.'],
['monkey','🐵','원숭이','The monkey is eating a banana.','원숭이가 바나나를 먹고 있어요.'],['banana','🍌','바나나','I want three bananas.','나는 바나나 세 개를 원해요.'],['window','🪟','창문','Please open the window.','창문을 열어 주세요.'],['pencil','✏️','연필','Can I use your pencil?','네 연필을 써도 될까?'],['flower','🌷','꽃','I give my mom a flower.','나는 엄마께 꽃을 드려요.'],
['winter','⛄','겨울','It is cold in winter.','겨울에는 추워요.'],['summer','🏖️','여름','We swim in summer.','우리는 여름에 수영해요.'],['family','👨‍👩‍👧','가족','I love my family.','나는 우리 가족을 사랑해요.'],['hungry','🤤','배고픈','I am hungry now.','나는 지금 배가 고파요.'],['brush','🪥','솔질하다','I brush my teeth.','나는 이를 닦아요.'],
['doctor','🧑‍⚕️','의사','The doctor helps sick people.','의사는 아픈 사람을 도와요.'],['spring','🌸','봄','Flowers bloom in spring.','봄에는 꽃이 피어요.'],['turtle','🐢','거북','The turtle walks slowly.','거북은 천천히 걸어요.'],['kitchen','🍳','부엌','Dad is in the kitchen.','아빠는 부엌에 계세요.'],['birthday','🎂','생일','Today is my birthday.','오늘은 내 생일이에요.'],
['carrot','🥕','당근','Rabbits like carrots.','토끼는 당근을 좋아해요.'],['cloud','☁️','구름','The cloud looks like a bear.','그 구름은 곰처럼 생겼어요.'],['sister','👧','여자 형제','My sister can ride a bike.','내 여동생은 자전거를 탈 수 있어요.'],['bridge','🌉','다리','The bus is on the bridge.','버스가 다리 위에 있어요.']],
4:[
['umbrella','☂️','우산','It is raining, so I need an umbrella.','비가 와서 우산이 필요해요.'],['elephant','🐘','코끼리','An elephant is bigger than a dog.','코끼리는 개보다 더 커요.'],['breakfast','🍳','아침밥','I eat breakfast before school.','나는 학교 가기 전에 아침밥을 먹어요.'],['library','📚','도서관','We read books in the library.','우리는 도서관에서 책을 읽어요.'],['bicycle','🚲','자전거','I ride my bicycle after school.','나는 학교가 끝나고 자전거를 타요.'],
['teacher','🧑‍🏫','선생님','My teacher is very kind.','우리 선생님은 아주 친절하세요.'],['weather','🌤️','날씨','How is the weather today?','오늘 날씨는 어때요?'],['hospital','🏥','병원','She is sick, so she goes to the hospital.','그 여자아이는 아파서 병원에 가요.'],['airplane','✈️','비행기','The airplane flies in the sky.','비행기가 하늘을 날아요.'],['tomorrow','📅','내일','We will go to the zoo tomorrow.','우리는 내일 동물원에 갈 거예요.'],
['vegetable','🥦','채소','Vegetables are good for you.','채소는 몸에 좋아요.'],['penguin','🐧','펭귄','A penguin is a bird, but it cannot fly.','펭귄은 새지만 날지 못해요.'],['homework','📝','숙제','I do my homework before dinner.','나는 저녁 먹기 전에 숙제를 해요.'],['favorite','💖','가장 좋아하는','What is your favorite color?','네가 가장 좋아하는 색은 뭐야?'],['dinosaur','🦕','공룡','I have a big dinosaur book.','나는 큰 공룡 책이 있어요.'],['rainbow','🌈','무지개','Look at the beautiful rainbow!','아름다운 무지개를 봐!'],
['giraffe','🦒','기린','A giraffe has a very long neck.','기린은 목이 아주 길어요.'],['mountain','⛰️','산','We climb the mountain with Dad.','우리는 아빠와 함께 산에 올라요.'],['firefighter','🧑‍🚒','소방관','The firefighter is very brave.','그 소방관은 아주 용감해요.'],['butterfly','🦋','나비','A butterfly is on the flower.','나비가 꽃 위에 있어요.'],['yesterday','⏪','어제','I was sick yesterday.','나는 어제 아팠어요.'],['thirsty','🥵','목마른','I am thirsty after soccer.','나는 축구를 하고 나서 목이 말라요.']]};
Object.entries(W).forEach(([s,a])=>a.forEach(w=>w.st=+s));
const near=st=>st===1||Math.random()<.75?W[st]:W[st].concat(W[st-1]);
const wsig=(p,s)=>Object.assign(p,{sig:s});
const L=t=>({text:t,lang:'en-US'});
/* 영어 지문을 문장으로 나눠요 (enText: 문장마다 눌러서 들어요) */
const sents=t=>t.match(/[^.?!]+[.?!]+/g).map(x=>x.trim());
const low=t=>t.toLowerCase();
/* 철자 카드: 답 글자 + 헷갈리는 글자 */
const spellCards=(w,k)=>shuffle([...w].concat(pickN([...'abcdefghiklmnoprstuwy'].filter(c=>!w.includes(c)),k)));
const step=(n,t)=>`<span class="tag" style="background-color:var(--purple)">${n}걸음 ${t}</span> `;
const others=(w,i,n=3)=>pickN(near(w.st).filter(x=>x!==w&&x[2]!==w[2]),n).map(x=>x[i]);

/* 한 낱말의 걸음들 */
const hearWord=w=>({type:'pick',skill:'listen',word:w[0],noread:true,prompt:'잘 듣고, 무슨 뜻인지 골라요',listen:L(w[0]),opts:shuffle([w[2]].concat(others(w,2))),ans:w[2],hints:['🔊 <b>천천히</b> 단추로 한 번 더 들어 봐.',`이 낱말은 <b>${w[0][0]}</b>(으)로 시작해.`],line:`맞아! ${w[0]}, ${w[2]}!`});
const sayWord=w=>({type:'say',skill:'speak',word:w[0],prompt:'듣고 <b>크게 따라 말해요</b>',show:`<span class="big">${w[1]}</span><div class="muted" style="font-size:16px;width:100%;text-align:center">${w[2]}</div>`,talk:{text:w[0],lang:'en-US'},line:`멋져! ${w[0]}!`});
const writeWord=(w,k=2)=>({type:'spell',skill:'write',word:w[0],en:true,noread:true,prompt:`'${w[2]}'${K.josa(w[2],'을')} 영어로 써요`,show:`<span style="font-size:60px">${w[1]}</span>`,listen:L(w[0]),ans:[...w[0]],cards:spellCards(w[0],k),
  hints:['🔊 소리를 들으면서 첫 글자부터 찾아봐.',`<b>${w[0].slice(0,Math.ceil(w[0].length/2))}</b>까지는 이렇게 써. 그다음은?`],line:`맞아! ${[...w[0]].join('-')}, ${w[0]}!`});
const READ_SAY='영어를 잘 듣고, 따라 읽어 봐!';
const readSent=w=>({type:'pick',skill:'read',word:w[3],noread:true,prompt:'문장을 <b>듣고 읽은 다음</b> 뜻을 골라요',say:READ_SAY,enText:[w[3]],opts:shuffle([w[4]].concat(others(w,4))),ans:w[4],
  hints:[`아까 배운 <b>${w[0]}</b>를 찾아봐. 무슨 뜻이었지?`,()=>K.sayThenEn('콩이가 천천히 읽어 줄게!',w[3],.7)],line:`맞아! ${w[3]} ${w[4]}`});
const saySent=w=>({type:'say',skill:'speak',word:w[3],prompt:'문장을 듣고 <b>크게 따라 말해요</b>',show:`<span class="big">${w[1]}</span><div class="muted" style="font-size:16px;width:100%;text-align:center">${w[4]}</div>`,talk:{text:w[3],lang:'en-US'},line:`최고야! ${w[3]}`});
const toks=s=>s.replace(/[.?!,]/g,'').split(' ');
const orderSent=(s,ko,extra)=>{const a=toks(s);return {type:'spell',skill:'write',word:s,en:true,noread:true,prompt:`'${ko}'${K.josa(ko.replace(/[.?!]/g,''),'을')} 영어 문장으로 만들어요`,ans:a,join:' ',cards:shuffle(a.concat(extra||[])),label:'낱말 카드를 차례로 눌러요',
  hints:[`첫 낱말은 <b>${a[0]}</b>(이)야.`,()=>K.sayThenEn('문장을 들려줄게. 들리는 순서대로 놓아 봐!',s,.65)],line:`맞아! ${s} ${ko}`}};
/* 오래전에 본 낱말부터 */
const choose=(list,key,n)=>{const seen=K.seenOf(key);return shuffle(list).sort((a,b)=>(seen['w'+a[0]]||0)-(seen['w'+b[0]]||0)).slice(0,n)};
const mark=(p,key,w)=>Object.assign(p,{_lk:key,_sig:'w'+w[0]});
function lesson(st){const key='eng/four/word';return choose(W[st],key,2).flatMap(w=>{const ps=[hearWord(w),sayWord(w),writeWord(w,st+1),readSent(w),saySent(w)];
  ['듣기','따라 말하기','쓰기','읽기','문장 말하기'].forEach((t,i)=>{ps[i].prompt=step(i+1,t)+ps[i].prompt});return ps.map(p=>mark(p,key,w))})}

/* [제목, 그림, [문장, 뜻]..., 듣기 질문(질문, 답, 오답 3), 읽기 질문] */
const ST={1:[
['My Dog','🐶',[['I have a dog.','나는 개가 있어요.'],['His name is Max.','이름은 맥스예요.'],['He likes balls.','맥스는 공을 좋아해요.']],['개의 이름은 무엇일까요?','맥스',['톰','샘','벤']],['맥스가 좋아하는 것은?','공',['우유','고기','신발']]],
['My Bag','🎒',[['This is my bag.','이것은 내 가방이에요.'],['It is blue.','파란색이에요.'],['I have two books in it.','안에 책이 두 권 있어요.']],['가방은 무슨 색일까요?','파란색',['빨간색','노란색','초록색']],['가방 안에 무엇이 있나요?','책 두 권',['책 한 권','공 두 개','연필 두 자루']]],
['Sunny Day','☀️',[['It is sunny.','날씨가 맑아요.'],['We go to the park.','우리는 공원에 가요.'],['We play with a ball.','우리는 공을 가지고 놀아요.']],['날씨는 어떤가요?','맑아요',['비가 와요','눈이 와요','바람이 불어요']],['어디에 갔나요?','공원',['학교','바다','집']]],
['Lunch','🍎',[['I am hungry.','나는 배가 고파요.'],['I eat an egg and an apple.','나는 달걀과 사과를 먹어요.'],['Now I am happy.','이제 행복해요.']],['처음에 기분이 어땠나요?','배가 고팠어요',['졸렸어요','추웠어요','화가 났어요']],['무엇을 먹었나요?','달걀과 사과',['달걀과 우유','빵과 사과','케이크와 우유']]],
['The Fish','🐟',[['I see a small fish.','작은 물고기가 보여요.'],['It is red.','빨간색이에요.'],['It can swim fast.','빨리 헤엄칠 수 있어요.']],['물고기는 무슨 색일까요?','빨간색',['파란색','노란색','검은색']],['물고기는 어떻게 헤엄치나요?','빨리',['천천히','뒤로','헤엄치지 못해요']]]],
2:[
['Tom and Jane','🐾',[['Tom has two dogs.','톰은 개가 두 마리 있어요.'],['Jane has one cat.','제인은 고양이가 한 마리 있어요.'],['They play in the park.','그들은 공원에서 놀아요.']],['고양이가 있는 사람은 누구인가요?','제인',['톰','둘 다','아무도 없어요']],['동물은 모두 몇 마리인가요?','3마리',['1마리','2마리','4마리']]],
['Rainy Day','🌧️',[['It is raining today.','오늘은 비가 와요.'],['I cannot play outside.','밖에서 놀 수 없어요.'],['I read a book at home.','나는 집에서 책을 읽어요.']],['오늘 날씨는 어떤가요?','비가 와요',['맑아요','눈이 와요','더워요']],['왜 집에서 책을 읽나요?','비가 와서 밖에서 못 놀아서',['책을 잃어버려서','친구가 놀러 와서','숙제가 많아서']]],
['At the Zoo','🦁',[['We are at the zoo.','우리는 동물원에 있어요.'],['The lion is sleeping.','사자는 자고 있어요.'],['The monkey is eating a banana.','원숭이는 바나나를 먹고 있어요.']],['여기는 어디인가요?','동물원',['공원','학교','바다']],['사자는 무엇을 하고 있나요?','자고 있어요',['먹고 있어요','달리고 있어요','놀고 있어요']]],
['My Morning','🌅',[['I get up at seven.','나는 일곱 시에 일어나요.'],['I eat bread and milk.','나는 빵과 우유를 먹어요.'],['I go to school at eight.','나는 여덟 시에 학교에 가요.']],['몇 시에 일어나나요?','7시',['6시','8시','9시']],['일어나고 몇 시간 뒤에 학교에 가나요?','1시간 뒤',['2시간 뒤','3시간 뒤','30분 뒤']]],
['The Birthday','🎂',[['Today is my birthday.','오늘은 내 생일이에요.'],['I am eight years old.','나는 여덟 살이에요.'],['Dad gives me a robot.','아빠가 로봇을 주세요.']],['오늘은 무슨 날인가요?','생일',['설날','어린이날','소풍날']],['선물로 무엇을 받았나요?','로봇',['공','책','자전거']]],
['The Bus','🚌',[['I go to school by bus.','나는 버스를 타고 학교에 가요.'],['The bus is yellow and big.','버스는 노랗고 커요.'],['I sit with my friend Jane.','나는 친구 제인과 같이 앉아요.']],['버스는 무슨 색인가요?','노란색',['빨간색','파란색','초록색']],['버스에서 누구와 같이 앉나요?','제인',['엄마','선생님','톰']]],
['My Family','👨‍👩‍👧‍👦',[['There are five people in my family.','우리 가족은 다섯 명이에요.'],['I have a brother and a sister.','나는 남자 형제 한 명과 여자 형제 한 명이 있어요.'],['My sister is a baby.','내 여동생은 아기예요.']],['가족은 모두 몇 명인가요?','5명',['3명','4명','6명']],['아기는 누구인가요?','여동생',['나','남동생','친구']]],
['The Cat and the Box','📦',[['The cat is in the box.','고양이가 상자 안에 있어요.'],['The mouse is under the bed.','쥐가 침대 아래에 있어요.'],['The cat cannot see the mouse.','고양이는 쥐를 볼 수 없어요.']],['고양이는 어디에 있나요?','상자 안',['침대 아래','상자 위','의자 위']],['침대 아래에 있는 것은 무엇인가요?','쥐',['고양이','상자','개']]],
['Snow Day','❄️',[['Look! It is snowing.','봐! 눈이 와요.'],['We make a snowman.','우리는 눈사람을 만들어요.'],['The snowman has a green hat.','눈사람은 초록색 모자를 썼어요.']],['무엇을 만들었나요?','눈사람',['모자','케이크','집']],['눈사람의 모자는 무슨 색인가요?','초록색',['빨간색','파란색','검은색']]],
['At the Farm','🐴',[['I see three horses.','말 세 마리가 보여요.'],['Two horses are brown.','두 마리는 갈색이에요.'],['One horse is white.','한 마리는 하얀색이에요.']],['말은 모두 몇 마리인가요?','3마리',['1마리','2마리','5마리']],['갈색 말은 몇 마리인가요?','2마리',['1마리','3마리','4마리']]]],
3:[
['The Lost Hat','🧢',[['Ben cannot find his hat.','벤은 모자를 찾을 수 없어요.'],['It is not on the bed.','침대 위에는 없어요.'],['The dog is sleeping on it!','개가 그 위에서 자고 있어요!']],['벤이 찾는 것은?','모자',['신발','개','침대']],['모자는 어디에 있었나요?','개 아래',['침대 위','침대 아래','벤의 머리 위']]],
['Winter Fun','⛄',[['It is very cold today.','오늘은 아주 추워요.'],['Mina wears a red hat and gloves.','미나는 빨간 모자와 장갑을 껴요.'],['She makes a big snowman.','미나는 큰 눈사람을 만들어요.']],['미나의 모자는 무슨 색인가요?','빨간색',['파란색','하얀색','노란색']],['어느 계절일까요?','겨울',['봄','여름','가을']]],
['At the Shop','🏪',[['Sam wants four oranges.','샘은 오렌지 네 개를 사고 싶어요.'],['The shop has only three.','가게에는 세 개뿐이에요.'],['So he buys a banana, too.','그래서 바나나도 하나 사요.']],['샘은 오렌지를 몇 개 사고 싶었나요?','4개',['1개','2개','3개']],['샘이 바나나를 산 까닭은?','오렌지가 모자라서',['바나나가 싸서','오렌지가 비싸서','오렌지를 싫어해서']]],
['The Slow Turtle','🐢',[['The rabbit runs fast, but he sleeps.','토끼는 빨리 달리지만 잠을 자요.'],['The turtle walks slowly.','거북은 천천히 걸어요.'],['The turtle wins the race.','거북이 경주에서 이겨요.']],['누가 이겼나요?','거북',['토끼','둘 다','아무도 못 이겼어요']],['토끼가 진 까닭은?','잠을 자서',['느려서','다리를 다쳐서','길을 잃어서']]],
['The New Friend','👋',[['There is a new boy in my class.','우리 반에 새 남자아이가 왔어요.'],['His name is Leo, and he is shy.','이름은 리오이고, 수줍음이 많아요.'],['I say hello, and he smiles.','내가 안녕 하고 말하자 리오가 웃어요.']],['새 친구의 이름은?','리오',['톰','벤','샘']],['내가 인사하자 리오는 어떻게 했나요?','웃었어요',['울었어요','뛰어갔어요','노래했어요']]],
['Making a Sandwich','🥪',[['I want to make a sandwich.','나는 샌드위치를 만들고 싶어요.'],['I need bread, eggs and cheese.','빵과 달걀과 치즈가 필요해요.'],['Oh no! There is no bread.','이런! 빵이 없어요.']],['무엇을 만들고 싶어 하나요?','샌드위치',['케이크','피자','수프']],['집에 없는 것은 무엇인가요?','빵',['달걀','치즈','우유']]],
['The Kite','🪁',[['It is a windy day.','바람이 부는 날이에요.'],['My kite flies very high.','내 연이 아주 높이 날아요.'],['Now it is in the tree!','이제 연이 나무에 걸렸어요!']],['날씨는 어떤가요?','바람이 불어요',['비가 와요','눈이 와요','더워요']],['연은 마지막에 어디에 있나요?','나무',['지붕','바다','집 안']]],
['Bedtime','🌙',[['It is nine, and I am in bed.','아홉 시이고, 나는 침대에 있어요.'],['Mom reads me a story.','엄마가 이야기를 읽어 주세요.'],['I sleep before the story ends.','나는 이야기가 끝나기 전에 잠들어요.']],['지금은 몇 시인가요?','9시',['7시','8시','10시']],['나는 언제 잠들었나요?','이야기가 끝나기 전',['이야기가 끝난 뒤','아침에','저녁을 먹기 전']]],
['The Little Seed','🌱',[['Mina plants a small seed.','미나는 작은 씨앗을 심어요.'],['She gives it water every day.','미나는 날마다 물을 줘요.'],['In spring, she sees a yellow flower.','봄에 미나는 노란 꽃을 봐요.']],['미나는 무엇을 날마다 주었나요?','물',['우유','씨앗','꽃']],['봄에 무엇이 피었나요?','노란 꽃',['빨간 꽃','하얀 꽃','아무것도 안 피었어요']]]],
4:[
['Dad Cooks','👨‍🍳',[['Dad is cooking dinner in the kitchen.','아빠는 부엌에서 저녁을 만들고 계세요.'],['I wash the vegetables for him.','나는 아빠를 위해 채소를 씻어요.'],['It smells good, and I am hungry.','좋은 냄새가 나고, 나는 배가 고파요.']],['아빠는 어디에 계신가요?','부엌',['거실','가게','학교']],['나는 무엇을 도왔나요?','채소 씻기',['상 차리기','설거지','빵 굽기']]],
['The Library','📚',[['Amy goes to the library on Saturday.','에이미는 토요일에 도서관에 가요.'],['She likes books about dinosaurs.','에이미는 공룡 책을 좋아해요.'],['She takes three books home.','에이미는 책 세 권을 집에 가져가요.']],['무슨 요일에 도서관에 가나요?','토요일',['일요일','월요일','금요일']],['에이미가 빌린 책은 몇 권인가요?','3권',['1권','2권','4권']]],
['A Sick Day','🤒',[['Jack is sick, so he does not go to school.','잭은 아파서 학교에 가지 않아요.'],['The doctor gives him medicine.','의사 선생님이 약을 주세요.'],['He will be better tomorrow.','내일은 나아질 거예요.']],['잭은 왜 학교에 안 갔나요?','아파서',['일요일이라서','늦잠을 자서','비가 와서']],['잭은 무엇을 받았나요?','약',['책','선물','우산']]],
['The Big Race','🏃',[['Tom runs faster than Ben.','톰은 벤보다 빨리 달려요.'],['Amy runs faster than Tom.','에이미는 톰보다 빨리 달려요.'],['Ben is slow, but he never stops.','벤은 느리지만 절대 멈추지 않아요.']],['가장 빠른 사람은 누구인가요?','에이미',['톰','벤','모두 똑같아요']],['벤은 어떤 아이인가요?','느리지만 끝까지 달려요',['빠르지만 자주 멈춰요','달리기를 안 해요','가장 빨라요']]],
['The Penguin','🐧',[['Penguins are birds, but they cannot fly.','펭귄은 새지만 날지 못해요.'],['They swim very well.','펭귄은 헤엄을 아주 잘 쳐요.'],['They eat fish from the sea.','펭귄은 바다의 물고기를 먹어요.']],['펭귄이 잘하는 것은?','헤엄치기',['날기','노래하기','나무 타기']],['펭귄은 무엇을 먹나요?','물고기',['꽃','빵','바나나']]],
['The Lost Dog','🐕',[['Lucy finds a small dog on the street.','루시는 길에서 작은 개를 발견해요.'],['There is a phone number on its neck.','개의 목에 전화번호가 있어요.'],['Lucy calls, and a boy comes quickly.','루시가 전화하자 한 남자아이가 빨리 와요.']],['루시는 무엇을 발견했나요?','작은 개',['전화기','지갑','고양이']],['남자아이는 왜 왔을까요?','개를 찾으려고',['길을 물어보려고','전화기를 사려고','루시와 놀려고']]],
['Saving Water','🚰',[['We use water every day.','우리는 날마다 물을 써요.'],['I turn off the water when I brush my teeth.','나는 이를 닦을 때 물을 잠가요.'],['Small things can help the Earth.','작은 일이 지구를 도울 수 있어요.']],['우리는 날마다 무엇을 쓰나요?','물',['종이','돈','연필']],['이를 닦을 때 어떻게 하나요?','물을 잠가요',['물을 틀어 놓아요','노래를 불러요','불을 꺼요']]],
['A Letter to Grandma','✉️',[['I write a letter to my grandma.','나는 할머니께 편지를 써요.'],['She lives far away by the sea.','할머니는 멀리 바닷가에 사세요.'],['I will visit her this summer.','나는 이번 여름에 할머니를 찾아갈 거예요.']],['할머니는 어디에 사시나요?','바닷가',['산속','우리 집','동물원 옆']],['언제 할머니를 찾아가나요?','여름',['봄','가을','겨울']]]]};
function storyLesson(st){const key='eng/four/story';const s=choose(ST[st],key,1)[0];const all=s[2].map(x=>x[0]).join(' ');const q=(z,o)=>Object.assign({type:'pick',word:s[0]+': '+z[0],noread:true,opts:shuffle([z[1]].concat(z[2])),ans:z[1],line:`맞아! ${z[1]}!`},o);
  const m=pick(s[2]),r=pick(s[2].filter(x=>x!==m));
  const ps=[q(s[3],{skill:'listen',prompt:step(1,'듣기')+`<b>${s[0]}</b> ${s[1]} 이야기를 듣고 답해요. ${s[3][0]}`,listen:L(all),hints:['천천히 단추로 다시 들어 봐.','아는 낱말이 하나라도 들리는지 귀 기울여 봐!']})]
   .concat(s[2].map(x=>({type:'say',skill:'speak',word:x[0],prompt:step(2,'따라 말하기')+'듣고 <b>크게 따라 말해요</b>',show:`<span class="big">${s[1]}</span><div class="muted" style="font-size:16px;width:100%;text-align:center">${x[1]}</div>`,talk:{text:x[0],lang:'en-US'},line:`멋져! ${x[0]}`})),
   [q(s[4],{skill:'read',prompt:step(3,'읽기')+`이야기를 듣고 읽은 다음 답해요. ${s[4][0]}`,say:READ_SAY,enBr:true,enText:s[2].map(x=>x[0]),hints:['한 문장씩 천천히 읽어 봐.',()=>K.sayThenEn('콩이가 읽어 줄게. 눈으로 따라가 봐!',all,.7)]}),
    Object.assign(orderSent(m[0],m[1]),{}),Object.assign(orderSent(r[0],r[1]),{})]);
  ps[5].prompt=step(4,'쓰기')+ps[5].prompt;ps[6].prompt=step(4,'쓰기')+ps[6].prompt;return ps.map(p=>mark(p,key,s))}

/* ---------- 듣기 ---------- */
const NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const TEN=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const en=n=>n<=20?NUM[n]:TEN[Math.floor(n/10)]+(n%10?'-'+NUM[n%10]:'');
function hearNum(st){if(st===1||Math.random()<.4){const n=st===1?ri(3,20):st===2?ri(13,60):ri(21,99);return {type:'num',prompt:'영어 숫자를 듣고 써요',noread:true,word:'듣기 '+n,listen:L(en(n)),ans:[n],hints:['천천히 단추로 다시 들어 봐.',n<13?'one, two, three부터 차례로 말해 봐.':'<b>-teen</b>은 십몇, <b>-ty</b>는 몇십이야.'],line:`맞아! ${en(n)}, ${n}!`}}
  const a=ri(2,st*3+3),b=ri(2,st*2+3),plus=Math.random()<.5||a<=b;const o=pick(['apples','books','balls','stars','eggs','cups']);
  const t=plus?`I have ${en(a)} ${o}. Mom gives me ${en(b)} more. How many ${o} do I have?`:`I have ${en(a)} ${o}. I give you ${en(b)}. How many ${o} do I have now?`;
  return {type:'num',prompt:'영어 이야기를 듣고 수로 답해요',noread:true,word:t,listen:L(t),ans:[plus?a+b:a-b],hints:[plus?'<b>more</b>는 더 받았다는 뜻이야.':'<b>give you</b>는 너에게 준다는 뜻이야.',`숫자 두 개가 나와: ${en(a)}, ${en(b)}`],line:`맞아! ${t} ${en(plus?a+b:a-b)}!`}}
const hearSent=st=>{const w=pick(near(st));return {type:'pick',word:w[3],noread:true,prompt:'문장을 듣고 뜻을 골라요',listen:L(w[3]),opts:shuffle([w[4]].concat(others(w,4))),ans:w[4],hints:['천천히 단추로 다시 들어 봐.',`<b>${w[0]}</b> 소리를 찾아봐. 뜻은 '${w[2]}'!`],line:`맞아! ${w[3]} ${w[4]}`}};
const hearSpell=st=>{const w=pick(W[st]);return Object.assign(writeWord(w,st+1),{prompt:'듣고 낱말을 써요',show:'',skill:''})};

/* ---------- 말하기 ---------- */
const nameIt=st=>{const w=pick(near(st));return {type:'say',word:w[0],prompt:'그림을 보고 <b>영어로 말해요</b>',show:`<span class="big">${w[1]}</span><div class="muted" style="font-size:16px;width:100%;text-align:center">${w[2]}</div>`,talk:{text:w[0],lang:'en-US',noAuto:true,hide:'❓'},line:`맞아! ${w[0]}!`}};
const repeatIt=st=>{const w=pick(near(st));return Object.assign(saySent(w),{skill:''})};
const readIt=st=>{const w=pick(near(st));return {type:'say',word:w[3],prompt:'문장을 보고 <b>스스로 소리 내어 읽어요</b>',show:`<span class="big">${w[1]}</span>`,talk:{text:w[3],lang:'en-US',noAuto:true,read:true},line:`잘 읽었어! ${w[3]} ${w[4]}`}};
const SIT=[[1,'아침에 선생님을 만났어요','Good morning!'],[1,'친구가 도와줬어요','Thank you!'],[1,'자러 가기 전에 엄마께','Good night!'],[1,'친구와 헤어져요','See you tomorrow!'],[1,'친구 발을 밟았어요','I am sorry.'],[1,'친구가 문을 똑똑 두드려요','Please come in!'],[1,'친구에게 앉으라고 말해요','Sit down, please.'],[1,'선물을 친구에게 줘요','This is for you.'],[1,'강아지가 마음에 들어요','I like your dog!'],[1,'목이 말라요','I am thirsty.'],
[2,'처음 만난 친구에게','Nice to meet you!'],[2,'친구 이름이 궁금해요','What is your name?'],[2,'친구 생일이에요','Happy birthday!'],[2,'친구가 고맙다고 했어요','You are welcome!'],[2,'친구가 슬퍼 보여요','Are you okay?'],[2,'목이 말라요','Can I have some water?'],[2,'나이를 물어봐요','How old are you?'],[2,'엄마에게 배고프다고 말해요','I am hungry, Mom.'],[2,'친구의 새 모자가 멋져요','I like your new hat!'],[2,'내 동생을 소개해요','This is my little brother.'],[2,'밖이 추우니 옷을 입으라고 해요','Put on your coat.'],[2,'강아지가 어디 있는지 물어봐요','Where is my dog?'],[2,'이게 뭔지 궁금해요','What is this?'],[2,'머리가 아파요','I have a headache.'],[2,'친구에게 조심하라고 말해요','Watch out for the car!'],
[3,'지우개를 빌리고 싶어요','Can I use your eraser?'],[3,'화장실에 가고 싶어요','May I go to the bathroom?'],[3,'지금 몇 시인지 궁금해요','What time is it?'],[3,'같이 놀자고 말해요','Let\'s play together!'],[3,'잘 못 들었어요','Can you say that again?'],[3,'물건 값이 궁금해요','How much is it?'],[3,'오늘 날씨를 물어봐요','How is the weather today?'],[3,'줄을 서 있는지 물어봐요','Are you in line?'],[3,'하나 더 먹고 싶어요','Can I have one more?'],[3,'누구의 연필인지 궁금해요','Whose pencil is this?'],[3,'먼저 하라고 양보해요','You can go first.'],[3,'이제 집에 가야 해요','I have to go home now.'],[3,'친구에게 힘내라고 해요','You can do it!'],
[4,'좋아하는 음식을 물어봐요','What food do you like?'],[4,'길을 잃어서 물어봐요','Where is the bus stop?'],[4,'주말에 뭐 하는지 물어봐요','What do you do on weekends?'],[4,'도와 달라고 부탁해요','Can you help me, please?'],[4,'같이 영화 보자고 해요','Do you want to watch a movie?'],[4,'늦어서 미안하다고 해요','I am sorry I am late.'],[4,'어제 뭐 했는지 물어봐요','What did you do yesterday?'],[4,'천천히 말해 달라고 해요','Can you speak more slowly?'],[4,'내일 비가 온다고 알려 줘요','It will rain tomorrow.'],[4,'어떤 과목을 좋아하는지 물어봐요','What is your favorite subject?']];
const sitIt=st=>{const pool=SIT.filter(x=>x[0]<=st&&x[0]>=st-1),s=pick(pool);const a=toks(s[2]);return {type:'spell',word:s[1]+' '+s[2],en:true,prompt:`이럴 땐 영어로 뭐라고 할까요? <b>${s[1]}</b>`,ans:a,join:' ',cards:shuffle(a.concat(pickN(['happy','is','please','no','the','go'].filter(x=>!a.map(low).includes(x)),st>1?2:1))),label:'낱말 카드로 말을 만들고, 소리 내어 말해요',
  speak:{text:s[2],lang:'en-US'},hints:[`첫 낱말은 <b>${a[0]}</b>(이)야.`,()=>K.sayThenEn('들려줄게! 들리는 순서대로 놓아 봐.',s[2],.7)],line:`맞아! ${s[2]}`}};

/* ---------- 읽기 ---------- */
const COL=[['red','빨간색'],['green','초록색'],['yellow','노란색'],['blue','파란색'],['black','검은색'],['white','하얀색'],['brown','갈색'],['pink','분홍색']];
const TH=[['apple','apples','개'],['ball','balls','개'],['book','books','권'],['car','cars','대'],['hat','hats','개'],['cup','cups','개'],['bird','birds','마리'],['fish','fish','마리'],['bag','bags','개'],['flower','flowers','송이']];
const KID=['Tom','Jane','Ben','Amy','Sam','Lucy','Jack','Mina'];
const nw=(n,o)=>`${NUM[n]} ${n===1?o[0]:o[1]}`;
const cw=(n,c,o)=>`${NUM[n]} ${c} ${n===1?o[0]:o[1]}`;
const readP=(t,q,ans,x)=>Object.assign({prompt:q,noread:true,word:t,say:READ_SAY,enText:sents(t),line:'맞았어! 🔊를 누르고 영어를 한 번 더 따라 말해 볼까?',ans},x);
function readCount(st){const o=pick(TH),o2=pick(TH.filter(x=>x!==o)),[c,d]=pickN(COL,2);const [A,B]=pickN(KID,2);let a=ri(2,4),b=ri(1,3);
  const hint=['숫자 낱말에 손가락을 짚어 봐: one, two, three…','무엇의 수를 묻는지 문제를 다시 읽어 봐.'];
  if(st===1)return pick([()=>readP(`I have ${cw(a,c[0],o)}.`,`모두 몇 ${o[2]}일까요?`,[a],{hints:hint}),
    ()=>readP(`I have ${nw(a,o)} and ${nw(b,o2)}.`,`<b>${o2[0]}</b>의 수는 몇일까요?`,[b],{hints:hint}),
    ()=>readP(`The ${o[0]} is ${c[0]}. The ${o2[0]} is ${d[0]}.`,`<b>${o2[0]}</b>의 색은 무엇일까요?`,d[1],{type:'pick',opts:shuffle([d[1],c[1]].concat(pickN(COL.filter(x=>x!==c&&x!==d),2).map(x=>x[1]))),hints:[`<b>${o2[0]}</b> 이야기가 나오는 문장을 찾아봐.`,`<b>${d[0]}</b>는 무슨 색이지?`]})])();
  if(st===2)return pick([()=>readP(`I have ${cw(a,c[0],o)} and ${cw(b,d[0],o)}.`,`모두 몇 ${o[2]}일까요?`,[a+b],{hints:['and는 <b>그리고</b>야. 두 수를 모아 봐.',`${NUM[a]}는 ${a}, ${NUM[b]}은 얼마지?`]}),
    ()=>{const n=a+b;return readP(`${A} has ${nw(n,o)}. ${B} has ${nw(b,o)}.`,`${A}는 ${B}보다 몇 ${o[2]} 더 많을까요?`,[a],{hints:hint})},
    ()=>readP(`${A} has a ${c[0]} ${o[0]}. ${B} has a ${d[0]} ${o[0]}.`,`<b>${d[1]}</b> ${o[0]}의 주인은 누구일까요?`,B,{type:'pick',opts:shuffle([A,B].concat(pickN(KID.filter(x=>x!==A&&x!==B),2))),hints:[`${d[1]}은 영어로 <b>${d[0]}</b>이야.`,'has는 <b>가지고 있다</b>는 뜻이야.']}),
    ()=>{const pl=pick([['on','위'],['under','아래'],['in','안']]),w=pick([['box','상자'],['bed','침대'],['desk','책상']]);if(pl[0]==='in')w.splice(0,2,'box','상자');return readP(`The ${o[0]} is ${pl[0]} the ${w[0]}. It is ${c[0]}.`,`<b>${o[0]}</b>의 자리는 어디일까요?`,`${w[1]} ${pl[1]}`,{type:'pick',opts:shuffle([w[1]+' 위',w[1]+' 아래',w[1]+' 안',w[1]+' 옆']),hints:[`<b>${pl[0]}</b>이 자리를 알려 주는 말이야.`,'on은 위, under는 아래, in은 안!']})}])();
  if(st===3)return pick([()=>readP(`${A} has ${nw(a+3,o)}. ${A} gives ${nw(b,o)} to ${B}.`,`${A}에게 남은 것은 몇 ${o[2]}일까요?`,[a+3-b],{hints:['gives는 <b>준다</b>는 뜻이야. 주면 줄어들까, 늘어날까?',`처음 수는 ${a+3}이야.`]}),
    ()=>{const x=ri(1,3);return readP(`I have ${nw(a+b+x,o)}. ${NUM[a][0].toUpperCase()+NUM[a].slice(1)} are ${c[0]}. The others are ${d[0]}.`,`<b>${d[1]}</b>은 몇 ${o[2]}일까요?`,[b+x],{hints:['<b>the others</b>는 나머지라는 뜻이야.',`모두 ${a+b+x} 중에 ${c[1]}이 ${a}야.`]})},
    ()=>{const g=ri(6,9);return readP(`${A} is ${NUM[g]} years old. ${B} is ${NUM[b]} years older than ${A}.`.replace('one years','one year'),`${B}의 나이는 몇 살일까요?`,[g+b],{unit:'살',hints:['<b>older</b>는 나이가 더 많다는 뜻이야.',`${A}는 ${g}살이야.`]})}])();
  return pick([()=>readP(`Tom has two dogs and ${NUM[b]} cat${b>1?'s':''}. The cat${b>1?'s are':' is'} black. The dogs are white. Jane has ${NUM[a]} white rabbits.`,'<b>하얀</b> 동물은 모두 몇 마리일까요?',[2+a],{unit:'마리',hints:['white는 <b>하얀색</b>이야.','하얀 동물이 나오는 문장은 두 개야.']}),
    ()=>{const x=ri(5,9);return readP(`${A} buys ${nw(x,o)}. ${A} gives ${NUM[b]} to ${B} and ${NUM[2]} to Mom.`,`${A}에게 남은 것은 몇 ${o[2]}일까요?`,[x-b-2],{hints:['두 번 줬어!',`처음 수는 ${x}!`]})},
    ()=>{const [x,y,z]=pickN(KID,3);return readP(`${x} is taller than ${y}. ${z} is taller than ${x}.`,'키가 가장 큰 사람은 누구일까요?',z,{type:'pick',opts:shuffle([x,y,z]),hints:['taller than은 <b>~보다 키가 크다</b>야.','키가 작은 사람부터 줄을 세워 봐.']})}])()}
const readMean=st=>{const w=pick(near(st));const r=readSent(w);r.hints[0]=`<b>${w[0]}</b>의 뜻은 '${w[2]}'. 나머지도 짐작해 봐!`;return Object.assign(r,{skill:''})};
/* 수수께끼: 읽고 낱말 쓰기 */
const RID=[[1,'I say meow.','cat','🐱'],[1,'I am a pet. I say woof.','dog','🐶'],[1,'I am in the sky. I am hot.','sun','☀️'],[1,'I am green. I can jump.','frog','🐸'],[1,'I live in water. I can swim.','fish','🐟'],[1,'I am white. You drink me.','milk','🥛'],[1,'You sleep on me.','bed','🛏️'],[1,'You read me.','book','📖'],[1,'I give you eggs.','hen','🐔'],[1,'I am round. You can kick me.','ball','⚽'],[1,'You drink water with me.','cup','🥤'],[1,'I say quack. I can swim.','duck','🦆'],[1,'I am in the sky at night.','moon','🌙'],[1,'I am pink. I say oink.','pig','🐷'],
[2,'I am a fruit. I am red.','apple','🍎'],[2,'I am big. I say neigh. You can ride me.','horse','🐴'],[2,'I have two wings. I can fly.','bird','🐦'],[2,'You sit on me.','chair','🪑'],[2,'I am cold and white. I come in winter.','snow','❄️'],[2,'I tell you the time.','clock','⏰'],[2,'I am a small animal. I like cheese.','mouse','🐭'],[2,'You wear us on your feet.','shoes','👟'],[2,'I am purple. I am a small fruit.','grape','🍇'],[2,'I am yellow and very sour.','lemon','🍋'],[2,'I am a big cat. I have black stripes.','tiger','🐯'],[2,'I have a mouth but I cannot talk. Water runs in me.','river','🏞️'],[2,'You wear me on your head.','hat','🎩'],[2,'I am the king of animals.','lion','🦁'],[2,'I am tall. I have green leaves.','tree','🌳'],[2,'I am sweet. I am round. You eat me on your birthday.','cake','🎂'],
[3,'I have long ears. I like carrots.','rabbit','🐰'],[3,'I am long and yellow. Monkeys like me.','banana','🍌'],[3,'You write with me. You can erase me.','pencil','✏️'],[3,'I am slow. I have a hard shell.','turtle','🐢'],[3,'I help sick people.','doctor','🧑‍⚕️'],[3,'I am very cold. I come after fall.','winter','⛄'],[3,'You study here with friends.','school','🏫'],[3,'I look like a person. I like to climb trees.','monkey','🐵'],[3,'I am orange. Rabbits like me.','carrot','🥕'],[3,'You sleep in me. I have a bed and a door.','bedroom','🛏️'],[3,'I am a season. I am very hot.','summer','🏖️'],[3,'You look out of me. I am made of glass.','window','🪟'],[3,'I have a long neck. I eat leaves from tall trees.','giraffe','🦒'],
[4,'You use me when it rains.','umbrella','☂️'],[4,'I have a long nose. I am very big.','elephant','🐘'],[4,'I am a bird. I cannot fly. I live in the cold.','penguin','🐧'],[4,'I have two wheels. You ride me.','bicycle','🚲'],[4,'I have seven colors. I come after rain.','rainbow','🌈'],[4,'You eat this in the morning.','breakfast','🍳'],[4,'I have eight legs. I make a web.','spider','🕷️'],[4,'I was a caterpillar. Now I can fly.','butterfly','🦋'],[4,'I carry many people. I fly in the sky.','airplane','✈️'],[4,'You go there when you are very sick.','hospital','🏥'],[4,'I jump far. I keep my baby in my pocket.','kangaroo','🦘'],[4,'I have many books. You must be quiet here.','library','📚']];
const riddle=st=>{const r=pick(RID.filter(x=>x[0]===st||x[0]===st-1));return {type:'spell',en:true,noread:true,word:r[1]+' ('+r[2]+')',prompt:'수수께끼를 듣고 읽은 다음 답을 영어로 써요',say:READ_SAY,enBr:true,enText:sents(r[1]+' What am I?'),ans:[...r[2]],cards:spellCards(r[2],st+1),hints:[`그림 힌트: ${r[3]}`,`<b>${r[2][0]}</b>(으)로 시작해.`],line:`맞아! ${r[2]}! ${r[3]}`}};

/* ---------- 쓰기 ---------- */
const mkSpell=st=>Object.assign(writeWord(pick(near(st)),st+1),{skill:''});
const mkOrder=st=>{const w=pick(near(st));const a=toks(w[3]).map(low);return Object.assign(orderSent(w[3],w[4],pickN(['is','the','have','are','can','a','not'].filter(x=>!a.includes(x)),st>=3?2:st-1)),{skill:''})};
const mkHand=st=>{const w=pick(W[Math.min(st,3)]);return {type:'write',lang:'en',word:w[0],prompt:`잘 듣고 손으로 써요: <b>${w[2]}</b> ${w[1]}`,say:w[0],sayKo:'잘 듣고 한 칸에 한 글자씩 써 봐!',hints:[`<b>${w[0][0]}</b>(으)로 시작해.`,`모두 ${w[0].length}글자야.`],line:`잘 썼어! ${w[0]}!`}};

const SK={listen:'듣기',speak:'따라 말하기',read:'읽기',write:'쓰기'};
const four=K.newArea('eng',{id:'four',name:'네 걸음 영어',desc:'듣고 → 말하고 → 쓰고 → 읽어요',emoji:'👣',color:'#EDE6FF',hello:'한 낱말을 듣고, 따라 말하고, 쓰고, 읽어 보자! 🎤 크게 말할 준비 됐어?',
  tip:{t:'한 낱말을 끝까지',b:`<p>한 낱말을 <b>듣기 → 따라 말하기 → 쓰기 → 문장 읽기 → 문장 말하기</b>로 이어서 배워요. 하루에 한 판이면 낱말 2개와 문장 2개를 익혀요.</p><p>따라 말하기는 🎤를 눌러요. AI 키를 넣었으면 콩이가 듣고 확인하고, 없으면 폰의 음성 인식을 써요. 둘 다 안 되는 폰은 <b>내 목소리를 녹음해서</b> 콩이 발음과 비교해 들어요.</p><div class="say-line">콩이가 말한 것처럼 똑같이 말해 볼까?</div>`},
  levels:[{id:'word',name:'낱말에서 문장까지',desc:'낱말 2개, 문장 2개',emoji:'👣',set:lesson},{id:'story',name:'짧은 이야기',desc:'듣고 말하고 읽고 써요',emoji:'📖',set:storyLesson}]});
Object.assign(four.skills,SK);
K.newArea('eng',{id:'talk4',name:'말하기 🎤',desc:'크게 따라 말해요',emoji:'🎤',color:'#FFE6F0',hello:'🎤를 누르고 크게 말해 보자! 틀려도 괜찮아.',
  tip:{t:'크게 말하는 게 먼저',b:'<p>발음이 조금 달라도 괜찮아요. 문장을 끝까지 크게 말하는 연습이 먼저예요.</p><div class="say-line">콩이보다 더 크게 말해 볼까?</div>'},
  levels:[{id:'rep',name:'문장 따라 말하기',desc:'듣고 따라 해요',emoji:'🗣️',mk:repeatIt,n:5,solo:1},{id:'name',name:'그림 보고 말하기',desc:'이건 영어로?',emoji:'🖼️',mk:nameIt,n:5,solo:1},{id:'aloud',name:'소리 내어 읽기',desc:'글자를 보고 읽어요',emoji:'📖',mk:readIt,n:5,solo:1},{id:'sit',name:'이럴 땐 뭐라고?',desc:'말을 만들고 말해요',emoji:'🙋',mk:sitIt,n:5}]});
K.newArea('eng',{id:'hear4',name:'듣기 👂',desc:'숫자, 문장, 낱말',emoji:'👂',color:'#E3F0FF',hello:'귀를 쫑긋! 잘 듣고 답해 보자.',
  tip:{t:'듣고 바로 답하지 않아도 돼요',b:'<p>천천히 단추로 여러 번 들어도 점수가 깎이지 않아요.</p><div class="say-line">아는 낱말이 하나라도 들렸어?</div>'},
  levels:[{id:'num',name:'숫자와 이야기 듣기',desc:'듣고 수로 답해요',emoji:'🔢',mk:hearNum},{id:'sent',name:'문장 듣기',desc:'무슨 뜻일까?',emoji:'💬',mk:hearSent},{id:'word',name:'듣고 낱말 쓰기',desc:'소리를 글자로',emoji:'🔤',mk:hearSpell}]});
K.newArea('eng',{id:'read4',name:'읽기 📖',desc:'읽고 답을 찾아요',emoji:'📖',color:'#E3F6E0',hello:'영어를 듣고, 따라 읽어 볼까?',
  tip:{t:'듣고 따라 읽기',b:'<p>문제가 나오면 영어를 저절로 읽어 줘요. 🔊로 몇 번을 다시 들어도 점수가 깎이지 않고, 문장을 누르면 그 문장만 들려요. 한 문장씩 듣고 따라 말하게 해 주세요.</p><p>모르는 낱말이 있어도 아는 낱말로 뜻을 짐작해 보게 해 주세요.</p><div class="say-line">이 문장에서 아는 낱말은 뭐야?</div>'},
  levels:[{id:'count',name:'읽고 답하기',desc:'몇 개? 누구? 어디?',emoji:'🍎',mk:readCount},{id:'mean',name:'문장 뜻 찾기',desc:'듣고 읽어요',emoji:'💡',mk:readMean},{id:'rid',name:'수수께끼',desc:'What am I?',emoji:'🕵️',mk:riddle}]});
K.newArea('eng',{id:'write4',name:'쓰기 ✏️',desc:'낱말과 문장 쓰기',emoji:'✏️',color:'#FFF1B8',hello:'낱말도 쓰고 문장도 만들어 보자!',
  tip:{t:'소리와 글자 잇기',b:'<p>글자를 외우기보다 소리를 하나씩 내면서 찾게 해 주세요.</p><div class="say-line">d-o-g, 첫소리는 무슨 글자일까?</div>'},
  levels:[{id:'spell',name:'낱말 쓰기',desc:'글자 카드로',emoji:'🔤',mk:mkSpell},{id:'order',name:'문장 만들기',desc:'낱말 카드로',emoji:'🧩',mk:mkOrder},{id:'hand',name:'손글씨 쓰기',desc:'화면에 직접 써요',emoji:'✍️',mk:mkHand,n:4,solo:1}]});
})();

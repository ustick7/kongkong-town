/* 카카오톡 안에서 열면(안드로이드 웹뷰) 폰이 글을 읽어 주는 기능이 없어서 영어·받아쓰기 소리가 안 나요.
   소리가 안 나는 화면이면 크롬으로 여는 버튼을 보여 줘요. */
'use strict';
(()=>{
const ua=navigator.userAgent||'';const kakao=/KAKAOTALK/i.test(ua),android=/Android/i.test(ua);
K.noVoice=()=>!('speechSynthesis' in window)||kakao&&android;
const open=()=>{const u=location.href.split('#')[0];if(kakao){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(u);return}
  if(android){location.href='intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;end';return}K.toast('크롬이나 사파리에서 주소를 열어 주세요')};
const box=()=>{const d=document.createElement('div');d.className='sheet';d.style.cssText='background:var(--s-yellow);display:flex;flex-direction:column;gap:8px';
  d.innerHTML='<div style="font-size:16px;line-height:1.55">🔇 <b>이 화면에서는 콩이 목소리가 안 나와요.</b><br>듣기와 따라 말하기는 크롬에서 열어야 할 수 있어요. 별과 콩알 기록은 브라우저마다 따로 저장돼요.</div><button class="btn blue">🌐 크롬으로 열기</button>';
  d.querySelector('button').onclick=open;return d};
if(K.noVoice())['village','subject'].forEach(v=>{const base=K.views[v];K.views[v]=a=>{base(a);if(v==='subject'&&!['eng','dict'].includes(K.ctx.subj.id))return;const r=v==='village'?a.querySelector('.mixbox,.village'):a.querySelector('.buddy-row');if(r)r.parentNode.insertBefore(box(),r)}});
})();

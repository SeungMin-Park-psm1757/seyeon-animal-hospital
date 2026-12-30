(()=>{"use strict";
const $=id=>document.getElementById(id),view=$("view");
const mk=(body,x=64)=>'<svg aria-hidden="true" viewBox="0 0 '+x+' '+x+'" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#825546" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
const ICON={
home:mk('<path d="M8 28 32 7 56 28H49V56H15V28" fill="#c8e8b7"/><path d="M25 55V37h14v18" fill="#f8c39d"/><path d="M5 28 32 5 59 28" fill="#f3ad9d"/>'),
album:mk('<path d="M9 11q12-5 23 2 13-7 23-2v43q-12-4-23 2-12-6-23-2Z" fill="#f5cbd7"/><path d="M32 13v43"/><path d="M21 30c-12-9 2-17 4-8 3-9 16-2 4 8l-4 4Z" fill="#ec829b"/><path d="M43 27h5m-5 8h5m-5 8h5" stroke="#bb9c8d"/>'),
sound:mk('<path d="M9 25h12L36 13v38L21 39H9Z" fill="#ffcf8d"/><path d="M43 21q12 11 0 22m7-29q20 18 0 36"/>'),
music:mk('<path d="M24 45V16l29-6v31M24 24l29-6" fill="#e2c5ef"/><ellipse cx="16" cy="48" rx="10" ry="7" fill="#e0b5ea"/><ellipse cx="44" cy="44" rx="10" ry="7" fill="#e0b5ea"/>'),
heart:'<img src="assets/pet.svg" alt="">',
blanket:mk('<rect x="8" y="15" width="48" height="41" rx="9" fill="#bfafea"/><path d="M8 24Q31 35 56 24V17q0-5-7-6H15q-7 0-7 6Z" fill="#fff3d1"/><path d="M20 42l4-10 3 10 10 1-8 6 3 8-8-5-8 5 3-8-8-6Z" fill="#fff1a8" stroke="none"/>'),
rain:mk('<path d="M12 28C2 9 22 2 32 10c10-8 30 1 24 18Z" fill="#b9e2ed"/><path d="M16 37l-5 10m21-10-5 10m21-10-5 10" stroke="#7cabcd" stroke-width="6"/>'),
towel:mk('<path d="M8 15h43v39H8Z" fill="#ffcfbc"/><path d="M47 15q11-11 11 3v28q0 8-7 8h-4Z" fill="#f6a28d"/><path d="M12 25h32m-32 5h32m-32 14h32" stroke="#f9e8d4" stroke-width="4"/><path d="M22 39c-5-8-13-2 5 8 18-10 10-16 5-8l-5 3Z" stroke="none" fill="#d97792"/>'),
water:mk('<path d="M13 8h38l-5 48H18Z" fill="#d6eff5"/><path d="M17 31q15 8 30 0l-2 22H20Z" fill="#74c8eb" stroke="none"/><path d="M22 16v11m3 13 3 6" stroke="white" stroke-width="4"/>'),
toy:mk('<g fill="#d8a477"><circle cx="15" cy="17" r="9"/><circle cx="49" cy="17" r="9"/><ellipse cx="32" cy="43" rx="15" ry="16"/><ellipse cx="19" cy="53" rx="8" ry="6"/><ellipse cx="45" cy="53" rx="8" ry="6"/><circle cx="32" cy="27" r="20"/></g><ellipse cx="32" cy="33" rx="9" ry="7" fill="#f5d7b2"/><path d="M24 26v1m16-2v1m-10 3h4m-2 3v4m-4 0q2 4 4 0 2 4 4 0"/><path d="m32 45-9-3v8l9-3 9 3v-8Z" fill="#ed8da4"/>'),
teacher:mk('<path d="M12 18h40v39H12Z" fill="#f8e5c4"/><path d="M18 18V9h28v9" fill="#f7ab9b"/><rect x="18" y="23" width="28" height="26" rx="7" fill="#f2c6d7"/><path d="M25 34h14m-7-7v14" stroke="#b87698" stroke-width="5"/><path d="M23 54h18"/>'),
bubbles:'<img src="assets/bubbles.svg" alt="">',
gift:'<img src="assets/gift.svg" alt="">',
cheer:mk('<path d="M32 6l6 17 18 1-14 11 4 18-14-10-14 10 4-18L8 24l18-1Z" fill="#f9d781"/><path d="M24 29v2m16-2v2m-14 7q6 7 12 0"/>'),
flower:mk('<g fill="#f7b8cb" stroke="#d990a8"><circle cx="32" cy="14" r="10"/><circle cx="47" cy="25" r="10"/><circle cx="41" cy="43" r="10"/><circle cx="23" cy="43" r="10"/><circle cx="17" cy="25" r="10"/></g><circle cx="32" cy="31" r="11" fill="#ffe0a1" stroke="#dfb56b"/>'),
next:mk('<path d="M11 32h41M36 15l17 17-17 17" stroke="#467c64" stroke-width="8"/>'),
back:mk('<path d="M53 32H12M28 15 11 32l17 17" stroke="#467c64" stroke-width="8"/>'),
};
const icon=id=>ICON[id]||ICON.heart;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
let storeKey="seyeon.hospital.local.v1";
let persisted={album:{},active:null,voice:true,music:false};
try{const raw=localStorage.getItem(storeKey);if(raw)Object.assign(persisted,JSON.parse(raw));}catch{}
if(!persisted.album || typeof persisted.album!=="object")persisted.album={};
let state={page:"home",friend:null,story:null,step:0,transition:false,feedback:"",hint:false,interaction:null}, voiceAudio=null, musicAudio=null, musicName=null, audioNonce=0,hintTimer=null,stepTimer=null,ctx=null;
const findFriend=(id)=>FRIENDS.find(x=>x.id===id);
const findStory=(f,id)=>f?.stories.find(s=>s.id===id);
const key=(f,s)=>f.id+"-"+s.id;
function save(){try{localStorage.setItem(storeKey,JSON.stringify(persisted));}catch{}}
function svg(id){return icon(id);}
function floral(n){return '<div class="flowers" aria-label="꽃 '+n+'개 완성, 모두 3개">'+[0,1,2].map(i=>'<span class="'+(i<n?'bloom':'seed')+'">'+icon("flower")+'</span>').join("")+'</div>'}
function animal(f,mood="idle",extra=""){return '<img alt="'+esc(f.name)+' '+esc(f.species)+'" class="animal '+extra+'" src="assets/'+f.id+'-'+mood+'.svg">'}
const room='<div class="clinic-decor" aria-hidden="true"><div class="shelf"><span></span><span></span><span></span></div><div class="window"><div class="sun"></div><div class="hill"></div><div class="hill h2"></div><div class="window-cross"></div></div><div class="plant"><i></i><i></i><i></i><b></b></div><div class="rug"></div><div class="wall-stars"><i>✦</i><i>✦</i><i>✧</i></div></div>';
function stopVoice(){audioNonce++;if(voiceAudio){voiceAudio.pause();voiceAudio=null;}try{speechSynthesis.cancel()}catch{}if(musicAudio)musicAudio.volume=.20}
function say(id,txt){
if(!persisted.voice)return;
const nonce=audioNonce+1;stopVoice();
if(musicAudio)musicAudio.volume=.07;
const entry=VOICE[id],line=txt||entry?.text||"",finish=()=>{if(nonce===audioNonce&&musicAudio)musicAudio.volume=.20;};
const fallback=()=>{if(nonce!==audioNonce||!persisted.voice){finish();return;}
try{const v=speechSynthesis.getVoices().find(v=>v.localService && /^ko/i.test(v.lang));
if(v&&line){const u=new SpeechSynthesisUtterance(line);u.voice=v;u.lang="ko-KR";u.rate=.92;u.pitch=1.03;u.onend=finish;u.onerror=finish;speechSynthesis.speak(u)}else finish();
}catch{finish()}
};
if(entry && AVAILABLE_VOICE.includes(entry.file)){const a=new Audio("assets/voice/"+entry.file);voiceAudio=a;a.volume=.9;a.onended=finish;a.onerror=fallback;a.play().catch(()=>{if(voiceAudio===a)voiceAudio=null;fallback()});}else fallback();
}
function sound(ok){if(!persisted.voice)return;try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==="suspended")ctx.resume();let o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";const t=ctx.currentTime;o.frequency.setValueAtTime(ok?620:320,t);o.frequency.exponentialRampToValueAtTime(ok?360:235,t+.12);g.gain.setValueAtTime(.075,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.145)}catch{}}
function currentMusic(){if(state.page==="care")return "clinic-care.mp3";if(state.page==="done")return "clinic-done.mp3";return "clinic-home.mp3"}
function syncMusic(){if(!persisted.music){if(musicAudio)musicAudio.pause();return;}const wanted=currentMusic();if(!AVAILABLE_MUSIC.includes(wanted)){if(musicAudio)musicAudio.pause();return;}if(musicAudio&&wanted===musicName){if(musicAudio.paused)musicAudio.play().catch(()=>{});return;}
if(musicAudio)musicAudio.pause();musicName=wanted;const a=new Audio("assets/music/"+wanted);musicAudio=a;a.loop=state.page!=="done";a.volume=.2;a.play().catch(()=>{});}
function controls(){
$("albumCount").textContent=Object.keys(persisted.album).length;
$("voiceToggle").setAttribute("aria-pressed",String(persisted.voice));
$("musicToggle").setAttribute("aria-pressed",String(persisted.music));
$("voiceToggle").classList.toggle("muted",!persisted.voice);
$("musicToggle").classList.toggle("muted",!persisted.music);
}
function resetTimers(){clearTimeout(hintTimer);clearTimeout(stepTimer);stopVoice();}
function go(page){resetTimers();state.page=page;state.transition=false;state.feedback="";state.hint=false;state.interaction=null;render();syncMusic();}
function btn(label,ic,attr,klass="story-btn",sub=""){return '<button class="'+klass+'" '+attr+'><span class="button-icon">'+svg(ic)+'</span><span class="button-copy">'+esc(label)+(sub?'<small>'+esc(sub)+'</small>':'')+'</span></button>'}
function home(){
const active=persisted.active; const f=active&&findFriend(active.friend),s=f&&findStory(f,active.story);
view.innerHTML='<section class="welcome"><div class="hero-art">'+room+'<div class="hero-sign"><span>'+svg("heart")+'</span><b>마음이 자라는 곳</b></div><div class="hero-animals">'+animal(FRIENDS[0],"delighted")+animal(FRIENDS[2],"delighted")+animal(FRIENDS[4],"delighted")+'</div></div><div class="intro"><h2>어서 와, 세연아!</h2><p>어떤 친구와 함께 놀까?</p></div></section>'+
(f&&s&&Number.isInteger(active.step)&&active.step>=0&&active.step<3?'<div class="resume">'+btn(f.name+'와 이어 놀기',"next",'data-action="resume"',"resume-btn",s.title)+'</div>':'')+
'<section class="friend-grid" aria-label="동물 친구 선택">'+FRIENDS.map(f=>'<button class="friend-card" data-friend="'+f.id+'" style="--friend:'+f.theme+'">'+animal(f)+'<div><b>'+f.name+'</b><small>'+f.species+' 친구</small></div></button>').join("")+'</section>';
}
function stories(){const f=state.friend;
view.innerHTML='<section class="story-hero" style="--friend:'+f.theme+'">'+room+'<div class="story-title"><span class="ribbon">'+f.species+' 친구</span><h2>'+f.name+'와 함께해요</h2><p>어떤 이야기를 고를까?</p></div>'+animal(f,'idle','story-animal')+'</section><section class="story-list">'+f.stories.map(s=>btn(s.title,s.icon,'data-story="'+s.id+'"','story-btn',s.brief)).join("")+'</section>'+btn("친구 선택","back",'data-action="home"',"back-btn");
}
const ACT={
towel:{title:"수건으로 쓱쓱!",hint:"반짝이는 곳 세 군데를 문질러 봐",targets:[[18,52],[75,51],[50,80]],count:3,ic:"towel",gesture:"wipe"},
heart:{title:"마음을 톡톡!",hint:"친구 주변의 하트를 눌러 줘",targets:[[17,35],[79,39],[76,75]],count:3,ic:"heart",gesture:"tap"},
bubbles:{title:"방울을 톡톡!",hint:"둥실 떠오른 방울을 터뜨려 봐",targets:[[16,28],[78,36],[21,69]],count:3,ic:"bubbles",gesture:"pop"},
water:{title:"가상 물컵을 건네자",hint:"물컵을 친구 쪽으로 끌거나 톡 눌러 봐",targets:[[79,78]],count:1,ic:"water",gesture:"drag"},
blanket:{title:"이불을 위로 쓱!",hint:"이불을 위로 끌거나 톡 눌러 봐",targets:[[54,85]],count:1,ic:"blanket",gesture:"drag"},
toy:{title:"인형을 찾아요!",hint:"숨어 있는 인형 두 개를 찾아 눌러 봐",targets:[[16,63],[78,57]],count:2,ic:"toy",gesture:"find"},
teacher:{title:"선생님을 불러요",hint:"안내 그림을 톡 눌러 봐",targets:[[79,30]],count:1,ic:"teacher",gesture:"tap"},
gift:{title:"선물을 꾸며요!",hint:"상자와 하트를 차례대로 눌러 봐",targets:[[76,76],[18,62]],count:2,ic:"gift",gesture:"find"}
};
function spaceFor(s){return ["shy","lost","lonely"].includes(s.id)?"waiting":(["tired","sleep","soft","walk"].includes(s.id)?"rest":"clinic")}
function board(){
if(!state.interaction)return "";
const a=ACT[state.interaction.kind],hits=state.interaction.hits;
return '<div class="activity-board '+a.gesture+'" aria-label="'+a.title+'">'+a.targets.map(([x,y],i)=>'<button class="stage-hit '+(hits.includes(i)?'hit-done':'')+'" data-hit="'+i+'" aria-label="'+a.title+' '+(i+1)+'" style="--x:'+x+'%;--y:'+y+'%" '+(hits.includes(i)?"disabled":"")+'><span>'+svg(a.ic)+'</span><i>✦</i></button>').join("")+'<div class="mini-dots" aria-label="행동 '+hits.length+' / '+a.count+'">'+a.targets.map((_,i)=>'<b class="'+(hits.includes(i)?"filled":"")+'"></b>').join("")+'</div>'+(a.gesture==="drag"?'<div class="drag-arrow" style="--drag-x:'+a.targets[0][0]+'%">↑</div>':'')+'</div>';
}
function activate(){
if(state.transition||state.page!=="care")return;
if(state.interaction){const a=ACT[state.interaction.kind];const i=a.targets.findIndex((_,i)=>!state.interaction.hits.includes(i));if(i>=0)markHit(i);return}
const st=state.story.steps[state.step],a=ACT[st[0]];if(!a){advance();return;}
state.interaction={kind:st[0],hits:[]};state.feedback=a.title;state.hint=false;clearTimeout(hintTimer);render();say("activity-"+st[0],a.hint);
}
function markHit(i){
if(!state.interaction||state.transition)return;
const a=ACT[state.interaction.kind];if(!Number.isInteger(i)||i<0||i>=a.count||state.interaction.hits.includes(i))return;
state.interaction.hits.push(i);sound(true);const hit=document.querySelector('[data-hit="'+i+'"]');if(hit){hit.classList.add("hit-done");hit.disabled=true}const dots=document.querySelectorAll(".mini-dots b");if(dots[i])dots[i].classList.add("filled");document.querySelector(".mini-dots")?.setAttribute("aria-label","행동 "+state.interaction.hits.length+" / "+a.count);
if(state.interaction.hits.length===a.count){state.interaction=null;advance();}
}
let pointing=null;
view.addEventListener("pointerdown",e=>{const hit=e.target.closest("[data-hit]");if(!hit||!state.interaction)return;pointing={x:e.clientX,y:e.clientY,index:+hit.dataset.hit,kind:state.interaction.kind};try{hit.setPointerCapture(e.pointerId)}catch{}});
view.addEventListener("pointermove",e=>{if(!pointing||!state.interaction)return;const a=ACT[pointing.kind];if(a.gesture==="drag"){if(Math.hypot(e.clientX-pointing.x,e.clientY-pointing.y)>35){markHit(pointing.index);pointing=null}}else if(a.gesture==="wipe"){const el=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-hit]");if(Math.hypot(e.clientX-pointing.x,e.clientY-pointing.y)>8){markHit(pointing.index);if(el&&state.interaction)markHit(+el.dataset.hit)}}});
view.addEventListener("pointerup",e=>{if(pointing&&state.interaction){if(ACT[pointing.kind].gesture==="drag"&&Math.hypot(e.clientX-pointing.x,e.clientY-pointing.y)>15)markHit(pointing.index);pointing=null}});
view.addEventListener("pointercancel",()=>{pointing=null});
function care(){
const f=state.friend,s=state.story,st=s.steps[state.step],mood=state.transition?(st[0]==="blanket"?"sleepy":"delighted"):(state.interaction&&st[0]==="blanket"?"sleepy":state.step===0?"worried":"idle");
view.innerHTML='<div class="case-heading"><div><small>'+f.name+'의 이야기</small><h2>'+s.title+'</h2></div>'+floral(state.step+(state.transition?1:0))+'</div><section class="scene '+spaceFor(s)+'">'+room+'<div class="speech">'+esc(state.feedback||st[2])+'</div><div class="patient">'+animal(f,mood,state.transition?"react "+st[0]:"idle")+(state.transition?'<div class="reaction-prop '+st[0]+'">'+svg(st[0])+'</div><span class="spark left">✦</span><span class="spark right">✧</span>':'')+'</div>'+board()+'<span class="floor-name">'+f.name+' · '+f.species+'</span></section><div class="action-label"><span>'+(state.transition?"친구가 기뻐해요!":state.interaction?ACT[state.interaction.kind].hint:(state.hint?"빛나는 그림을 눌러 봐!":"그림을 골라 함께 돌봐요"))+'</span><button class="replay" data-action="repeat" aria-label="말 다시 듣기">'+svg("sound")+'</button></div><section class="choices"><button class="choice primary '+(state.hint?"pulse":"")+'" data-action="care" '+(state.transition?'disabled':'')+'><span class="tool-art">'+svg(st[0])+'</span><b>'+(state.interaction?'한 번 더 도와주기':st[1])+'</b><small>'+(state.interaction?'그림을 누르거나 여기를 톡':'함께 해요')+'</small></button><button class="choice encouragement" data-action="cheer" '+(state.transition?'disabled':'')+'><span class="tool-art">'+svg("cheer")+'</span><b>응원해요</b><small>천천히 해도 좋아</small></button></section><div class="bottom-line"><button data-action="story-back" class="small-btn">이야기 선택</button><button data-action="home" class="small-btn">마을로</button></div>';
if(!state.transition&&!state.interaction){hintTimer=setTimeout(()=>{if(state.page==="care"&&!state.transition&&!state.interaction){state.hint=true;document.querySelector(".primary")?.classList.add("pulse");document.querySelector(".action-label span").textContent="빛나는 그림을 눌러 봐!"}},8500)}
}
function done(){const f=state.friend,s=state.story;
view.innerHTML='<section class="complete garden">'+room+'<div class="completion-title"><span class="ribbon">모두 함께했어요!</span><h2>'+f.name+'가 고맙대!</h2><p>'+s.title+' · 추억 스티커</p></div><div class="reward">'+animal(f,"delighted")+floral(3)+'<div class="medal">'+svg(s.icon)+'</div></div><div class="speech endmessage">세연아, 따뜻한 마음 고마워!</div></section><div class="story-list">'+btn("다른 이야기","next",'data-action="story-back"',"story-btn","또 함께 놀아요")+btn("스티커 앨범","album",'data-action="album"',"story-btn","추억을 모아 보세요")+btn("다시 놀기","heart",'data-action="restart"',"story-btn")+'</div>';
}
function album(){
view.innerHTML='<div class="album-head"><h2>친구들의 추억 앨범</h2><p>'+Object.keys(persisted.album).length+' / 10 이야기를 함께했어요!</p></div><div class="album-grid">'+FRIENDS.flatMap(f=>f.stories.map(s=>{const yes=Boolean(persisted.album[key(f,s)]);return '<button class="album-card '+(yes?'earned':'not-yet')+'" data-album="'+key(f,s)+'" aria-label="'+f.name+' '+s.title+' '+(yes?'완성':'아직')+'"><div class="album-art">'+animal(f,yes?'delighted':'idle')+'<span class="stamp">'+svg(s.icon)+'</span></div><b>'+f.name+'</b><small>'+s.title+'</small><span class="album-state">'+(yes?'함께했어요':'함께 놀아요')+'</span></button>'})).join("")+'</div>'+btn("마을로 돌아가기","home",'data-action="home"',"back-btn");
}
function render(){clearTimeout(hintTimer);controls();if(state.page==="home")home();else if(state.page==="stories")stories();else if(state.page==="care")care();else if(state.page==="done")done();else if(state.page==="album")album();window.scrollTo(0,0);document.body.dataset.page=state.page;}
function begin(f,s,step=0){state.friend=f;state.story=s;state.step=step;persisted.active={friend:f.id,story:s.id,step};save();go("care");if(step===0){state.feedback=s.intro;render()}const st=s.steps[step];say(step===0?key(f,s)+"-intro":key(f,s)+"-"+step+"-prompt",step===0?s.intro:st[2]);}
function advance(){
if(state.page!=="care"||state.transition)return;
clearTimeout(hintTimer);const f=state.friend,s=state.story,k=key(f,s),st=s.steps[state.step];state.transition=true;state.feedback=st[3];state.hint=false;sound(true);render();say(k+"-"+state.step+"-reaction",st[3]);
stepTimer=setTimeout(()=>{
if(state.page!=="care"||!state.transition)return;
if(state.step===2){persisted.album[k]=true;persisted.active=null;save();go("done");say("done");}
else{state.step++;persisted.active={friend:f.id,story:s.id,step:state.step};save();state.transition=false;state.interaction=null;state.feedback="";render();say(k+"-"+state.step+"-prompt",s.steps[state.step][2]);}
},persisted.voice?Math.min(6000,Math.max(1500,Math.ceil((VOICE[k+"-"+state.step+"-reaction"]?.duration||1.2)*1000+250))):1000);
}
function action(a){if(a==="home"){go("home");say("welcome")}
else if(a==="album"){go("album");say("album")}
else if(a==="story-back"){if(state.friend){go("stories");say("choose")}else go("home")}
else if(a==="care")activate();
else if(a==="cheer"&&!state.transition){state.feedback=COMMON.cheer;state.hint=!state.interaction;sound(false);render();say("cheer")}
else if(a==="repeat"&&state.page==="care"){if(state.transition)say(key(state.friend,state.story)+"-"+state.step+"-reaction");else if(state.interaction){say("activity-"+state.interaction.kind,ACT[state.interaction.kind].hint)}else{state.feedback="";render();say(key(state.friend,state.story)+"-"+state.step+"-prompt")}}
else if(a==="restart"&&state.friend&&state.story)begin(state.friend,state.story);
else if(a==="resume"){let x=persisted.active,f=x&&findFriend(x.friend),s=f&&findStory(f,x.story);if(s&&Number.isInteger(x.step)&&x.step>=0&&x.step<3)begin(f,s,x.step);}}
view.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;
if(b.dataset.hit!==undefined)markHit(+b.dataset.hit);else if(b.dataset.action)action(b.dataset.action);
else if(b.dataset.friend){state.friend=findFriend(b.dataset.friend);go("stories");say("choose")}
else if(b.dataset.story){const s=findStory(state.friend,b.dataset.story);if(s)begin(state.friend,s)}
else if(b.dataset.album){for(const f of FRIENDS){const s=f.stories.find(s=>key(f,s)===b.dataset.album);if(s){begin(f,s);break}}}
});
$("home").onclick=()=>action("home");$("albumBtn").onclick=()=>action("album");$("voiceToggle").onclick=()=>{persisted.voice=!persisted.voice;save();controls();if(!persisted.voice)stopVoice();else if(state.page==="care")action("repeat");else if(state.page==="home")say("welcome")};$("musicToggle").onclick=()=>{persisted.music=!persisted.music;save();controls();syncMusic()};
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
render();
if(location.protocol!=="file:"&&"serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").then(async reg=>{const c=await caches.open("hospital-v2-gemini-final-20261230");await Promise.allSettled([...AVAILABLE_VOICE.map(f=>"assets/voice/"+f),...AVAILABLE_MUSIC.map(f=>"assets/music/"+f)].map(f=>c.add(f)));}).catch(()=>{});
})();


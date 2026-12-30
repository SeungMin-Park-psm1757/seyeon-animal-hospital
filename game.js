(()=>{"use strict";
const $=id=>document.getElementById(id),view=$("view");
const mk=(body,x=64)=>'<svg aria-hidden="true" viewBox="0 0 '+x+' '+x+'" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#825546" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
const ICON={

spot:mk('<circle cx="28" cy="27" r="17" fill="#d7eaf4"/><circle cx="28" cy="27" r="9" fill="#fff5d5"/><path d="m40 39 16 16" stroke="#ba8649" stroke-width="9"/>'),
tissue:mk('<rect x="8" y="29" width="48" height="25" rx="6" fill="#d9e9f3"/><path d="M21 29q2-21 10-20 10 13 16 20" fill="#fffdf7"/><path d="M20 42h24" stroke="#b8d3e1" stroke-width="4"/>'),
pillow:mk('<path d="M12 16q20 8 40 0l4 10-1 24q-23-7-47 0l-1-24Z" fill="#d7bdeb"/><path d="M21 27q11 7 22 0m-20 12h18" stroke="#f7e8fb" stroke-width="4"/>'),
note:mk('<rect x="12" y="6" width="40" height="52" rx="7" fill="#fff0ba"/><path d="M19 17h24m-24 8h18m-18 8h14"/><path d="m31 46 17-14 5 6-17 15-7 1Z" fill="#f2aaae"/>'),
badge:mk('<circle cx="32" cy="25" r="20" fill="#fce1a0"/><path d="M32 10l4 11 12 1-9 8 3 12-10-7-10 7 3-12-9-8 12-1Z" fill="#f2b95f"/><path d="m17 43-4 16 13-8 5 8 4-15m12-1 4 16-13-8-5 8" fill="#f5b4c7"/>'),
book:mk('<path d="M7 11q14-3 25 8 11-11 25-8v42q-14-3-25 7-11-10-25-7Z" fill="#c5dca7"/><path d="M32 19v40M15 25l10 4m-10 6 10 4m13-10 10-4m-10 14 10-4"/>'),
shade:mk('<path d="M12 6h40v52H12Z" fill="#ddedf3"/><path d="M32 6v52M6 6h52"/><path d="M9 6h18Q26 38 13 49l-4 9Zm46 0H37q1 32 14 43l4 9Z" fill="#b9d6ae"/><circle cx="32" cy="30" r="6" fill="#ffe2a3"/>'),
lantern:mk('<path d="M24 9h16v9H24ZM14 23h36v29H14Z" fill="#f0ac84"/><rect x="18" y="27" width="28" height="21" rx="4" fill="#ffe599"/><path d="M22 23l-5-5h30l-5 5M10 54h44M32 29v16"/>'),
breath:mk('<path d="M32 32v26" stroke="#79a873" stroke-width="5"/><path d="M32 32C4 35 8 9 32 32c-3-27 23-25 0 0 26-3 26 23 0 0 1 25-25 26 0 0Z" fill="#c5d9ed"/><circle cx="32" cy="32" r="5" fill="#f8c95c"/>'),
foodcard:mk('<rect x="8" y="8" width="48" height="48" rx="9" fill="#fbc9a8"/><path d="M32 24c9-9 23 3 11 19-9 13-15 12-22 0-12-16 2-28 11-19Z" fill="#e28a83"/><path d="M32 25q-3-13 8-14" stroke="#78986f" stroke-width="5"/>'),
head:mk('<circle cx="32" cy="27" r="21" fill="#f8d4b3"/><path d="M17 12q15-9 30 0M25 27v2m14-2v2m-15 10q8 6 16 0"/><path d="M25 49h14v8H25" fill="#f8d4b3"/>'),
nose:mk('<circle cx="32" cy="30" r="22" fill="#f8d4b3"/><path d="M19 25h2m22 0h2"/><path d="M31 26 24 38q8 5 16 0L34 26" fill="#edab9e"/>'),
throat:mk('<circle cx="32" cy="15" r="12" fill="#f8d4b3"/><path d="M25 27v14L11 56h42L39 41V27" fill="#f8d4b3"/><circle cx="32" cy="35" r="8" fill="#f1a6ac"/>'),
belly:mk('<path d="M19 10h26l7 15-4 30H16l-4-30Z" fill="#c6dca9"/><ellipse cx="32" cy="36" rx="15" ry="16" fill="#f8d4b3"/><circle cx="32" cy="37" r="2" fill="#825546"/>'),
eyes:mk('<path d="M4 32q28-33 56 0-28 33-56 0Z" fill="#fff9df"/><circle cx="32" cy="32" r="13" fill="#a2c8d9"/><circle cx="32" cy="32" r="6" fill="#705142"/><circle cx="28" cy="29" r="2.5" fill="#fff"/>'),
ear:mk('<path d="M42 49c-9 12-24 7-24-5l1-27C19 3 43 6 45 19c3 11-8 13-10 19-3 4-2 9-6 11" fill="#f8d4b3"/><path d="M30 19q9-2 7 8l-9 11" stroke="#dd9988" stroke-width="7"/>'),
teeth:mk('<path d="M15 8C6 8 5 19 12 36l5 18q4 7 8-6l5-12q2-4 5 0l4 12q6 13 10 5l4-18C61 15 55 7 45 8c-6 0-9 6-13 6s-11-6-17-6Z" fill="#fffcf2"/>'),
arm:mk('<path d="M11 15q9-7 16 3l6 15 13-9q11-4 14 7L38 51q-10 6-16-4L8 25Z" fill="#f8d4b3"/><circle cx="30" cy="36" r="7" fill="#efb2a0"/>'),
paw:mk('<ellipse cx="32" cy="41" rx="20" ry="16" fill="#e6b08f"/><circle cx="10" cy="21" r="8" fill="#f4d1ad"/><circle cx="25" cy="13" r="9" fill="#f4d1ad"/><circle cx="42" cy="13" r="9" fill="#f4d1ad"/><circle cx="55" cy="25" r="8" fill="#f4d1ad"/>'),
knee:mk('<path d="m17 5 23 3-1 26 13 11q7 10-4 13L26 44q-8-5-9-16Z" fill="#f8d4b3"/><circle cx="32" cy="36" r="8" fill="#efb2a0"/>'),
foot:mk('<path d="M24 7q13-2 16 18l3 13 12 5q7 7-4 11H14q-11-4-4-12l9-6Z" fill="#f8d4b3"/><path d="M22 50h24" stroke="#edb0a0"/>'),
ankle:mk('<path d="M24 5h18l-2 30 16 11q6 8-5 12H18q-9-2-7-10l9-13Z" fill="#f8d4b3"/><circle cx="31" cy="37" r="8" fill="#efb2a0"/>'),
back:mk('<path d="M22 7h20l12 15-8 35H18L10 22Z" fill="#b6cae6"/><path d="M32 13v38" stroke="#e6f0f6" stroke-width="6"/>'),
tail:mk('<path d="M13 48q14-20 30-19Q59 20 45 10" stroke="#d8a477" stroke-width="14"/><path d="M13 48q14-20 30-19Q59 20 45 10" stroke="#f5cfab" stroke-width="7"/>'),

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
const CATS={cold:["감기·몸살","tissue","#c6e7ef"],bump:["쿵! 타박상","badge","#f6d4b2"],belly:["배·먹거리","foodcard","#f9dfab"],sense:["눈·귀·입","eyes","#ded2f0"],mind:["마음·휴식","heart","#f4c5d1"],daily:["일상 돌봄","blanket","#dcecc0"]};
const AREA={nose:"코",head:"머리",throat:"목",belly:"배",eyes:"눈",ear:"귀",teeth:"이",arm:"팔",paw:"손",knee:"무릎",foot:"발",ankle:"발목",back:"등",tail:"꼬리",heart:"마음"};
const ALL=()=>FRIENDS.flatMap(f=>f.stories.map(s=>({f,s})));
const total=()=>ALL().length;
const completed=()=>ALL().filter(({f,s})=>persisted.album[key(f,s)]).length;
const category=(s)=>s.category||"daily";
let currentCategory=null,albumFriend="all";
function labelCat(c){return CATS[c]?.[0]||"일상 돌봄"}
function categoryStrip(){return '<section class="category-panel"><div class="section-caption"><h2>어디가 불편할까?</h2><span>'+total()+'가지 이야기</span></div><div class="category-grid">'+Object.entries(CATS).map(([c,a])=>'<button class="category-card" data-category="'+c+'" style="--case-color:'+a[2]+'"><span class="category-icon">'+svg(a[1])+'</span><span><b>'+a[0]+'</b><small>'+ALL().filter(x=>category(x.s)===c).length+'가지</small></span></button>').join("")+'</div></section>'}
function caseCard(f,s,withFriend=false){const done=Boolean(persisted.album[key(f,s)]);const a=CATS[category(s)];return '<button class="story-btn case-card" data-case="'+key(f,s)+'" style="--case-color:'+a[2]+'"><span class="button-icon">'+svg(s.icon)+'</span><span class="button-copy"><span class="case-chip">'+labelCat(category(s))+(s.area?' · '+AREA[s.area]:'')+'</span><b>'+esc((withFriend?f.name+' · ':'')+s.title)+'</b><small>'+esc(s.brief)+'</small></span><span class="case-status">'+(done?'★':'›')+'</span></button>'}
function categoryPage(){const a=CATS[currentCategory],cases=ALL().filter(x=>category(x.s)===currentCategory);view.innerHTML='<section class="category-title" style="--case-color:'+a[2]+'"><span>'+svg(a[1])+'</span><div><h2>'+a[0]+'</h2><p>친구들의 이야기를 골라요 · '+cases.length+'가지</p></div></section><section class="story-list">'+cases.map(({f,s})=>caseCard(f,s,true)).join("")+'</section>'+btn("마을로","back",'data-action="home"',"back-btn")}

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
$("albumCount").textContent=completed();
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
view.innerHTML='<section class="welcome"><div class="hero-art">'+room+'<div class="hero-sign"><span>'+svg("heart")+'</span><b>마음이 자라는 곳</b></div><div class="hero-animals">'+animal(FRIENDS[0],"delighted")+animal(FRIENDS[2],"delighted")+animal(FRIENDS[4],"delighted")+'</div></div><div class="intro"><h2>어서 와, 세연아!</h2><p>40가지 이야기, 오늘은 어떤 친구를 돌볼까?</p><button class="symptom-jump" data-action="symptom-jump">어디가 아픈지 찾아보기 ↓</button></div></section>'+
(f&&s&&Number.isInteger(active.step)&&active.step>=0&&active.step<3?'<div class="resume">'+btn(f.name+'와 이어 놀기',"next",'data-action="resume"',"resume-btn",s.title)+'</div>':'')+
'<div class="section-caption friend-caption"><h2>친구로 찾기</h2><span>다섯 친구</span></div><section class="friend-grid" aria-label="동물 친구 선택">'+FRIENDS.map(f=>'<button class="friend-card" data-friend="'+f.id+'" style="--friend:'+f.theme+'">'+animal(f)+'<div><b>'+f.name+'</b><small>'+f.species+'<br>'+f.stories.length+'가지 이야기</small></div></button>').join("")+'</section>'+categoryStrip();
}
function stories(){const f=state.friend;
view.innerHTML='<section class="story-hero" style="--friend:'+f.theme+'">'+room+'<div class="story-title"><span class="ribbon">'+f.species+' 친구</span><h2>'+f.name+'와 함께해요</h2><p>어떤 이야기를 고를까? 8가지 이야기가 기다려요.</p></div>'+animal(f,'idle','story-animal')+'</section><section class="story-list">'+f.stories.map(s=>caseCard(f,s)).join("")+'</section>'+btn("친구 선택","back",'data-action="home"',"back-btn");
}
const ACT={
spot:{title:"불편한 곳을 찾아봐!",hint:"이야기를 듣고 알맞은 부위 그림을 골라 줘.",count:1,ic:"spot",gesture:"spot",targets:[[50,70]]},
tissue:{title:"휴지 준비 놀이",hint:"휴지 상자를 톡톡 눌러 준비해 줘.",targets:[[19,54],[80,74]],count:2,ic:"tissue",gesture:"tap"},
pillow:{title:"쿠션 자리를 꾸며요",hint:"푹신한 쿠션을 자리로 옮겨 줘.",targets:[[77,79]],count:1,ic:"pillow",gesture:"drag"},
note:{title:"마음 카드 꾸미기",hint:"마음 카드에 그림 스티커를 모아 줘.",targets:[[17,55],[79,55],[50,85]],count:3,ic:"note",gesture:"sequence",icons:["heart","flower","note"]},
badge:{title:"선생님의 별 카드",hint:"선생님이 준 별 카드를 골라 줘.",targets:[[17,72],[50,80],[83,72]],count:1,ic:"badge",gesture:"match",icons:["toy","badge","book"],correct:1},
book:{title:"그림책 찾기",hint:"그림책에서 반짝이는 페이지를 찾아 줘.",targets:[[18,58],[80,66]],count:2,ic:"book",gesture:"find",icons:["book","flower"]},
shade:{title:"그늘 자리 꾸미기",hint:"커튼을 살짝 옮겨 그늘을 만들어 줘.",targets:[[20,57]],count:1,ic:"shade",gesture:"drag"},
lantern:{title:"별빛 등불",hint:"달빛 등불을 하나씩 켜 줘.",targets:[[15,38],[82,43],[50,83]],count:3,ic:"lantern",gesture:"sequence"},
breath:{title:"바람개비 놀이",hint:"바람개비를 천천히 톡톡 돌려 줘.",targets:[[20,56],[80,56],[50,83]],count:3,ic:"breath",gesture:"sequence"},
foodcard:{title:"간식 그림 맞추기",hint:"선생님과 이야기할 간식 그림을 찾아 줘.",targets:[[17,72],[50,80],[83,72]],count:1,ic:"foodcard",gesture:"match",icons:["book","toy","foodcard"],correct:2},

towel:{title:"수건으로 쓱쓱!",hint:"반짝이는 곳 세 군데를 문질러 봐",targets:[[18,52],[75,51],[50,80]],count:3,ic:"towel",gesture:"wipe"},
heart:{title:"마음을 톡톡!",hint:"친구 주변의 하트를 눌러 줘",targets:[[17,35],[79,39],[76,75]],count:3,ic:"heart",gesture:"tap"},
bubbles:{title:"방울을 톡톡!",hint:"둥실 떠오른 방울을 터뜨려 봐",targets:[[16,28],[78,36],[21,69]],count:3,ic:"bubbles",gesture:"pop"},
water:{title:"가상 물컵을 건네자",hint:"물컵을 친구 쪽으로 끌거나 톡 눌러 봐",targets:[[79,78]],count:1,ic:"water",gesture:"drag"},
blanket:{title:"이불을 위로 쓱!",hint:"이불을 위로 끌거나 톡 눌러 봐",targets:[[54,85]],count:1,ic:"blanket",gesture:"drag"},
toy:{title:"인형을 찾아요!",hint:"숨어 있는 인형 두 개를 찾아 눌러 봐",targets:[[16,63],[78,57]],count:2,ic:"toy",gesture:"find"},
teacher:{title:"선생님을 불러요",hint:"안내 그림을 톡 눌러 봐",targets:[[79,30]],count:1,ic:"teacher",gesture:"tap"},
gift:{title:"선물을 꾸며요!",hint:"상자와 하트를 차례대로 눌러 봐",targets:[[76,76],[18,62]],count:2,ic:"gift",gesture:"find"}
};
function spaceFor(s){if(s.room)return s.room;return ["shy","lost","lonely"].includes(s.id)?"waiting":(["tired","sleep","soft","walk"].includes(s.id)?"rest":"clinic")}
function spotChoices(){
const target=state.story.area;const pool=["head","belly","foot","ear","paw","heart"].filter(x=>x!==target);
const group={head:"face",nose:"face",throat:"face",eyes:"face",ear:"face",teeth:"face",belly:"torso",back:"torso",heart:"torso",arm:"limb",paw:"limb",foot:"limb",knee:"limb",ankle:"limb",tail:"limb"};
const opts=pool.filter(x=>group[x]!==group[target]).slice(0,2);const idx=(state.story.id.length+state.friend.id.length)%3;opts.splice(idx,0,target);return opts
}
function spotBoard(){if(!state.interaction||state.interaction.kind!=="spot")return "";const opts=spotChoices();return '<div class="spot-board" aria-label="불편한 곳 찾기"><div class="spot-caption">어느 곳이 불편하다고 했지?</div><div class="spot-options">'+opts.map(x=>'<button class="spot-choice '+(state.interaction.showHint&&x===state.story.area?'spot-hint':'')+'" data-spot="'+x+'" aria-label="'+AREA[x]+'"><span>'+svg(x)+'</span><b>'+AREA[x]+'</b></button>').join("")+'</div></div>'}
function matchBoard(a){return '<div class="activity-board match-board" aria-label="'+a.title+'"><div class="match-options">'+a.icons.map((x,i)=>'<button class="spot-choice '+(state.interaction.showHint&&i===a.correct?'spot-hint':'')+'" data-match="'+i+'" aria-label="'+({toy:"인형",book:"그림책",badge:"별 카드",foodcard:"간식 그림"}[x]||x)+'"><span>'+svg(x)+'</span><b>'+({toy:"인형",book:"그림책",badge:"별 카드",foodcard:"간식 그림"}[x]||x)+'</b></button>').join("")+'</div></div>'}
function chooseSpot(x){if(!state.interaction||state.interaction.kind!=="spot"||state.transition)return;if(x!==state.story.area){state.interaction.showHint=true;state.feedback="괜찮아, "+AREA[state.story.area]+" 그림을 다시 찾아보자!";sound(false);render();return;}state.interaction=null;advance()}
function chooseMatch(i){if(!state.interaction||state.transition)return;const a=ACT[state.interaction.kind];if(a.gesture!=="match")return;if(i!==a.correct){state.interaction.showHint=true;state.feedback="괜찮아, 반짝이는 그림을 찾아보자!";sound(false);render();return;}state.interaction=null;advance()}
function board(){
if(!state.interaction)return "";
const a=ACT[state.interaction.kind],hits=state.interaction.hits;
if(a.gesture==="spot")return spotBoard();
if(a.gesture==="match")return matchBoard(a);
return '<div class="activity-board '+a.gesture+'" aria-label="'+a.title+'">'+a.targets.map(([x,y],i)=>'<button class="stage-hit '+(hits.includes(i)?'hit-done':'')+'" data-hit="'+i+'" aria-label="'+a.title+' '+(i+1)+'" style="--x:'+x+'%;--y:'+y+'%" '+(hits.includes(i)?"disabled":"")+'><span>'+svg(a.icons?.[i]||a.ic)+'</span><i>'+(a.gesture==='sequence'?i+1:'✦')+'</i></button>').join("")+'<div class="mini-dots" aria-label="행동 '+hits.length+' / '+a.count+'">'+a.targets.map((_,i)=>'<b class="'+(hits.includes(i)?"filled":"")+'"></b>').join("")+'</div>'+(a.gesture==="drag"?'<div class="drag-arrow" style="--drag-x:'+a.targets[0][0]+'%">↑</div>':'')+'</div>';
}
function activate(){
if(state.transition||state.page!=="care")return;
if(state.interaction){const a=ACT[state.interaction.kind];if(["spot","match"].includes(a.gesture)){state.interaction.showHint=true;render();return}const i=a.targets.findIndex((_,i)=>!state.interaction.hits.includes(i));if(i>=0)markHit(i);return}
const st=state.story.steps[state.step],a=ACT[st[0]];if(!a){advance();return;}
state.interaction={kind:st[0],hits:[]};state.feedback=st[0]==="spot"?"어느 곳이 불편하다고 했지?":a.title;state.hint=false;clearTimeout(hintTimer);render();say("activity-"+st[0],a.hint);
}
function markHit(i){
if(!state.interaction||state.transition)return;
const a=ACT[state.interaction.kind];if(!Number.isInteger(i)||i<0||i>=a.count||state.interaction.hits.includes(i))return;
if(a.gesture==="sequence"&&i!==state.interaction.hits.length){state.feedback="숫자 순서대로 천천히 눌러 보자!";sound(false);render();return;}state.interaction.hits.push(i);sound(true);const hit=document.querySelector('[data-hit="'+i+'"]');if(hit){hit.classList.add("hit-done");hit.disabled=true}const dots=document.querySelectorAll(".mini-dots b");if(dots[i])dots[i].classList.add("filled");document.querySelector(".mini-dots")?.setAttribute("aria-label","행동 "+state.interaction.hits.length+" / "+a.count);
if(state.interaction.hits.length===a.count){state.interaction=null;advance();}
}
let pointing=null;
view.addEventListener("pointerdown",e=>{const hit=e.target.closest("[data-hit]");if(!hit||!state.interaction)return;pointing={x:e.clientX,y:e.clientY,index:+hit.dataset.hit,kind:state.interaction.kind};try{hit.setPointerCapture(e.pointerId)}catch{}});
view.addEventListener("pointermove",e=>{if(!pointing||!state.interaction)return;const a=ACT[pointing.kind];if(a.gesture==="drag"){if(Math.hypot(e.clientX-pointing.x,e.clientY-pointing.y)>35){markHit(pointing.index);pointing=null}}else if(a.gesture==="wipe"){const el=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-hit]");if(Math.hypot(e.clientX-pointing.x,e.clientY-pointing.y)>8){markHit(pointing.index);if(el&&state.interaction)markHit(+el.dataset.hit)}}});
view.addEventListener("pointerup",e=>{if(pointing&&state.interaction){if(ACT[pointing.kind].gesture==="drag"&&Math.hypot(e.clientX-pointing.x,e.clientY-pointing.y)>15)markHit(pointing.index);pointing=null}});
view.addEventListener("pointercancel",()=>{pointing=null});
function care(){
const f=state.friend,s=state.story,st=s.steps[state.step],mood=state.transition?(st[0]==="blanket"?"sleepy":"delighted"):(state.interaction&&st[0]==="blanket"?"sleepy":state.step===0?"worried":"idle");
view.innerHTML='<div class="case-heading"><div><small>'+f.name+' · '+labelCat(category(s))+'</small><h2>'+s.title+'</h2></div>'+floral(state.step+(state.transition?1:0))+'</div><section class="scene '+spaceFor(s)+'">'+room+'<div class="speech">'+esc(state.feedback||st[2])+'</div><div class="patient">'+animal(f,mood,state.transition?"react "+st[0]:"idle")+(state.transition?'<div class="reaction-prop '+st[0]+'">'+svg(st[0])+'</div><span class="spark left">✦</span><span class="spark right">✧</span>':'')+'</div>'+((s.area&&st[0]!=="spot")?'<div class="area-cue"><span>'+svg(s.area)+'</span>'+AREA[s.area]+' 이야기</div>':'')+board()+'<span class="floor-name">'+f.name+' · '+f.species+'</span></section><div class="action-label"><span>'+(state.transition?"친구가 기뻐해요!":state.interaction?ACT[state.interaction.kind].hint:(state.hint?"빛나는 그림을 눌러 봐!":"그림을 골라 함께 돌봐요"))+'</span><button class="replay" data-action="repeat" aria-label="말 다시 듣기">'+svg("sound")+'</button></div><section class="choices"><button class="choice primary '+(state.hint?"pulse":"")+'" data-action="care" '+(state.transition?'disabled':'')+'><span class="tool-art">'+svg(st[0])+'</span><b>'+(state.interaction&&['spot','match'].includes(ACT[state.interaction.kind].gesture)?'힌트 보기':state.interaction?'한 번 더 도와주기':st[1])+'</b><small>'+(state.interaction&&['spot','match'].includes(ACT[state.interaction.kind].gesture)?'그림을 찾아 눌러요':state.interaction?'그림을 누르거나 여기를 톡':'함께 해요')+'</small></button><button class="choice encouragement" data-action="cheer" '+(state.transition?'disabled':'')+'><span class="tool-art">'+svg("cheer")+'</span><b>응원해요</b><small>천천히 해도 좋아</small></button></section><div class="bottom-line"><button data-action="story-back" class="small-btn">이야기 선택</button><button data-action="home" class="small-btn">마을로</button></div>';
if(!state.transition&&!state.interaction){hintTimer=setTimeout(()=>{if(state.page==="care"&&!state.transition&&!state.interaction){state.hint=true;document.querySelector(".primary")?.classList.add("pulse");document.querySelector(".action-label span").textContent="빛나는 그림을 눌러 봐!"}},8500)}
}
function done(){const f=state.friend,s=state.story;
view.innerHTML='<section class="complete garden">'+room+'<div class="completion-title"><span class="ribbon">모두 함께했어요!</span><h2>'+f.name+'가 고맙대!</h2><p>'+s.title+' · 추억 스티커</p></div><div class="reward">'+animal(f,"delighted")+floral(3)+'<div class="medal">'+svg(s.icon)+'</div></div><div class="speech endmessage">세연아, 따뜻한 마음 고마워!</div></section><div class="story-list">'+btn("다른 이야기","next",'data-action="story-back"',"story-btn","또 함께 놀아요")+btn("스티커 앨범","album",'data-action="album"',"story-btn","추억을 모아 보세요")+btn("다시 놀기","heart",'data-action="restart"',"story-btn")+'</div>';
}
function album(){
const all=ALL().filter(x=>albumFriend==="all"||x.f.id===albumFriend);
view.innerHTML='<div class="album-head"><h2>친구들의 추억 앨범</h2><p>'+completed()+' / '+total()+' 이야기를 함께했어요!</p></div><div class="album-filters">'+[{id:"all",name:"모두"},...FRIENDS].map(f=>'<button data-album-filter="'+f.id+'" class="'+(albumFriend===f.id?'selected':'')+'">'+f.name+'</button>').join("")+'</div><div class="album-grid">'+all.map(({f,s})=>{const yes=Boolean(persisted.album[key(f,s)]);return '<button class="album-card '+(yes?'earned':'not-yet')+'" data-album="'+key(f,s)+'" aria-label="'+f.name+' '+s.title+' '+(yes?'완성':'아직')+'"><div class="album-art">'+animal(f,yes?'delighted':'idle')+'<span class="stamp">'+svg(s.icon)+'</span></div><b>'+f.name+'</b><small>'+s.title+'</small><span class="album-state">'+(yes?'함께했어요':'함께 놀아요')+'</span></button>'}).join("")+'</div>'+btn("마을로 돌아가기","home",'data-action="home"',"back-btn");
}
function render(){clearTimeout(hintTimer);controls();if(state.page==="home")home();else if(state.page==="stories")stories();else if(state.page==="category")categoryPage();else if(state.page==="care")care();else if(state.page==="done")done();else if(state.page==="album")album();window.scrollTo(0,0);document.body.dataset.page=state.page;}
function begin(f,s,step=0){state.friend=f;state.story=s;state.step=step;persisted.active={friend:f.id,story:s.id,step};save();go("care");if(step===0){state.feedback=s.intro;render()}const st=s.steps[step];say(step===0?key(f,s)+"-intro":key(f,s)+"-"+step+"-prompt",step===0?s.intro:st[2]);}
function advance(){
if(state.page!=="care"||state.transition)return;
clearTimeout(hintTimer);const f=state.friend,s=state.story,k=key(f,s),st=s.steps[state.step];state.transition=true;state.feedback=st[3];state.hint=false;sound(true);render();say(k+"-"+state.step+"-reaction",st[3]);
stepTimer=setTimeout(()=>{
if(state.page!=="care"||!state.transition)return;
if(state.step===2){persisted.album[k]=true;persisted.active=null;save();go("done");say("done");}
else{state.step++;persisted.active={friend:f.id,story:s.id,step:state.step};save();state.transition=false;state.interaction=null;state.feedback="";render();say(k+"-"+state.step+"-prompt",s.steps[state.step][2]);}
},persisted.voice?Math.min(10000,Math.max(1500,Math.ceil((VOICE[k+"-"+state.step+"-reaction"]?.duration||1.2)*1000+250))):1000);
}
function action(a){if(a==="home"){currentCategory=null;go("home");say("welcome")}
else if(a==="symptom-jump"){document.querySelector(".category-panel")?.scrollIntoView({behavior:"smooth",block:"start"})} else if(a==="album"){go("album");say("album")}
else if(a==="story-back"){if(currentCategory){go("category");say("choose")}else if(state.friend){go("stories");say("choose")}else go("home")}
else if(a==="care")activate();
else if(a==="cheer"&&!state.transition){state.feedback=COMMON.cheer;state.hint=!state.interaction;sound(false);render();say("cheer")}
else if(a==="repeat"&&state.page==="care"){if(state.transition)say(key(state.friend,state.story)+"-"+state.step+"-reaction");else if(state.interaction){say("activity-"+state.interaction.kind,ACT[state.interaction.kind].hint)}else{state.feedback="";render();const k=key(state.friend,state.story);say(state.step===0?k+"-intro":k+"-"+state.step+"-prompt",state.step===0?state.story.intro:state.story.steps[state.step][2])}}
else if(a==="restart"&&state.friend&&state.story)begin(state.friend,state.story);
else if(a==="resume"){let x=persisted.active,f=x&&findFriend(x.friend),s=f&&findStory(f,x.story);if(s&&Number.isInteger(x.step)&&x.step>=0&&x.step<3)begin(f,s,x.step);}}
view.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;
if(b.dataset.spot!==undefined)chooseSpot(b.dataset.spot);else if(b.dataset.match!==undefined)chooseMatch(+b.dataset.match);else if(b.dataset.category){currentCategory=b.dataset.category;go("category");say("choose")}
else if(b.dataset.albumFilter){albumFriend=b.dataset.albumFilter;render()}
else if(b.dataset.case){const found=ALL().find(({f,s})=>key(f,s)===b.dataset.case);if(found)begin(found.f,found.s)}
else if(b.dataset.hit!==undefined)markHit(+b.dataset.hit);else if(b.dataset.action)action(b.dataset.action);
else if(b.dataset.friend){currentCategory=null;state.friend=findFriend(b.dataset.friend);go("stories");say("choose")}
else if(b.dataset.story){const s=findStory(state.friend,b.dataset.story);if(s)begin(state.friend,s)}
else if(b.dataset.album){for(const f of FRIENDS){const s=f.stories.find(s=>key(f,s)===b.dataset.album);if(s){begin(f,s);break}}}
});
$("home").onclick=()=>action("home");$("albumBtn").onclick=()=>action("album");$("voiceToggle").onclick=()=>{persisted.voice=!persisted.voice;save();controls();if(!persisted.voice)stopVoice();else if(state.page==="care")action("repeat");else if(state.page==="home")say("welcome")};$("musicToggle").onclick=()=>{persisted.music=!persisted.music;save();controls();syncMusic()};
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
render();
if(location.protocol!=="file:"&&"serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
})();


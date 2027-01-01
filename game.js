(()=>{"use strict";
const $=id=>document.getElementById(id),view=$("view");
const line=body=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
const NAV={
 home:line('<path d="m3.5 11 8.5-7.2 8.5 7.2M5.8 10.2V20h12.4v-9.8M10 20v-6h4v6"/>'),
 album:line('<rect x="4" y="3.5" width="16" height="17" rx="2.4"/><path d="M8 3.5v17M11 9h5m-5 3h5m-5 3h3"/>'),
 sound:line('<path d="M4 9h4l5-4v14l-5-4H4zM16 8c2.3 2 2.3 6 0 8M18.6 5.8c3.4 3.4 3.4 9 0 12.4"/>'),
 music:line('<path d="M9 17V5l11-2v12M9 8l11-2"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17" cy="15.5" rx="3" ry="2.5"/>'),
 next:line('<path d="m9 6 6 6-6 6"/>'),
 gear:line('<path d="M12 8.3a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4zM10.4 2h3.2l.6 3 2 .8 2.6-1.6 2.3 2.3-1.6 2.6.8 2 3 .6v3.2l-3 .6-.8 2 1.6 2.6-2.3 2.3-2.6-1.6-2 .8-.6 3h-3.2l-.6-3-2-.8-2.6 1.6-2.3-2.3 1.6-2.6-.8-2-3-.6v-3.2l3-.6.8-2L2.9 6.5l2.3-2.3 2.6 1.6 2-.8z" transform="translate(1 1) scale(.91)"/>'),
 back:line('<path d="m14.5 6-6 6 6 6"/>'),
 };
const ART=new Set(["towel","heart","bubbles","water","blanket","toy","teacher","gift","spot","tissue","pillow","note","badge","book","shade","lantern","breath","foodcard","tap","flower","head","nose","throat","belly","eyes","ear","teeth","arm","paw","knee","foot","ankle","back","tail"]);
const prop=id=>'<img class="prop-art" src="assets/props-v4/'+id+'.webp" alt="" aria-hidden="true" draggable="false" decoding="async">';
const icon=id=>NAV[id]||prop(id==="rain"?"towel":id==="cheer"?"badge":ART.has(id)?id:"heart");
const ui=id=>'<img class="ui-art" alt="" aria-hidden="true" draggable="false" src="assets/storybook-v5/ui-'+id+'.webp">';
const playArt=id=>'<img class="play-art" src="assets/storybook-v6/'+id+'.webp" alt="" aria-hidden="true" draggable="false">';
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
let storeKey="seyeon.hospital.local.v1";
let persisted={album:{},active:null,voice:true,music:false,sfx:true};
try{const raw=localStorage.getItem(storeKey);if(raw)Object.assign(persisted,JSON.parse(raw));}catch{}
if(!persisted.album || typeof persisted.album!=="object")persisted.album={};
let state={page:"home",friend:null,story:null,step:0,transition:false,feedback:"",hint:false,interaction:null}, voiceAudio=null, musicAudio=null, musicName=null, audioNonce=0,hintTimer=null,stepTimer=null,ctx=null,audioBusy=false,idleUsed=false,activeFx=new Set();
const findFriend=(id)=>FRIENDS.find(x=>x.id===id);
const findStory=(f,id)=>f?.stories.find(s=>s.id===id);
const key=(f,s)=>f.id+"-"+s.id;
const CATS={cold:["감기·몸살","tissue","#c6e7ef"],bump:["쿵! 타박상","badge","#f6d4b2"],belly:["배·먹거리","foodcard","#f9dfab"],sense:["눈·귀·입","eyes","#ded2f0"],mind:["마음·휴식","heart","#f4c5d1"],daily:["일상 돌봄","blanket","#dcecc0"]};
const AREA={nose:"코",head:"머리",throat:"목",belly:"배",eyes:"눈",ear:"귀",teeth:"이",arm:"팔",paw:"손",knee:"무릎",foot:"발",ankle:"발목",back:"등",tail:"꼬리",heart:"마음"};
const ALL=()=>FRIENDS.flatMap(f=>f.stories.map(s=>({f,s})));
const total=()=>ALL().length;
const completed=()=>ALL().filter(({f,s})=>persisted.album[key(f,s)]).length;
const category=(s)=>s.category||"daily";
let currentCategory=null,albumFriend="all",homeMode="friends";
const routeStack=[];
function routeSnapshot(){return {page:state.page,friend:state.friend?.id,story:state.story?.id,step:state.step,homeMode,currentCategory,albumFriend};}
function labelCat(c){return CATS[c]?.[0]||"일상 돌봄"}
function categoryStrip(){return '<section class="category-panel"><div class="section-caption"><h2>어디가 불편할까?</h2><span>'+total()+'가지 이야기</span></div><div class="category-grid">'+Object.entries(CATS).map(([c,a])=>'<button class="category-card" data-category="'+c+'" style="--case-color:'+a[2]+'"><span class="category-icon">'+svg(a[1])+'</span><span><b>'+a[0]+'</b><small>'+ALL().filter(x=>category(x.s)===c).length+'가지</small></span></button>').join("")+'</div></section>'}
function caseCard(f,s,withFriend=false){const done=Boolean(persisted.album[key(f,s)]);const a=CATS[category(s)];return '<button class="story-btn case-card" data-case="'+key(f,s)+'" style="--case-color:'+a[2]+'"><span class="button-icon">'+(s.area?prop(s.area):svg(s.icon))+'</span><span class="button-copy"><span class="case-chip">'+labelCat(category(s))+(s.area?' · '+AREA[s.area]:'')+'</span><b>'+esc((withFriend?f.name+' · ':'')+s.title)+'</b><small>'+esc(s.brief)+'</small></span><span class="case-status">'+(done?ui("star"):svg("next"))+'</span></button>'}
function categoryPage(){const a=CATS[currentCategory],cases=ALL().filter(x=>category(x.s)===currentCategory);view.innerHTML='<section class="category-title" style="--case-color:'+a[2]+'"><span>'+svg(a[1])+'</span><div><h2>'+a[0]+'</h2><p>친구들의 이야기를 골라요 · '+cases.length+'가지</p></div></section><section class="story-list">'+cases.map(({f,s})=>caseCard(f,s,true)).join("")+'</section>'+btn("증상 다시 고르기","back",'data-action="browse-symptoms"',"back-btn")}

function save(){try{localStorage.setItem(storeKey,JSON.stringify(persisted));}catch{}}
function svg(id){return icon(id);}
function floral(n,earned=false){return '<div class="flowers" aria-label="꽃 '+n+'개 완성, 모두 3개">'+[0,1,2].map(i=>'<span class="'+(i<n?'bloom':'seed')+(earned&&i===n-1?' just-earned':'')+'">'+icon("flower")+'</span>').join("")+'</div>'}
function animal(f,mood="idle",extra=""){return '<img alt="'+esc(f.name)+' '+esc(f.species)+'" class="animal '+extra+'" src="assets/storybook-v5/'+f.id+'-'+mood+'.webp">'}
function playAnimal(f,mood="idle",extra=""){
 if(mood==="sleepy")return animal(f,mood,extra);
 const pose=mood==="delighted"?"wave":mood;
 return '<img alt="'+esc(f.name)+' '+esc(f.species)+'" class="animal '+extra+'" src="assets/storybook-v6/'+f.id+'-'+pose+'.webp">';
}
const room='<div class="clinic-decor" aria-hidden="true"><div class="shelf"><span></span><span></span><span></span></div><div class="window"><div class="sun"></div><div class="hill"></div><div class="hill h2"></div><div class="window-cross"></div></div><div class="plant"><i></i><i></i><i></i><b></b></div><div class="rug"></div><div class="wall-stars"><i>✦</i><i>✦</i><i>✧</i></div></div>';
function stopVoice(){audioNonce++;audioBusy=false;if(voiceAudio){voiceAudio.pause();voiceAudio=null;}try{speechSynthesis.cancel()}catch{}if(musicAudio)musicAudio.volume=.20}
function stopFx(){for(const o of activeFx)try{o.stop()}catch{}activeFx.clear() }
function say(id,txt,after){
if(!persisted.voice)return;
stopFx();const nonce=audioNonce+1;stopVoice();audioBusy=true;clearTimeout(hintTimer);
if(musicAudio)musicAudio.volume=.07;
const entry=VOICE[id],line=txt||entry?.text||"";let finished=false;const finish=()=>{if(finished||nonce!==audioNonce)return;finished=true;audioBusy=false;voiceAudio=null;if(musicAudio)musicAudio.volume=.20;if(after)after();else armIdle();};
let fellBack=false;const fallback=()=>{if(fellBack)return;fellBack=true;if(nonce!==audioNonce||!persisted.voice){finish();return;}
try{const v=speechSynthesis.getVoices().find(v=>v.localService && /^ko/i.test(v.lang));
if(v&&line){const u=new SpeechSynthesisUtterance(line);u.voice=v;u.lang="ko-KR";u.rate=.92;u.pitch=1.03;u.onend=finish;u.onerror=finish;speechSynthesis.speak(u)}else finish();
}catch{finish()}
};
if(entry && AVAILABLE_VOICE.includes(entry.file)){const a=new Audio("assets/voice/"+entry.file);voiceAudio=a;a.volume=.9;a.onended=finish;a.onerror=fallback;a.play().catch(()=>{if(voiceAudio===a)voiceAudio=null;fallback()});}else fallback();
}
function sound(ok){if(!persisted.sfx||audioBusy)return;try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==="suspended")ctx.resume();let o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";const t=ctx.currentTime;o.frequency.setValueAtTime(ok?620:320,t);o.frequency.exponentialRampToValueAtTime(ok?360:235,t+.12);g.gain.setValueAtTime(ok ? .05 : .028,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g);g.connect(ctx.destination);activeFx.add(o);o.onended=()=>activeFx.delete(o);o.start(t);o.stop(t+.145)}catch{}}
function currentMusic(){if(state.page==="care")return "clinic-care.mp3";if(state.page==="done")return "clinic-done.mp3";return "clinic-home.mp3"}
function syncMusic(){if(!persisted.music){if(musicAudio)musicAudio.pause();return;}const wanted=currentMusic();if(!AVAILABLE_MUSIC.includes(wanted)){if(musicAudio)musicAudio.pause();return;}if(musicAudio&&wanted===musicName){if(musicAudio.paused)musicAudio.play().catch(()=>{});return;}
if(musicAudio)musicAudio.pause();musicName=wanted;const a=new Audio("assets/music/"+wanted);musicAudio=a;a.loop=state.page!=="done";a.volume=.2;a.play().catch(()=>{});}
function controls(){
$("albumCount").textContent=completed();
$("voiceToggle").setAttribute("aria-label",persisted.voice?"안내 다시 듣기":"안내 목소리 켜기");
$("musicToggle").setAttribute("aria-pressed",String(persisted.music));
$("voiceToggle").classList.toggle("muted",!persisted.voice);
$("musicToggle").classList.toggle("muted",!persisted.music);
}
function resetTimers(){clearTimeout(hintTimer);clearTimeout(stepTimer);stopVoice();}
function go(page,track=true){
 if(track){
  if(page==="home")routeStack.length=0;
  else if(state.page!==page&&!(state.page==="care"&&page==="done")){
   if(routeStack.at(-1)?.page===page)routeStack.pop();
   else routeStack.push(routeSnapshot());
  }
 }
 resetTimers();idleUsed=false;state.page=page;state.transition=false;state.feedback="";state.hint=false;state.interaction=null;render();syncMusic();
}
function returnScreen(){
 const r=routeStack.pop();
 if(!r){if(state.page!=="home")go("home");return;}
 homeMode=r.homeMode||"friends";currentCategory=r.currentCategory||null;albumFriend=r.albumFriend||"all";
 state.friend=findFriend(r.friend)||state.friend;state.story=findStory(state.friend,r.story)||state.story;
 if(r.page==="care"&&state.friend&&state.story){
  const a=persisted.active;
  if(!a||a.friend!==state.friend.id||a.story!==state.story.id){go("done",false);if(persisted.voice)listen();return;}
  state.step=a.step;go("care",false);readyStep(a.hits);render();stepVoice();return;
 }
 state.step=r.step??0;go(r.page,false);if(persisted.voice)listen();
}
function btn(label,ic,attr,klass="story-btn",sub=""){return '<button class="'+klass+'" '+attr+'><span class="button-icon">'+svg(ic)+'</span><span class="button-copy">'+esc(label)+(sub?'<small>'+esc(sub)+'</small>':'')+'</span></button>'}
function home(){
 const active=persisted.active,f=active&&findFriend(active.friend),s=f&&findStory(f,active.story);
 view.innerHTML='<section class="cover"><h2 class="sr-only">세연이의 동물병원</h2><div class="cover-illustration"><img class="cover-image" src="assets/storybook-v5/title-clinic.webp" alt="따뜻한 햇살이 드는 동물병원에서 토토, 몽몽, 팡팡, 코코, 두두가 웃고 있어요"><div class="cover-controls"><button class="cover-round '+(!persisted.voice?'muted':'')+'" data-action="voice-home" aria-label="안내 다시 듣기">'+svg("sound")+'</button><button class="cover-round" data-action="settings" aria-label="설정">'+svg("gear")+'</button></div></div><nav class="cover-menu" aria-label="놀이 시작"><button class="cover-main stitched" data-action="recommend">'+ui("care")+'<b>친구 치료하기</b></button><div class="cover-options"><button class="cover-tile" data-action="browse-friends">'+ui("friends")+'<b>친구로 찾기</b></button><button class="cover-tile" data-action="browse-symptoms">'+ui("symptoms")+'<b>증상으로 찾기</b></button></div><button class="cover-record" data-action="album">'+ui("record")+'<b>치료 기록</b><small>'+completed()+' / '+total()+'</small></button>'+
 (f&&s&&Number.isInteger(active.step)&&active.step>=0&&active.step<3?'<button class="cover-resume" data-action="resume">'+ui("star")+'<span><b>'+f.name+'와 이어서 놀기</b><small>'+esc(s.title)+'</small></span>'+svg("next")+'</button>':'')+'</nav></section>';
}
function browse(){
 const active=persisted.active,f=active&&findFriend(active.friend),s=f&&findStory(f,active.story);
 const friendGrid='<section class="friend-grid" aria-label="동물 친구 선택">'+FRIENDS.map(f=>{
 const n=f.stories.filter(st=>persisted.album[key(f,st)]).length;
 return '<button class="friend-card" data-friend="'+f.id+'" style="--friend:'+f.theme+'">'+animal(f)+'<div><b>'+f.name+'</b><small>'+f.species+' 친구</small><span class="friend-progress">'+n+' / '+f.stories.length+' 이야기</span></div><span class="friend-chevron">'+svg("next")+'</span></button>';
 }).join("")+'<button class="recommend-card" data-action="recommend"><span class="recommend-art">'+ui("care")+'</span><div><b>오늘의 추천</b><small>친구와 함께</small><span class="friend-progress">바로 시작</span></div><span class="friend-chevron">'+svg("next")+'</span></button></section>';
 const tabs='<nav class="home-tabs" aria-label="이야기 찾는 방법"><button data-home-mode="friends" aria-pressed="'+(homeMode==="friends")+'">'+ui("friends")+'친구로 찾기</button><button data-home-mode="symptoms" aria-pressed="'+(homeMode==="symptoms")+'">'+ui("symptoms")+'증상으로 찾기</button></nav>';
 view.innerHTML='<section class="browse-banner"><span>'+ui(homeMode==="friends"?"friends":"symptoms")+'</span><div><small>오늘의 동물병원</small><h2>'+(homeMode==="friends"?"어떤 친구를 만날까?":"어디가 불편할까?")+'</h2><p>친구와 이야기를 골라요 · '+total()+'가지 이야기</p></div></section>'+tabs+(homeMode==="friends"?friendGrid:categoryStrip())+btn("마을로 돌아가기","back",'data-action="home"',"back-btn");
}
function stories(){const f=state.friend,n=f.stories.filter(s=>persisted.album[key(f,s)]).length;
 view.innerHTML='<section class="story-hero" style="--friend:'+f.theme+'">'+room+'<div class="story-title"><span class="eyebrow">'+f.species+' 친구 · '+n+'/'+f.stories.length+'</span><h2>'+f.name+'와 함께해요</h2><p>오늘은 어떤 이야기를<br>함께해 볼까?</p></div>'+animal(f,"idle","story-animal")+'</section><div class="section-caption"><h2>돌봄 이야기</h2><span>'+f.stories.length+'가지</span></div><section class="story-list">'+f.stories.map(s=>caseCard(f,s)).join("")+'</section>'+btn("친구 선택","back",'data-action="browse-friends"',"back-btn");
}
const ACT={
spot:{title:"불편한 곳을 찾아봐!",hint:"이야기를 듣고 알맞은 부위 그림을 골라 줘.",count:1,ic:"spot",gesture:"spot",targets:[[50,70]]},
tissue:{title:"휴지 준비 놀이",hint:"휴지 상자를 톡톡 눌러 준비해 줘.",targets:[[19,54],[80,74]],count:2,ic:"tissue",gesture:"tap"},
pillow:{title:"쿠션 자리를 꾸며요",hint:"푹신한 쿠션을 자리로 옮겨 줘.",targets:[[77,79]],count:1,ic:"pillow",gesture:"drag"},
note:{title:"마음 카드 꾸미기",hint:"마음 카드에 그림 스티커를 모아 줘.",targets:[[17,49],[83,51],[17,79]],count:3,ic:"note",gesture:"sequence",icons:["heart","flower","note"]},
badge:{title:"선생님의 별 카드",hint:"선생님이 준 별 카드를 골라 줘.",targets:[[17,72],[50,80],[83,72]],count:1,ic:"badge",gesture:"match",icons:["toy","badge","book"],correct:1},
book:{title:"그림책 찾기",hint:"그림책에서 반짝이는 페이지를 찾아 줘.",targets:[[18,58],[80,66]],count:2,ic:"book",gesture:"find",icons:["book","flower"]},
shade:{title:"그늘 자리 꾸미기",hint:"커튼을 살짝 옮겨 그늘을 만들어 줘.",targets:[[20,57]],count:1,ic:"shade",gesture:"drag"},
lantern:{title:"별빛 등불",hint:"달빛 등불을 하나씩 켜 줘.",targets:[[17,47],[83,49],[83,78]],count:3,ic:"lantern",gesture:"sequence"},
breath:{title:"바람개비 놀이",hint:"바람개비를 천천히 톡톡 돌려 줘.",targets:[[17,50],[83,50],[17,79]],count:3,ic:"breath",gesture:"sequence"},
foodcard:{title:"간식 그림 맞추기",hint:"선생님과 이야기할 간식 그림을 찾아 줘.",targets:[[17,72],[50,80],[83,72]],count:1,ic:"foodcard",gesture:"match",icons:["book","toy","foodcard"],correct:2},

towel:{title:"수건으로 쓱쓱!",hint:"반짝이는 곳 세 군데를 문질러 봐",targets:[[17,52],[83,51],[17,80]],count:3,ic:"towel",gesture:"wipe"},
heart:{title:"마음을 톡톡!",hint:"친구 주변의 하트를 눌러 줘",targets:[[17,49],[83,46],[83,76]],count:3,ic:"heart",gesture:"tap"},
bubbles:{title:"방울을 톡톡!",hint:"둥실 떠오른 방울을 터뜨려 봐",targets:[[17,44],[83,45],[17,77]],count:3,ic:"bubbles",gesture:"pop"},
water:{title:"가상 물컵을 건네자",hint:"물컵을 친구 쪽으로 끌거나 톡 눌러 봐",targets:[[79,78]],count:1,ic:"water",gesture:"drag"},
blanket:{title:"이불을 위로 쓱!",hint:"이불을 위로 끌거나 톡 눌러 봐",targets:[[81,78]],count:1,ic:"blanket",gesture:"drag"},
toy:{title:"인형을 찾아요!",hint:"숨어 있는 인형 두 개를 찾아 눌러 봐",targets:[[16,63],[78,57]],count:2,ic:"toy",gesture:"find"},
teacher:{title:"선생님을 불러요",hint:"안내 그림을 톡 눌러 봐",targets:[[83,64]],count:1,ic:"teacher",gesture:"tap"},
gift:{title:"선물을 꾸며요!",hint:"상자와 하트를 차례대로 눌러 봐",targets:[[76,76],[18,62]],count:2,ic:"gift",gesture:"find"}
};
function spaceFor(s){if(s.room)return s.room;return ["shy","lost","lonely"].includes(s.id)?"waiting":(["tired","sleep","soft","walk"].includes(s.id)?"rest":"clinic")}
const EXTRA_ACTIONS={pillow:"plus-pillow",shade:"plus-shade",note:"plus-note"};
function activityCue(){const kind=state.story.steps[state.step][0];return kind==="spot"&&state.story.area?"plus-spot-"+state.story.area:EXTRA_ACTIONS[kind]||"activity-"+kind;}
function contextCue(){if(state.page==="care")return state.transition?key(state.friend,state.story)+"-"+state.step+"-reaction":activityCue();return {home:"plus-home",browse:homeMode==="friends"?"plus-friends":"plus-symptoms",stories:"plus-stories",category:"plus-stories",done:"plus-done",album:"plus-album"}[state.page];}
function listen(){if(!persisted.voice){persisted.voice=true;save();controls();if(state.page==="home")render()}const id=contextCue();if(id)say(id);}
function armIdle(){
 clearTimeout(hintTimer);
 if(idleUsed||audioBusy||state.transition||!persisted.voice||$("settingsDialog")?.open)return;
 hintTimer=setTimeout(()=>{if(state.transition||idleUsed)return;idleUsed=true;if(state.page==="care"&&state.interaction){state.interaction.showHint=true;state.hint=true;render();const a=ACT[state.interaction.kind];say(a.gesture==="sequence"?"plus-sequence":activityCue());}else{const id=contextCue();if(id)say(id);}},14000);
}
function readyStep(savedHits=[]){const st=state.story.steps[state.step],a=ACT[st[0]],hits=Array.isArray(savedHits)?[...new Set(savedHits.filter(i=>Number.isInteger(i)&&i>=0&&i<a.count))]:[];if(hits.length>=a.count)hits.length=0;state.interaction={kind:st[0],hits};state.hint=false;idleUsed=false;}
function saveStepHits(){if(state.interaction&&persisted.active){persisted.active.hits=state.interaction.hits.slice();save()}}
function stepVoice(includeIntro=false){const k=key(state.friend,state.story),step=state.step;if(includeIntro&&persisted.voice)say(k+"-intro",state.story.intro,()=>{if(state.page==="care"&&state.step===step&&!state.transition&&state.interaction)say(activityCue());});else say(activityCue());}
function spotChoices(){
const target=state.story.area;const pool=["head","belly","foot","ear","paw","heart"].filter(x=>x!==target);
const group={head:"face",nose:"face",throat:"face",eyes:"face",ear:"face",teeth:"face",belly:"torso",back:"torso",heart:"torso",arm:"limb",paw:"limb",foot:"limb",knee:"limb",ankle:"limb",tail:"limb"};
const opts=pool.filter(x=>group[x]!==group[target]).slice(0,2);const idx=(state.story.id.length+state.friend.id.length)%3;opts.splice(idx,0,target);return opts
}
function spotBoard(){if(!state.interaction||state.interaction.kind!=="spot")return "";const opts=spotChoices();return '<div class="spot-board" aria-label="불편한 곳 찾기"><div class="spot-caption">어느 곳이 불편하다고 했지?</div><div class="spot-options">'+opts.map(x=>'<button class="spot-choice '+(state.interaction.showHint&&x===state.story.area?'spot-hint':'')+'" data-spot="'+x+'" aria-label="'+AREA[x]+'"><span>'+prop(x)+'</span><b>'+AREA[x]+'</b></button>').join("")+'</div></div>'}
function matchBoard(a){return '<div class="activity-board match-board" aria-label="'+a.title+'"><div class="match-options">'+a.icons.map((x,i)=>'<button class="spot-choice '+(state.interaction.showHint&&i===a.correct?'spot-hint':'')+'" data-match="'+i+'" aria-label="'+({toy:"인형",book:"그림책",badge:"별 카드",foodcard:"간식 그림"}[x]||x)+'"><span>'+svg(x)+'</span><b>'+({toy:"인형",book:"그림책",badge:"별 카드",foodcard:"간식 그림"}[x]||x)+'</b></button>').join("")+'</div></div>'}
function chooseSpot(x){if(!state.interaction||state.interaction.kind!=="spot"||state.transition)return;if(x!==state.story.area){state.interaction.showHint=true;state.feedback="괜찮아, "+AREA[state.story.area]+" 그림을 다시 찾아보자!";if(!persisted.voice)sound(false);render();say(activityCue());return;}state.interaction=null;advance()}
function chooseMatch(i){if(!state.interaction||state.transition)return;const a=ACT[state.interaction.kind];if(a.gesture!=="match")return;if(i!==a.correct){state.interaction.showHint=true;state.feedback="괜찮아, 반짝이는 그림을 찾아보자!";if(!persisted.voice)sound(false);render();say(activityCue());return;}state.interaction=null;advance()}
// Places the existing activities in the illustrated environment rather than on floating cards.
// A single tabletop tissue box is touched twice; the underlying two-hit activity is unchanged.
function stagePoint(kind,i){
 if(kind==="tissue")return [79,62];
 const a=ACT[kind],count=a.count;
 if(count===1)return [79,62];
 return [[79,62],[16,57],[82,48]][i]||[79,62];
}
function board(){
 if(!state.interaction)return "";
 const kind=state.interaction.kind,a=ACT[kind],hits=state.interaction.hits;
 if(a.gesture==="spot")return spotBoard();
 if(a.gesture==="match")return matchBoard(a);
 return '<div class="activity-board placed-board '+a.gesture+'" aria-label="'+esc(a.title)+'">'+a.targets.map((_,i)=>{
  const [x,y]=stagePoint(kind,i),done=hits.includes(i),queued=kind==="tissue"&&(done||i!==hits.length),demo=!done&&i===a.targets.findIndex((_,j)=>!hits.includes(j)),grounded=i===0&&["tissue","pillow","water","blanket","note","book","foodcard","toy","gift","towel"].includes(kind);
  return '<button class="stage-hit scene-object '+(done?'hit-done':'')+(demo?' demo-active':'')+(grounded?' grounded':'')+'" data-hit="'+i+'" aria-label="'+esc(a.title)+' '+(i+1)+'" style="--x:'+x+'%;--y:'+y+'%" '+(done?"disabled":"")+(queued?" hidden":"")+'><span>'+svg(a.icons?.[i]||a.ic)+'</span>'+(a.gesture==='sequence'?'<i class="target-number">'+(i+1)+'</i>':'')+'<span class="tap-hint plus-demo" aria-hidden="true">'+prop("tap")+'</span>'+'</button>';
 }).join("")+'<div class="mini-dots" aria-label="행동 '+hits.length+' / '+a.count+'">'+a.targets.map((_,i)=>'<b class="'+(hits.includes(i)?'filled':'')+'"></b>').join("")+'</div>'+(a.gesture==="drag"?'<div class="drag-arrow" style="--drag-x:80%"><span>끌어 봐</span></div>':'')+'</div>';
}
function initialObject(st){
 if(state.transition||state.interaction)return "";
 return '<button class="scene-prop scene-object" data-action="start-object" aria-label="'+esc(st[1])+'" style="--x:79%;--y:62%"><span>'+svg(st[0])+'</span><span class="tap-hint">'+prop("tap")+'</span></button>';
}
function activateObject(){
 if(state.transition||state.interaction)return;
 activate();
 const a=state.interaction&&ACT[state.interaction.kind];
 if(a&&!["spot","match"].includes(a.gesture))markHit(0);
}
function activate(){
if(state.transition||state.page!=="care")return;
if(state.interaction){const a=ACT[state.interaction.kind];if(["spot","match"].includes(a.gesture)){state.interaction.showHint=true;render();say(activityCue());return}const i=a.targets.findIndex((_,i)=>!state.interaction.hits.includes(i));if(i>=0)markHit(i);return}
const st=state.story.steps[state.step],a=ACT[st[0]];if(!a){advance();return;}
state.interaction={kind:st[0],hits:[]};state.feedback=st[0]==="spot"?"어느 곳이 불편하다고 했지?":a.title;state.hint=false;clearTimeout(hintTimer);render();say("activity-"+st[0],a.hint);
}
function markHit(i){
if(!state.interaction||state.transition)return;
const a=ACT[state.interaction.kind];if(!Number.isInteger(i)||i<0||i>=a.count||state.interaction.hits.includes(i))return;
if(a.gesture==="sequence"&&i!==state.interaction.hits.length){state.feedback="반짝이는 그림부터 천천히 눌러 보자!";if(!persisted.voice)sound(false);render();say("plus-sequence");return;}state.interaction.hits.push(i);if(state.interaction.hits.length<a.count){saveStepHits();sound(true);}clearTimeout(hintTimer);const hit=document.querySelector('[data-hit="'+i+'"]');if(hit){hit.classList.add("hit-done");hit.disabled=true;if(state.interaction.kind==="tissue"){hit.hidden=true;const next=document.querySelector('[data-hit="'+(i+1)+'"]');if(next){next.hidden=false;next.classList.add("grounded","next-object")}}}const dots=document.querySelectorAll(".mini-dots b");if(dots[i])dots[i].classList.add("filled","just-confirmed");document.querySelector(".mini-dots")?.setAttribute("aria-label","행동 "+state.interaction.hits.length+" / "+a.count);
if(state.interaction.hits.length===a.count){state.interaction=null;advance();}else{document.querySelectorAll(".demo-active").forEach(el=>el.classList.remove("demo-active"));document.querySelector("[data-hit=\""+a.targets.findIndex((_,j)=>!state.interaction.hits.includes(j))+"\"]")?.classList.add("demo-active");armIdle();}
}
let pointing=null;
view.addEventListener("pointerdown",e=>{const hit=e.target.closest("[data-hit]");if(!hit||!state.interaction)return;pointing={x:e.clientX,y:e.clientY,index:+hit.dataset.hit,kind:state.interaction.kind};try{hit.setPointerCapture(e.pointerId)}catch{}});
view.addEventListener("pointermove",e=>{if(!pointing||!state.interaction)return;const a=ACT[pointing.kind];if(a.gesture==="drag"){if(Math.hypot(e.clientX-pointing.x,e.clientY-pointing.y)>35){markHit(pointing.index);pointing=null}}else if(a.gesture==="wipe"){const el=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-hit]");if(Math.hypot(e.clientX-pointing.x,e.clientY-pointing.y)>8){markHit(pointing.index);if(el&&state.interaction)markHit(+el.dataset.hit)}}});
view.addEventListener("pointerup",e=>{if(pointing&&state.interaction){if(ACT[pointing.kind].gesture==="drag"&&Math.hypot(e.clientX-pointing.x,e.clientY-pointing.y)>15)markHit(pointing.index);pointing=null}});
view.addEventListener("pointercancel",()=>{pointing=null});
function care(){
 const f=state.friend,s=state.story,st=s.steps[state.step],mood=state.transition?(st[0]==="blanket"?"sleepy":"delighted"):(state.interaction&&st[0]==="blanket"?"sleepy":state.step===0?"worried":"idle");
 const gesture=state.interaction?ACT[state.interaction.kind].gesture:null,external=gesture==="spot"||gesture==="match";
 const label=state.transition?"고마운 마음이 전해졌어요":state.interaction?(external?"그림을 보고 골라 봐요":ACT[state.interaction.kind].hint):(state.hint?"빛나는 그림을 눌러 봐!":"탁자 위의 그림이나 아래 버튼을 톡!");
 const primaryLabel=state.interaction&&external?"힌트 보기":state.interaction?"한 번 더 도와주기":st[1];
 view.innerHTML='<article class="storybook-play care-play'+(external?' external-play':'')+'">'+
 '<section class="scene storybook-stage clinic-stage '+spaceFor(s)+(external?' compact':'')+((state.feedback||st[2]).length>34?' long-speech':'')+(s.title.length>14?' long-title':'')+'"><div class="clinic-decor" aria-hidden="true"></div>'+
 '<div class="case-heading play-plaque"><div><h2>'+esc(s.title)+'</h2></div><div class="case-progress"><span>돌봄 '+(state.step+1)+'/3</span>'+floral(state.step+(state.transition?1:0),state.transition)+'</div></div>'+
 '<div class="speech cloth-cloud">'+esc(state.feedback||st[2])+'</div>'+
 '<div class="patient"><i class="ground-shadow" aria-hidden="true"></i>'+playAnimal(f,mood,state.transition?"react "+st[0]:"idle")+(state.transition?'<div class="reaction-prop '+st[0]+'">'+svg(st[0])+'</div>':'')+'</div>'+
 (!external?board():'')+initialObject(st)+'</section>'+
 '<section class="play-dock'+(external?' dock-external':'')+'"><span class="dock-emblem" aria-hidden="true">'+ui("leaf")+'</span>'+
 (external?'<div class="activity-tray">'+board()+'</div>':'')+
 '<div class="action-label"><span>'+esc(label)+'</span><button class="replay" data-action="repeat" aria-label="말 다시 듣기">'+svg("sound")+'</button></div>'+
 '<section class="choices"><button class="choice primary stitched '+(state.hint?"pulse":"")+'" data-action="care" '+(state.transition?'disabled':'')+'><span class="tool-art">'+svg(st[0])+'</span><span class="choice-copy"><b>'+esc(primaryLabel)+'</b></span></button>'+
 '<button class="choice encouragement" data-action="cheer" '+(state.transition?'disabled':'')+'><span class="tool-art">'+svg("heart")+'</span><span class="choice-copy"><b>'+esc(f.name)+' 응원하기</b></span></button></section>'+
 '<div class="bottom-line"><button data-action="story-back" class="small-btn">'+svg("back")+'이야기 선택</button><span class="play-footnote">동화 속 돌봄 놀이</span></div></section></article>';
 armIdle();
}
function done(){const f=state.friend,s=state.story;
 view.innerHTML='<article class="storybook-play reward-play"><section class="complete garden storybook-stage"><div class="clinic-decor" aria-hidden="true"></div>'+
 '<div class="speech cloth-cloud endmessage">세연아, 고마워!</div>'+
 '<div class="reward"><i class="ground-shadow" aria-hidden="true"></i>'+'<img class="animal reward-animal" alt="'+esc(f.name)+'의 손 인사" src="assets/storybook-v6/'+f.id+'-wave.webp">'+'<div class="medal">'+playArt("paw-medal")+'</div><span class="reward-sparkles" aria-hidden="true">✧ <i>✦</i> ✧</span></div>'+
 '<div class="completion-title"><span class="ribbon">별 스티커를 받았어요! '+floral(3)+'</span><p>'+esc(s.title)+'</p></div></section>'+
 '<section class="play-dock reward-dock"><span class="dock-emblem" aria-hidden="true">'+ui("leaf")+'</span>'+
 '<button class="choice primary reward-next stitched" data-action="browse-friends"><span class="tool-art">'+svg("heart")+'</span><b>다른 친구 만나기</b></button>'+
 '<div class="reward-options"><button class="choice encouragement" data-action="album"><span class="tool-art">'+ui("record")+'</span><b>스티커 앨범</b></button><button class="choice encouragement" data-action="restart"><span class="tool-art">'+ui("star")+'</span><b>다시 놀기</b></button></div><p class="play-footnote">동화 속 돌봄 놀이 · 잘 들어주고 함께해 주었어요!</p></section></article>';
}
function album(){
const all=ALL().filter(x=>albumFriend==="all"||x.f.id===albumFriend);
view.innerHTML='<div class="album-head"><h2>친구들의 추억 앨범</h2><p>'+completed()+' / '+total()+' 이야기를 함께했어요!</p></div><div class="album-filters">'+[{id:"all",name:"모두"},...FRIENDS].map(f=>'<button data-album-filter="'+f.id+'" class="'+(albumFriend===f.id?'selected':'')+'">'+f.name+'</button>').join("")+'</div><div class="album-grid">'+all.map(({f,s})=>{const yes=Boolean(persisted.album[key(f,s)]);return '<button class="album-card '+(yes?'earned':'not-yet')+'" data-album="'+key(f,s)+'" aria-label="'+f.name+' '+s.title+' '+(yes?'완성':'아직')+'"><div class="album-art">'+animal(f,yes?'delighted':'idle')+'<span class="stamp">'+(s.area?prop(s.area):svg(s.icon))+'</span></div><b>'+f.name+'</b><small>'+s.title+'</small><span class="album-state">'+(yes?'함께했어요':'함께 놀아요')+'</span></button>'}).join("")+'</div>'+btn("마을로 돌아가기","home",'data-action="home"',"back-btn");
}
function render(){clearTimeout(hintTimer);document.body.dataset.page=state.page;controls();if(state.page==="home")home();else if(state.page==="browse")browse();else if(state.page==="stories")stories();else if(state.page==="category")categoryPage();else if(state.page==="care")care();else if(state.page==="done")done();else if(state.page==="album")album();window.scrollTo(0,0);document.body.dataset.page=state.page;}
function begin(f,s,step=0,resume=false){const a=persisted.active,hits=resume&&a?.friend===f.id&&a?.story===s.id&&a?.step===step?a.hits:[];state.friend=f;state.story=s;state.step=step;persisted.active={friend:f.id,story:s.id,step,hits};save();go("care");readyStep(hits);if(step===0&&!resume)state.feedback=s.intro;render();stepVoice(step===0&&!resume);}
function advance(){
if(state.page!=="care"||state.transition)return;
clearTimeout(hintTimer);const f=state.friend,s=state.story,k=key(f,s),st=s.steps[state.step];state.transition=true;state.feedback=st[3];state.hint=false;/* Persist the completed action before the reaction finishes, so Back never discards it. */if(state.step===2){persisted.album[k]=true;persisted.active=null}else persisted.active={friend:f.id,story:s.id,step:state.step+1,hits:[]};save();if(!persisted.voice)sound(true);render();say(k+"-"+state.step+"-reaction",st[3]);
stepTimer=setTimeout(()=>{
if(state.page!=="care"||!state.transition)return;
if(state.step===2){persisted.album[k]=true;persisted.active=null;save();go("done");if(persisted.voice)listen();}
else{state.step++;persisted.active={friend:f.id,story:s.id,step:state.step};save();state.transition=false;state.feedback="";readyStep();render();stepVoice();}
},persisted.voice?Math.min(10000,Math.max(1500,Math.ceil((VOICE[k+"-"+state.step+"-reaction"]?.duration||1.2)*1000+250))):1000);
}
function action(a){if(a==="home"){currentCategory=null;homeMode="friends";go("home");if(persisted.voice)listen()}
else if(a==="browse-friends"){homeMode="friends";go("browse");if(persisted.voice)listen()}else if(a==="browse-symptoms"||a==="symptom-jump"){homeMode="symptoms";go("browse");if(persisted.voice)listen()}else if(a==="voice-home"){listen()}else if(a==="settings"){openSettings()} else if(a==="album"){go("album");if(persisted.voice)listen()}
else if(a==="story-back"){returnScreen()}
else if(a==="recommend"){const all=ALL(),todo=all.filter(({f,s})=>!persisted.album[key(f,s)]),pool=todo.length?todo:all;const day=Math.floor(Date.now()/86400000),pick=pool[day%pool.length];if(pick){currentCategory=null;begin(pick.f,pick.s)}}
else if(a==="care")activate();
else if(a==="start-object")activateObject();
else if(a==="cheer"&&!state.transition){state.feedback=COMMON.cheer;state.hint=!state.interaction;render();say("cheer")}
else if(a==="repeat"){listen()}
else if(a==="restart"&&state.friend&&state.story)begin(state.friend,state.story);
else if(a==="resume"){let x=persisted.active,f=x&&findFriend(x.friend),s=f&&findStory(f,x.story);if(s&&Number.isInteger(x.step)&&x.step>=0&&x.step<3)begin(f,s,x.step,true);}}
view.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;
if(b.dataset.homeMode){homeMode=b.dataset.homeMode;resetTimers();idleUsed=false;render();if(persisted.voice)listen();return} if(b.dataset.spot!==undefined)chooseSpot(b.dataset.spot);else if(b.dataset.match!==undefined)chooseMatch(+b.dataset.match);else if(b.dataset.category){currentCategory=b.dataset.category;go("category");if(persisted.voice)listen()}
else if(b.dataset.albumFilter){albumFriend=b.dataset.albumFilter;render()}
else if(b.dataset.case){const found=ALL().find(({f,s})=>key(f,s)===b.dataset.case);if(found)begin(found.f,found.s)}
else if(b.dataset.hit!==undefined)markHit(+b.dataset.hit);else if(b.dataset.action)action(b.dataset.action);
else if(b.dataset.friend){currentCategory=null;state.friend=findFriend(b.dataset.friend);go("stories");if(persisted.voice)listen()}
else if(b.dataset.story){const s=findStory(state.friend,b.dataset.story);if(s)begin(state.friend,s)}
else if(b.dataset.album){for(const f of FRIENDS){const s=f.stories.find(s=>key(f,s)===b.dataset.album);if(s){begin(f,s);break}}}
});
$("home").onclick=()=>action("home");$("albumBtn").onclick=()=>action("album");$("voiceToggle").onclick=listen;$("musicToggle").onclick=()=>{persisted.music=!persisted.music;save();controls();syncMusic()};
function updateSettings(){const d=$("settingsDialog");if(!d)return;for(const [id,k] of [["settingsVoice","voice"],["settingsMusic","music"],["settingsSfx","sfx"]]){const b=$(id);b.setAttribute("aria-pressed",String(persisted[k]));b.querySelector("strong").textContent=persisted[k]?"켜짐":"꺼짐";}}
function openSettings(){stopVoice();clearTimeout(hintTimer);updateSettings();$("settingsDialog").showModal();}
$("settingsBtn").onclick=openSettings;
$("settingsVoice").onclick=()=>{persisted.voice=!persisted.voice;save();controls();if(!persisted.voice)stopVoice();updateSettings();if(state.page==="home")render()};$("settingsSfx").onclick=()=>{persisted.sfx=!persisted.sfx;save();updateSettings()};
$("settingsMusic").onclick=()=>{$("musicToggle").click();updateSettings()};
$("settingsClose").onclick=()=>$("settingsDialog").close();$("settingsDialog").addEventListener("close",()=>armIdle());
$("settingsDialog").addEventListener("click",e=>{if(e.target===$("settingsDialog"))$("settingsDialog").close()});
// Android/browser Back: one same-document sentinel. It is not a growing page-history trap.
const BACK_MARK="seyeon-hospital-back-v1";
let guardEnabled=true,exitRequested=false,exitPhase="idle",exitDialog=$("exitDialog"),exitView=$("exitView"),guardId=history.state?.hospitalBackId||Math.random().toString(36).slice(2);
function guardState(kind){return {...(history.state||{}),hospitalBack:BACK_MARK,hospitalBackId:guardId,hospitalBackKind:kind}}
function armBackGuard(){
 if(!guardEnabled)return;
 if(history.state?.hospitalBack===BACK_MARK&&history.state.hospitalBackKind==="guard")return;
 history.replaceState(guardState("base"),"",location.href);
 history.pushState(guardState("guard"),"",location.href);
}
function closeExit(){if(exitDialog.open)exitDialog.close();if(guardEnabled)armBackGuard()}
function askExit(){stopVoice();stopFx();clearTimeout(hintTimer);if(!exitDialog.open){exitDialog.showModal();$("exitContinue").focus()}}
function leaveGame(){
 if(exitRequested)return;
 exitRequested=true;guardEnabled=false;resetTimers();stopFx();if(musicAudio)musicAudio.pause();closeExit();
 exitView.hidden=false;view.hidden=true;$("app").classList.add("is-exited");
 // Drop the sentinel first. A second Back exits to a previous document, if present.
 exitPhase=history.state?.hospitalBack===BACK_MARK&&history.state.hospitalBackKind==="guard"?"dropping":"released";history.back();
}
function reenter(){
 exitRequested=false;exitPhase="idle";guardEnabled=true;exitView.hidden=true;view.hidden=false;$("app").classList.remove("is-exited");
 armBackGuard();action("home");
}
window.addEventListener("popstate",()=>{
 if(exitRequested){if(exitPhase==="dropping"){exitPhase="released";if(history.state?.hospitalBack===BACK_MARK&&history.state.hospitalBackKind==="base")history.back();}return;}
 if(!guardEnabled)return;
 armBackGuard();
 if(exitDialog.open){closeExit();return}
 if($("settingsDialog")?.open){$("settingsDialog").close();return}
 if(state.page==="home")askExit();else returnScreen();
});
exitDialog.addEventListener("cancel",e=>{e.preventDefault();closeExit()});
exitDialog.addEventListener("click",e=>{if(e.target===exitDialog)closeExit()});
$("exitContinue").onclick=closeExit;$("exitLeave").onclick=leaveGame;$("exitRestart").onclick=reenter;
// Initial same-document sentinel is established without modifying the URL.
armBackGuard();
// Real trusted interaction also restores the sentinel if a browser discarded it.
document.addEventListener("pointerdown",e=>{if(e.isTrusted&&guardEnabled)armBackGuard()},{capture:true});
document.addEventListener("keydown",e=>{if(e.isTrusted&&guardEnabled)armBackGuard()},{capture:true});
window.addEventListener("pageshow",e=>{if(e.persisted&&exitRequested){exitView.hidden=false;view.hidden=true;}else if(guardEnabled)armBackGuard()});

document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
render();
if(persisted.voice&&navigator.userActivation?.hasBeenActive)listen();
if(location.protocol!=="file:"&&"serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
})();


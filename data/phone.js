// Phone training: simulated calls that get harder in three small steps, rescue phrases,
// surprise calls and real-life missions. Nothing here dials a real number.
// Saved state lives only in S.phone: {calls:{id:step}, kit:{n:1}, feel:[[day,1-4,id]], real:{id:day}, rescues}.
const PHONE_STEPS=[["With help","ويا مساعدة","📖"],["Ears only","بس اسمعي","👂"],["Real call","مكالمة حقيقية","📞"]];
const PHONE_FEEL=[["😟","Nervous","متوترة"],["😐","Okay","عادي"],["🙂","Good","زينة"],["😄","Confident","واثقة"]];
let PC=null,phoneSurprise=null;

function phoneLog(){
  const p=S.phone&&typeof S.phone==="object"?S.phone:(S.phone={});
  p.calls ||= {};p.kit ||= {};p.feel ||= [];p.real ||= {};p.rescues ||= 0;
  return p;
}
function phoneDone(id){return Math.min(3,Number(S.phone?.calls?.[id])||0);}
function phoneOpen(i){return i===0||phoneDone(PHONE_CALLS[i].id)>0||phoneDone(PHONE_CALLS[i-1].id)>0;}
function phoneFill(v,vars){
  if(typeof v==="string")return v.replace(/\{(\w+)\}/g,(m,k)=>vars[k]??m);
  if(Array.isArray(v))return v.map(x=>phoneFill(x,vars));
  if(v&&typeof v==="object")return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,phoneFill(x,vars)]));
  return v;
}
// One call as heard on a given step (1-3).
function phoneScript(call,step){
  const vars=call.vars[step-1];
  const cap=s=>s&&s[0].toUpperCase()+s.slice(1);
  return {turns:call.turns.map(t=>{
      const o=phoneFill(t,vars);
      if(o.r)o.r=o.r.map(([en,ar])=>[cap(en),ar]);
      return o;}),
    bye:call.bye?phoneFill(call.bye,vars):null,
    check:{...call.check,answer:vars[call.check.key],options:call.vars.map(v=>v[call.check.key])}};
}

/* ---- hearing what she said ---- */
function phoneMatch(turn,alts){
  const heard=alts.map(a=>norm(a).join(" ")).filter(Boolean);
  if(!heard.length)return "silent";
  const any=re=>heard.some(h=>new RegExp(re).test(h));
  const word=list=>"\\b("+list+")\\b";
  if(turn.trap&&any(turn.trap)&&!any("\\b(no|not|never|bye|goodbye)\\b"))return "trap";
  const near=(turn.r||[]).some(([en])=>scoreSpeech(en,alts).r>=.6);
  if(near)return "ok";
  // A request for help counts before a loose match: "sorry, can you say that again".
  if(any(word("again|repeat|pardon"))||heard.some(h=>/^(what|sorry|sorry what|excuse me|huh)$/.test(h)&&!/sorry/.test(turn.need||"")))return "repeat";
  if(any(word("slow|slowly|slower")))return "slow";
  if(any("what does (that|it|this) mean|(not|do not) understand|what is that"))return "mean";
  if(any("(one|a|just a) (moment|minute|second)|hold on")&&!/moment|minute|wait/.test(turn.need||""))return "wait";
  if(turn.alt&&any(turn.alt[0]))return "alt";
  if(turn.any)return "ok";
  const need=turn.need||"";
  // Patterns that carry their own boundaries are used as written.
  const parts=need.startsWith(YES)?[YES,need.slice(YES.length+1)]:[need];
  if(parts.filter(Boolean).some(p=>any(p.includes("\\b")?p:word(p))))return "ok";
  return "miss";
}

/* ---- sound ---- */
function phoneClip(voice,text){
  const h=fnv(voice+"|"+akey(text));
  return typeof phoneClips!=="undefined"&&phoneClips.has(h)?"audio/phone/"+h+".mp3":null;
}
// Only the newest sound may move the call forward; anything older is ignored.
function phoneQuiet(){stopPrompt();if(PC){PC.tok=(PC.tok||0)+1;PC.talking=false;}}
function phoneSay(voice,text,rate,done,own){
  const call=PC,tok=call.tok=(call.tok||0)+1;let over=false;
  const end=()=>{if(over)return;over=true;clearTimeout(guard);if(PC===call&&call.tok===tok)done&&done();};
  // Never leave her waiting if the sound fails silently.
  const guard=setTimeout(end,4000+text.length*170/(rate||1));
  const tts=()=>{
    if(over||PC!==call||call.tok!==tok)return;
    try{const u=new SpeechSynthesisUtterance(text);u.lang="en-US";const v=voiceFor(/Ryan|Aiden/.test(voice)?"m":"f");if(v)u.voice=v;u.rate=.92*(rate||1);u.onend=u.onerror=end;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){end();}
  };
  const url=own||(voice?phoneClip(voice,text):null);
  if(url){let failed=false;playClip(url,rate||1,{ended:end,error:()=>{if(!failed){failed=true;tts();}}});}
  else tts();
}
function phoneMine(text,done){ // her own line, modelled in the app's usual voice
  phoneSay("",text,1,done,(typeof dialogueClips!=="undefined"&&dialogueClips.get(text))||clip(text));
}
function phoneBeep(){tone(1000,0,.45,"sine",.12);}
function phoneRing(out){
  const ring=()=>{
    if(!PC||PC.phase!=="ring")return;
    if(out){tone(440,0,1.1,"sine",.05);tone(480,0,1.1,"sine",.05);}
    else{[0,.16,.32,.7,.86,1.02].forEach((t,i)=>tone(i%2?880:698,t,.15,"triangle",.13));buzz([250,150,250]);}
  };
  ring();PC.ringer=setInterval(ring,out?2400:2300);
}
// Quiet street noise under the third step. Purely decorative, so failures are ignored.
function phoneNoise(on){
  try{
    if(PC?.noise){PC.noise.stop();PC.noise=null;}
    const a=ac();if(!on||!a)return;
    const n=a.sampleRate*3,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);let last=0;
    for(let i=0;i<n;i++){last=(last+.02*(Math.random()*2-1))/1.02;d[i]=last*3;}
    const src=a.createBufferSource(),g=a.createGain();src.buffer=b;src.loop=true;g.gain.value=.035;
    src.connect(g);g.connect(a.destination);src.start();PC.noise=src;
  }catch(e){}
}

/* ---- hub ---- */
function phoneHub(){
  const p=phoneLog(),done=PHONE_CALLS.filter(c=>phoneDone(c.id)>0).length;
  const nextI=PHONE_CALLS.findIndex((c,i)=>phoneOpen(i)&&phoneDone(c.id)<3);
  const feels=p.feel.map(f=>PHONE_FEEL[f[1]-1]).filter(Boolean);
  modal(`<h2>📞 ${bi("Phone training","تدريب المكالمات")}</h2>
   ${arDiv("مو لازم إنگليزيچ يكون كامل. بس لازم تعرفين شلون تتحكمين بالمكالمة.","phoneLead")}
   ${feels.length>1?`<div class="phoneFeel"><span>${feels[0][0]}</span> → <span>${feels.at(-1)[0]}</span>${bi("Your first call → today","أول مكالمة ← اليوم")}</div>`:""}
   <div class="phoneList">
   <h3>1 · ${bi("Rescue phrases","جمل الإنقاذ")}</h3>
   <div class="phoneRow">${PHONE_KITS.map((k,i)=>`<button class="lvTile" data-kit="${i}"><b>🛟 ${k.title}</b><small dir="rtl">${k.ar}</small><em>${p.kit[i]?"✓ "+"Practice again":"▶ Start here"}</em></button>`).join("")}</div>
   <h3>2 · ${bi("Practice calls","مكالمات تدريب")} <i>${done} / ${PHONE_CALLS.length}</i></h3>
   <div class="phoneRow">${PHONE_CALLS.map((c,i)=>{const n=phoneDone(c.id),open=phoneOpen(i);
     return `<button class="lvTile${i===nextI?" now":""}" data-call="${c.id}" ${open?"":"disabled"}><b>${open?c.e:"🔒"} ${c.title}</b><small dir="rtl">${c.ar}</small><em>${open?(n?"⭐".repeat(n)+"☆".repeat(3-n):"▶ Play · العبي"):"Finish the call before"}</em></button>`;}).join("")}</div>
   ${done?`<button class="btn gold big" id="phoneSurprise">${phoneSurprise?bi("⏰ Waiting for a call… tap to cancel","بانتظار مكالمة… اضغطي للإلغاء"):bi("🎲 Surprise me with a call","فاجئيني بمكالمة")}</button>`:""}
   <h3>3 · ${bi("Real life","بالحياة الحقيقية")} <i>${PHONE_REAL.filter(r=>p.real[r[0]]).length} / ${PHONE_REAL.length}</i></h3>
   <div class="phoneReal">${PHONE_REAL.map(([id,e,en,ar])=>`<button class="phoneMission${p.real[id]?" done":""}" data-real="${id}"><span>${p.real[id]?"✅":e}</span>${bi(en,ar)}</button>`).join("")}</div>
   <button class="btn mint big" id="phoneCard">${bi("🛟 Open during a real call","افتحيها وقت المكالمة الحقيقية")}</button>
   </div><div class="btns"><button class="btn white big" id="phoneClose">${bi("Close","إغلاق")}</button></div>`,()=>{
    $("#phoneClose").onclick=closeModal;$("#phoneCard").onclick=phoneCard;
    document.querySelectorAll("#modal [data-kit]").forEach(b=>b.onclick=()=>{closeModal();startPhoneKit(+b.dataset.kit);});
    document.querySelectorAll("#modal [data-call]").forEach(b=>b.onclick=()=>phoneSteps(b.dataset.call));
    document.querySelectorAll("#modal [data-real]").forEach(b=>b.onclick=()=>phoneMission(b.dataset.real));
    const s=$("#phoneSurprise");if(s)s.onclick=()=>{
      if(phoneSurprise){clearTimeout(phoneSurprise);phoneSurprise=null;phoneHub();return;}
      ac();phoneSurpriseIn(40000+Math.random()*80000);closeModal();
      toast("📞 Keep this app open. A call is coming soon! · خلّي التطبيق مفتوح");
    };
  });
}
function phoneSurpriseIn(ms){
  phoneSurprise=setTimeout(()=>{
    if(L||document.hidden||TAB==="reels"||!$("#modal").classList.contains("hidden")){phoneSurpriseIn(15000);return;}
    phoneSurprise=null;
    const pool=PHONE_CALLS.filter(c=>c.dir==="in"&&phoneDone(c.id)>0);
    const c=pool.length?pool[Math.floor(Math.random()*pool.length)]:PHONE_CALLS[0];
    startPhoneCall(c.id,Math.min(3,phoneDone(c.id)+1),true);
  },ms);
}
function phoneSteps(id){
  const c=PHONE_CALLS.find(x=>x.id===id),n=phoneDone(id);
  modal(`<div class="mbig">${c.e}</div><h2>${bi(c.title,c.ar)}</h2><p>${c.intro}</p>${arDiv(c.introAr)}
   <div class="btns">${PHONE_STEPS.map(([en,ar,e],i)=>`<button class="btn big ${i===Math.min(n,2)?"mint":"white"}" data-step="${i+1}" ${i>n?"disabled":""}>${i>n?"🔒":i<n?"⭐":e} ${bi(en,ar)}</button>`).join("")}
   <button class="btn white" id="phoneBack">${bi("Back","رجوع")}</button></div>`,()=>{
    $("#phoneBack").onclick=phoneHub;
    document.querySelectorAll("#modal [data-step]").forEach(b=>b.onclick=()=>{closeModal();startPhoneCall(id,+b.dataset.step);});
  });
}
function startPhoneKit(i){
  const kit=PHONE_KITS[i],steps=[];let k=0;
  kit.items.forEach(([en,ar])=>steps.push({type:"learnS",s:{en,ar},k:k++}));
  shuffle(kit.items).forEach(([en,ar,cue,help,other],j)=>{
    const s={en,ar,cue,help,other};
    steps.push({type:"reply",s,k:k++});
    if(j<3)steps.push({type:"speak",s,k:k++});
  });
  startPractice("phonekit",kit.title,kit.ar,"🛟",steps);L.kit=i;
}
function phoneCard(){
  modal(`<h2>🛟 ${bi("My call card","بطاقة المكالمة")}</h2><p>Put the call on speaker and read from here.</p>${arDiv("خلّي المكالمة على السبيكر واقري من هنا.")}
   <div class="phoneCardList">${PHONE_KITS.flatMap(k=>k.items).map(([en,ar])=>`<div><b>${en}</b><span dir="rtl" lang="ar">${ar}</span></div>`).join("")}</div>
   <p class="phoneWarn">🛡️ Never give your card number, password or a code to someone who called you. Hang up.</p>${arDiv("لا تنطين رقم البطاقة لو الرمز لأي أحد يتصل بيچ. سدّي التلفون.")}
   <div class="btns"><button class="btn white big" id="phoneBack">${bi("Back","رجوع")}</button></div>`,()=>{$("#phoneBack").onclick=phoneHub;});
}
function phoneMission(id){
  const [,e,en,ar,task,taskAr,lines]=PHONE_REAL.find(r=>r[0]===id),done=phoneLog().real[id];
  modal(`<div class="mbig">${e}</div><h2>${bi(en,ar)}</h2><p>${task}</p>${arDiv(taskAr)}
   ${lines.length?`<div class="phoneCardList">${lines.map(l=>`<div data-say="${enc(l)}"><b>🔊 ${l}</b></div>`).join("")}</div>`:""}
   <div class="btns"><button class="btn mint big" id="phoneDid">${done?bi("✅ Done before. I did it again!","سوّيتها مرة ثانية!"):bi("I did it!","سوّيتها!")}</button><button class="btn white" id="phoneBack">${bi("Not yet","بعد")}</button></div>`,()=>{
    $("#phoneBack").onclick=phoneHub;
    $("#phoneDid").onclick=()=>{const p=phoneLog();if(!p.real[id])S.candies+=20;p.real[id]=dkey();save();header();sfx.win();celebrate(3);phoneHub();};
  });
}

/* ---- the call ---- */
function startPhoneCall(id,step,surprise){
  const call=PHONE_CALLS.find(c=>c.id===id);
  stopPrompt();ac();
  PC={id,call,step,surprise,...phoneScript(call,step),i:0,phase:"brief",misses:0,rescues:0,log:[],started:0};
  // Registering as the open lesson keeps messages from popping up and counts her minutes.
  L={idx:-1,kind:"phone",role:call.title,lv:{title:call.title,ar:call.ar,w:{emoji:call.e}},steps:[{type:"phone",k:0}],i:0,mistakes:0,correct:0,lastTs:Date.now(),review:true};
  $("#lesson").classList.remove("hidden");document.body.style.overflow="hidden";
  if(surprise)phoneRinging();else phoneBrief();
}
function phoneEnd(){
  if(PC){clearInterval(PC.ringer);clearInterval(PC.clock);phoneNoise(false);}
  if(L?.rec){L.rec.stop();L.rec=null;}
  PC=null;closeLesson();
}
function phoneBrief(){
  const {call,step}=PC,[en,ar,e]=PHONE_STEPS[step-1];
  const tips=[["Read along. Answers are ready for you.","اقري ويّاهم، والأجوبة جاهزة."],["No words on the screen. Listen, and ask for help any time.","ماكو كتابة. اسمعي، واطلبي مساعدة بأي وقت."],["Like real life: a little noise, and you answer by yourself.","مثل الحقيقة: شوية صوت بالخلفية، وتجاوبين وحدچ."]][step-1];
  $("#lesson").innerHTML=`<div class="lhead"><button class="lx" id="lx">✕</button><div class="stepCount">${e} ${en}</div></div>
   <div class="lbody phoneBrief" style="justify-content:center;text-align:center"><div class="bigemoji">${call.e}</div><div class="prompt" style="text-align:center">${call.title}</div>${arDiv(call.ar,"arbig")}
   <div class="story">${call.intro}${arDiv(call.introAr)}</div><div class="phoneTip">${bi(tips[0],tips[1])}</div></div>
   <div class="lfoot"><button class="btn mint big" id="phoneGo">${call.dir==="in"?bi("I'm ready","آني جاهزة"):bi("📞 Call now","اتصلي هسه")}</button></div>`;
  $("#lx").onclick=phoneEnd;$("#phoneGo").onclick=()=>{ac();phoneRinging();};
}
function phoneRinging(){
  const {call}=PC,out=call.dir==="out"&&!PC.surprise;
  PC.phase="ring";
  $("#lesson").innerHTML=`<div class="phoneScreen ringing"><div class="phoneWho"><div class="phoneFace">${call.e}</div><b>${call.who}</b><span>${out?"Calling…":"Incoming call · مكالمة"}</span></div>
   <div class="phoneBtns"><button class="pbtn red" id="phoneNo" aria-label="Decline">📵</button>${out?"":`<button class="pbtn green" id="phoneYes" aria-label="Answer">📞</button>`}</div></div>`;
  $("#phoneNo").onclick=()=>{
    const scam=call.hang;phoneEnd();
    toast(scam?"🛡️ You can always ignore a strange number! · زين سوّيتي":"That's okay. Call when you're ready 💜 · ما يخالف");
  };
  if(!out)$("#phoneYes").onclick=()=>{ac();phoneConnect();};
  phoneRing(out);
  if(out){const c=PC;setTimeout(()=>{if(PC===c&&c.phase==="ring")phoneConnect();},3600);}
}
function phoneConnect(){
  clearInterval(PC.ringer);PC.phase="talk";PC.started=Date.now();
  if(PC.step===3)phoneNoise(true);
  $("#lesson").innerHTML=`<div class="phoneScreen"><div class="phoneTop"><span class="phoneFace small">${PC.call.e}</span><div><b>${PC.call.who}</b><span id="phoneClock">0:00</span></div><button class="pbtn red small" id="phoneHang" aria-label="Hang up">📵</button></div>
   <div class="phoneMid" id="phoneMid"></div><div class="phoneDock" id="phoneDock"></div></div>`;
  $("#phoneHang").onclick=phoneHangup;
  const c=PC;PC.clock=setInterval(()=>{const el=$("#phoneClock");if(PC!==c||!el)return;const s=Math.floor((Date.now()-c.started)/1000);el.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0");},1000);
  phoneTurn();
}
function phoneHangup(){
  if(PC.call.hang){PC.log.push(["me","📵 You hung up.","سدّيتي التلفون."]);phoneFinish();return;}
  const c=PC;
  modal(`<div class="mbig">💜</div><h2>${bi("Hang up?","تسدّين التلفون؟")}</h2><div class="btns"><button class="btn mint big" id="stay">${bi("Stay on the call","أبقى بالمكالمة")}</button><button class="btn white" id="leave">${bi("Hang up","سدّي")}</button></div>`,()=>{
    $("#stay").onclick=closeModal;$("#leave").onclick=()=>{closeModal();if(PC===c)phoneEnd();};});
}
function phoneTurn(){
  const t=PC.turns[PC.i];PC.misses=0;PC.helped=false;PC.busy=false;
  if(t.say){PC.log.push(["them",t.say,t.ar]);phoneSpeak(t.say,t.ar);}
  else phoneListen();
}
// Caller talks, then it is her turn.
function phoneSpeak(text,ar,rate,then){
  const c=PC;c.talking=true;c.now=[text,ar];phoneDraw();
  phoneSay(c.call.voice,text,rate,()=>{if(PC!==c)return;c.talking=false;
    if(then){then();return;}
    if(c.turns[c.i].beep&&!c.beeped){c.beeped=true;phoneBeep();}
    phoneListen();});
}
function phoneListen(){PC.talking=false;phoneDraw();}
function phoneDraw(note){
  const c=PC,t=c.turns[c.i],mid=$("#phoneMid"),dock=$("#phoneDock");if(!mid||!dock)return;
  const words=c.step===1||c.reveal===c.i;
  mid.innerHTML=`<div class="phoneWave ${c.talking?"on":""}" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
   <div class="phoneState" role="status">${c.talking?bi("Listen…","اسمعي…"):t.key?bi("Press a number","اضغطي رقم"):bi("Your turn","دورچ")}</div>
   ${words&&t.say&&c.now?`<div class="phoneCap"><div></div>${hintBtn(c.now[1])}</div>`:""}
   ${t.task?`<div class="phoneCap task">${bi(t.task,t.taskAr)}</div>`:""}
   ${note?`<div class="phoneNote">${note}</div>`:""}<div class="phoneHeard" id="phoneHeard"></div>`;
  if(words&&t.say&&c.now){mid.querySelector(".phoneCap>div").textContent=c.now[0];bindHint(mid);}
  const rescue=PHONE_RESCUE.filter(r=>!c.call.robot||r[0]==="repeat"&&t.say);
  const strip=`<div class="phoneRescue">${rescue.map(([k,e,en,ar])=>`<button data-rescue="${k}"><b>${e}</b><small dir="rtl">${ar}</small><span>${{repeat:"Again",slow:"Slower",mean:"Meaning?",wait:"Wait"}[k]}</span></button>`).join("")}</div>`;
  if(t.key){
    dock.innerHTML=strip+`<div class="phonePad">${["1","2","3","4","5","6","7","8","9","*","0","#"].map(n=>`<button data-key="${n}">${n}</button>`).join("")}</div>`;
    dock.querySelectorAll("[data-key]").forEach(b=>b.onclick=()=>phoneKey(b.dataset.key));
  }else{
    const show=c.step===1||c.helped||!canMic();
    dock.innerHTML=strip+(show?`<div class="phoneSay">${t.r.map(([en,ar],i)=>`<button data-reply="${i}"><b></b><small dir="rtl" lang="ar">${ar}</small></button>`).join("")}</div>`:`<button class="btn ghost sm phoneStuck" id="phoneStuck">${bi("💡 What can I say?","شنو أگول؟")}</button>`)
      +(canMic()?`<button class="mic" id="phoneMic" aria-label="Speak">🎤</button>`:`<div class="phoneState">${bi("Say it out loud, then tap it","گوليها بصوت عالي واضغطي عليها")}</div>`);
    dock.querySelectorAll("[data-reply]").forEach(b=>{const [en,ar]=t.r[+b.dataset.reply];b.querySelector("b").textContent=en;b.onclick=()=>phoneAnswer(en,ar);});
    const st=$("#phoneStuck");if(st)st.onclick=()=>{c.helped=true;phoneDraw(note);};
    const m=$("#phoneMic");if(m)m.onclick=()=>phoneMic(m);
  }
  dock.querySelectorAll("[data-rescue]").forEach(b=>b.onclick=()=>phoneRescue(b.dataset.rescue,true));
}
function phoneMic(m){
  const c=PC;if(c.busy)return;
  if(m.classList.contains("on")){L.rec&&L.rec.stop();return;}
  phoneQuiet();$(".phoneWave")?.classList.remove("on");
  m.classList.add("on");const heard=$("#phoneHeard");if(heard)heard.textContent="…";
  L.rec=listen(t=>{const h=$("#phoneHeard");if(h)h.textContent=t;},alts=>{
    if(PC!==c||!m.isConnected)return;L.rec=null;m.classList.remove("on");phoneHeard(alts);
  },()=>{if(PC!==c||!m.isConnected)return;L.rec=null;micMode="self";c.helped=true;phoneDraw(bi("No microphone. Say it, then tap it.","ماكو مايكروفون. گوليها واضغطي عليها."));});
}
function phoneHeard(alts){
  const c=PC,t=c.turns[c.i],kind=phoneMatch(t,alts);
  if(kind==="silent"){phoneDraw(bi("I didn't hear you. Try once more.","ما سمعتچ. جرّبي مرة ثانية."));return;}
  if(kind==="trap"){phoneDraw("🛡️ "+bi("Careful! Never say yes to this. Say no, or hang up.","ديري بالچ! لا توافقين. گولي لا، أو سدّي التلفون."));return;}
  if(PHONE_ANSWERS[kind]&&kind!=="miss"){phoneRescue(kind,false,alts[0]);return;}
  if(kind==="miss"){
    c.misses++;if(c.misses>1)c.helped=true;
    if(c.call.robot){phoneDraw(bi("Try once more.","جرّبي مرة ثانية."));return;}
    const [en,ar]=PHONE_ANSWERS.miss;
    phoneSpeak(en,ar,1,()=>phoneSpeak(t.easy||t.say,t.easyAr||t.ar));return;
  }
  phoneAdvance(alts[0],"",kind==="alt"?t.alt:null);
}
function phoneAnswer(en,ar){
  const c=PC;if(c.busy)return;c.busy=true;
  if(L.rec){L.rec.stop();L.rec=null;}
  const go=()=>{if(PC!==c)return;c.busy=false;phoneAdvance(en,ar);};
  c.talking=false;$("#phoneHeard").textContent=en;phoneMine(en,go);
}
function phoneRescue(kind,tapped,said){
  const c=PC,t=c.turns[c.i];if(c.busy)return;
  if(L.rec){L.rec.stop();L.rec=null;}
  const line=PHONE_RESCUE.find(r=>r[0]===kind);
  c.rescues++;phoneLog().rescues++;
  c.log.push(["me",said||line[2],""]);
  const respond=()=>{
    if(PC!==c)return;c.busy=false;
    const simple=kind==="mean"&&t.easy;
    const text=simple?t.easy:t.say,ar=simple?t.easyAr:t.ar,rate=kind==="slow"?.78:1;
    if(simple)c.reveal=c.i;
    if(!text){phoneListen();return;}
    if(c.call.robot){phoneSpeak(text,ar,rate);return;}
    const [en,arr]=PHONE_ANSWERS[kind];
    phoneSpeak(en,arr,1,kind==="wait"?()=>{c.now=[t.say,t.ar];phoneListen();}:()=>phoneSpeak(text,ar,rate));
  };
  if(tapped&&!c.call.robot){c.busy=true;$("#phoneHeard").textContent=line[2];phoneMine(line[2],respond);}else respond();
}
function phoneKey(k){
  const c=PC,t=c.turns[c.i];if(c.busy)return;tone(697+(+k||0)*40,0,.14,"sine",.09);tone(1209+(+k||0)*30,0,.14,"sine",.07);
  if(k===t.key){c.log.push(["me","⌨️ "+k,""]);phoneNext();return;}
  c.misses++;
  if(c.misses>1)c.reveal=c.i;
  phoneQuiet();
  phoneDraw(bi("Not that one. Listen once more.","مو هذا. اسمعي مرة ثانية."));
}
function phoneAdvance(en,ar,alt){
  const c=PC;c.busy=true;c.log.push(["me",en,ar||""]);
  L.correct++;S.candies++;today().c++;tick();header();sfx.ok();
  if(alt){c.log.push(["them",alt[1],alt[2]]);phoneSpeak(alt[1],alt[2],1,phoneNext);}
  else phoneNext();
}
function phoneNext(){
  const c=PC;phoneQuiet();c.busy=true;c.i++;c.beeped=false;
  if(c.i<c.turns.length){setTimeout(()=>{if(PC===c)phoneTurn();},350);return;}
  c.i=c.turns.length-1;
  if(c.bye){c.log.push(["them",...c.bye]);phoneSpeak(c.bye[0],c.bye[1],1,phoneFinish);$("#phoneDock").innerHTML="";}
  else phoneFinish();
}
function phoneFinish(){
  const c=PC;if(c.phase==="after")return;phoneQuiet();clearInterval(c.clock);phoneNoise(false);c.phase="after";if(L.rec){L.rec.stop();L.rec=null;}
  c.secs=Math.max(1,Math.round((Date.now()-c.started)/1000));
  tone(480,0,.18,"sine",.06);tone(400,.2,.25,"sine",.06);
  const k=c.check,opts=shuffle(k.options);
  const show=v=>(k.pre||"")+(k.pre?v:v[0].toUpperCase()+v.slice(1))+(k.unit||"");
  $("#lesson").innerHTML=`<div class="lbody phoneAfter"><div class="newtag">${bi("📝 What did you hear?","شنو سمعتي؟")}</div><div class="prompt" style="text-align:center">${k.q}</div>${arDiv(k.ar,"arbig")}
   <div class="opts">${opts.map((o,i)=>`<button class="opt" data-o="${i}">${show(o)}</button>`).join("")}</div><div id="phoneCheck"></div></div><div class="lfoot"></div>`;
  document.querySelectorAll("#lesson [data-o]").forEach(b=>b.onclick=()=>{
    if(c.checked)return;c.checked=true;
    const ok=opts[+b.dataset.o]===k.answer;b.classList.add(ok?"ok":"no");
    if(!ok)document.querySelectorAll("#lesson [data-o]").forEach(x=>{if(opts[+x.dataset.o]===k.answer)x.classList.add("ok");});
    ok?sfx.ok():sfx.bad();
    attempt("phone",ok,show(k.answer)+" ("+c.call.title+")",k.ar);
    if(!ok)L.mistakes++;
    $("#phoneCheck").innerHTML=ok?"":`<div class="phoneTip">${bi("Next time, ask: Could you say that again, please?","المرة الجاية اطلبي يعيدون. هذا كلش عادي.")}</div>`;
    $("#lesson .lfoot").innerHTML=nextBtn("Continue ➜","mint");$("#nextBtn").onclick=phoneFeelAsk;
  });
}
function phoneFeelAsk(){
  const c=PC;
  $("#lesson").innerHTML=`<div class="lbody phoneAfter" style="justify-content:center;text-align:center"><div class="prompt" style="text-align:center">${bi("How did that call feel?","شلون چان شعورچ بالمكالمة؟")}</div>
   <div class="phoneFaces">${PHONE_FEEL.map(([e,en,ar],i)=>`<button data-feel="${i+1}"><span>${e}</span>${bi(en,ar)}</button>`).join("")}</div></div>`;
  document.querySelectorAll("[data-feel]").forEach(b=>b.onclick=()=>phoneWrap(+b.dataset.feel));
}
function phoneWrap(feel){
  const c=PC;if(c.saved)return;c.saved=true;
  const p=phoneLog(),before=phoneDone(c.id);
  p.calls[c.id]=Math.max(before,c.step);
  p.feel.push([dkey(),feel,c.id]);
  if(p.feel.length>60)p.feel.splice(1,p.feel.length-60); // keep the very first one to compare with
  S.candies+=5;today().l++;tick();finishSession();save();header();
  celebrate(c.step);
  const time=Math.floor(c.secs/60)+":"+String(c.secs%60).padStart(2,"0");
  const more=c.step<3;
  $("#lesson").innerHTML=`<div class="lbody phoneAfter"><div class="endstars">${[1,2,3].map(i=>`<span class="${i<=phoneDone(c.id)?"":"off"}">⭐</span>`).join("")}</div>
   <div class="prompt" style="text-align:center">${bi("You finished the call!","كمّلتي المكالمة!")}</div>
   <div class="rewardNote" style="text-align:center">${bi("⏱️ "+time+" on the phone in English","هالوقت كله حچيتي إنگليزي بالتلفون")}</div>
   ${c.rescues?`<div class="phoneTip">🛟 ${bi("You asked for help "+c.rescues+(c.rescues===1?" time":" times")+". That's what good callers do.","طلبتي مساعدة، وهذا اللي يسوّيه أي أحد شاطر بالتلفون.")}</div>`:""}
   ${feel===1?`<div class="phoneTip">${bi("You were nervous, and you still finished.","چنتي متوترة، وكمّلتي رغم هذا. عاشت إيدچ!")}</div>`:""}
   <details class="phoneLog"><summary>${bi("📄 Read the whole call","اقري المكالمة كاملة")}</summary><div id="phoneScript"></div></details></div>
   <div class="lfoot">${more?`<button class="btn mint big" id="phoneMore">${PHONE_STEPS[c.step][2]} ${bi("Next step: "+PHONE_STEPS[c.step][0],"الخطوة الجاية: "+PHONE_STEPS[c.step][1])}</button>`:""}<button class="btn ${more?"white":"mint"} big" id="phoneList" style="margin-top:8px">${bi("All calls","كل المكالمات")}</button></div>`;
  c.log.forEach(([who,en,ar])=>{const d=document.createElement("div");d.className="bubble"+(who==="me"?" sent":"");d.textContent=en;
    if(ar){const s=document.createElement("small");s.dir="rtl";s.lang="ar";s.textContent=ar;d.append(s);}
    $("#phoneScript").append(d);});
  const {id,step}=c;
  if(more)$("#phoneMore").onclick=()=>{phoneEnd();startPhoneCall(id,step+1);};
  $("#phoneList").onclick=()=>{phoneEnd();phoneHub();};
}

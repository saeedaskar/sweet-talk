// Presentation and practice pacing. Older saves need no migration.
function quietMotion(){
  return !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function encouragement(){
  const t=today(), words=learnedList().length, active=Object.keys(S.days).filter(activeDay).length;
  if(t.newWords)return bi("You added "+t.newWords+" today · "+words+" words in all","عاشت إيدچ ماما! ضفتي "+t.newWords+" اليوم وصار عندچ "+words+" كلمة");
  if(t.sec>=S.goal*60)return bi("You reached your goal today!","وصلتي لهدفچ اليوم، عاشت إيدچ!");
  if(t.l)return bi(t.l===1?"One round complete today":t.l+" rounds complete today","أحسنتِ ماما، كل تمرين يفرق!");
  if(active)return bi("Welcome back! "+words+" words in your collection","نورتي ماما! نكمل على راحتچ");
  return bi("A few minutes is a great start.","نبدأ شويّة شويّة، على راحتچ");
}
function todayCard(){
  const i=currentIdx(),lv=LEVELS[i],allDone=!!S.stars[lv.id];
  const total=Object.keys(S.stars).length;
  const due=srsDue().length,reviewed=S.practice?.days?.[dkey()]?.review;
  const reviewFirst=!allDone&&!reviewed&&due>=3&&reviewQueue().length>=3;
  const goal=Math.min(LEVELS.length,Math.ceil((total+1)/3)*3);
  const bonus=LEVELS.find(l=>l.n%3===0&&!S.stars[l.id]);
  const words=learnedList().length;
  const label=allDone?bi("Review my words","راجعي كلماتچ"):bi("Play level "+lv.n,"العبي المرحلة "+lv.n);
  return `<section class="nowCard">
    <div class="nextMeta"><span>${lv.w.emoji} ${lv.w.title}</span><span>${total} / ${LEVELS.length} ✓</span></div>
    <h2>${allDone?"All levels complete!":lv.title}</h2>
    ${arDiv(allDone?"كمّلتي كل المراحل!":lv.ar)}
    <div class="mapMeter"><i style="width:${100*total/LEVELS.length}%"></i></div>
    <div class="nextMeta"><span>${bonus?"🍬 Bonus at level "+bonus.n:"⭐ "+totalStars()+" stars"}</span><span>${Object.keys(S.stickers||{}).length} / ${STICKERS.length} 🎁</span></div>
    <div class="homeActions ${reviewFirst?"reviewFirst":""}">
    <button id="continueBtn" class="btn ${reviewFirst?"subtle":"gold big"}">${label}</button>
    ${words>=3&&!allDone?`<button id="dailyWords" class="btn ${reviewFirst?"gold big":"subtle"}">${bi(reviewed?"✓ Extra review":"Short review · about 5 min",reviewed?"راجعتي اليوم · تمرين إضافي":"مراجعة خفيفة · خمس دقايق تقريباً")}</button>`:""}
    </div>
  </section>`;
}
function journeyMap(){
  const current=LEVELS[currentIdx()].wi;
  return `<section class="worldList"><h2>My journey <small dir="rtl">رحلتي</small></h2>`+
    WORLDS.map((w,i)=>{
      const count=w.levels.filter(l=>S.stars[l.id]).length;
      const active=i===current;
      return `<details class="mapPart" ${active?"open":""}><summary>${w.emoji} ${w.title}<span>${count} / ${w.levels.length}</span></summary>${worldHTML(w)}</details>`;
    }).join("")+"</section>";
}
function mistakeTip(st){
  const word=st.s?.gap;
  const fixed=st.type==="place"||st.game==="fix";
  const tips={
    with:"نستخدم with بمعنى «ويا» أو «مع». مثل tea with milk.",
    from:"نستخدم from حتى نبيّن من وين. مثلاً I am from Iraq.",
    until:"نستخدم until لما ننتظر لحد ما يصير شي.",
    after:"نستخدم after للشي اللي يصير بعد شي ثاني.",
    before:"نستخدم before للشي اللي يصير قبل شي ثاني.",
    between:"كلمة between معناها بين شيئين أو أكثر.",
    my:"نستخدم my قبل الشي اللي يخصّني، مثل my son.",
    me:"هنا نحتاج me، مثل Please help me.",
    many:"نستخدم many ويّا الأشياء اللي نكدر نعدّها.",
    can:"بعد can نستخدم الفعل مثل ما هو، بدون s."
  };
  if(st.type==="gap"||fixed){
    const key=st.good||word;
    if(key==="at")return /at (seven|ten|noon|night|\d)/i.test(st.s?.en||st.answer||"")?"نستخدم at ويّا الوقت المحدّد، مثل at seven.":"نستخدم at للمكان اللي نكون بيه، مثل at the bus stop.";
    if(key==="to")return /\bto (the|my|your|our|school|work|Lucerne|her|his)\b/i.test(st.s?.en||st.answer||"")?"نستخدم to للوجهة، مثل go to the store.":"هنا نحتاج to. اسمعي الكلمتين اللي قبلها وبعدها.";
    if(key==="likes")return "نحچي عن شخص واحد، my son، فنضيف s للفعل likes.";
    if(key==="are")return "الكلمة جمع، مثل bananas، فنستخدم are.";
    if(tips[key])return tips[key];
    return "شوفي الكلمة الملوّنة واسمعيها ضمن الجملة، وبعدين جرّبيها.";
  }
  if(st.type==="build")return "اسمعي الجملة على مهلك، وركّزي على ترتيب الكلمات الصغيرة.";
  if(st.type==="listen")return "اسمعيها أبطأ وركّزي على أوّل صوت بالكلمة.";
  if(st.type==="pick")return "اربطي الكلمة بالصورة وبمعناها، وبعدين جرّبي مرّة ثانية.";
  return ({drive:"كل ضغطة تحرّك السيارة مربّع واحد. ابدئي من السيارة.",basket:"راجعي المطلوب والأسعار سويّة. اختاري بس اللي بالقائمة.",recipe:"فكّري شنو لازم تجهّزين قبل الخطوة اللي بعدها.",rescue:"اسمعي الكلمة وركّزي على ترتيب حروفها.",finishLine:"اسمعي الجملة وگولي الجزء الأخير منها."})[st.game]||"خذي وقتچ، واسمعي الجواب وبعدين جرّبي مرّة ثانية.";
}
function previousMiss(st){
  const key=srsKey(st);
  return Boolean(key&&S.srs?.[key]?.m>0);
}
function answerPanel(ok,st,ans,ar){
  const retry=String(st.k).endsWith("r");
  const improved=ok&&(retry||st.wasHard);
  const title=ok?(improved?bi("You got it this time!","هالمرّة ضبطتيها ماما!"):praise()):bi("Almost, "+NAME+" 💜","قريبة ماما، على راحتچ");
  const target=st.w?.[0]||st.s?.en||st.answer;
  const canRetry=!ok&&!retry;
  const f=$("#lfoot");
  f.innerHTML=`<div class="fb ${ok?"good":"bad"}">
    <div class="fbt" role="status">${title}</div>
    ${!ok&&ans?`<div class="fba">Answer · الجواب: <b></b></div>`:""}
    ${ok&&ar?arDiv(ar,"fbar"):""}
    ${!ok?arDiv(mistakeTip(st).replace(/[A-Za-z][A-Za-z ']*[A-Za-z]|[A-Za-z]/g,m=>`<bdi dir="ltr">${m}</bdi>`),"coachTip"):""}
    <div class="answerActions">
     ${!ok&&target?`<button id="modelSlow" class="btn white" aria-label="Listen slowly">🐢</button>`:""}
     ${canRetry?`<button id="retryNow" class="btn mint">${bi("Try again","جرّبي هسّه")}</button>`:""}
     ${canRetry?`<button id="nextBtn" class="btn white">${bi("Later","بعدين")}</button>`:nextBtn("Continue ➜",ok?"mint":"pink")}
    </div></div>`;
  if(!ok&&ans)f.querySelector(".fba b").textContent=ans;
  if($("#modelSlow"))$("#modelSlow").onclick=()=>say(target,true);
  if(canRetry)$("#retryNow").onclick=()=>{
    const queued=L.steps.pop();
    L.steps.splice(L.i+1,0,queued);
    next();
  };
  $("#nextBtn").onclick=next;
  if(ok){
    if(improved)L.recovered=(L.recovered||0)+1;
    const candy=$("#lcandy");if(candy){candy.classList.remove("popCandy");void candy.offsetWidth;candy.classList.add("popCandy");}
  }
}
function rewardDetail(prev=0,stars=0){
  const n=L.recovered||0,rounds=today().l;
  if(stars>prev&&prev)return bi("Your best went from "+prev+" to "+stars+" stars!","رفعتي نتيجتچ من "+prev+" إلى "+stars+" ⭐");
  if(n)return bi(n===1?"You got a tricky answer right!":"You got "+n+" tricky answers right!","عاشت إيدچ ماما! تغلّبتي على الصعب");
  if(rounds===1)return bi("First round today!","أول تمرين اليوم، بداية حلوة!");
  return bi(rounds+" rounds today","فخورة بيچ ماما، كمّلي على راحتچ");
}
function celebrate(tier){
  if(!quietMotion()){confetti([0,10,21,36][tier]);buzz(tier===3?[15,45,20]:16);}
  [392,494,587,784,988].slice(0,tier+2).forEach((freq,i)=>tone(freq,i*.112,.29,"sine",.065));
}
function assistSpeed(text){
  const st=L?.steps?.[L.i];
  if(!st)return false;
  return (String(st.k).endsWith("r")||st.wasHard||previousMiss(st))&&[st.w?.[0],st.s?.en,st.answer,st.cue].includes(text);
}
function stopPrompt(){
  AU_SER++;
  try{AU.pause();window.speechSynthesis?.cancel();ttsNS?.stop?.();}catch{}
}
function promptSoon(text,delay){
  const owner=$("#lbody");
  setTimeout(()=>{if(owner?.isConnected&&!owner.dataset.done&&!document.hidden&&!L?.rec)say(text);},delay);
}

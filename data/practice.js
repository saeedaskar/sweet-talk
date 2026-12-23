// This file loads before the app. Resolve lesson globals only when a session starts.
const scenes = [
  ["☕","At the café","بالمقهى",[
    ["You want milk in your tea. What do you ask for?","تريدين چاي بحليب، شتطلبين؟","Tea with milk, please.","چاي بحليب، من فضلك.","Tea without milk, please."],
    ["You are leaving. For here or to go?","راح تطلعين. هنا لو سفري؟","To go, please.","سفري، من فضلك.","For here, please."],
    ["Anything else?","شي ثاني؟","No, thank you.","لا، شكراً.","Good morning."]]],
  ["🛍️","A return","إرجاع مشتريات",[
    ["You need a refund. How can I help you?","تريدين تسترجعين فلوسچ. شلون أگدر أساعدچ؟","I'd like to return this.","أريد أرجّع هذا.","I'm just looking, thanks."],
    ["What's wrong with it?","شنو المشكلة؟","It's too small.","كلش صغير.","It's half past five."],
    ["Do you have the receipt?","عندچ الوصل؟","Yes, here it is.","إي، هذا هو.","Yes, this is my flight."]]],
  ["🚕","To the airport","للمطار",[
    ["Where are you going?","لوين رايحة؟","To the airport, please.","للمطار، من فضلك.","It's at seven."],
    ["Who are you flying with?","ويا منو مسافرة؟","I'm flying with my son.","مسافرة ويا ابني.","At seven tonight."],
    ["What time is your flight?","رحلتچ يا ساعة؟","It's at seven.","بالسبعة.","With my son."]]],
  ["📞","An appointment","حجز موعد",[
    ["How can I help?","شلون أساعدچ؟","I'd like to make an appointment.","أريد أحجز موعد.","I'd like the check, please."],
    ["Is Monday okay?","الاثنين يناسبچ؟","Can we do Tuesday instead?","يصير الثلاثاء بداله؟","The blue one, please."],
    ["Tuesday at ten?","الثلاثاء بالعشرة؟","That works for me.","يناسبني.","A size smaller, please."]]],
  ["💇‍♀️","At the salon","بالصالون",[
    ["Hi, welcome in! Do you have an appointment?","أهلاً وسهلاً! عندچ موعد؟","Yes, at two o'clock, with Maria.","إي، الساعة ثنتين، ويا ماريا.","Yes, it's too short."],
    ["What are we doing today?","شنو نسوّي اليوم؟","Just a trim, please.","بس قص الأطراف، رجاءً.","I'm from Iraq."],
    ["How much would you like to take off?","شگد تريدين نقص؟","About one inch, please.","تقريباً إنچ واحد، رجاءً.","About one hour, please."],
    ["Is the water okay?","الماي زين؟","It's a little too hot.","حار شوية زيادة.","It's a little too long."],
    ["All done! What do you think?","خلّصنا! شنو رأيچ؟","I love it! Thank you.","يخبّل! شكراً.","I live here, thank you."]]],
  ["🎨","A new hair color","لون شعر جديد",[
    ["Have you colored your hair before?","صابغة شعرچ قبل؟","Yes, at home, two months ago.","إي، بالبيت، قبل شهرين.","Yes, in two months."],
    ["Do you have any allergies?","عندچ أي حساسية؟","I'm not sure. Can we do a small test?","مو متأكدة. ممكن نسوي تجربة صغيرة؟","I'm free at three."],
    ["What color would you like?","يا لون تريدين؟","Dark brown, to cover the gray.","بنّي غامگ، حتى يغطّي الشيب.","The red car, please."],
    ["It will take about two hours. Is that okay?","ياخذ تقريباً ساعتين. زين؟","That's fine. How much will it cost?","زين. بيش راح يصير؟","That's two dollars."]]],
  ["✂️","Please fix it","عدّليه رجاءً",[
    ["How do you like it?","شلون شفتيه؟","It's nice, but this side is longer.","حلو، بس هالجهة أطول.","It's nice, but I like tea."],
    ["Oh, I'm sorry! Right here?","أوه، آسفة! هنا؟","Yes, right here. Can you fix it?","إي، هنا. ممكن تعدّلينه؟","Yes, I live near here."],
    ["Of course. Is this better?","أكيد. هيچ أحسن؟","Much better, thank you.","أحسن بهواي، شكراً.","He is better than me."],
    ["The total is sixty dollars. Would you like to add a tip?","المجموع ستين دولار. تحبين تضيفين بقشيش؟","Yes, please add ten dollars.","إي، ضيفي عشر دولارات رجاءً.","Yes, the ends are dry."]]]
];

function practiceLog(){
  const log=S.practice ||= {days:{},miss:[],roles:{},recall:{}};
  const keys=Object.keys(log.days).sort();
  while(keys.length>=28&&!log.days[dkey()])delete log.days[keys.shift()];
  return log;
}
function practiceDay(){
  return practiceLog().days[dkey()] ||= {skills:{},sessions:[]};
}
function attempt(skill,ok,target,ar){
  const d=practiceDay(), pair=d.skills[skill] ||= [0,0];
  pair[1]++; if(ok)pair[0]++;
  if(!ok&&target){
    const misses=S.practice.miss;
    misses.unshift([dkey(),skill,target,ar||""]);
    misses.length=Math.min(16,misses.length);
  }
}
function logAnswer(st,ok){
  if(st.type==="speak"||String(st.k).endsWith("r"))return;
  if(st.type==="puzzle"){attempt(st.game,ok,st.answer,st.meaning);return;}
  attempt(st.type,ok,st.w?.[0]||st.s?.en,st.w?.[1]||st.s?.ar);
  if(L.kind==="smart"&&st.w){
    const word=st.w[0], records=S.practice.recall, last=records["w:"+word];
    if(!last||last[0]!==dayNum()){
      if(last&&last[0]<dayNum())attempt("delayed",ok);
      records["w:"+word]=[dayNum(),ok?1:0];
    }
  }
}
function finishSession(){
  const d=practiceDay(), kind=L.kind|| (L.review?"practice":"level");
  d.sessions.unshift([kind,L.role||L.lv.title,L.correct,L.mistakes]);
  d.sessions.length=Math.min(d.sessions.length,12);
  if(kind==="smart")d.review=true;
  if(kind==="dialogue")S.practice.roles[L.role]=dkey();
}
function reviewQueue(){
  const n=dayNum(), seen=S.practice?.recall||{};
  const available=learnedList().map(o=>o.w);
  const queue=srsDue().filter(e=>!e.x.w||seen["w:"+e.x.w[0]]?.[0]!==n);
  // Use spare slots to revisit past mistakes, including older saves with no due cards.
  const extra=Object.values(S.srs||{}).filter(e=>e.m>0&&e.d>n&&
    (!e.x.w||seen["w:"+e.x.w[0]]?.[0]!==n)).sort((a,b)=>b.m-a.m);
  if(queue.length<4&&!S.practice?.days?.[dkey()]?.review)queue.push(...extra.slice(0,2));
  const used=new Set(queue.filter(e=>e.x.w).map(e=>e.x.w[0]));
  const fresh=shuffle(available).filter(w=>!used.has(w[0])&&seen["w:"+w[0]]?.[0]!==n);
  fresh.sort((a,b)=>(S.srs?.["w:"+a[0]]?.b||0)-(S.srs?.["w:"+b[0]]?.b||0)||(seen["w:"+a[0]]?.[0]||0)-(seen["w:"+b[0]]?.[0]||0));
  const items=queue.slice(0,5);
  for(const w of fresh){if(items.length===6)break;items.push({x:{w}});}
  for(const e of queue.slice(5)){if(items.length===6)break;items.push(e);}
  if(items.length<3){
    const taken=new Set(items.map(e=>e.x.w?.[0]));
    shuffle(available).filter(w=>!taken.has(w[0])).slice(0,6-items.length).forEach(w=>items.push({x:{w}}));
  }
  return items;
}
function practicePanel(){

  return `<div class="practicePanel"><button id="talkNow">${bi("💬 Real conversations","محادثات يومية")}</button>
   <button id="placeGame">${bi("📍 To or at?","بالطريق لو وصلنا؟")}</button>
   <button id="cinema">${bi("🎬 Ruby & Max","قصص تفاعلية")}</button></div>
`;
}
function chooseRole(){
  modal(`<h2>${bi("Your turn to talk","هسّه دورچ تحچين")}</h2>
  <p>Listen, choose a reply, then say it aloud.</p>${arDiv("اسمعي، اختاري الجواب، وبعدها گوليه بصوت عالي.")}
  <div class="btns">${scenes.map(([icon,title,ar],i)=>`<button class="btn" data-roleplay="${i}">${bi(icon+" "+title+(S.practice?.roles?.[title]?" ✓":""),ar)}</button>`).join("")}
  <button class="btn white" id="talkClose">${bi("Close","إغلاق")}</button></div>`,()=>{
    $("#talkClose").onclick=closeModal;
    document.querySelectorAll("[data-roleplay]").forEach(btn=>btn.onclick=()=>{
      closeModal();
      const [emoji,title,ar,turns]=scenes[+btn.dataset.roleplay];
      const steps=turns.flatMap(([cue,help,en,ar,other],i)=>{
        const s={en,ar,cue,help,other};
        return [{type:"reply",s,k:i*2},{type:"speak",s,k:i*2+1}];
      });
      startPractice("dialogue",title,ar,emoji,steps);
    });
  });
}
function startPractice(kind,title,ar,emoji,steps){
  L={idx:-1,kind,role:title,lv:{title,ar,w:{emoji}},steps,i:0,mistakes:0,correct:0,lastTs:Date.now(),review:true};
  openLesson();
}
function renderReply(st,b){
  const {cue,help,en,other,ar}=st.s;
  const choices=shuffle([en,other]);
  b.innerHTML=`<div class="q">${bi("What would you say?","شنو تگولين؟")}</div>
    <div class="qcard"><div class="sentence">${cue}</div><button class="aud" data-say="${enc(cue)}">🔊</button></div>
    ${hintBtn(help)}<div class="opts">${choices.map((v,i)=>`<button class="opt" data-choice="${i}">${v}</button>`).join("")}</div>`;
  bindHint(b);
  say(cue);
  b.querySelectorAll("[data-choice]").forEach(btn=>btn.onclick=()=>{
    if(b.dataset.done)return;
    b.dataset.done="1";
    const ok=choices[+btn.dataset.choice]===en;
    btn.classList.add(ok?"ok":"no");
    say(en);feedback(ok,st,en,ar);
  });
}
function exportProgress(){
  // Exclude account credentials, private messages, and unrelated app preferences.
  const state={};
  for(const key of ["goal","stars","words","rwords","srs","practice","days","candies","seen","ck","stickers","bonus","phone"])state[key]=S[key];
  const report=JSON.stringify({at:Date.now(),state});
  const link=document.createElement("a");
  link.href=URL.createObjectURL(new Blob([report],{type:"application/json"}));
  link.download="Sweet-Talk-"+dkey()+".json";
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),60000);
}

// Compare two actions at the same place, then say the contrast aloud.
function placePuzzle(){
  const pairs=[
    ["☕","I walk to the coffee shop.","أمشي للمقهى.","Let's meet at the coffee shop.","خلّينا نتلاقى بالمقهى."],
    ["🚏","I run to the bus stop.","أركض لموقف الباص.","I wait at the bus stop.","أنتظر بموقف الباص."],
    ["⛽","We drive to the gas station.","نسوق لمحطة البنزين.","We are at the gas station.","إحنا بمحطة البنزين."]
  ];
  const steps=[];
  for(const [icon,en1,ar1,en2,ar2] of shuffle(pairs)){
    const options=[{en:en1,ar:ar1,gap:"to"},{en:en2,ar:ar2,gap:"at"}];
    for(const s of shuffle(options)){
      steps.push({type:"place",s:{...s,opts:["to","at"]},icon,k:steps.length});
    }
  }
  startPractice("places","On the way or there?","بالطريق لو وصلنا؟","📍",steps);
}
function renderPlace(st,b,f){
  R.gap(st,b,f);
  const banner=document.createElement("div");
  banner.className="placeTrail";
  banner.textContent=st.s.gap==="to"?"🚶‍♀️  →  ·  →  "+st.icon:st.icon+" 📍";
  b.querySelector(".sentence").before(banner);
  b.addEventListener("click",event=>{
    if(!event.target.closest(".opt")||b.dataset.explained)return;
    b.dataset.explained="1";
    const to=st.s.gap==="to";
    banner.innerHTML=to?bi("TO · going there","رايحين للمكان"):bi("AT · where it happens","المكان اللي يصير بيه الفعل");
  });
}

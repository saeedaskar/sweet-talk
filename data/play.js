function renderPuzzle(st,b,f){
  const {game,cue,ar,answer,meaning}=st;
  const [,icon,title,titleAr]=puzzleBook.find(p=>p[0]===game);
  const button=(text,run,where=b,cls="opt")=>{
    const btn=document.createElement("button");
    btn.className=cls;
    btn.textContent=text;
    btn.onclick=()=>{if(!b.dataset.done&&b.isConnected)run(btn);};
    where.append(btn);
    return btn;
  };
  const panel=(cls="challenge")=>{
    const el=document.createElement("div");el.className=cls;b.append(el);return el;
  };
  b.innerHTML=`<div class="gameHead">${icon} ${bi(title,titleAr)}</div>`;
  if(st.lvl)panel("lvTitle").innerHTML=bi((game==="detective"?"Case ":"Level ")+st.lvl+": "+st.lvTitle,(game==="detective"?"القضية ":"المرحلة ")+st.lvl+": "+st.lvAr);
  if(st.intro){const story=panel("story");story.textContent=st.intro;if(st.introAr){const h=document.createElement("div");h.innerHTML=hintBtn(st.introAr);story.append(h);bindHint(h);}}
  function question(en,arabic){
    panel("q").innerHTML=bi(en,arabic);
  }
  function hint(text){
    const el=panel("gameHint");el.innerHTML=hintBtn(text);bindHint(el);
  }
  function done(ok,choice){
    if(!b.isConnected||b.dataset.done)return;
    b.dataset.done="1";
    if(L.rec){const rec=L.rec;L.rec=null;rec.stop();}
    if(choice)choice.classList.add(ok?"ok":"no");
    if(game==="passport"&&ok){
      (practiceLog().stamps ||= {})[st.city]=dkey();
      panel("stamp").textContent="✓ "+st.city;
    }
    if(game==="rescue"&&st.stage===2)srsMark(st,ok);
    if(!st.items)say(st.sayLine||(game==="finishLine"?cue+" "+answer:answer));
    feedback(ok,st,answer,meaning);
    f.querySelector("#nextBtn").focus({preventScroll:true});
  }
  function choices(items,callback){
    const wrap=panel("gameChoices");
    shuffle(items).forEach(item=>button(item,btn=>callback(item,btn),wrap));
  }
  function listenButton(line){
    button("🔊 Listen · استمعي",()=>say(line),b,"btn sm");
  }
  if(st.items){
    question(cue,ar);
    const total=panel("bill"),shelf=panel("marketGrid"),cart=new Set();
    const check=button("Pay · ادفعي",()=>done((st.solutions||[st.solution]).some(sol=>sol.length===cart.size&&sol.every(i=>cart.has(i)))),f,"btn big");
    function update(){
      const sum=[...cart].reduce((amount,i)=>amount+st.items[i][1],0);
      total.textContent="🛒  $"+sum+" / $"+st.budget+(sum>st.budget?" · Over budget! فوق الميزانية":"");
      check.disabled=!cart.size||sum>st.budget;
    }
    shuffle(st.items.map((_,i)=>i)).forEach(i=>{
      const [name,price]=st.items[i];
      button(name+" · $"+price,btn=>{
        if(cart.has(i))cart.delete(i);else cart.add(i);
        btn.setAttribute("aria-pressed",cart.has(i));update();say(name.slice(name.indexOf(" ")+1));
      },shelf).setAttribute("aria-pressed","false");
    });
    update();return;
  }
  if(st.path){
    const cols=st.cols||4,cells=cols*(st.rows||3),places=st.places||{},blocked=new Set(st.blocked||[]);
    question("Tap each block along the route.","اضغطي على كل مربع في الطريق.");
    if(st.intro)say(st.intro+" "+cue);
    panel("challenge drive").textContent=cue;
    if(!st.intro)say(cue);
    panel("compass").textContent="← West   ·   ↑ North   ·   East →";
    const map=panel("roadGrid"),route=[st.start];map.style.gridTemplateColumns="repeat("+cols+",1fr)";
    const check=button("Check my route · تحققي",()=>done(st.path.every((p,i)=>route[i+1]===p)),f,"btn big");
    const icon=i=>places[i]?[...places[i].split(" ")[0]].join(""):"";
    function draw(){
      map.replaceChildren();check.disabled=route.length!==st.path.length+1;
      for(let i=0;i<cells;i++){
        const cur=route.at(-1),dist=Math.abs(i%cols-cur%cols)+Math.abs(Math.floor(i/cols)-Math.floor(cur/cols));
        const cell=button(i===cur?"🚗":blocked.has(i)?"🚧":route.includes(i)?(icon(i)||"●"):icon(i)||"·",()=>{route.push(i);draw();},map);
        cell.disabled=blocked.has(i)||dist!==1||route.length>st.path.length;
        if(places[i])cell.classList.add("place");if(route.includes(i)&&i!==cur)cell.classList.add("been");
        cell.setAttribute("aria-label",(places[i]||"Road")+", row "+(1+Math.floor(i/cols))+", column "+(i%cols+1));
      }
    }
    draw();
    const keys=Object.keys(places);
    if(keys.length){const legend=panel("legend");legend.textContent=keys.map(k=>places[k]).join("  ·  ");}
    const tools=panel("driveTools");
    button("↶ Undo · تراجع",()=>{if(route.length>1)route.pop();draw();},tools,"btn sm");
    button("🔊 Listen · استمعي",()=>say(cue),tools,"btn sm");
    hint(ar);
    return;
  }
  if(st.order){
    question((st.lvl?"Put the steps in order":cue+" · What comes first?"),st.lvl?"رتّبي الخطوات":"رتّبي خطوات إعداد "+ar);
    if(st.lvl){panel().textContent=cue;hint(ar);}
    const plate=panel("orderList"),pool=panel("gameChoices"),picked=[];
    const check=button("Serve · قدّمي الطبق",()=>done(st.order.every((v,i)=>picked[i]===v)),f,"btn big");
    function draw(){
      plate.replaceChildren();check.disabled=picked.length!==st.order.length;
      picked.forEach((v,i)=>button((i+1)+". "+v,()=>{picked.splice(i,1);draw();},plate,"ordered"));
      [...pool.children].forEach(btn=>btn.hidden=picked.includes(btn.textContent));
    }
    let mix=shuffle(st.order);
    if(mix[0]===st.order[0])mix.push(mix.shift());
    mix.forEach(v=>button(v,()=>{picked.push(v);say(v);draw();},pool));
    draw();return;
  }
  if(st.bad){
    question("Which word is wrong?","اختاري الكلمة الغلط، ثم صحّحيها.");
    const line=panel("mistakeLine");hint(ar);
    const tokens=cue.replace(/[.,!]/g,"").split(" ");
    tokens.forEach(t=>button(t,btn=>{
      if(t!==st.bad){done(false,btn);return;}
      [...line.children].forEach(x=>x.disabled=true);btn.classList.add("no");
      choices(st.options||[st.good,st.bad,st.good==="with"?"at":"with"],(v,c)=>done(v===st.good,c));
    },line));return;
  }
  if(game==="finishLine"){
    question("Say the missing words.","گولي الكلمات الناقصة.");
    panel().textContent=cue+" …";panel("ar").textContent=ar;listenButton(cue);say(cue);
    const msg=panel("speechTip");
    if(canMic()){
      const mic=button("🎤 Speak · تكلّمي",()=>{
        try{AU.pause();window.speechSynthesis?.cancel();}catch{}
        mic.disabled=true;msg.textContent="Listening… · أسمعچ";
        const valid=()=>b.isConnected&&!b.dataset.done&&L?.steps[L.i]===st;
        const fallback=()=>{if(valid()){mic.disabled=false;msg.textContent="Try again or pick below · جرّبي مرة ثانية أو اختاري الجواب";}};
        L.rec=listen(t=>{if(valid())msg.textContent=t;},alts=>{
          if(!valid())return;
          if(!alts.join("").trim()){fallback();return;}
          const right=alts.some(a=>[answer,cue+" "+answer].some(s=>norm(a).join(" ")===norm(s).join(" ")));
          done(right);
        },fallback);
      },b,"btn mint");
    }
    button("Show choices · أظهري الاختيارات",btn=>{
      btn.hidden=true;
      const others=sentenceEndings.filter(x=>x[1]!==answer).map(x=>x[1]);
      choices(st.options||[answer,...shuffle(others).slice(0,2)],(v,c)=>done(v===answer,c));
    },b,"btn sm");return;
  }
  if(game==="rescue"&&st.stage===3){
    question("Which word fits?","يا كلمة تناسب الجملة؟");
    panel().textContent=st.gap.replace("___","_____");hint(ar);
    choices(st.options,(v,c)=>done(v===answer,c));return;
  }
  if(game==="rescue"){
    question(["Match the picture","Remember the English word","Build it from memory"][st.stage],["طابقي الصورة","تذكّري الكلمة الإنجليزية","ركّبي الكلمة من الذاكرة"][st.stage]);
    panel().textContent=(st.stage===0?st.w[2]+" ":"")+ar;
    if(st.stage<2){
      if(st.stage===0)listenButton(answer);
      choices(st.options,(v,c)=>done(v===answer,c));
    }else{
      const display=panel("spelling"),letters=panel("letterTray"),stack=[];
      const check=button("Check · تحقّقي",()=>done(stack.map(x=>x.textContent).join("")===answer.replaceAll(" ","")),f,"btn big");
      function draw(){
        let k=0;
        display.textContent=[...answer].map(c=>c===" "?"  ":stack[k++]?.textContent||"_").join(" ");
        check.disabled=stack.length!==letters.children.length;
      }
      shuffle([...answer.replaceAll(" ","")]).forEach(c=>button(c,btn=>{stack.push(btn);btn.disabled=true;draw();},letters));
      button("↶ Undo · تراجع",()=>{if(stack.length)stack.pop().disabled=false;draw();},b,"btn sm");
      draw();
    }
    return;
  }
  if(game==="passport"){
    panel("stamp").textContent=st.city+" · "+st.cityAr+(st.place?"  ·  "+st.place:"");
  }else if(game==="call"){
    panel("caller").textContent=st.caller||"📞  Salon · الصالون";
  }else if(game==="chat"){
    panel("chatTitle").textContent=st.chatName||"💬  Family · العائلة";
    for(const prev of L.steps.filter(x=>x.game==="chat"&&x.n<st.n&&Number.isInteger(x.k))){
      panel("bubble").textContent=prev.cue;panel("bubble sent").textContent=prev.answer;
    }
  }else if(game==="detective"&&st.lvl){
    const notes=L.steps.filter(x=>x.game===game&&x.n<st.n&&Number.isInteger(x.k)&&x.note);
    if(notes.length){
      const book=panel("notebook");book.innerHTML=`<b>📒 ${bi("My notebook","دفتري")}</b>`;
      notes.forEach(x=>{const li=document.createElement("div");li.textContent="✓ "+x.note;book.append(li);});
    }
    if(st.clue){const c=panel("clue");c.textContent="🔎 "+st.clue;}
  }else if(game==="detective")panel("stamp").textContent=["🔑 1 / 3","🔐 2 / 3","🧣 3 / 3"][st.n];
  else if(st.icon)panel("stamp").textContent=st.icon;
  panel(game==="chat"?"bubble":"challenge").textContent=cue;
  listenButton(st.clue?st.clue+" "+cue:cue);hint(ar);
  if(game!=="chat")say(st.intro&&game!=="detective"?st.intro+" "+cue:st.clue?st.clue+" "+cue:cue);
  choices(st.options,(v,c)=>done(v===answer,c));
}

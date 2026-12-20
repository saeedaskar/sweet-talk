const sentenceEndings=[
      ["Let's meet","at the coffee shop","خلّينا نتلاقى بالمقهى."],
      ["I wait","at the bus stop","أنتظر بموقف الباص."],
      ["I am","from Iraq","آني من العراق."],
      ["My son","likes soup","ابني يحب الشوربة."],
      ["The bananas","are yellow","الموز أصفر."],
      ["I drink tea","with my son","أشرب چاي ويا ابني."]
    ];
// Puzzle factories produce fresh rounds. Lesson progress and rewards use the existing engine.
const puzzleBook=[
 ["detective","🕵️","English Detective","المحققة","Follow the clues","اتبعي الأدلة"],
 ["basket","🛒","Supermarket Challenge","تحدي التسوق","Shop within a budget","تسوّقي ضمن الميزانية"],
 ["drive","🚗","Driving Adventure","رحلة بالسيارة","Follow spoken directions","اتبعي الإرشادات"],
 ["call","📞","Phone Call","مكالمة هاتفية","Handle a change of plans","غيّري الموعد"],
 ["finishLine","🎤","Finish My Sentence","أكملي جملتي","Say the missing ending","قولي نهاية الجملة"],
 ["recipe","🍳","Cooking Challenge","تحدي الطبخ","Put a recipe in order","رتّبي خطوات الوصفة"],
 ["chat","💬","WhatsApp Practice","تدريب المحادثة","Reply to a family chat","ردّي على الرسائل"],
 ["fix","🔍","Spot the Mistake","اكتشفي الخطأ","Repair a sentence","صحّحي الجملة"],
 ["rescue","🛟","Memory Rescue","أنقذي الكلمات","Recall your own words","راجعي كلماتچ"],
 ["passport","✈️","Travel Adventure","مغامرة السفر","Earn three stamps","اجمعي ثلاثة أختام"]
];
const PUZZLE_LEVELS=window.PUZZLE_LEVELS||{};
// Best stars per puzzle level: S.practice.puzzles[id][n]. Level 0 is the original warm-up round.
function puzzleStars(id){return ((practiceLog().puzzles ||= {})[id] ||= {});}
function puzzleLevelCount(id){return (PUZZLE_LEVELS[id]||[]).length;}
function puzzleUnlocked(id,n){return n<=1||!!puzzleStars(id)[n-1];}
function puzzleDone(id){return Object.keys(puzzleStars(id)).filter(n=>+n>0).length;}
function puzzleMenu(){
  const wins=S.practice?.games||{};
  modal(`<h2>${bi("Puzzle room","غرفة الألغاز")}</h2>
    <div class="playShelf">${puzzleBook.map(([id,icon,en,ar,task,help])=>{
      const total=puzzleLevelCount(id),done=puzzleDone(id);
      return `<button data-game="${id}"><span>${icon}</span><b>${en}</b><small dir="rtl">${ar}</small><em>${task}</em><small dir="rtl">${help}</small>${total?`<i class="lvCount">${done} / ${total}</i>`:""}${wins[id]?`<strong>★ ${wins[id]}</strong>`:""}</button>`;}).join("")}</div>
    <button class="btn big white" id="pClose">${bi("Back","رجوع")}</button>`,()=>{
      $("#pClose").onclick=closeModal;
      document.querySelectorAll("[data-game]").forEach(b=>b.onclick=()=>puzzleLevelMenu(b.dataset.game));
    });
}
function puzzleLevelMenu(id){
  const [,icon,en,ar]=puzzleBook.find(row=>row[0]===id);
  const levels=PUZZLE_LEVELS[id]||[],stars=puzzleStars(id);
  if(!levels.length){closeModal();playPuzzle(id,0);return;}
  const next=levels.findIndex((_,i)=>!stars[i+1]&&puzzleUnlocked(id,i+1))+1;
  const tile=(n,title,titleAr)=>{
    const open=puzzleUnlocked(id,n),got=stars[n]||0;
    return `<button class="lvTile${n===next?" now":""}" data-plv="${n}" ${open?"":"disabled"}><span class="lvNum">${n?n:"★"}</span><b>${open?title:"🔒 "+title}</b><small dir="rtl">${titleAr}</small><em>${got?"⭐".repeat(got):open?(n===next?"▶ Play · العبي":""):"Finish level "+(n-1)}</em></button>`;
  };
  modal(`<h2>${icon} ${bi(en,ar)}</h2><div class="lvShelf">${tile(0,"Warm-up","تحمية")}${levels.map((l,i)=>tile(i+1,l.title,l.ar)).join("")}</div>
    <div class="btns"><button class="btn big white" id="pBack">${bi("All puzzles","كل الألغاز")}</button></div>`,()=>{
      $("#pBack").onclick=puzzleMenu;
      document.querySelectorAll("#modal [data-plv]").forEach(b=>b.onclick=()=>{closeModal();playPuzzle(id,+b.dataset.plv);});
      const now=document.querySelector(".lvTile.now");if(now)now.scrollIntoView?.({block:"center"});
    });
}
// Moves like "N2 E1" on a grid of `cols` columns, from cell `start`.
function drivePath(start,moves,cols){
  const step={N:-cols,S:cols,E:1,W:-1},path=[];let pos=start;
  for(const m of moves.trim().split(/\s+/)){
    const dir=m[0].toUpperCase(),count=+m.slice(1)||1;
    for(let i=0;i<count;i++){pos+=step[dir];path.push(pos);}
  }
  return path;
}
function levelRounds(id,lv,n){
  const base={lvl:n,lvTitle:lv.title,lvAr:lv.ar};
  if(id==="rescue"){
    const words=lv.words.map(x=>({...x,word:ALLWORDS[x.w]?.w||[x.w,x.ar||"",x.emoji||"✨"]}));
    const names=words.map(x=>x.word[0]);
    const pick=x=>({...base,w:x.word,answer:x.word[0],meaning:x.word[1],ar:x.word[1],cue:x.word[0]});
    const hard=[...words].sort((a,b)=>(S.srs?.["w:"+b.w]?.m||0)-(S.srs?.["w:"+a.w]?.m||0)||b.w.length-a.w.length).slice(0,2);
    return [
      ...shuffle(words).map(x=>({...pick(x),stage:0,options:names})),
      ...shuffle(words).map(x=>({...pick(x),stage:3,gap:x.gap,ar:x.gapAr,meaning:x.gapAr,sayLine:x.gap.replace("___",x.word[0]),options:names})),
      ...hard.map(x=>({...pick(x),stage:2}))
    ];
  }
  let pos=null;
  return lv.rounds.map(r=>{
    const o={...base,...r,meaning:r.meaning||r.ar};
    if(r.items){
      const sols=Array.isArray(r.solution[0])?r.solution:[r.solution];
      Object.assign(o,{solutions:sols,solution:sols[0],answer:sols[0].map(i=>r.items[i][0]).join(" + ")});
    }else if(r.moves){
      const cols=lv.cols||4,start=r.start??pos;
      Object.assign(o,{cols,rows:lv.rows||3,places:lv.places||{},blocked:lv.blocked||[],start,path:drivePath(start,r.moves,cols),answer:r.cue});
      pos=o.path.at(-1);
    }else if(r.order){o.answer=r.order.join(" ");}
    else if(r.bad){o.answer=r.cue.split(" ").map(t=>t.replace(/[.,!?]/g,"")===r.bad?t.replace(r.bad,r.good):t).join(" ");o.options=[r.good,...r.wrong];}
    else if(r.wrong){o.options=[r.answer,...r.wrong];}
    if(id==="call"){o.caller=lv.caller;}
    if(id==="chat"){o.chatName=lv.chat;}
    if(id==="passport"){o.city=lv.city;o.cityAr=lv.cityAr;}
    return o;
  });
}
function puzzleRounds(id,n=0){
  if(n>0)return levelRounds(id,PUZZLE_LEVELS[id][n-1],n);
  const question=(cue,ar,answer,meaning,...wrong)=>({cue,ar,answer,meaning,options:[answer,...wrong]});
  const q=question;
  switch(id){
    case "detective":return [
      q("A café key was found under a blue chair by the window. Sam sat outside. Lina sat by the window. Who sat near the key?","المفتاح تحت كرسي أزرق قرب الشباك. سام بالخارج ولينا قرب الشباك. من كانت قريبة؟","Lina","لينا","Sam","Neither of them"),
      q("The key has a tag with two digits. The first is four. The second is two more than four. Which locker does it open?","الرقم الأول أربعة والثاني أكبر من أربعة باثنين. أي خزانة؟","46","ستة وأربعون","42","64"),
      q("Inside is a scarf marked M. Maya lost a scarf. Max lost a wallet. Who should get the scarf?","داخل الخزانة شال عليه حرف M. مايا فقدت شالاً وماكس فقد محفظة. لمن الشال؟","Maya","مايا","Max","Sam")
    ];
    case "basket":return [
      [7,"Buy milk and bread.","اشتري حليب وخبز.",[["🥛 Milk",4],["🍞 Bread",3],["🥚 Eggs",5],["🍌 Bananas",2]],[0,1]],
      [6,"Buy one fruit and one drink.","اشتري فاكهة ومشروباً واحداً.",[["🍏 Apple",2],["🍇 Grapes",5],["🧃 Juice",4],["☕ Coffee",6]],[0,2]],
      [10,"Buy rice, a vegetable and a dessert.","اشتري رز وخضار وحلوى.",[["🍚 Rice",4],["🥕 Carrots",2],["🍰 Cake",4],["🫑 Peppers",5],["🍮 Pudding",6]],[0,1,2]]
    ].map(([budget,cue,ar,items,solution])=>({budget,cue,ar,items,solution,answer:solution.map(i=>items[i][0]).join(" + "),meaning:ar}));
    case "drive":return [
      ["Drive north one block, then turn right and go one block.","اتجهي للأعلى مربعاً ثم لليمين مربعاً.",[1,2]],
      ["Go east two blocks, then south one block.","اتجهي لليمين مربعين ثم للأسفل مربعاً.",[5,6,10]],
      ["Go west one block, north two blocks, then east one block.","يسار مربع، للأعلى مربعين ثم يمين مربع.",[10,6,2,3]]
    ].map(([cue,ar,path],i)=>({cue,ar,path,start:[5,4,11][i],answer:cue,meaning:ar}));
    case "call":return [
      q("Hello, this is the salon. May I speak to Inas?","مرحباً، هذا الصالون. ممكن أحچي ويا إيناس؟","This is Inas speaking.","إيناس تتكلّم.","I'll take the train.","It's near the park."),
      q("We need to move your appointment. Is Friday morning okay?","نحتاج نغيّر الموعد. الجمعة الصبح مناسب؟","Friday morning works for me.","الجمعة الصبح يناسبني.","Friday is a day.","My hair is long."),
      q("We have ten or eleven. Which time would you like?","عدنا عشرة أو إحدعش. يا ساعة تريدين؟","Eleven, please.","الساعة ١١، رجاءً.","Yes, I am.","Last week.")
    ];
    case "finishLine":return shuffle(sentenceEndings).slice(0,4).map(([cue,answer,ar])=>({cue,ar,answer,meaning:ar}));
    case "recipe":return [
      ["Mint tea","چاي بالنعناع",["Boil the water.","Pour the hot water over mint.","Let the tea rest for five minutes.","Strain the tea into cups."]],
      ["Toast","خبز محمّص",["Slice the loaf.","Toast the slices.","Spread butter on the toast.","Serve the buttered toast."]],
      ["Banana smoothie","عصير موز",["Peel a banana.","Slice the peeled banana.","Blend the slices with milk.","Pour the smoothie into a glass."]]
    ].map(([cue,ar,order])=>({cue,ar,order,answer:order.join(" "),meaning:ar}));
    case "chat":return [
      q("Mom, we're out of bread. Can you pick some up?","ماما خلص الخبز، ممكن تشترين؟","Sure, I'll get some.","أكيد، أجيب خبز.","I went to bed.","It was yesterday."),
      q("Thanks! Can you get milk too?","شكراً، ممكن تجيبين حليب هم؟","Of course. How much?","طبعاً، شكد؟","I live nearby.","At seven o'clock."),
      q("One carton. When will you be home?","علبة وحدة. شوكت ترجعين؟","In about ten minutes.","بعد عشر دقايق تقريباً.","At the store.","Two cartons.")
    ];
    case "fix":return shuffle([
      ["I wait to the bus stop.","to","at","أنتظر في موقف الباص."],
      ["My son like soup.","like","likes","ابني يحب الشوربة."],
      ["The bananas is yellow.","is","are","الموز أصفر."],
      ["She goes at the market.","at","to","تذهب إلى السوق."],
      ["Tea of milk, please.","of","with","چاي بحليب، من فضلك."],
      ["I am to Iraq.","to","from","أنا من العراق."]
    ]).slice(0,4).map(([cue,bad,good,ar])=>({cue,bad,good,ar,answer:cue.replace(" "+bad+" "," "+good+" "),meaning:ar}));
    case "rescue":{
      const list=shuffle(learnedList().map(o=>o.w));
      const miss=w=>S.srs?.["w:"+w[0]]?.m||0;
      list.sort((a,b)=>miss(b)-miss(a));
      for(const w of LEVELS[0].words)if(list.length<3&&!list.some(x=>x[0]===w[0]))list.push(w);
      const trio=list.slice(0,3);
      return [0,1,2].flatMap(stage=>shuffle(trio).map(w=>({stage,w,answer:w[0],meaning:w[1],ar:w[1],cue:w[0],options:trio.map(x=>x[0])})));
    }
    case "passport":return [
      ["🇹🇷 Istanbul","إسطنبول","You need a ticket to the old city. What do you ask for?","تحتاجين تذكرة للمدينة القديمة.","One ticket to the old city, please.","تذكرة للمدينة القديمة، رجاءً.","Is breakfast included?","Where is my room?"],
      ["🇨🇭 Lucerne","لوسيرن","Your room faces a wall. Ask for a lake view.","غرفتچ تطل على حائط. اطلبي إطلالة على البحيرة.","Could I have a room overlooking the lake?","ممكن غرفة تطل على البحيرة؟","Can I borrow a map?","Where is the station?"],
      ["🇮🇹 Rome","روما","The waiter brings coffee instead of tea. What do you say?","النادل جاب قهوة بدل الچاي. شتگولين؟","Sorry, I ordered tea.","عفواً، طلبت چاي.","More coffee, please.","Can I check in?"]
    ].map(([city,cityAr,...args])=>({...q(...args),city,cityAr}));
  }
}
function playPuzzle(id,n=0){
  const [,icon,en,ar]=puzzleBook.find(row=>row[0]===id);
  const lv=n>0?PUZZLE_LEVELS[id]?.[n-1]:null;
  const steps=[];
  puzzleRounds(id,n).forEach((item,i)=>{
    steps.push({...item,type:"puzzle",game:id,n:i,k:steps.length,intro:i===0?lv?.intro:undefined,introAr:i===0?lv?.introAr:undefined});
    if(["call","passport"].includes(id)&&item.options)steps.push({type:"speak",s:{en:item.answer,ar:item.meaning},k:steps.length});
  });
  startPractice("puzzle",lv?en+" · "+n:en,lv?ar+" · "+n:ar,icon,steps);
  L.pz={id,n};
}
function passportTotal(){return 3+(PUZZLE_LEVELS.passport||[]).length;}
function puzzleResult(){
  const game=L.steps[0].game,n=L.pz?.n||0;
  const best=practiceLog().games ||= {};
  const stars=L.mistakes===0?3:L.mistakes<=2?2:1;
  best[game]=Math.max(best[game]||0,stars);
  const mine=puzzleStars(game);mine[n]=Math.max(mine[n]||0,stars);
  const lv=n>0?PUZZLE_LEVELS[game]?.[n-1]:null;
  const stamps=Object.keys(S.practice.stamps||{}).length;
  return `<div class="endstars">${"⭐".repeat(stars)}</div>${lv?`<div class="lvDone">${bi("Level "+n+": "+lv.title,"المرحلة "+n+": "+lv.ar)}</div>`:""}${lv?.outro?`<div class="story outro">${lv.outro}${lv.outroAr?arDiv(lv.outroAr):""}</div>`:""}${game==="passport"?bi(stamps+" / "+passportTotal()+" passport stamps","أختام جواز السفر"):""}`;
}
function puzzleNextButtons(){
  const {id,n}=L.pz||{};const total=puzzleLevelCount(id);
  return n<total?`<button class="btn big" id="nextPuzzle">${bi("▶ Level "+(n+1),"المرحلة "+(n+1))}</button>`:`<button class="btn big" id="morePuzzles">${bi("Play another puzzle","لغز ثاني")}</button>`;
}

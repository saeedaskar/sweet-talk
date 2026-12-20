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
function puzzleMenu(){
  const wins=S.practice?.games||{};
  modal(`<h2>${bi("Puzzle room","غرفة الألغاز")}</h2>
    <div class="playShelf">${puzzleBook.map(([id,icon,en,ar,task,help])=>
      `<button data-game="${id}"><span>${icon}</span><b>${en}</b><small dir="rtl">${ar}</small><em>${task}</em><small dir="rtl">${help}</small>${wins[id]?`<strong>★ ${wins[id]}</strong>`:""}</button>`).join("")}</div>
    <button class="btn big white" id="pClose">${bi("Back","رجوع")}</button>`,()=>{
      $("#pClose").onclick=closeModal;
      document.querySelectorAll("[data-game]").forEach(b=>b.onclick=()=>{closeModal();playPuzzle(b.dataset.game);});
    });
}
function puzzleRounds(id){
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
function playPuzzle(id){
  const [,icon,en,ar]=puzzleBook.find(row=>row[0]===id);
  const steps=[];
  puzzleRounds(id).forEach((item,n)=>{
    steps.push({...item,type:"puzzle",game:id,n,k:steps.length});
    if(["call","passport"].includes(id))steps.push({type:"speak",s:{en:item.answer,ar:item.meaning},k:steps.length});
  });
  startPractice("puzzle",en,ar,icon,steps);
}
function puzzleResult(){
  const game=L.steps[0].game;
  const best=practiceLog().games ||= {};
  const stars=L.mistakes===0?3:L.mistakes<=2?2:1;
  best[game]=Math.max(best[game]||0,stars);
  const stamps=Object.keys(S.practice.stamps||{}).length;
  return `<div class="endstars">${"⭐".repeat(stars)}</div>${game==="passport"?bi(stamps+" / 3 passport stamps","أختام جواز السفر"):""}`;
}

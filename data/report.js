// Render both older cloud saves and device reports. All saved text is inserted as text.
function reportDetails(state,asOf=new Date()){
  const el=id=>document.getElementById(id);
  const log=state.practice||{}, days=state.days||{}, scores=state.stars||{}, entries=state.srs||{};
  const goal=60; // the app's fixed one-hour daily goal
  const wordSet=new Set([...Object.keys(state.words||{}),...Object.keys(state.rwords||{})]);
  const now=Math.floor((asOf.getTime()-asOf.getTimezoneOffset()*60000)/86400000);
  const dayKey=d=>Number.isFinite(d)&&Math.abs(d)<100000000?new Date(d*86400000).toISOString().slice(0,10):"unscheduled";
  const words=[...wordSet].sort();
  const due=Object.values(entries).filter(e=>e.d<=now);
  const gameLabels={detective:"English Detective",basket:"Supermarket Challenge",drive:"Driving Adventure",call:"Phone Call",finishLine:"Finish My Sentence",recipe:"Cooking Challenge",chat:"WhatsApp Practice",fix:"Spot the Mistake",rescue:"Memory Rescue",passport:"Travel Adventure"};
  const labels={...gameLabels,place:"To or at?",pick:"Vocabulary",listen:"Listening",gap:"Missing words",build:"Sentence order",reply:"Conversation choices",quiz:"Reel quizzes",speak:"Speech attempts",phone:"Phone calls: details heard",delayed:"Later-day recall"};
  const modes={phone:"Phone call",phonekit:"Phone rescue phrases",puzzle:"Puzzle",places:"Location puzzle",level:"Level",dialogue:"Conversation",film:"Film",speak:"Speaking",smart:"Review",kitchen:"Sentence Kitchen",practice:"Word practice"};
  function add(parent,tag,text,cls){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    node.textContent=text;parent.append(node);return node;
  }
  function line(parent,name,value){
    const div=add(parent,"div","","detailLine");
    add(div,"span",name);add(div,"b",value);return div;
  }
  function bar(parent,name,a,b){
    const pct=b?Math.round(a*100/b):0;
    line(parent,name,b?a+" / "+b+" · "+pct+"%":"No attempts");
    const meter=add(parent,"div","","prog");
    add(meter,"i","").style.width=pct+"%";
  }
  el("words").textContent=words.length;
  const games=el("gameReport");games.replaceChildren();
  bar(games,"Puzzles completed",Object.keys(log.games||{}).length,Object.keys(gameLabels).length);
  for(const [key,title] of Object.entries(gameLabels)){
    const lv=Object.keys(log.puzzles?.[key]||{}).filter(n=>+n>0).length;
    if(log.games?.[key])line(games,title,"⭐".repeat(Math.min(3,Number(log.games[key])))+(lv?" · level "+lv+" / 10":""));
  }
  const stamps=Object.keys(log.stamps||{});
  line(games,"Travel stamps",stamps.length+" / 13");
  if(stamps.length)add(games,"p",stamps.join(" · "));

  const phone=state.phone||{},phoneGame=el("phoneReport");phoneGame.replaceChildren();
  const called=PHONE_CALLS.filter(c=>phone.calls?.[c.id]);
  bar(phoneGame,"Practice calls finished",called.length,PHONE_CALLS.length);
  called.forEach(c=>line(phoneGame,c.title,"⭐".repeat(Math.min(3,Number(phone.calls[c.id])||0))));
  bar(phoneGame,"Real-life calls",PHONE_REAL.filter(r=>phone.real?.[r[0]]).length,PHONE_REAL.length);
  PHONE_REAL.filter(r=>phone.real?.[r[0]]).forEach(r=>line(phoneGame,r[2],String(phone.real[r[0]])));
  const feelings=(phone.feel||[]).map(f=>["😟","😐","🙂","😄"][f?.[1]-1]).filter(Boolean);
  line(phoneGame,"How calls feel",feelings.length?(feelings.length>9?feelings[0]+" … ":"")+feelings.slice(-8).join(" "):"—");
  line(phoneGame,"Asked the caller for help",Number(phone.rescues)||0);

  const lv=el("levelList");lv.replaceChildren();
  let n=0;
  for(const world of WORLDS){
    const rows=world.levels.map((l,i)=>[++n,l.title,Number(scores[world.id+"-"+(i+1)])||0]);
    const done=rows.filter(r=>r[2]>0).length;
    const group=add(lv,"details","");
    add(group,"summary",world.emoji+" "+world.title+" · "+done+"/"+rows.length);
    group.open=done>0&&done<rows.length;
    rows.forEach(([i,title,stars])=>line(group,i+". "+title,stars?"⭐".repeat(Math.min(3,stars)):"Unfinished"));
  }
  const status=w=>{
    const entry=entries["w:"+w],seen=log.recall?.["w:"+w];
    if(!entry)return "Collected";
    if(entry.d<=now)return "Due";
    return "Review "+dayKey(entry.d)+(seen?.[1]?" · correct":"");
  };
  const wordList=el("allWords");
  function search(){
    wordList.replaceChildren();
    const q=el("findWord").value.trim().toLowerCase();
    for(const w of words){
      const ar=entries["w:"+w]?.x?.w?.[1]||"";
      if((w+" "+ar).toLowerCase().includes(q))line(wordList,w+"  "+ar,status(w));
    }
    if(!wordList.childElementCount)add(wordList,"p","No matching words.");
  }
  el("findWord").value="";el("findWord").oninput=search;search();
  el("wordSummary").textContent=words.length+" words collected · "+due.filter(e=>e.x?.w).length+" words due · "+due.filter(e=>e.x?.s).length+" sentences due";
  function period(count){
    const dates=Array.from({length:count},(_,i)=>dayKey(now-i));
    const previous=dates.map((_,i)=>dayKey(now-count-i));
    const stats=dates.map(key=>log.days?.[key]).filter(Boolean);
    const time=keys=>Math.round(keys.reduce((a,key)=>a+(days[key]?.sec||0),0)/60);
    const active=dates.filter(k=>days[k]?.sec>=60||days[k]?.l>0).length;
    const met=dates.filter(k=>days[k]?.sec>=goal*60).length;
    el("periodTitle").textContent=time(dates)+" min · "+active+" active days";
    el("periodNote").textContent="Previous "+count+" days: "+time(previous)+" min. Reached the current "+goal+"-minute goal on "+met+" days.";
    const skills=el("skills"),timeline=el("timeline"),recent=el("recent"),summary=el("recommend");
    [skills,timeline,recent,summary].forEach(node=>node.replaceChildren());
    const totals=Object.keys(labels).map(k=>[k,...stats.reduce(([a,b],d)=>{
      const [ok,total]=d.skills[k]||[0,0];return [a+ok,b+total];
    },[0,0])]);
    const [,hit,counted]=totals.find(([k])=>k==="delayed");
    const mic=totals.find(([k])=>k==="speak")[2];
    const manual=stats.reduce((sum,d)=>sum+(d.self||0),0);
    const matched=stats.reduce((sum,d)=>sum+(d.match||0),0);
    el("skillTitle").textContent=stats.length?"First answers by skill":"Best scores across completed levels";
    const rates=totals.filter(([k,,b])=>b>=3&&k!=="speak"&&k!=="delayed").sort((a,b)=>a[1]/a[2]-b[1]/b[2]);
    if(!stats.length){
      const levels=Object.values(scores);
      for(const n of [3,2,1])bar(skills,n+"-star levels",levels.filter(v=>v===n).length,levels.length);
    }
    if(!stats.length)add(skills,"p","No detailed answers in these dates. Older saves only contain best stars and missed items.","note");
    for(const [key,a,b] of totals)if(key!=="delayed"&&key!=="speak"&&b)bar(skills,labels[key],a,b);
    if(stats.length&&!skills.childElementCount)add(skills,"p","No scored questions in this period.");
    if(rates.length>=2&&rates[0][1]/rates[0][2]!==rates.at(-1)[1]/rates.at(-1)[2]){
      line(summary,"Strongest",labels[rates.at(-1)[0]]);
      line(summary,"Practice next",labels[rates[0][0]]);
    }else add(summary,"p","Skill comparisons need at least three answers in each of two areas with different scores.","note");
    line(summary,"Later-day recall",counted?hit+" of "+counted+" correct":"Awaiting repeat reviews");
    line(summary,"Recognized attempts",mic);
    line(summary,"Average words matched",mic?Math.round(matched/mic)+"%":"—");
    line(summary,"Self-reported speaking turns",manual);
    line(summary,"Review days",stats.filter(d=>d.review).length);
    line(summary,"Conversations tried (all time)",Object.keys(log.roles||{}).length+" of 7");
    for(const [date,type,target,arabic] of log.miss||[]){
      if(!dates.includes(date))continue;
      const row=add(recent,"div","","historyRow");
      add(row,"small",date+" · "+labels[type]);add(row,"b",target);
      if(arabic)add(row,"div",arabic).dir="rtl";
    }
    if(!recent.childElementCount){
      const hard=Object.values(entries).filter(e=>e.m>0).sort((a,b)=>b.m-a.m);
      if(!hard.length)add(recent,"p","No recorded misses for these dates.","note");
      else{
        add(recent,"small","No dated misses in this period. Try these from her all-time history.","note");
        for(const e of hard.slice(0,3)){
          const row=add(recent,"div","","historyRow");
          add(row,"b",e.x.w?.[0]||e.x.s.en);
          add(row,"div",e.x.w?.[1]||e.x.s.ar).dir="rtl";
        }
      }
    }
    for(const key of dates){
      const d=days[key],actions=log.days?.[key]?.sessions||[];
      if(!d?.sec&&!d?.l&&!actions.length)continue;
      line(timeline,key,Math.round((d?.sec||0)/60)+" min · "+(d?.l||0)+" rounds");
      for(const [type,title,ok,bad] of actions)add(timeline,"div",modes[type]+" · "+title+" · "+ok+" completed answers, "+bad+" misses","note");
    }
    if(!timeline.childElementCount)add(timeline,"p","No activity recorded for these dates.");
    document.querySelectorAll("[data-period]").forEach(btn=>btn.setAttribute("aria-pressed",+btn.dataset.period===count));
  }
  document.querySelectorAll("[data-period]").forEach(btn=>btn.onclick=()=>period(+btn.dataset.period));
  period(7);
}

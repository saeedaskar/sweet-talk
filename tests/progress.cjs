const fs=require('fs'),{JSDOM,VirtualConsole}=require('jsdom'),assert=require('node:assert/strict');
function load(file,state,mic=false){
 const html=fs.readFileSync(file,'utf8').replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+fs.readFileSync(f,'utf8')+'<\/script>');
 const vc=new VirtualConsole();
 vc.on('jsdomError',err=>{console.error(err.message,err.detail?.stack);process.exitCode=1});
 const {window:w}=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"http://localhost/",virtualConsole:vc,beforeParse(w){
 if(mic)w.SpeechRecognition=class{start(){w.currentMic=this}stop(){}};
 w.scrollTo=()=>{};w.HTMLMediaElement.prototype.pause=()=>{};w.HTMLMediaElement.prototype.play=()=>Promise.resolve();w.IntersectionObserver=class{observe(){}disconnect(){}};
 w.fetch=async url=>({ok:true,status:200,json:async()=>url.includes('sync')?{at:Date.now(),state}:{messages:[]}});
 w.localStorage.setItem('sweettalk_v1',JSON.stringify(state));
 }});
 return w;
}
(async()=>{
 const w=load('index.html',{welcomed:true}),e=x=>w.eval(x),$=x=>w.document.querySelector(x);
 assert.equal(e('LEVELS.length'),88);
 e('LEVELS.slice(0,20).forEach(l=>{S.stars[l.id]=2;(l.words||[]).forEach(w=>S.words[w[0]]=1);srsAddWords(l.words||[])});render()');
 const old=JSON.parse(e('JSON.stringify(S)'));
 console.log("old",Object.keys(old.words).length);
 $('#dailyWords').click();assert.equal(e('L.steps.length'),6);
 e('L.steps.forEach((st,i)=>{L.i=i;logAnswer(st,i>0);srsMark(st,i>0)});finish()');
 assert(e('S.practice.days[dkey()].review'));
 e('closeLesson()');
 $('#talkNow').click();$('[data-roleplay]').click();
 for(let i=0;i<3;i++){
  let ans=e('L.steps[L.i].s.en');Array.from(w.document.querySelectorAll('[data-choice]')).find(b=>b.textContent===ans).click();
  $('#nextBtn').click();$('#saidIt').click();$('#nextBtn').click();
 }
 $('#nextBtn').click();assert.equal(e('practiceDay().self'),3);
 $('#placeGame').click();
 for(let i=0;i<6;i++){
  const answer=e('L.steps[L.i].s.gap');
  [...w.document.querySelectorAll('#lbody .opt')].find(b=>b.textContent===answer).click();
  assert($('.placeTrail').textContent.includes(answer.toUpperCase()));
  $('#nextBtn').click();
 }
 assert.equal(e('practiceDay().skills.place.join()'),'6,6');
 $('#nextBtn').click();
 $('#cinema').click();assert($('.filmStage video'));
 $('#filmAr').click();$('#filmSpeed').click();assert.equal($('.filmStage video').playbackRate,.8);
 $('[data-film="1"]').click();$('.filmStage video').onended();
 assert(e('S.seen["film-1"]'));assert.equal(e('L.kind'),'film');
 e('closeLesson();go("me")');assert($('#exportProgress'));
 for(const state of [old,JSON.parse(e('JSON.stringify(S)'))]){
 const p=load('parent.html',state),q=s=>p.document.querySelector(s);
 q('#code').value='TEST-ABCD';q('#cf').onsubmit({preventDefault(){}});
 await new Promise(r=>setTimeout(r,20));console.log(q('#status').textContent,q('#levels').textContent,q('#wordSummary').textContent,q('#skills').textContent);
 assert.equal(q('#levels').textContent,'20');assert.equal(p.document.querySelectorAll('#levelList details').length,21);
 q('[data-period="28"]').click();assert.equal(q('[data-period="28"]').getAttribute('aria-pressed'),'true');
 if(state.practice)assert(q('#skills').textContent.includes('Conversation'));
 p.close();
 }
 // A later review counts once per word, regardless of immediate retries.
 e('startSmart(); const sample={type:"pick",k:0,w:["tea","شاي","🍵"]};S.practice.recall["w:tea"]=[dayNum()-1,1];logAnswer(sample,false);logAnswer({...sample,k:"0r"},true);logAnswer(sample,true)');
 assert.equal(e('practiceDay().skills.delayed.join()'),'0,1');
 await Promise.resolve();w.close();
 const other=load('index.html',old,true);
 const click=sel=>other.document.querySelector(sel).click();
 click('#cinema');click('[data-film="1"]');click('#filmQuiz');
 const correct=other.eval('L.steps[0].s.en');
 [...other.document.querySelectorAll('[data-choice]')].find(b=>b.textContent===correct).click();
 click('#nextBtn');
 for(const phrase of ['I want you to go',correct]){
   click('#micBtn');
   const result=[{transcript:phrase}];result.isFinal=true;
   other.currentMic.onresult({results:[result]});
 }
 assert.equal(other.eval('practiceDay().skills.speak.join()'),'1,2');
 assert(!other.eval('JSON.stringify(S.practice)').includes('I want you to go'));
 await Promise.resolve();other.close();
 { const game=load('index.html',{welcomed:true});
 const read=s=>game.eval(s),find=s=>game.document.querySelector(s),all=s=>Array.from(game.document.querySelectorAll(s));
 function click(s,text){
   const button=all(s).find(b=>!b.disabled&&!b.hidden&&(text===undefined||b.textContent===text));
   assert(button,"Missing button "+s+" "+text);button.click();
 }
 function complete(){
   let rounds=0;
   while(read("L.i<L.steps.length")){
     const st=read('L.steps[L.i]');assert(++rounds<40);
     if(st.type==="speak")click("#saidIt");
     if(st.type==="pick")click(".opts .opt",st.w[0]);
     if(st.type==="listen")click(".opts .opt",st.w[2]+st.w[1]);
     if(st.type==="gap"){assert(find(".blank"),st.s.en);click(".opts .opt",st.s.gap);}
     if(st.type==="build"){
       for(const word of read('toks(L.steps[L.i].s.en)')){
         const b=all("#pool .tile:not(.used)").find(b=>b.textContent===word);
         assert(b,word);b.click();
       }
       click('#checkBtn');
     }
     if(st.type==="puzzle"){
       switch(st.game){
         case "drive":{
           let pos=st.start;
           const expected=[[ -4,1 ],[1,1,4],[-1,-4,-4,1]][st.n];
           assert.equal(expected.length,st.path.length);
           assert(find(".lfoot button").disabled);
           for(const delta of expected){
             pos+=delta;
             const cell=all(".roadGrid button")[pos];assert(cell&&!cell.disabled);cell.click();
           }
           click(".lfoot button");break;
         }
         case "basket":{
           const shelf=all(".marketGrid button");
           shelf.forEach(btn=>btn.click());assert(find(".lfoot button").disabled);shelf.forEach(btn=>btn.click());
           for(const i of st.solution)click(".marketGrid button",st.items[i][0]+" · $"+st.items[i][1]);
           click(".lfoot button");break;
         }
         case "recipe":
           for(const v of st.order)click(".gameChoices button",v);
           click(".lfoot button");break;
         case "rescue":
           if(st.stage===2){
             for(const letter of st.answer.replaceAll(" ",""))click(".letterTray button",letter);
             click(".lfoot button");break;
           }
           click(".gameChoices button",st.answer);break;
         case "finishLine": click("#lbody button","Show choices · أظهري الاختيارات");click(".gameChoices button",st.answer);break;
         case "fix": click(".mistakeLine button",st.bad);click(".gameChoices button",st.good);break;
         default: click(".gameChoices button",st.answer);
       }
     }
     if(!["learn","learnS"].includes(st.type))assert(find(".fb.good"),st.game||st.type);
     click('#nextBtn');
   }
 }
 assert.equal(read('new Set(LEVELS.map(l=>l.id)).size'),88);
 assert.equal(read('toks("her fiancé.")[1]'),"fiancé");
 assert.equal(read('norm("fiancé")[0]'),"fiance");
 const oldWords=new Set(read("LEVELS.slice(0,68).flatMap(l=>(l.words||[]).map(w=>w[0]))"));
 const additions=read("LEVELS.slice(68).flatMap(l=>l.words.map(w=>w[0]))");
 assert.equal(new Set(additions).size,80);
 assert.deepEqual([...additions].filter(w=>oldWords.has(w)),[]);
 assert.equal(read('LEVELS[67].id'),'market-4');
 assert.equal(read("unlocked(68)"),false);
 read("LEVELS.slice(0,68).forEach(l=>S.stars[l.id]=2);render()");
 assert.equal(read('currentIdx()'),68);
 for(let i=68;i<88;i++){
   assert(read("unlocked("+i+")"));
   const level=read("LEVELS["+i+"]");
   assert.equal(level.words.length,4);assert.equal(level.sentences.length,3);
   for(const s of level.sentences){
     assert.equal(new Set(s.opts).size,3);
     assert(s.opts.includes(s.gap)&&/[\u0600-\u06ff]/.test(s.ar));
   }
   read("startLevel("+i+")");complete();
   assert.equal(read("S.stars[LEVELS["+i+"].id]"),3);
   read("closeLesson()");
 }
 assert.equal(read('S.stars["market-4"]'),2);
 for(const [id] of read("puzzleBook")){
   click('#puzzles');click('[data-game="'+id+'"]');click('[data-plv="0"]');complete();
   assert.equal(read('S.practice.games.'+id),3);click("#nextBtn");
 }
 assert.equal(read('Object.keys(S.practice.stamps).length'),3);
 read('PUZZLE_LEVELS.detective&&playPuzzle("detective",1)');if(read('!!PUZZLE_LEVELS.detective')){complete();assert.equal(read('S.practice.puzzles.detective[1]'),3);click('#nextBtn');}
 read('playPuzzle("detective")');
 const wrong=read('L.steps[0].options[1]');
 click('.gameChoices button',wrong);assert(find('.fb.bad'));click('#nextBtn');
 assert.equal(read('L.steps.length'),4);complete();
 assert.equal(read('S.practice.games.detective'),3);
 const micGame=load('index.html',{welcomed:true},true);
 micGame.eval('playPuzzle("finishLine")');
 const target=micGame.eval('L.steps[0].answer');
 micGame.document.querySelector('#lbody .btn.mint').click();
 const heard=[{transcript:target}];heard.isFinal=true;
 micGame.currentMic.onresult({results:[heard]});
 assert(micGame.document.querySelector('.fb.good'));
 assert.equal(micGame.eval('practiceDay().skills.finishLine.join()'),'1,1');
 await Promise.resolve();micGame.close();
 const saved=JSON.parse(game.localStorage.getItem('sweettalk_v1'));
 const reload=load('index.html',saved);
 assert.equal(reload.eval("Object.keys(S.practice.games).length"),10);
 const dashboard=load('parent.html',saved);
 dashboard.document.querySelector('#code').value='TEST-ABCD';
 dashboard.document.querySelector('#cf').onsubmit({preventDefault(){}});
 await new Promise(r=>setTimeout(r,20));
 assert.equal(dashboard.document.querySelector('#levels').textContent,'88');
 assert.equal(dashboard.document.querySelector('#totalLevels').textContent,'88');
 assert(dashboard.document.querySelector('#gameReport').textContent.includes('10 / 10'));
 assert(/Travel stamps3 \/ 13/.test(dashboard.document.querySelector('#gameReport').textContent));
 assert(/English Detective⭐⭐⭐ · level 1 \/ 10/.test(dashboard.document.querySelector('#gameReport').textContent));
 game.close();reload.close();dashboard.close();
 console.log("Passed all 20 new levels, 10 puzzle modes, replay, reload and dashboard.");

 }
 console.log('Practice, speech, legacy saves, films and reports passed.');
})().catch(e=>{console.error(e);process.exit(1)});

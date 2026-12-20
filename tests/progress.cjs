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
 assert.equal(e('LEVELS.length'),60);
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
 assert.equal(q('#levels').textContent,'20');assert.equal(p.document.querySelectorAll('#levelList details').length,15);
 q('[data-period="28"]').click();assert.equal(q('[data-period="28"]').getAttribute('aria-pressed'),'true');
 if(state.practice)assert(q('#skills').textContent.includes('Conversation'));
 p.close();
 }
 // A later review counts once per word, regardless of immediate retries.
 e('startSmart(); const sample={type:"pick",k:0,w:["tea","???","?"]};S.practice.recall["w:tea"]=[dayNum()-1,1];logAnswer(sample,false);logAnswer({...sample,k:"0r"},true);logAnswer(sample,true)');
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
 console.log('Practice, speech, legacy saves, films and reports passed.');
})().catch(e=>{console.error(e);process.exit(1)});

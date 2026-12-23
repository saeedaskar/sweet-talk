// Salon chapter + phone training. Usage: node tests/phone.cjs [path-to-real-save.json]
// Needs jsdom on NODE_PATH. A real save is only read; nothing is sent anywhere.
const fs=require('fs'),path=require('path'),{JSDOM,VirtualConsole}=require('jsdom'),assert=require('node:assert/strict');
const saveFile=process.argv[2]&&path.resolve(process.argv[2]);
process.chdir(path.join(__dirname,'..'));
const AR=/[\u0600-\u06ff]/;
function load(file,state,mic){
  const html=fs.readFileSync(file,'utf8').replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+fs.readFileSync(f,'utf8')+'<\/script>');
  const vc=new VirtualConsole();vc.on('jsdomError',err=>{console.error('JSDOM ERROR',err.message,err.detail?.stack);process.exitCode=1});
  const {window:w}=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/',virtualConsole:vc,beforeParse(w){
    if(mic)w.SpeechRecognition=class{start(){w.mic=this}stop(){}};
    w.scrollTo=()=>{};w.HTMLMediaElement.prototype.pause=()=>{};
    w.HTMLMediaElement.prototype.play=function(){(w.played??=[]).push(this.src);w.Promise.resolve().then(()=>this.onended&&this.onended());return Promise.resolve();};
    w.SpeechSynthesisUtterance=function(t){this.text=t};
    w.speechSynthesis={getVoices:()=>[],cancel(){},speak(u){(w.spoken??=[]).push(u.text);w.setTimeout(()=>u.onend&&u.onend(),0);}};
    w.IntersectionObserver=class{observe(){}disconnect(){}};
    w.fetch=async url=>({ok:true,status:200,json:async()=>String(url).includes('sync')?{at:Date.now(),state}:{messages:state?.msgs||[]}});
    w.localStorage.setItem('sweettalk_v1',JSON.stringify(state));}});
  return w;
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,what){for(let i=0;i<600;i++){if(fn())return;await wait(10);}throw new Error('timed out: '+what);}
const tools=w=>({e:x=>w.eval(x),$:x=>w.document.querySelector(x),$$:x=>[...w.document.querySelectorAll(x)]});

async function playCall(w,id,step,how){
  const {e,$,$$}=tools(w);
  e(`startPhoneCall(${JSON.stringify(id)},${step},true)`); // surprise = straight to ringing
  $('#phoneYes').click();
  const n=e('PC.turns.length');
  for(let i=0;i<n;i++){
    await until(()=>e(`PC&&PC.i===${i}&&!PC.busy&&!PC.talking`),id+' step '+step+' turn '+i);
    if(how.rescue&&i===0&&$('[data-rescue="slow"]')){$('[data-rescue="slow"]').click();await until(()=>e('!PC.busy&&!PC.talking'),'rescue');}
    if(e('!!PC.turns[PC.i].key'))$('[data-key="'+e('PC.turns[PC.i].key')+'"]').click();
    else{if(!$('[data-reply]'))$('#phoneStuck').click();$$('[data-reply]')[i%2].click();}
  }
  await until(()=>$('[data-o]'),id+' check question');
  const right=e('phoneScript(PC.call,PC.step).check.answer');
  const b=$$('[data-o]').find(b=>b.textContent.toLowerCase().includes(right.toLowerCase()));
  assert(b,id+': answer offered');b.click();assert(b.classList.contains('ok'),id+' check');
  $('#nextBtn').click();$('[data-feel="'+(how.feel||3)+'"]').click();
  assert.equal(e(`S.phone.calls[${JSON.stringify(id)}]`),step);
  assert($$('.phoneLog .bubble').length>=n,'transcript');
  $('#phoneList').click();assert(e('PC===null&&L===null'));e('closeModal()');
}
(async()=>{
  const w=load('index.html',{welcomed:true}),{e,$,$$}=tools(w);
  // Salon
  const lv=JSON.parse(e('JSON.stringify(LEVELS.filter(l=>l.w.id==="salon").map(l=>({id:l.id,n:l.n,words:l.words,sentences:l.sentences})))'));
  assert.equal(lv.length,8);assert.equal(lv[0].n,37,'salon follows Italy');
  const other=new Set(JSON.parse(e('JSON.stringify(LEVELS.filter(l=>l.w.id!=="salon").flatMap(l=>(l.words||[]).map(x=>x[0])))')));
  for(const l of lv){
    assert.equal(new Set(l.words.map(x=>x[2])).size,l.words.length,l.id+' distinct pictures');
    for(const x of l.words){assert(!other.has(x[0]),x[0]+' is already taught');assert(AR.test(x[1]));}
    for(const s of l.sentences){assert.equal(new Set(s.opts).size,3);assert(e(`toks(${JSON.stringify(s.en)})`).includes(s.gap),s.en);assert(AR.test(s.ar));}
  }
  assert(e('unlocked(36)')&&!e('unlocked(37)'),'first salon level is open, second waits');
  assert.equal(e('currentIdx()'),0,'Continue still follows her own path');
  // Matching: broken English must be understood; help requests must be recognised.
  const M=(turn,said)=>e(`phoneMatch(phoneScript(PHONE_CALLS.find(c=>c.id===${JSON.stringify(turn[0])}),1).turns[${turn[1]}],${JSON.stringify([].concat(said))})`);
  for(const [t,s,want] of [
    [['salonBook',0],'I want appointment for hair','ok'],[['salonBook',1],'saturday','ok'],[['salonBook',2],'11','ok'],[['salonBook',3],'enos','ok'],
    [['salonBook',0],'sorry can you say that again please','repeat'],[['salonBook',2],'can you speak slowly please','slow'],[['salonBook',4],'what does that mean','mean'],
    [['salonBook',1],'one moment please','wait'],[['salonBook',0],'the weather is nice','miss'],[['salonBook',0],'','silent'],
    [['dentist',1],'yes I can come','ok'],[['dentist',1],"sorry I can't",'alt'],[['wrong',0],'sorry','ok'],[['wrong',0],'no wrong number','ok'],
    [['driver',1],'right','ok'],[['doctor',1],'my head pain need doctor','ok'],[['internet',0],'internet not working','ok'],[['internet',3],'no it is red','alt'],
    [['scam',1],'okay 4111 1111','trap'],[['scam',1],'no','ok'],[['scam',2],'no okay goodbye','ok'],[['pharmacy',1],'thanks','ok'],[['son',2],'okay habibi','ok']
  ])assert.equal(M(t,s),want,t+' "'+s+'"');
  // Data: every suggested reply is understood; three different versions; Arabic everywhere.
  const bad=JSON.parse(e(`JSON.stringify(PHONE_CALLS.flatMap(c=>[1,2,3].flatMap(s=>{const x=phoneScript(c,s),out=[];
    if(new Set(x.check.options).size!==3)out.push(c.id+' options');
    if(/\\{\\w+\\}/.test(JSON.stringify(x)))out.push(c.id+' unfilled slot');
    x.turns.forEach((t,i)=>{if(!t.key&&(!t.r||t.r.length!==2))out.push(c.id+i+' replies');
      if(t.say&&!/[\\u0600-\\u06ff]/.test(t.ar))out.push(c.id+i+' ar');if(!!t.easy!==!!t.easyAr)out.push(c.id+i+' easyAr');
      (t.r||[]).forEach(r=>{const m=phoneMatch(t,[r[0]]);if(m!=='ok')out.push(c.id+i+' "'+r[0]+'" -> '+m);if(!/[\\u0600-\\u06ff]/.test(r[1]))out.push(r[0]+' ar')});});
    const said=x.turns.map(t=>t.say||'').join(' ')+(x.bye?x.bye[0]:'');if(!said.includes(x.check.answer)&&!c.robot)out.push(c.id+' answer never said');
    if(c.robot&&!said.includes(x.check.answer))out.push(c.id+' answer never said');
    return out;})))`));
  assert.deepEqual(bad,[]);
  // Play all 36 versions side by side.
  const ids=JSON.parse(e('JSON.stringify(PHONE_CALLS.map(c=>c.id))'));
  await Promise.all(ids.map(async id=>{const g=load('index.html',{welcomed:true});for(const s of [1,2,3])await playCall(g,id,s,{rescue:s===2,feel:s+1});
    assert.equal(g.eval('S.phone.feel.length'),3);g.close();}));
  console.log('played',ids.length*3,'calls');
  // Hub, outgoing ring, decline, scam hang-up, wrong key, spoken answers.
  $('#phoneTrain').click();assert.equal($$('#modal [data-call]:not([disabled])').length,1);assert(!$('#phoneSurprise'));
  $('#phoneCard').click();assert.equal($$('.phoneCardList b').length,10);$('#phoneBack').click();
  $('[data-real="hours"]').click();$('#phoneDid').click();assert(e('S.phone.real.hours'));assert($('.phoneMission.done'));
  $('[data-call="son"]').click();assert.equal($$('#modal [data-step]:not([disabled])').length,1);$('[data-step="1"]').click();
  assert($('#phoneGo'));$('#phoneGo').click();$('#phoneNo').click();assert(e('PC===null&&L===null'));assert(!e('S.phone.calls.son'),'declining costs nothing');
  e('startPhoneCall("scam",1,true)');$('#phoneYes').click();$('#phoneHang').click();assert($('[data-o]'),'hanging up on a scam wins');e('phoneEnd()');
  e('startPhoneCall("menu",3)');$('#phoneGo').click();await until(()=>e('PC.phase==="talk"&&!PC.talking'),'outgoing pickup');
  $('[data-key="9"]').click();assert.equal(e('PC.i'),0);$('[data-key="1"]').click();await until(()=>e('PC.i===1'),'key accepted');e('phoneEnd()');
  e('startPhoneKit(0)');assert.equal(e('L.steps.length'),13);e('L.i=L.steps.length-1;next()');assert.equal(e('S.phone.kit[0]'),1);e('closeLesson()');
  const m=load('index.html',{welcomed:true},true),t=tools(m);
  m.eval('startPhoneCall("pharmacy",3,true)');t.$('#phoneYes').click();await until(()=>m.eval('!PC.talking'),'mic turn');
  assert(!t.$('[data-reply]')&&t.$('#phoneMic'),'step 3 hides the answers');
  const speak=async text=>{t.$('#phoneMic').click();const r=[{transcript:text}];r.isFinal=true;m.mic.onresult({results:[r]});await until(()=>m.eval('!PC.talking&&!PC.busy'),'after '+text);};
  await speak('could you repeat that');assert.equal(m.eval('PC.i'),0);assert.equal(m.eval('PC.rescues'),1);
  await speak('banana');await speak('banana');assert(t.$('[data-reply]'),'answers appear after two misses');
  await speak('yes Enas');await until(()=>m.eval('PC.i===1'),'spoken answer accepted');m.eval('phoneEnd()');m.close();
  // Saves: an existing save keeps every field it had.
  if(saveFile){
    const real=JSON.parse(fs.readFileSync(saveFile)).state,before=JSON.stringify(real);
    const r=load('index.html',real),after=JSON.parse(r.localStorage.getItem('sweettalk_v1'));
    for(const k of Object.keys(real))if(k!=='goal')assert.deepEqual(after[k],real[k],'changed on load: '+k);
    const cur=r.eval('LEVELS[currentIdx()].id');
    await playCall(r,'son',1,{});
    const end=JSON.parse(r.localStorage.getItem('sweettalk_v1'));
    for(const k of ['stars','words','rwords','srs','bonus','stickers','boxes','badges','family','msgs','saved','likes','seen','watched','sung','ck','since'])assert.deepEqual(end[k],real[k],'changed by a call: '+k);
    assert(end.candies>real.candies);
    for(const d of Object.keys(real.days))assert(end.days[d].sec>=real.days[d].sec);
    assert.equal(r.eval('LEVELS[currentIdx()].id'),cur);
    assert.equal(before,JSON.stringify(real));
    const p=load('parent.html',end);p.document.querySelector('#code').value='TEST-ABCD';p.document.querySelector('#cf').onsubmit({preventDefault(){}});await wait(40);
    assert(/Your son calls⭐/.test(p.document.querySelector('#phoneReport').textContent));
    assert.equal(p.document.querySelector('#levels').textContent,String(Object.keys(real.stars).length));
    console.log('real save intact:',Object.keys(end.stars).length,'levels,',Object.keys(end.words).length,'words, next level',cur);
    r.close();p.close();
  }
  console.log('phone + salon checks passed');process.exit(process.exitCode||0);
})().catch(err=>{console.error(err);process.exit(1)});

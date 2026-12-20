const fs=require('fs'),{JSDOM,VirtualConsole}=require('jsdom'),assert=require('node:assert/strict');
process.chdir(process.argv[2]||".");
function load(state){
 const html=fs.readFileSync('index.html','utf8').replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+fs.readFileSync(f,'utf8')+'<\/script>');
 const vc=new VirtualConsole();vc.on('jsdomError',err=>{console.error('JSDOM ERROR',err.message);process.exitCode=1});
 const played=[];
 const {window:w}=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"http://localhost/",virtualConsole:vc,beforeParse(w){
  w.scrollTo=()=>{};w.HTMLMediaElement.prototype.pause=()=>{};w.HTMLMediaElement.prototype.play=function(){played.push(this.src);return Promise.resolve()};
  w.IntersectionObserver=class{observe(){}disconnect(){}};w.fetch=async()=>({ok:true,status:200,json:async()=>({messages:[]})});
  w.localStorage.setItem('sweettalk_v1',JSON.stringify(state));}});
 w.played=played;return w;
}
const w=load({welcomed:true}),e=x=>w.eval(x),$=x=>w.document.querySelector(x),$$=x=>[...w.document.querySelectorAll(x)];
assert($('#continueBtn'),'continue button on home');assert(!$('#dailyWords'),'no review before 3 words');
assert.equal($$('.mapPart[open]').length,1,'current world open');
$('#continueBtn').click();assert(e('L&&L.idx===0'),'continue starts level 1');
const st=JSON.parse(e('JSON.stringify(L.steps.map(s=>[s.type,s.w?.[0]||s.s?.en]))'));
const seen=new Set();for(const [t,x] of st){if(t==='learn'||t==='learnS')seen.add(x);else if(t!=='tip')assert(seen.has(x),'quiz before learn: '+t+' '+x);}
assert.equal(st.filter(s=>s[0]==='learn').length,e('LEVELS[0].words.length'));
console.log('level 1 steps:',st.length,st.map(s=>s[0]).join(','));
// Wrong -> Try again
e('L.i=L.steps.findIndex(s=>s.type==="pick");renderStep()');
const len0=e('L.steps.length'),i0=e('L.i');
$$('#lbody .opt').find(b=>b.textContent!==e('L.steps[L.i].w[0]')).click();
assert($('#retryNow')&&$('#nextBtn'),'retry + later shown');assert(/Answer/.test($('.fba').textContent));
assert($('.coachTip').textContent.length>5,'Arabic coaching tip');
$('#retryNow').click();
assert.equal(e('L.i'),i0+1);assert.equal(e('L.steps.length'),len0+1);assert(e('String(L.steps[L.i].k).endsWith("r")'));
assert.equal(e('L.steps.filter(s=>String(s.k).endsWith("r")).length'),1,'no duplicate retry');
$$('#lbody .opt').find(b=>b.textContent===e('L.steps[L.i].w[0]')).click();
assert(/this time/.test($('.fbt').textContent),'improvement praise');assert(!$('#retryNow'));
// Later
e('L.i=L.steps.findIndex(s=>s.type==="listen");renderStep()');
const len1=e('L.steps.length');
$$('#lbody .opt').find(b=>e('L.steps[L.i].w[1]')!==b.querySelector('.oa').textContent).click();
$('#nextBtn').click();assert.equal(e('L.steps.length'),len1+1);assert(e('String(L.steps.at(-1).k).endsWith("r")'),'Later queues at end');
e('L.i=L.steps.length-1;next()');
assert(/words in all/.test($('#lesson').textContent),'new words announced first time');
e('closeLesson()');
// Replay
e('startLevel(0)');const rp=JSON.parse(e('JSON.stringify(L.steps.map(s=>s.type))'));
assert(!rp.includes('learn')&&!rp.includes('learnS'),'replay skips intros');assert(rp.length<st.length,'replay shorter');
console.log('replay steps:',rp.length,rp.join(','));
e('L.i=L.steps.length-1;next()');assert(!/words in all/.test($('#lesson').textContent),'replay does not claim new words');
e('closeLesson()');
assert($('#dailyWords'),'review offered');$('#dailyWords').click();assert(e('L.kind==="smart"'));e('closeLesson()');
// Acted dialogue
const clips=JSON.parse(e('JSON.stringify([...dialogueClips])'));
for(const [,f] of clips)assert(fs.existsSync(f),'missing '+f);
w.played.length=0;e(`say(${JSON.stringify(clips[3][0])})`);assert(w.played.some(s=>s.endsWith(clips[3][1])),'acted clip used');
const src=fs.readdirSync('data').filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync('data/'+f,'utf8')).join('')+fs.readFileSync('index.html','utf8');
const unused=clips.filter(([t])=>!src.includes(t)&&!src.includes(JSON.stringify(t).slice(1,-1)));
console.log('clips',clips.length,'not literally in source:',unused.length,JSON.stringify(unused.slice(0,6).map(x=>x[0])));
const w2=load({welcomed:true,stars:Object.fromEntries(e('LEVELS.map(l=>l.id)').map(id=>[id,3]))});
assert(/All levels complete/.test(w2.document.querySelector('.nowCard').textContent));
console.log('polish checks passed');
{const used=new Set(e("JSON.stringify(LEVELS.flatMap(l=>(l.sentences||[]).map(s=>s.en)))")&&JSON.parse(e("JSON.stringify(LEVELS.flatMap(l=>(l.sentences||[]).map(s=>s.en)))")));const src2=src+fs.readFileSync("data/puzzles.js","utf8");const miss=clips.filter(([t])=>!used.has(t)&&!src2.includes(t)&&!src2.includes(JSON.stringify(t).slice(1,-1)));console.log("runtime-unmatched",miss.length,JSON.stringify(miss.map(x=>x[0])));}
console.log("END");process.exit(process.exitCode||0);

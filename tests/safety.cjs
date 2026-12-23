// Start over, undo, restore and first-screen recovery. Usage: node tests/safety.cjs [saved-progress.json]
const fs=require('fs'),path=require('path'),{JSDOM,VirtualConsole}=require('jsdom'),assert=require('node:assert/strict');
const file=process.argv[2]&&path.resolve(process.argv[2]);process.chdir(path.join(__dirname,'..'));
const real=file?JSON.parse(fs.readFileSync(file)).state:{welcomed:true,family:'TESTABCD',stars:{'home-1':3,'home-2':2},words:{hello:1,tea:1},candies:50};
function load(store,cloud){
  const html=fs.readFileSync('index.html','utf8').replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+fs.readFileSync(f,'utf8')+'<\/script>');
  const vc=new VirtualConsole();vc.on('jsdomError',e=>{console.error(e.message,e.detail?.stack);process.exitCode=1});
  return new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'http://localhost/',virtualConsole:vc,beforeParse(w){
    w.scrollTo=()=>{};w.HTMLMediaElement.prototype.pause=()=>{};w.HTMLMediaElement.prototype.play=()=>Promise.resolve();
    w.IntersectionObserver=class{observe(){}disconnect(){}};
    w.fetch=async url=>String(url).includes('/api/sync?')?cloud():{ok:true,status:200,json:async()=>({messages:real.msgs||[]})};
    for(const [k,v] of Object.entries(store))w.localStorage.setItem(k,v);}}).window;
}
const KEY='sweettalk_v1',tick=()=>new Promise(r=>setTimeout(r,30)),plain=x=>JSON.parse(JSON.stringify(x));
const found=()=>({ok:true,status:200,json:async()=>({state:plain(real),at:1})}),missing=()=>({ok:false,status:404}),down=()=>{throw new Error('offline')};
const same=(a,why)=>{for(const k of Object.keys(real))if(k!=='goal')assert.deepEqual(a[k],real[k],why+': '+k);};
(async()=>{
  let w=load({[KEY]:JSON.stringify(real)},found),$=s=>w.document.querySelector(s);const saved=()=>JSON.parse(w.localStorage.getItem(KEY));
  same(saved(),'load');assert(!$('#undoReset'),'no undo offered normally');
  const reset=()=>{w.eval('go("me")');$('#resetBtn').click();$('#rYes').click();};
  reset();assert.equal(Object.keys(saved().stars).length,0);assert.equal(saved().family,real.family,'family code survives');
  reset();assert($('#undoReset'),'undo survives a second start over and is on home');
  const kept=Object.fromEntries([KEY,'sweettalk_undo'].map(k=>[k,w.localStorage.getItem(k)]));await tick();w.close();
  w=load(kept,found);$('#undoReset').click();same(saved(),'undo after reopening');assert(!$('#undoReset'));
  w.eval('Storage.prototype.setItem=function(){throw new Error("full")}');w.eval('go("me")');$('#resetBtn').click();$('#rYes').click();
  assert.equal(w.eval('Object.keys(S.stars).length'),Object.keys(real.stars).length,'no copy, no reset');await tick();w.close();
  // Wiped phone
  for(const [cloud,text] of [[missing,/not found/],[down,/No internet/],[()=>({ok:false,status:500}),/No internet/]]){
    w=load({},cloud);$('#wBack').click();$('#rcode').value=real.family;$('#rgo').click();await tick();assert(text.test($('#rmsg').textContent));
    $('#rno').click();assert($('#wGo'),'cancel returns to welcome');await tick();w.close();}
  w=load({},found);$('#wBack').click();$('#rcode').value=real.family;$('#rgo').click();await tick();same(saved(),'restore from first screen');assert($('#modal').classList.contains('hidden'));await tick();w.close();
  // Unreadable save is set aside
  w=load({[KEY]:'{broken'},found);assert.equal(w.localStorage.getItem(KEY+'_unreadable'),'{broken');await tick();w.close();
  console.log('safety checks passed');process.exit(process.exitCode||0);
})().catch(e=>{console.error(e);process.exit(1)});

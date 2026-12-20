// Validates and plays every puzzle level. Usage: node tests/puzzles.cjs [puzzleId ...]
// Needs jsdom on NODE_PATH. Exits non-zero on the first failure.
const fs=require('fs'),path=require('path'),{JSDOM,VirtualConsole}=require('jsdom'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const AR=/[\u0600-\u06ff]/;
function load(state){
  const html=fs.readFileSync('index.html','utf8').replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>fs.existsSync(f)?'<script>'+fs.readFileSync(f,'utf8')+'<\/script>':'');
  const vc=new VirtualConsole();vc.on('jsdomError',err=>{console.error('JSDOM ERROR',err.message);process.exitCode=1});
  const {window:w}=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,url:"http://localhost/",virtualConsole:vc,beforeParse(w){
    w.scrollTo=()=>{};w.HTMLMediaElement.prototype.pause=()=>{};w.HTMLMediaElement.prototype.play=()=>Promise.resolve();
    w.IntersectionObserver=class{observe(){}disconnect(){}};w.fetch=async()=>({ok:true,status:200,json:async()=>({messages:[]})});
    w.localStorage.setItem('sweettalk_v1',JSON.stringify(state));}});
  return w;
}
const w=load({welcomed:true}),e=x=>w.eval(x),$=x=>w.document.querySelector(x),$$=x=>[...w.document.querySelectorAll(x)];
const ids=process.argv.slice(2).length?process.argv.slice(2):e('JSON.stringify(puzzleBook.map(r=>r[0]))')&&JSON.parse(e('JSON.stringify(puzzleBook.map(r=>r[0]))'));
const words=(s)=>s.trim().split(/\s+/).length;
const isStr=(x,where)=>assert(typeof x==='string'&&x.trim().length>0,where+' must be a non-empty string');
const isAr=(x,where)=>{isStr(x,where);assert(AR.test(x),where+' must contain Arabic');};
const tokens=s=>s.split(' ').map(t=>t.replace(/[.,!?]/g,''));

function checkChoice(r,where){
  isStr(r.cue,where+'.cue');isAr(r.ar,where+'.ar');isStr(r.answer,where+'.answer');
  assert(Array.isArray(r.wrong)&&r.wrong.length===2,where+'.wrong must have exactly 2 options');
  r.wrong.forEach((x,i)=>isStr(x,where+'.wrong['+i+']'));
  assert.equal(new Set([r.answer,...r.wrong].map(x=>x.toLowerCase())).size,3,where+': answer and wrong options must all differ');
  if(r.meaning!==undefined)isAr(r.meaning,where+'.meaning');
}
function validate(id,levels){
  assert(Array.isArray(levels),id+': PUZZLE_LEVELS.'+id+' missing');
  assert.equal(levels.length,10,id+': needs exactly 10 levels');
  const seenTitles=new Set();
  levels.forEach((lv,li)=>{
    const W=id+' level '+(li+1);
    isStr(lv.title,W+'.title');isAr(lv.ar,W+'.ar');assert(!seenTitles.has(lv.title),W+': duplicate title');seenTitles.add(lv.title);
    assert(lv.title.length<=30,W+'.title too long for the tile (<=30 chars)');
    if(lv.intro!==undefined){isStr(lv.intro,W+'.intro');isAr(lv.introAr,W+'.introAr');}
    if(lv.outro!==undefined){isStr(lv.outro,W+'.outro');isAr(lv.outroAr,W+'.outroAr');}
    if(id==='rescue'){
      assert(Array.isArray(lv.words)&&lv.words.length===4,W+': rescue levels need exactly 4 words');
      assert.equal(new Set(lv.words.map(x=>x.w)).size,4,W+': duplicate word');
      lv.words.forEach((x,i)=>{
        const R=W+'.words['+i+']';
        assert(e('!!ALLWORDS['+JSON.stringify(x.w)+']'),R+': "'+x.w+'" is not a word in the app (ALLWORDS)');
        assert(/^[a-z ]+$/i.test(x.w),R+': only letters and spaces (it gets spelled with letter tiles)');
        isStr(x.gap,R+'.gap');assert.equal(x.gap.split('___').length,2,R+'.gap needs exactly one ___');isAr(x.gapAr,R+'.gapAr');
        assert(!x.gap.toLowerCase().includes(x.w.toLowerCase()),R+'.gap must not contain the answer');
      });
      return;
    }
    assert(Array.isArray(lv.rounds),W+': rounds missing');
    const [min,max]={detective:[4,6],drive:[2,4],recipe:[2,4]}[id]||[3,5];
    assert(lv.rounds.length>=min&&lv.rounds.length<=max,W+': needs '+min+'-'+max+' rounds, has '+lv.rounds.length);
    if(id==='call')isStr(lv.caller,W+'.caller');
    if(id==='chat')isStr(lv.chat,W+'.chat');
    if(id==='passport'){isStr(lv.city,W+'.city');isAr(lv.cityAr,W+'.cityAr');}
    if(id==='drive'){
      const cols=lv.cols||4,rows=lv.rows||3;
      assert(cols>=3&&cols<=5&&rows>=3&&rows<=5,W+': grid must be 3-5 columns and 3-5 rows');
      for(const k of Object.keys(lv.places||{})){assert(+k>=0&&+k<cols*rows,W+': place cell '+k+' outside grid');isStr(lv.places[k],W+'.places['+k+']');}
      (lv.blocked||[]).forEach(c=>assert(c>=0&&c<cols*rows&&!(lv.places||{})[c],W+': bad blocked cell '+c));
      let pos=null;
      lv.rounds.forEach((r,ri)=>{
        const R=W+' round '+(ri+1);isStr(r.cue,R+'.cue');isAr(r.ar,R+'.ar');isStr(r.moves,R+'.moves');
        pos=r.start??pos;assert(Number.isInteger(pos)&&pos>=0&&pos<cols*rows,R+': start missing or outside grid (round 1 needs start)');
        assert(!(lv.blocked||[]).includes(pos),R+': starts on a blocked cell');
        for(const m of r.moves.trim().split(/\s+/)){
          assert(/^[NSEW][1-9]$/.test(m),R+': bad move "'+m+'" (use N2, E1, ...)');
          for(let i=0;i<+m[1];i++){
            const x=pos%cols,y=Math.floor(pos/cols);
            const [nx,ny]={N:[x,y-1],S:[x,y+1],E:[x+1,y],W:[x-1,y]}[m[0]];
            assert(nx>=0&&nx<cols&&ny>=0&&ny<rows,R+': route leaves the map at move '+m);
            pos=ny*cols+nx;assert(!(lv.blocked||[]).includes(pos),R+': route drives through a blocked cell '+pos);
          }
        }
        if(r.to!==undefined)assert.equal(pos,r.to,R+': route ends at '+pos+' but "to" says '+r.to);
        assert(r.to===undefined||(lv.places||{})[r.to],R+': "to" should be a place cell');
      });
      return;
    }
    lv.rounds.forEach((r,ri)=>{
      const R=W+' round '+(ri+1);
      if(r.items){
        isStr(r.cue,R+'.cue');isAr(r.ar,R+'.ar');assert(Number.isFinite(r.budget),R+'.budget');
        assert(r.items.length>=4&&r.items.length<=8,R+': 4-8 items');
        assert.equal(new Set(r.items.map(x=>x[0])).size,r.items.length,R+': duplicate item names');
        r.items.forEach(([n,p],i)=>{isStr(n,R+'.items['+i+']');assert(Number.isFinite(p)&&p>0,R+': price must be a positive number')});
        const sols=Array.isArray(r.solution[0])?r.solution:[r.solution];
        sols.forEach(sol=>{assert(sol.length&&sol.every(i=>r.items[i]),R+': bad solution index');
          const sum=sol.reduce((a,i)=>a+r.items[i][1],0);assert(sum<=r.budget,R+': solution costs '+sum+' > budget '+r.budget);});
      }else if(r.order){
        isStr(r.cue,R+'.cue');isAr(r.ar,R+'.ar');assert(r.order.length>=4&&r.order.length<=7,R+': 4-7 steps');
        assert.equal(new Set(r.order).size,r.order.length,R+': duplicate steps');r.order.forEach(x=>isStr(x,R+'.order'));
      }else if(r.bad!==undefined){
        isStr(r.cue,R+'.cue');isAr(r.ar,R+'.ar');isStr(r.good,R+'.good');
        assert.equal(tokens(r.cue).filter(t=>t===r.bad).length,1,R+': "'+r.bad+'" must appear exactly once as a whole word in "'+r.cue+'"');
        assert(Array.isArray(r.wrong)&&r.wrong.length===2,R+'.wrong needs 2 options');
        assert.equal(new Set([r.good,...r.wrong]).size,3,R+': options must differ');
        assert(!r.wrong.includes(r.good)&&r.good!==r.bad,R+': good must differ from bad and wrong');
      }else{
        checkChoice(r,R);
        if(id==='finishLine')assert(words(r.answer)<=5,R+': spoken ending should be at most 5 words');
        if(id==='detective'&&r.clue!==undefined)isStr(r.clue,R+'.clue');
        if(id==='detective'&&r.note!==undefined)isStr(r.note,R+'.note');
        if(id==='passport')isStr(r.place,R+'.place');
      }
      if(['detective','call','chat','passport','finishLine'].includes(id))assert(!r.items&&!r.order&&r.bad===undefined,R+': '+id+' rounds are choice rounds');
      if(id==='fix')assert(r.bad!==undefined,R+': fix rounds need bad/good');
      if(id==='basket')assert(r.items||r.wrong,R+': basket rounds need items (or a choice round)');
      if(id==='recipe')assert(r.order||r.wrong,R+': recipe rounds need order (or a choice round)');
    });
  });
}
const click=(sel,text)=>{const el=$$(sel).find(b=>text===undefined||b.textContent===text);assert(el,'no '+sel+' '+(text||''));assert(!el.disabled,'disabled '+sel+' '+(text||''));el.click();};
function play(id,n){
  e('playPuzzle('+JSON.stringify(id)+','+n+')');
  let guard=0;
  while(e('!!L&&L.i<L.steps.length&&!!L.steps[L.i]')&&e('document.querySelector("#lesson .lbody#lbody")!==null')){
    assert(++guard<60,id+' '+n+': too many steps');
    const st=JSON.parse(e('JSON.stringify(L.steps[L.i])'));
    assert(!/undefined|null|NaN/.test($('#lbody').textContent),id+' level '+n+' step '+L_i()+': shows undefined/null: '+$('#lbody').textContent.slice(0,200));
    if(st.type==='speak'){click('#saidIt');}
    else if(st.items){for(const i of st.solution)click('.marketGrid button',st.items[i][0]+' · $'+st.items[i][1]);click('.lfoot button');}
    else if(st.path){for(const p of st.path){const c=$$('.roadGrid button')[p];assert(c&&!c.disabled,id+' '+n+': cell '+p+' not tappable');c.click();}click('.lfoot button');}
    else if(st.order){for(const v of st.order)click('.gameChoices button',v);click('.lfoot button');}
    else if(st.bad!==undefined){click('.mistakeLine button',st.cue.split(' ').find(t=>t.replace(/[.,!?]/g,'')===st.bad).replace(/[.,!?]/g,''));click('.gameChoices button',st.good);}
    else if(st.game==='finishLine'){click('#lbody button','Show choices · أظهري الاختيارات');click('.gameChoices button',st.answer);}
    else if(st.game==='rescue'&&st.stage===2){for(const ch of st.answer.replaceAll(' ',''))click('.letterTray button:not(:disabled)',ch);click('.lfoot button');}
    else click('.gameChoices button',st.answer);
    if(st.type!=='speak')assert($('.fb.good'),id+' level '+n+': answer not accepted: '+(st.answer||'').slice(0,80));
    click('#nextBtn');
  }
  const stars=e('S.practice.puzzles['+JSON.stringify(id)+']['+n+']');
  assert.equal(stars,3,id+' level '+n+' did not finish with 3 stars');
  e('closeLesson()');
}
function L_i(){return e('L?L.i:-1');}
for(const id of ids){
  const levels=JSON.parse(e('JSON.stringify(PUZZLE_LEVELS['+JSON.stringify(id)+']||null)'));
  validate(id,levels);
  for(let n=0;n<=10;n++){if(n>0)assert(e('puzzleUnlocked('+JSON.stringify(id)+','+n+')'),id+' level '+n+' should unlock after '+(n-1));play(id,n);}
  // Level picker renders all tiles
  e('puzzleLevelMenu('+JSON.stringify(id)+')');assert.equal($$('.lvTile').length,11,id+': picker tiles');e('closeModal()');
  const steps=levels.map((_,i)=>JSON.parse(e('JSON.stringify(puzzleRounds('+JSON.stringify(id)+','+(i+1)+').length)')));
  console.log('✓',id,'10 levels valid and playable · rounds per level:',steps.join(','));
}
// Opening a level picker must not rebind the journey map's level nodes.
e('closeModal();render();puzzleLevelMenu("detective");closeModal()');
const node=$('.node[data-lv="0"]');if(node){node.click();assert(e('!L||L.kind!=="puzzle"'),'map node started a puzzle');e('if(L)closeLesson()');}
console.log('✓ map nodes unaffected by the puzzle picker');
process.exit(process.exitCode||0);

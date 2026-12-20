const films = [
  {title:"A Family Secret",ar:"سر عائلي",line:2,cue:"What does his mom believe? Answer as Ruby.",help:"شنو عبال أم ماكس؟ جاوبي مثل روبي.",other:"She thinks I ordered it."},
  {title:"The Scarf",ar:"الشال",line:6,cue:"How does Ruby ask him to stay?",help:"شلون تطلب روبي من ماكس يبقى؟",other:"I don't want to go."},
  {title:"Check Outside",ar:"شوفي برّه",line:5,cue:"How does Max ask Ruby to look outside?",help:"شلون يطلب منها تشوف برّه؟",other:"Can I check outside?"}
];
let filmIndex=0;
function showFilm(){
  const root=$("#feed"),i=filmIndex,film=films[i],lines=filmLines[i];
  root.querySelector("video")?.pause();
  root.innerHTML=`<div class="filmBox">
    <div class="filmList">${films.map((f,n)=>`<button data-film="${n}" aria-pressed="${i===n}">${S.seen["film-"+n]?"✓ ":""}${f.title}<small dir="rtl">${f.ar}</small></button>`).join("")}</div>
    <div class="filmStage"><video controls playsinline preload="metadata" poster="reels/stories/${i}.jpg" src="reels/stories/${i}.mp4"></video>
      <div class="translation" dir="rtl" lang="ar" hidden></div>
    </div>
    <div class="filmList tools"><button id="filmAr" aria-pressed="false">عربي</button><button id="filmSpeed">1×</button><button id="filmLine">↶ Line · الجملة</button><button id="filmQuiz">Practice · تمرين</button></div></div>`;
  const v=root.querySelector("video"),sub=root.querySelector(".translation");
  const current=()=>lines.findLastIndex(x=>x.start<=v.currentTime);
  let prev=0,elapsed=0;
  function update(){
    const at=current(),delta=v.currentTime-prev;
    sub.textContent=lines[at]?.ar||"";
    if(delta>0&&delta<1&&!v.seeking&&!document.hidden)elapsed+=delta/v.playbackRate;
    prev=v.currentTime;
    if(elapsed>=5)flush();
  }
  function flush(){if(elapsed){today().sec+=elapsed;elapsed=0;save();}}
  v.ontimeupdate=update;v.onpause=flush;
  v.onplay=()=>{prev=v.currentTime;};
  v.onerror=()=>{if(v.isConnected)toast("Video unavailable · جرّبي التمرين");};
  const quiz=()=>{
    v.pause();flush();
    const line=lines[film.line];
    const s={en:line.en,ar:line.ar,other:film.other,cue:film.cue,help:film.help,film:i};
    startPractice("film",film.title,film.ar,"🎬",[{type:"reply",s,k:0},{type:"speak",s,k:1}]);
  };
  v.onended=()=>{
    if(!v.isConnected||TAB!=="reels"||L)return;
    S.seen["film-"+i]=1;save();quiz();
  };
  $("#filmQuiz").onclick=quiz;
  root.querySelectorAll("[data-film]").forEach(b=>b.onclick=()=>{v.pause();flush();filmIndex=+b.dataset.film;showFilm();});
  $("#filmAr").onclick=e=>{sub.hidden=!sub.hidden;e.currentTarget.setAttribute("aria-pressed",!sub.hidden);update();};
  $("#filmSpeed").onclick=e=>{v.playbackRate=v.playbackRate===1?.8:1;e.currentTarget.textContent=v.playbackRate+"×";};
  $("#filmLine").onclick=()=>{v.currentTime=lines[Math.max(0,current())].start;v.play().catch(()=>{});};
}
document.addEventListener("visibilitychange",()=>{if(document.hidden)document.querySelector(".filmStage video")?.pause();});

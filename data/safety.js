// Keeps her progress recoverable: a local copy before anything replaces it, an undo for
// "Start over", restore by family code from the first screen, and persistent storage.
const UNDO_KEY="sweettalk_undo";
function progressSize(s){return Object.keys(s?.stars||{}).length+Object.keys(s?.words||{}).length;}
function undoCopy(){try{const s=JSON.parse(localStorage.getItem(UNDO_KEY));return progressSize(s)?s:null;}catch(e){return null;}}
// Returns true once a copy at least as large as the current progress is safely stored.
function keepUndoCopy(){
  const old=undoCopy();
  if(progressSize(S)<=progressSize(old))return true;
  try{const text=JSON.stringify(S);localStorage.setItem(UNDO_KEY,text);return localStorage.getItem(UNDO_KEY)===text;}catch(e){return false;}
}
function startOver(){
  if(!keepUndoCopy()){toast("Couldn't save a copy, so nothing was deleted · ما انمسح شي");return false;}
  const {family,msgs,msgSeen}=S; // same code, so the cloud still protects the bigger record
  S=Object.assign(defaults(),{family,msgs,msgSeen,welcomed:true});
  save();return true;
}
function undoStartOver(){
  const s=undoCopy();if(!s)return;
  S=Object.assign(defaults(),s,{goal:DAILY_GOAL});
  save();
  try{if(progressSize(JSON.parse(localStorage.getItem(KEY)))>=progressSize(s))localStorage.removeItem(UNDO_KEY);}catch(e){}
  toast("✅ Progress restored! · رجع تقدّمچ");go("home");
}
function undoBar(){
  const s=undoCopy();
  if(!s||progressSize(s)<=progressSize(S))return "";
  return `<button class="btn gold big" id="undoReset" style="margin:10px 14px;width:calc(100% - 28px)">${bi("↩️ Bring back my "+Object.keys(s.stars||{}).length+" levels","رجّعي تقدّمي القديم")}</button>`;
}
function bindUndo(){const b=$("#undoReset");if(b)b.onclick=undoStartOver;}
function restoreModal(back){
  modal(`<div class="mbig">🔄</div><h2>${bi("Restore my progress","استرجعي تقدمي")}</h2><p>Type your family code. Your son has it too.</p>${arDiv("اكتبي رمز العائلة. الرمز موجود عند ابنچ هم.")}<input id="rcode" maxlength="9" autocomplete="off" aria-label="Family code" style="font:inherit;font-size:26px;text-align:center;letter-spacing:3px;width:100%;padding:10px;border-radius:14px;border:2px solid #d6c3f5;margin-top:10px;text-transform:uppercase" placeholder="ABCD-1234"><div class="btns"><button class="btn mint big" id="rgo">${bi("Restore","استرجاع")}</button><button class="btn white" id="rno">${bi("Cancel","إلغاء")}</button></div><p id="rmsg" role="status"></p>`,()=>{
    $("#rno").onclick=back||closeModal;
    $("#rgo").onclick=()=>{
      const say=t=>{const m=$("#rmsg");if(m)m.textContent=t;};
      const c=$("#rcode").value.toUpperCase().replace(/[^A-Z0-9]/g,"");
      if(c.length!==8){say("The code has 8 letters and numbers · الرمز ٨ أحرف وأرقام");return;}
      say("…");
      fetch(API+"/api/sync?code="+c).then(r=>{if(r.ok)return r.json();if(r.status===404)return null;throw 0;}).then(d=>{
        if(!d||!d.state){say("Code not found · لم يتم العثور على الرمز");return;}
        keepUndoCopy();
        S=Object.assign(defaults(),d.state,{goal:DAILY_GOAL,family:c,welcomed:true});
        save();closeModal();toast("✅ Progress restored! · تم الاسترجاع");go("home");
      }).catch(()=>say("No internet · لا يوجد إنترنت"));
    };
  });
}
// Ask the browser not to clear the app's data when the phone runs low on space.
try{navigator.storage?.persist?.().catch(()=>{});}catch(e){}

/* 🎨 Art-style reels: 8-bit pixel, storybook painted, paper cut-out, comic book.
   A reel with r.art = "pixel" | "story" | "paper" | "comic" is drawn here instead of the normal cartoon stage.
   Performance rules (learned the hard way): backgrounds are drawn once and never animated;
   each character is its own small drawing in its own box, and only the boxes move (GPU),
   so the phone never redraws the whole scene. Mouths flip ~8 times a second while talking. */
(function(){
const base = window.ReelStage;
const LK = () => window.ReelLooks || {};
function look(id){const L=LK()[id];if(L)return L;const c=(window.CAST||{})[id]||{};return {skin:"#f1c7a5",hair:c.g==="m"?"short":"long",hc:"#4e342e",shirt:"#26a69a",x:[]};}
function nameOf(id){const C=(window.CAST||{})[id];return id==="inas"?(window.NAME_FOR_REELS||"Inas"):(C?C.n:id);}
function expOf(e){
  if(/[😂🤣]/u.test(e))return "laugh";
  if(/[😳😱😮😲🤯]/u.test(e))return "wow";
  if(/[😢😩🥺😥🥹😬🥵😰😖🤢😵]/u.test(e))return "sad";
  if(/[😤😠🙄🤨🤦😒]/u.test(e))return "mad";
  if(/[🤔]/u.test(e))return "think";
  if(/[😊🙂😄😍🥰😋🤩😎🎉👍😁🤗🙏😉🤭😃]/u.test(e))return "happy";
  return "";}
function shade(hex,f){const n=parseInt(hex.slice(1).padEnd(6,"0"),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.round(r*f);g=Math.round(g*f);b=Math.round(b*f);const c=x=>Math.max(0,Math.min(255,x)).toString(16).padStart(2,"0");return "#"+c(r)+c(g)+c(b);}

/* ================= CSS (injected once) ================= */
const CSS=`
.art{position:absolute;inset:0;overflow:hidden}
.art .abg{position:absolute;inset:0;width:100%;height:100%}
.art .abg svg,.art .abg canvas{width:100%;height:100%;display:block}
.art .ach{position:absolute;bottom:22%;width:48%;max-width:260px;aspect-ratio:220/400;will-change:transform;transition:transform .45s cubic-bezier(.3,1.4,.5,1),opacity .3s}
.art .ach.l{left:2%}.art .ach.r{right:2%}
.art .ach svg,.art .ach canvas{width:100%;height:100%;display:block}
.art .ach.spk{animation:artBob .9s ease-in-out infinite}
.art .ach.idle{opacity:.9;transform:scale(.96)}
.art .ach.in{animation:artIn .45s cubic-bezier(.3,1.4,.5,1) both}
.art .ach.spk.in{animation:artIn .45s cubic-bezier(.3,1.4,.5,1) both,artBob .9s .45s ease-in-out infinite}
@keyframes artBob{50%{transform:translateY(-2.2%)}}
@keyframes artIn{from{transform:translateY(12%);opacity:0}to{transform:none;opacity:1}}
.art .aname{position:absolute;left:50%;top:-6%;translate:-50% 0;width:auto;height:auto;writing-mode:horizontal-tb;font-weight:800;font-size:12px;line-height:1.2;white-space:nowrap;padding:3px 9px;border-radius:99px;opacity:0;transition:opacity .25s}
.art .ach.spk .aname{opacity:1}
.art .apr{position:absolute;left:50%;top:17%;translate:-50% 0;font-size:40px;line-height:1;padding:10px 14px;will-change:transform;animation:artPop .4s cubic-bezier(.3,1.6,.5,1) both;pointer-events:none;white-space:nowrap}
.art .apr.big{top:24%;font-size:84px}
@keyframes artPop{from{transform:scale(.3);opacity:0}to{transform:none;opacity:1}}
.mo{display:none}.t .mo{display:inline}.t .mc{display:none}
/* pixel */
.art-pixel canvas{image-rendering:pixelated;image-rendering:crisp-edges}
.art-pixel .aname{font-family:"Press Start 2P",monospace;font-size:8px;background:#0b0b2a;color:#ffd23f;border:2px solid #fff;border-radius:0;padding:4px 6px}
.art-pixel .apr{background:#0b0b2a;border:3px solid #fff;box-shadow:0 0 0 3px #0b0b2a;border-radius:0}
.art-pixel .ach.spk{animation:artBob .5s steps(2) infinite}
/* storybook */
.art-story .aname{background:rgba(255,250,235,.92);color:#5a3a22;font-family:"Patrick Hand",cursive;font-size:15px}
.art-story .apr{background:rgba(255,250,235,.85);border-radius:50%;box-shadow:0 6px 20px rgba(90,60,20,.25)}
/* paper */
.art-paper .ach{filter:drop-shadow(4px 7px 0 rgba(0,0,0,.22))}
.art-paper .aname{background:#fffdf5;color:#3a2a1a;font-family:"Patrick Hand",cursive;font-size:15px;border-radius:2px;rotate:-3deg;box-shadow:2px 3px 0 rgba(0,0,0,.2)}
.art-paper .apr{background:#fffdf5;rotate:-6deg;box-shadow:4px 5px 0 rgba(0,0,0,.2)}
/* comic */
.art-comic .aname{background:#ffe14d;color:#111;border:3px solid #111;font-family:"Bangers",cursive;font-size:15px;letter-spacing:1px;border-radius:4px}
.art-comic .apr{background:#fff;border:4px solid #111;border-radius:18px;box-shadow:5px 5px 0 #111}
.art-comic .boom{position:absolute;left:50%;top:27%;translate:-50% 0;font-family:"Bangers",cursive;font-size:44px;color:#ffe14d;-webkit-text-stroke:2.5px #111;text-shadow:4px 4px 0 #e53935;rotate:-10deg;animation:artPop .45s cubic-bezier(.3,1.6,.5,1) both;pointer-events:none}
`;
function css(){if(document.getElementById("artcss"))return;const s=document.createElement("style");s.id="artcss";s.textContent=CSS;document.head.appendChild(s);
  if(!document.getElementById("artfonts")){const l=document.createElement("link");l.id="artfonts";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Bangers&family=Press+Start+2P&family=Patrick+Hand&display=swap";document.head.appendChild(l);}}

/* ================= shared vector face parts =================
   Character drawing space: x -110..110, y -120..280. Head centre (0,0). */
function eyes(st,exp,ink){
  const big=st==="story",w=st==="comic"?4:2;
  if(exp==="laugh")return `<path d="M-34 0 q12 -14 24 0 M10 0 q12 -14 24 0" stroke="${ink}" stroke-width="${w+2}" fill="none" stroke-linecap="round"/>`;
  if(exp==="happy"&&st!=="story")return `<path d="M-32 2 q10 -10 20 0 M12 2 q10 -10 20 0" stroke="${ink}" stroke-width="${w+2}" fill="none" stroke-linecap="round"/>`;
  const r=exp==="wow"?1.25:1;
  if(big)return [-22,22].map(x=>`<ellipse cx="${x}" cy="0" rx="${11*r}" ry="${14*r}" fill="#fffaf2" stroke="#6b4a35" stroke-width="1.2"/><ellipse cx="${x}" cy="2" rx="${8*r}" ry="${10*r}" fill="#5b3a22"/><ellipse cx="${x}" cy="3" rx="${4*r}" ry="${5*r}" fill="#1d120b"/><circle cx="${x+3}" cy="-3" r="3.2" fill="#fff"/><circle cx="${x-2.5}" cy="6" r="1.3" fill="#fff"/>`).join("")
    +(exp==="sad"?`<path d="M-34 -4 q12 -6 22 -2 M12 -6 q10 -4 22 2" stroke="#6b4a35" stroke-width="2.5" fill="none"/>`:"");
  if(st==="comic")return [-22,22].map(x=>`<ellipse cx="${x}" cy="0" rx="${10*r}" ry="${13*r}" fill="#fff" stroke="${ink}" stroke-width="4"/><circle cx="${x+1}" cy="2" r="${exp==="wow"?3:5}" fill="${ink}"/>`).join("");
  return [-22,22].map(x=>`<circle cx="${x}" cy="0" r="${exp==="wow"?8:6.5}" fill="${exp==="wow"?"#fff":ink}"/>${exp==="wow"?`<circle cx="${x}" cy="0" r="3.5" fill="${ink}"/>`:`<circle cx="${x+2}" cy="-2" r="2" fill="#fff"/>`}`).join("");}
function brows(exp,ink,w){
  const y=exp==="wow"?-30:exp==="sad"?-20:-24;
  if(exp==="mad")return `<path d="M-36 -26 l22 8 M36 -26 l-22 8" stroke="${ink}" stroke-width="${w}" stroke-linecap="round"/>`;
  if(exp==="sad")return `<path d="M-36 ${y} l22 -7 M36 ${y} l-22 -7" stroke="${ink}" stroke-width="${w}" stroke-linecap="round"/>`;
  if(exp==="think")return `<path d="M-36 -24 q11 -6 22 0 M14 -34 q11 -4 22 4" stroke="${ink}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  return `<path d="M-36 ${y} q11 -7 22 0 M14 ${y} q11 -7 22 0" stroke="${ink}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;}
function mouth(exp,ink,w,lip){
  const cl={happy:`<path d="M-15 30 q15 14 30 0" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`,
    laugh:`<path d="M-18 26 q18 26 36 0Z" fill="#7a1f2b" stroke="${ink}" stroke-width="${w*.7}"/>`,
    wow:`<ellipse cx="0" cy="34" rx="8" ry="11" fill="#7a1f2b" stroke="${ink}" stroke-width="${w*.7}"/>`,
    sad:`<path d="M-13 38 q13 -11 26 0" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`,
    mad:`<path d="M-13 34 h26" stroke="${ink}" stroke-width="${w}" stroke-linecap="round"/>`,
    think:`<path d="M-10 34 q12 -5 22 2" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`}[exp]||`<path d="M-12 31 q12 9 24 0" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const op=exp==="wow"?`<ellipse cx="0" cy="34" rx="10" ry="14" fill="#7a1f2b" stroke="${ink}" stroke-width="${w*.7}"/>`
    :exp==="laugh"?`<path d="M-20 24 q20 34 40 0Z" fill="#7a1f2b" stroke="${ink}" stroke-width="${w*.7}"/>`
    :`<path d="M-14 28 q14 20 28 0Z" fill="#7a1f2b" stroke="${ink}" stroke-width="${w*.7}"/><path d="M-7 36 q7 5 14 0" fill="${lip}"/>`;
  return `<g class="mc">${cl}</g><g class="mo">${op}</g>`;}
function hairBack(L,fill,stroke){const h=L.hair;
  if(h==="long")return `<path d="M-64 -8 q-14 110 6 160 h34 v-150Z M64 -8 q14 110 -6 160 h-34 v-150Z" fill="${fill}" ${stroke}/>`;
  if(h==="curly")return `<g fill="${fill}" ${stroke}>${[[-62,10],[62,10],[-66,48],[66,48],[-56,84],[56,84]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="20"/>`).join("")}</g>`;
  return "";}
function hairFront(L,fill,stroke){const h=L.hair;
  if(h==="bald")return `<path d="M-60 -10 q-4 -20 4 -26 M60 -10 q4 -20 -4 -26" stroke="${fill}" stroke-width="8" fill="none"/>`;
  if(h==="short")return `<path d="M-62 -6 q-4 -70 62 -72 q66 2 62 72 q-18 -34 -40 -40 q-30 14 -84 40Z" fill="${fill}" ${stroke}/>`;
  if(h==="spiky")return `<path d="M-62 -4 q-6 -54 20 -66 l6 -16 14 12 10 -18 12 16 14 -14 6 18 q24 18 18 68 q-20 -32 -44 -36 q-28 14 -56 36Z" fill="${fill}" ${stroke}/>`;
  if(h==="bun")return `<circle cx="0" cy="-74" r="22" fill="${fill}" ${stroke}/><path d="M-62 -2 q-4 -66 62 -68 q66 2 62 68 q-30 -40 -62 -42 q-32 2 -62 42Z" fill="${fill}" ${stroke}/>`;
  if(h==="curly")return `<g fill="${fill}" ${stroke}>${[[-50,-36],[-26,-58],[0,-64],[26,-58],[50,-36],[-60,-8],[60,-8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="22"/>`).join("")}</g>`;
  return `<path d="M-66 4 q-4 -76 66 -78 q70 2 66 78 q-34 -48 -66 -50 q-32 2 -66 50Z" fill="${fill}" ${stroke}/>`;}
function extras(L,st,ink,w){const x=L.x||[];let s="";
  if(x.includes("glasses"))s+=`<g fill="none" stroke="${st==="paper"?"#3b2a1a":ink}" stroke-width="${Math.max(3,w)}"><circle cx="-22" cy="0" r="15"/><circle cx="22" cy="0" r="15"/><path d="M-7 0 h14"/></g>`;
  if(x.includes("beard"))s+=`<path d="M-50 20 q4 52 50 56 q46 -4 50 -56 q-14 26 -50 26 q-36 0 -50 -26Z" fill="${L.hc}" opacity=".95"/>`;
  return s;}
function hat(L,ink,stroke){const x=L.x||[];
  if(x.includes("cap"))return `<path d="M-54 -36 q54 -64 108 0Z" fill="#1a237e" ${stroke}/><rect x="-62" y="-40" width="124" height="12" rx="6" fill="#0d1440" ${stroke}/><circle cx="0" cy="-58" r="7" fill="#ffd54f"/>`;
  if(x.includes("hat"))return `<path d="M-56 -40 q56 -70 112 0Z" fill="#d32f2f" ${stroke}/><rect x="-60" y="-44" width="120" height="14" rx="7" fill="#fff"/>`;
  return "";}

/* ---------- vector character per style ---------- */
function vchar(st,id,exp){const L=look(id);
  const ink=st==="comic"?"#111":st==="story"?"#6b4a35":"#2b1b12";
  const sw=st==="comic"?`stroke="#111" stroke-width="5" stroke-linejoin="round"`:st==="story"?`stroke="#6b4a35" stroke-width="1.4"`:"";
  const w=st==="comic"?5:3.2;const skin=L.skin,hc=L.hc,top=L.shirt;
  const dots=st==="comic"?`fill="url(#adots)" opacity=".35"`:"";
  const ear=(L.x||[]).includes("earrings")?`<circle cx="-62" cy="22" r="5" fill="#ffd23f"/><circle cx="62" cy="22" r="5" fill="#ffd23f"/>`:"";
  return `<svg viewBox="-110 -120 220 400" overflow="visible">
   ${st==="comic"?`<defs><pattern id="adots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.2" fill="#111"/></pattern></defs>`:""}
   ${hairBack(L,hc,sw)}
   <path d="M-82 290 q-2 -150 40 -190 q42 -20 84 0 q40 40 40 190Z" fill="${top}" ${sw}/>
   ${st==="comic"?`<path d="M-82 290 q-2 -150 40 -190 q20 -10 30 -10 l-20 200Z" ${dots}/>`:""}
   ${(L.x||[]).includes("apron")?`<path d="M-38 120 h76 v170 h-76Z" fill="#fff" opacity=".9" ${sw}/>`:""}
   ${(L.x||[]).includes("coat")?`<path d="M-80 290 q0 -150 38 -190 l20 190Z M80 290 q0 -150 -38 -190 l-20 190Z" fill="#fff" ${sw}/>`:""}
   ${(L.x||[]).includes("bowtie")?`<path d="M-16 92 l16 9 16 -9 v20 l-16 -9 -16 9Z" fill="#c62828"/>`:""}
   <rect x="-15" y="52" width="30" height="40" rx="10" fill="${shade(skin,.88)}"/>
   <ellipse cx="0" cy="0" rx="62" ry="68" fill="${skin}" ${sw}/>
   ${st==="comic"?`<path d="M-56 22 q26 46 64 44 q-46 -8 -64 -44Z" ${dots}/>`:""}
   <ellipse cx="-36" cy="26" rx="12" ry="7" fill="#ff8a8a" opacity="${st==="story"?.45:.35}"/><ellipse cx="36" cy="26" rx="12" ry="7" fill="#ff8a8a" opacity="${st==="story"?.45:.35}"/>
   ${ear}${hairFront(L,hc,sw)}${hat(L,ink,sw)}
   ${brows(exp,shade(hc==="#ffffff"?"#9e9e9e":hc,.85),st==="comic"?6:4)}
   ${eyes(st,exp,ink)}
   <path d="M-3 16 q3 5 6 0" stroke="${shade(skin,.7)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
   ${extras(L,st,ink,w)}
   ${mouth(exp,ink,w,"#ff9aa8")}
  </svg>`;}

/* ---------- vector backgrounds (drawn once per reel) ---------- */
const VB='viewBox="0 0 450 800" preserveAspectRatio="xMidYMid slice"';
function storyBg(v){
  const F=`<defs><filter id="sbP"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
   <linearGradient id="sbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb9e6"/><stop offset="1" stop-color="#dff1ff"/></linearGradient>
   <linearGradient id="sbNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a5c"/><stop offset="1" stop-color="#5a4d8f"/></linearGradient>
   <linearGradient id="sbWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e2c3"/><stop offset="1" stop-color="#e2c093"/></linearGradient>
   <radialGradient id="sbCl"><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
  const clouds=`<g fill="url(#sbCl)"><ellipse cx="120" cy="150" rx="80" ry="34"/><ellipse cx="170" cy="130" rx="60" ry="34"/><ellipse cx="330" cy="100" rx="70" ry="26"/></g>`;
  if(v==="out"||v==="night"){const n=v==="night";return `<svg ${VB}>${F}<rect width="450" height="800" fill="url(#${n?"sbNight":"sbSky"})"/>
    ${n?Array.from({length:40},(_,i)=>`<circle cx="${(i*67)%450}" cy="${(i*41)%380}" r="${1+(i%3)*.7}" fill="#fff" opacity="${.5+(i%4)*.12}"/>`).join("")+`<circle cx="350" cy="110" r="34" fill="#fff6d0"/><circle cx="362" cy="100" r="30" fill="#2a3870"/>`:clouds+`<circle cx="360" cy="90" r="40" fill="#fff3b0" opacity=".9"/>`}
    <g filter="url(#sbP)"><path d="M0 380 q90 -110 200 -40 q100 -90 250 10 v450 h-450Z" fill="${n?"#2e4a5e":"#8fc8a0"}"/>
    <path d="M0 430 q120 -60 250 -10 q110 -40 200 10 v370 h-450Z" fill="${n?"#22394a":"#6aaa6a"}"/>
    <path d="M-10 520 q240 -40 470 0 v290 h-470Z" fill="${n?"#1a2c3a":"#5d9a52"}"/>
    ${[[60,470],[400,460]].map(([x,y])=>`<path d="M${x} ${y} l-34 60 h68Z M${x} ${y-40} l-28 56 h56Z" fill="${n?"#14313a":"#2f6b3c"}"/><rect x="${x-5}" y="${y+60}" width="10" height="24" fill="#5b3a22"/>`).join("")}
    ${n?`<rect x="0" y="560" width="450" height="240" fill="#3b2b4a"/><rect x="0" y="552" width="450" height="12" fill="#5a4570"/>${Array.from({length:12},(_,i)=>`<rect x="${i*40}" y="500" width="8" height="56" fill="#5a4570"/>`).join("")}<rect y="500" width="450" height="8" fill="#5a4570"/>`:""}</g></svg>`;}
  return `<svg ${VB}>${F}<rect width="450" height="800" fill="url(#sbWall)"/>
   <g filter="url(#sbP)"><rect x="80" y="90" width="290" height="300" rx="14" fill="url(#sbSky)" stroke="#8a5a36" stroke-width="10"/>${clouds}
   <path d="M85 330 q80 -60 160 -20 q80 -40 120 10 v65 h-280Z" fill="#7fb36a"/><rect x="220" y="90" width="10" height="300" fill="#8a5a36"/><rect x="80" y="235" width="290" height="10" fill="#8a5a36"/>
   ${v==="shop"?`<rect x="0" y="420" width="450" height="20" fill="#8a5a36"/>${[30,90,150,300,360].map((x,i)=>`<rect x="${x}" y="${380}" width="40" height="40" rx="6" fill="${["#ffb4a2","#ffd166","#b5e48c","#a0c4ff","#ffc6ff"][i]}"/>`).join("")}`:`<path d="M30 430 q-10 -60 12 -80 q14 30 -12 80Z M410 430 q14 -50 -6 -76 q-16 28 6 76Z" fill="#5d9a52"/>`}
   <rect x="0" y="560" width="450" height="40" fill="#b07a4b"/><rect x="0" y="600" width="450" height="200" fill="#8f5d36"/></g>
   <polygon points="100,90 230,90 430,800 170,800" fill="#fff7d6" opacity=".18"/></svg>`;}
function paperBg(v){
  const F=`<defs><filter id="ppT"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" result="n"/><feColorMatrix in="n" type="saturate" values="0" result="g"/><feComponentTransfer in="g" result="a"><feFuncA type="table" tableValues="0 .16"/></feComponentTransfer><feComposite in="a" in2="SourceGraphic" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>
   <filter id="ppS" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="3" dy="5" stdDeviation="2" flood-opacity=".25"/></filter></defs>`;
  const g=(d,c)=>`<path d="${d}" fill="${c}" filter="url(#ppT)"/>`;
  const room=v==="out"
    ?`${g("M0 0 h450 v470 h-450Z","#bfe3f2")}<g filter="url(#ppS)"><circle cx="350" cy="110" r="50" fill="#ffd166"/>${g("M40 170 q20 -36 60 -24 q24 -30 62 -6 q30 -6 34 26 q-60 14 -156 4Z","#fff")}${g("M0 360 q120 -110 240 -30 q120 -80 210 10 v140 h-450Z","#9fcf7a")}${g("M0 420 q140 -70 260 -10 q110 -40 190 0 v100 h-450Z","#6fb35a")}${g("M-10 540 h470 l-8 260 h-454Z","#c9a46a")}</g>`
    :`${g("M0 0 h450 v560 h-450Z",v==="shop"?"#ffd9e8":"#fbe7a8")}<g filter="url(#ppS)">${g("M80 90 h290 v280 h-290Z","#bfe3f2")}<circle cx="300" cy="170" r="36" fill="#ffd166"/>${g("M80 300 q80 -50 150 -10 q80 -40 140 10 v70 h-290Z","#8fcf7a")}
      ${v==="shop"?[60,140,300,380].map((x,i)=>`<g transform="translate(${x} 430) rotate(${i%2?4:-5})">${g("M-24 0 h48 l-6 60 h-36Z",["#ff8fab","#ffd166","#b5e48c","#a0c4ff"][i])}<circle cx="0" cy="-12" r="18" fill="${["#ff4d6d","#ff9f1c","#f15bb5","#9b5de5"][i]}"/></g>`).join(""):`${g("M20 430 h80 v130 h-80Z","#e98a5a")}<circle cx="60" cy="410" r="26" fill="#6fb35a"/>`}
      ${g("M-10 548 h470 v26 h-470Z","#e0a868")}${g("M-10 572 h470 l-8 230 h-454Z","#c98a52")}</g>`;
  return `<svg ${VB}>${F}${g("M0 0 h450 v800 h-450Z","#e9d7b5")}${room}</svg>`;}
function comicBg(v){
  const base=v==="out"?"#7fd6ff":v==="shop"?"#ff9ecf":"#ffe14d";
  return `<svg ${VB}><defs><pattern id="cd" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="4" fill="#111" opacity=".12"/></pattern></defs>
   <rect width="450" height="800" fill="${base}"/>
   ${Array.from({length:16},(_,i)=>{const a=i*22.5*Math.PI/180,b=(i*22.5+11)*Math.PI/180;return `<path d="M225 420 L${225+900*Math.cos(a)} ${420+900*Math.sin(a)} L${225+900*Math.cos(b)} ${420+900*Math.sin(b)}Z" fill="#fff" opacity=".25"/>`}).join("")}
   <rect width="450" height="800" fill="url(#cd)"/>
   ${v==="out"?`<path d="M0 520 h450 v280 h-450Z" fill="#9be15d" stroke="#111" stroke-width="6"/><path d="M40 520 l40 -120 40 120Z M330 520 l40 -140 40 140Z" fill="#2f9e44" stroke="#111" stroke-width="5"/>`
     :`<path d="M0 560 h450 v240 h-450Z" fill="${v==="shop"?"#ffd166":"#4ab3ff"}" stroke="#111" stroke-width="6"/><rect x="0" y="560" width="450" height="240" fill="url(#cd)"/>`}
   <rect x="6" y="6" width="438" height="788" fill="none" stroke="#111" stroke-width="12"/></svg>`;}

/* ================= 8-BIT PIXEL ================= */
function pbg(v){const W=90,H=160,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");const p=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};
  if(v==="out"){p(0,0,W,H,"#5fb8ff");p(0,60,W,40,"#8fd6ff");[[8,18],[52,12],[30,30]].forEach(([a,b])=>{p(a,b,14,4,"#fff");p(a+3,b-3,8,3,"#fff");});
    p(66,10,10,10,"#ffd23f");p(0,92,W,8,"#3e9e4a");p(0,100,W,60,"#55c15a");for(let i=0;i<W;i+=6)p(i,100+(i%12?0:2),2,2,"#3e9e4a");
    [[8,78],[74,74]].forEach(([a,b])=>{p(a+3,b+12,3,10,"#7a4a26");p(a,b,9,12,"#2f8f3a");p(a+2,b-4,5,4,"#2f8f3a");});
    p(0,118,W,6,"#a0a0a0");for(let i=0;i<W;i+=12)p(i,120,6,1,"#fff");}
  else{p(0,0,W,H,v==="shop"?"#f9d5e5":"#f4d9a6");for(let i=0;i<W;i+=6)p(i,0,1,110,v==="shop"?"#efc4d8":"#ead0a0");
    p(14,10,62,46,"#6a3f22");p(17,13,56,40,"#7ec8ff");p(17,40,56,13,"#5fb85a");[[22,20],[50,16]].forEach(([a,b])=>{p(a,b,10,3,"#fff");p(a+2,b-2,6,2,"#fff");});p(44,13,2,40,"#6a3f22");p(17,32,56,2,"#6a3f22");
    if(v==="shop"){p(0,96,W,6,"#b06d3c");[[6,"#ff6b8b"],[24,"#ffd23f"],[60,"#7ed957"],[76,"#8b5cf6"]].forEach(([a,col])=>{p(a,86,8,10,col);p(a+1,84,6,2,"#fff");});}
    else{p(78,64,8,30,"#4caf50");p(76,94,12,8,"#c96f4a");}
    p(0,112,W,4,"#b06d3c");p(0,116,W,44,"#8a5030");for(let i=0;i<W;i+=10)p(i,116,1,44,"#7a4428");}
  return c;}
function pchar(id,exp,open){const L=look(id),c=document.createElement("canvas");c.width=32;c.height=58;const x=c.getContext("2d");const p=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};
  const K="#1b1020",sk=L.skin,hc=L.hc,top=L.shirt,cx=16,y=10;
  p(cx-11,y+26,22,22,top);p(cx-11,y+26,22,2,K);if((L.x||[]).includes("apron"))p(cx-6,y+30,12,18,"#fff");p(cx-14,y+30,3,15,top);p(cx+11,y+30,3,15,top);p(cx-14,y+45,3,3,sk);p(cx+11,y+45,3,3,sk);
  p(cx-3,y+22,6,4,shade(sk,.88));
  if(L.hair==="long")p(cx-12,y+2,4,24,hc),p(cx+8,y+2,4,24,hc);
  if(L.hair==="curly")for(const [a,b] of [[-13,4],[9,4],[-13,12],[9,12]])p(cx+a,y+b,4,6,hc);
  p(cx-9,y+2,18,20,sk);
  if(L.hair!=="bald"){p(cx-10,y,20,5,hc);p(cx-10,y+4,3,5,hc);p(cx+7,y+4,3,5,hc);}
  if(L.hair==="bun")p(cx-4,y-4,8,4,hc);
  if(L.hair==="spiky"){p(cx-8,y-2,3,2,hc);p(cx-2,y-3,3,3,hc);p(cx+4,y-2,3,2,hc);}
  if(L.hair==="curly")p(cx-10,y-2,20,3,hc);
  if((L.x||[]).includes("cap")){p(cx-10,y-3,20,5,"#1a237e");p(cx-12,y+1,24,2,"#0d1440");p(cx-1,y-2,2,2,"#ffd54f");}
  if((L.x||[]).includes("hat")){p(cx-9,y-4,18,5,"#d32f2f");p(cx-10,y,20,2,"#fff");}
  if((L.x||[]).includes("earrings")){p(cx-10,y+14,1,2,"#ffd23f");p(cx+9,y+14,1,2,"#ffd23f");}
  const ey=y+10;
  if(exp==="laugh"||exp==="happy"){p(cx-6,ey,3,1,K);p(cx+3,ey,3,1,K);}
  else if(exp==="wow"){p(cx-6,ey-1,3,3,"#fff");p(cx+3,ey-1,3,3,"#fff");p(cx-5,ey,1,1,K);p(cx+4,ey,1,1,K);}
  else{p(cx-5,ey-1,2,3,K);p(cx+3,ey-1,2,3,K);p(cx-5,ey-1,1,1,"#fff");p(cx+3,ey-1,1,1,"#fff");}
  if(exp==="mad"){p(cx-7,ey-3,3,1,K);p(cx-4,ey-2,1,1,K);p(cx+4,ey-3,3,1,K);p(cx+3,ey-2,1,1,K);}
  if(exp==="sad"){p(cx-7,ey-2,3,1,K);p(cx+4,ey-2,3,1,K);}
  if((L.x||[]).includes("glasses")){x.strokeStyle=K;x.lineWidth=1;x.strokeRect(cx-7.5,ey-2.5,5,5);x.strokeRect(cx+2.5,ey-2.5,5,5);p(cx-2,ey,4,1,K);}
  p(cx-7,ey+4,2,1,"#f08a8a");p(cx+5,ey+4,2,1,"#f08a8a");
  if((L.x||[]).includes("beard"))p(cx-8,y+16,16,6,hc);
  const my=y+17;
  if(open||exp==="laugh")p(cx-2,my-1,4,3,"#7a1f2b");else if(exp==="wow")p(cx-1,my-1,3,3,K);
  else if(exp==="sad")(p(cx-2,my+1,4,1,K),p(cx-3,my+2,1,1,K),p(cx+2,my+2,1,1,K));else if(exp==="mad")p(cx-2,my,4,1,K);
  else (p(cx-2,my+1,4,1,K),p(cx-3,my,1,1,K),p(cx+2,my,1,1,K));
  return c;}

/* ================= stage glue ================= */
const ACTIVE=new Set();
function charBox(st,id,side){const d=document.createElement("div");d.className="ach in "+side;d.dataset.id=id;
  d.innerHTML=`<div class="aname"></div>`;d.querySelector(".aname").textContent=nameOf(id);
  drawChar(d,st,id,"",false);return d;}
function drawChar(d,st,id,exp,open){d._exp=exp;
  const old=d.querySelector("svg,canvas");
  if(st==="pixel"){const c=pchar(id,exp,open);if(old)old.replaceWith(c);else d.prepend(c);}
  else if(!old||d._st!==exp){const tmp=document.createElement("div");tmp.innerHTML=vchar(st,id,exp);const s=tmp.firstElementChild;if(old)old.replaceWith(s);else d.prepend(s);d._st=exp;}
}
function setOpen(d,st,open){if(st==="pixel"){drawChar(d,st,d.dataset.id,d._exp,open);return;}const s=d.querySelector("svg");if(s)s.classList.toggle("t",open);}

const Art={
  build(el,r){if(el.dataset.built)return;el.dataset.built="1";css();el._art=r.art;
    const bg=el.querySelector(".rbg");bg.innerHTML=`<div class="art art-${r.art}"><div class="abg"></div><div class="acs"></div><div class="aprw"></div><div class="abw"></div></div>`;
    const abg=bg.querySelector(".abg");
    if(r.art==="pixel")abg.appendChild(pbg(r.bgv||"home"));
    else abg.innerHTML=r.art==="story"?storyBg(r.bgv||"home"):r.art==="paper"?paperBg(r.bgv||"home"):comicBg(r.bgv||"home");
    const st=el.querySelector(".stage");if(st){st.className="stage";st.innerHTML="";}
    const cast=[];r.s.forEach(s=>{const w=s[3]&&s[3].w;if(w&&!cast.includes(w))cast.push(w);});el._cast=cast;el._slots=[null,null];},
  scene(el,r,i,fresh){const s=r.s[i],o=s[3]||{},who=o.w||null,st=r.art;const root=el.querySelector(".art");if(!root)return;
    const box=root.querySelector(".acs");let slots=el._slots;
    if(fresh||!slots[0]){box.innerHTML="";slots[0]=el._cast[0]||null;slots[1]=el._cast[1]||null;if(slots[0])box.appendChild(charBox(st,slots[0],"l"));if(slots[1])box.appendChild(charBox(st,slots[1],"r"));}
    if(who&&!slots.includes(who)){const idx=slots[0]===el._last?1:0;slots[idx]=who;const old=box.querySelector(".ach."+(idx?"r":"l"));const nb=charBox(st,who,idx?"r":"l");if(old)old.replaceWith(nb);else box.appendChild(nb);}
    const ex=expOf(s[0]);
    box.querySelectorAll(".ach").forEach(d=>{const me=d.dataset.id===who;d.classList.toggle("spk",me);d.classList.toggle("idle",!!who&&!me);
      const want=me?ex:(d._exp==="laugh"&&ex==="laugh"?"laugh":"");if(d._exp!==want||!d.querySelector("svg,canvas"))drawChar(d,st,d.dataset.id,want,false);
      setTimeout(()=>d.classList.remove("in"),500);});
    const pr=root.querySelector(".aprw");const em=s[0];pr.innerHTML=`<div class="apr ${who?"":"big"}"></div>`;pr.firstChild.textContent=em;
    const bw=root.querySelector(".abw");bw.innerHTML="";
    if(st==="comic"&&(ex==="wow"||ex==="laugh")&&who){const words=ex==="wow"?["WHAT?!","OH NO!","WHOA!"]:["HA HA!","LOL!"];bw.innerHTML=`<div class="boom">${words[i%words.length]}</div>`;}
    if(who)el._last=who;el._who=who;},
  talk(el,on){clearInterval(el._lip);const root=el.querySelector(".art");if(!root)return;const st=el._art;
    const d=el._who&&root.querySelector(`.ach[data-id="${el._who}"]`);
    root.querySelectorAll(".ach").forEach(x=>setOpen(x,st,false));
    if(!on||!d)return;let n=0;el._lip=setInterval(()=>{if(!el.isConnected){clearInterval(el._lip);return;}n++;setOpen(d,st,n%3!==0);},125);}
};
window.ReelStage={
  build(el,r){if(r&&r.art)return Art.build(el,r);return base&&base.build(el,r);},
  scene(el,r,i,fresh){if(r&&r.art)return Art.scene(el,r,i,fresh);return base&&base.scene(el,r,i,fresh);},
  talk(el,on){if(el._art)return Art.talk(el,on);return base&&base.talk(el,on);}
};
window.ArtStage=Art;
})();

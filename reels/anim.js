/* =========================================================
   🎬 REELS 2.0 — animated cartoon scenes
   Illustrated backgrounds + cartoon characters who blink, talk and react.
   Loaded before the main app script; uses window.CAST from the week files.
   ========================================================= */
(function(){
/* ---------- character looks (add one per new cast member) ---------- */
const LOOKS = {
  mimi:   {n:"Mimi",   skin:"#f6d2b8", hair:"long",  hc:"#7b2ff7", shirt:"#ffc83d", x:["earrings"]},
  inas:   {skin:"#f1c7a5", hair:"long",  hc:"#3b2417", shirt:"#8a3ffc", x:["earrings"]},
  layla:  {skin:"#e8b894", hair:"bun",   hc:"#1f1410", shirt:"#16a085", x:["earrings"]},
  linda:  {skin:"#ffe0c7", hair:"long",  hc:"#f4c95d", shirt:"#ff6fae", x:[]},
  bob:    {skin:"#ffd9c2", hair:"short", hc:"#c8642c", shirt:"#3b82f6", x:["beard"]},
  adam:   {skin:"#e8b894", hair:"spiky", hc:"#1f1410", shirt:"#ff9f1c", x:[]},
  son:    {skin:"#e8b894", hair:"short", hc:"#1f1410", shirt:"#283593", x:[]},
  waiter: {skin:"#c99272", hair:"short", hc:"#111111", shirt:"#222222", x:["bowtie"]},
  barista:{skin:"#a8715a", hair:"bun",   hc:"#4e342e", shirt:"#2e7d32", x:["apron"]},
  agent:  {skin:"#f1c7a5", hair:"short", hc:"#6d4c41", shirt:"#78909c", x:["headset"]},
  worker: {skin:"#8d5a3b", hair:"short", hc:"#111111", shirt:"#e53935", x:[]},
  teacher:{skin:"#ffe0c7", hair:"bun",   hc:"#8d6e63", shirt:"#f9a825", x:["glasses"]},
  doctor: {skin:"#c99272", hair:"short", hc:"#111111", shirt:"#1e88e5", x:["coat"]},
  stylist:{skin:"#ffe0c7", hair:"long",  hc:"#ff8fcf", shirt:"#333333", x:["earrings"]},
  clerk:  {skin:"#f1c7a5", hair:"short", hc:"#e0b04a", shirt:"#43a047", x:[]},
  nails:  {skin:"#e8b894", hair:"curly", hc:"#1f1410", shirt:"#b39ddb", x:["earrings"]},
  santa:  {skin:"#ffd9c2", hair:"bald",  hc:"#ffffff", shirt:"#d32f2f", x:["beard","hat"]},
  nana:   {skin:"#ffe0c7", hair:"bun",   hc:"#bdbdbd", shirt:"#9575cd", x:["glasses","earrings"]},
  sara:   {skin:"#c99272", hair:"curly", hc:"#3e2723", shirt:"#26c6da", x:["earrings"]},
  omar:   {skin:"#c99272", hair:"short", hc:"#1f1410", shirt:"#fbc02d", x:["beard"]},
  chef:   {skin:"#ffe0c7", hair:"short", hc:"#5d4037", shirt:"#fafafa", x:["apron"]},
  coach:  {skin:"#f1c7a5", hair:"bun",   hc:"#212121", shirt:"#ef5350", x:[]},
  examiner:{skin:"#8d5a3b",hair:"short", hc:"#9e9e9e", shirt:"#455a64", x:["glasses"]},
  officer:{skin:"#c99272", hair:"short", hc:"#111111", shirt:"#1a237e", x:["cap"]},
  emma:   {skin:"#ffe0c7", hair:"long",  hc:"#a1887f", shirt:"#5c6bc0", x:[]},
  grace:  {skin:"#8d5a3b", hair:"curly", hc:"#111111", shirt:"#00897b", x:["earrings"]},
  alice:  {skin:"#ffe0c7", hair:"long",  hc:"#d84315", shirt:"#9ccc65", x:[]},
  storyteller:{skin:"#f1c7a5",hair:"short",hc:"#8d6e63",shirt:"#6d4c41",x:["glasses","beard"]}
};
const DEF_LOOKS=[["#f1c7a5","long","#5d4037","#26a69a"],["#c99272","short","#111","#5c6bc0"],["#ffe0c7","bun","#8d6e63","#ec407a"],["#8d5a3b","curly","#111","#ffa726"]];
function look(id){if(LOOKS[id])return LOOKS[id];let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))>>>0;const d=DEF_LOOKS[h%DEF_LOOKS.length];const c=(window.CAST||{})[id];
  return {skin:d[0],hair:c&&c.g==="m"?"short":d[1],hc:d[2],shirt:d[3],x:[]};}
function shade(hex,amt){let c=hex.replace("#","");if(c.length===3)c=c.split("").map(x=>x+x).join("");const n=parseInt(c,16);let r=(n>>16)+amt,g=((n>>8)&255)+amt,b=(n&255)+amt;r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b));return "#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}

/* ---------- cartoon character SVG ---------- */
function charSVG(id){
  const L=look(id),s=L.skin,hc=L.hc,x=L.x||[];const dk=shade(s,-40);
  let back="",top="";
  if(L.hair==="long"){back=`<path d="M40 118 Q36 44 100 44 Q164 44 160 118 L168 236 Q100 258 32 236Z" fill="${hc}"/>`;top=`<path d="M42 112 Q46 48 100 50 Q154 48 158 112 Q132 76 102 84 Q72 76 42 112Z" fill="${hc}"/>`;}
  else if(L.hair==="bun"){back=`<circle cx="100" cy="40" r="24" fill="${hc}"/>`;top=`<path d="M42 116 Q44 52 100 52 Q156 52 158 116 Q140 80 100 82 Q60 80 42 116Z" fill="${hc}"/>`;}
  else if(L.hair==="short"){top=`<path d="M44 108 Q46 52 100 52 Q154 52 156 108 Q146 80 128 78 Q100 70 72 78 Q54 80 44 108Z" fill="${hc}"/>`;}
  else if(L.hair==="spiky"){top=`<path d="M44 108 L46 70 L58 78 L64 50 L78 66 L88 42 L100 62 L112 40 L122 64 L136 48 L142 74 L154 66 L156 108 Q130 82 100 84 Q70 82 44 108Z" fill="${hc}"/>`;}
  else if(L.hair==="curly"){back=[[52,78],[70,58],[92,50],[114,50],[136,60],[150,80],[46,104],[156,104]].map(([cx,cy])=>`<circle cx="${cx}" cy="${cy}" r="20" fill="${hc}"/>`).join("")+`<path d="M38 110 L36 200 Q100 222 164 200 L162 110Z" fill="${hc}"/>`;top=[[60,72],[82,60],[104,58],[126,62],[146,78]].map(([cx,cy])=>`<circle cx="${cx}" cy="${cy}" r="16" fill="${hc}"/>`).join("");}
  const shirt=L.shirt;
  let body=`<path d="M34 330 Q34 226 100 214 Q166 226 166 330Z" fill="${shirt}"/><path d="M84 214 Q100 232 116 214" fill="none" stroke="${shade(shirt,-35)}" stroke-width="5" stroke-linecap="round"/>`;
  if(x.includes("coat"))body+=`<path d="M34 330 Q34 228 92 214 L100 330Z" fill="#fafafa"/><path d="M166 330 Q166 228 108 214 L100 330Z" fill="#f1f1f1"/><rect x="118" y="258" width="22" height="16" rx="3" fill="#90caf9"/>`;
  if(x.includes("apron"))body+=`<path d="M66 240 Q100 232 134 240 L140 330 L60 330Z" fill="#fff3e0" opacity=".95"/><rect x="88" y="268" width="24" height="16" rx="4" fill="#ffcc80"/>`;
  if(x.includes("bowtie"))body+=`<path d="M86 218 L100 226 L114 218 L114 236 L100 228 L86 236Z" fill="#e53935"/>`;
  let face="";
  if(x.includes("beard"))face+=`<path d="M52 138 Q56 196 100 202 Q144 196 148 138 Q138 166 100 170 Q62 166 52 138Z" fill="${hc}"/>`;
  if(x.includes("glasses"))face+=`<g fill="none" stroke="#3e2723" stroke-width="4"><circle cx="78" cy="122" r="15"/><circle cx="122" cy="122" r="15"/><path d="M93 122 H107"/></g>`;
  if(x.includes("headset"))face+=`<path d="M42 124 Q42 46 100 46 Q158 46 158 124" fill="none" stroke="#37474f" stroke-width="7"/><rect x="34" y="112" width="14" height="26" rx="6" fill="#37474f"/><path d="M42 136 Q50 170 80 162" fill="none" stroke="#37474f" stroke-width="4"/><circle cx="82" cy="162" r="5" fill="#37474f"/>`;
  if(x.includes("earrings"))face+=`<circle cx="44" cy="146" r="5" fill="#ffd54f"/><circle cx="156" cy="146" r="5" fill="#ffd54f"/>`;
  if(x.includes("hat"))face+=`<path d="M40 82 Q100 20 160 82Z" fill="#d32f2f"/><rect x="36" y="76" width="128" height="16" rx="8" fill="#fff"/><circle cx="160" cy="40" r="12" fill="#fff"/>`;if(x.includes("cap"))face+=`<path d="M46 84 Q100 30 154 84Z" fill="#1a237e"/><rect x="38" y="78" width="124" height="13" rx="6" fill="#0d1440"/><circle cx="100" cy="62" r="8" fill="#ffd54f"/>`;
  return `<svg viewBox="0 0 200 330" class="ch" xmlns="http://www.w3.org/2000/svg">
   <ellipse cx="100" cy="326" rx="70" ry="8" fill="rgba(0,0,0,.18)"/>
   ${back}${body}
   <rect x="88" y="168" width="24" height="52" rx="10" fill="${dk}"/>
   <circle cx="44" cy="126" r="11" fill="${s}"/><circle cx="156" cy="126" r="11" fill="${s}"/>
   <ellipse cx="100" cy="120" rx="56" ry="60" fill="${s}"/>
   ${top}
   <g class="brows" stroke="${shade(hc==="#ffffff"?"#9e9e9e":hc,-20)}" stroke-width="5" stroke-linecap="round" fill="none"><path class="brL" d="M64 100 Q78 93 90 99"/><path class="brR" d="M110 99 Q122 93 136 100"/></g>
   <g class="eyes"><ellipse cx="78" cy="122" rx="7" ry="9" fill="#2b1145"/><ellipse cx="122" cy="122" rx="7" ry="9" fill="#2b1145"/><circle cx="80" cy="118" r="2.6" fill="#fff"/><circle cx="124" cy="118" r="2.6" fill="#fff"/></g>
   <circle cx="66" cy="146" r="9" fill="#ff7a9a" opacity=".3"/><circle cx="134" cy="146" r="9" fill="#ff7a9a" opacity=".3"/>
   <path d="M100 128 Q96 140 102 142" fill="none" stroke="${dk}" stroke-width="3" stroke-linecap="round"/>
   <path class="mc" d="M84 154 Q100 168 116 154" fill="none" stroke="#7a2333" stroke-width="4.5" stroke-linecap="round"/>
   <g class="mo"><ellipse cx="100" cy="158" rx="12" ry="10" fill="#7a2333"/><ellipse cx="100" cy="164" rx="7" ry="4" fill="#ff8a95"/></g>
   <ellipse class="mO" cx="100" cy="160" rx="8" ry="10" fill="#7a2333"/>
   <path class="mf" d="M86 162 Q100 150 114 162" fill="none" stroke="#7a2333" stroke-width="4.5" stroke-linecap="round"/>
   ${face}
  </svg>`;
}

/* ---------- illustrated backgrounds ---------- */
const W=400,H=720;
function bgSVG(name){
  const sv=(inner,defs="")=>`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="bgsvg"><defs>${defs}</defs>${inner}</svg>`;
  const win=(x,y,w,h,sky="#9be7ff")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff"/><rect x="${x+8}" y="${y+8}" width="${w-16}" height="${h-16}" rx="6" fill="${sky}"/><circle cx="${x+w-30}" cy="${y+34}" r="16" fill="#ffe066"/><path d="M${x+w/2} ${y+8} V${y+h-8} M${x+8} ${y+h/2} H${x+w-8}" stroke="#fff" stroke-width="6"/>`;
  switch(name){
  case "kitchen": return sv(`<rect width="400" height="720" fill="url(#kw)"/>
    <rect x="20" y="60" width="150" height="130" rx="10" fill="#f6bd8f"/><rect x="230" y="60" width="150" height="130" rx="10" fill="#f6bd8f"/>
    <circle cx="95" cy="125" r="5" fill="#a0522d"/><circle cx="305" cy="125" r="5" fill="#a0522d"/>
    ${win(140,210,120,110)}
    <rect y="330" width="400" height="90" fill="url(#tile)"/>
    <rect y="415" width="400" height="34" fill="#c8925a"/><rect y="449" width="400" height="271" fill="#f4a261"/>
    ${[0,1,2,3].map(i=>`<rect x="${12+i*98}" y="466" width="84" height="150" rx="8" fill="#f7b57f"/><rect x="${44+i*98}" y="530" width="20" height="6" rx="3" fill="#a0522d"/>`).join("")}
    <rect x="270" y="380" width="80" height="36" rx="6" fill="#455a64"/><ellipse cx="310" cy="370" rx="34" ry="12" fill="#90a4ae"/><rect x="282" y="340" width="56" height="32" rx="6" fill="#b0bec5"/>
    <path d="M300 330 q6 -14 0 -26 M314 330 q6 -14 0 -26" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>`,
    `<linearGradient id="kw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe8d6"/><stop offset="1" stop-color="#ffd3b0"/></linearGradient>
     <pattern id="tile" width="40" height="30" patternUnits="userSpaceOnUse"><rect width="40" height="30" fill="#e3f2fd"/><rect width="38" height="28" fill="#bbdefb"/></pattern>`);
  case "living": return sv(`<rect width="400" height="720" fill="url(#lw)"/>
    ${win(30,120,130,150,"#b3e5fc")}<path d="M20 110 Q60 190 40 300 L20 300Z" fill="#ce93d8"/><path d="M170 110 Q130 190 150 300 L170 300Z" fill="#ce93d8"/>
    <rect x="230" y="130" width="120" height="90" rx="8" fill="#fff"/><rect x="240" y="140" width="100" height="70" rx="4" fill="#ffccbc"/><circle cx="270" cy="170" r="14" fill="#ff8a65"/><path d="M250 205 L285 175 L330 205Z" fill="#81c784"/>
    <rect y="470" width="400" height="250" fill="#b39ddb"/><ellipse cx="200" cy="640" rx="190" ry="40" fill="#9575cd"/>
    <rect x="40" y="420" width="320" height="110" rx="40" fill="#7e57c2"/><rect x="60" y="380" width="280" height="80" rx="30" fill="#9575cd"/>
    <rect x="352" y="300" width="10" height="170" fill="#5d4037"/><path d="M330 300 L384 300 L370 250 L344 250Z" fill="#ffe082"/>
    <rect x="10" y="420" width="34" height="50" rx="6" fill="#8d6e63"/><circle cx="27" cy="400" r="26" fill="#66bb6a"/>`,
    `<linearGradient id="lw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e5f5"/><stop offset="1" stop-color="#e1bee7"/></linearGradient>`);
  case "street": return sv(`<rect width="400" height="720" fill="url(#sk)"/><circle cx="320" cy="90" r="40" fill="#ffe066"/>
    <g fill="#fff" opacity=".9"><ellipse cx="90" cy="100" rx="50" ry="18"/><ellipse cx="120" cy="88" rx="34" ry="20"/><ellipse cx="240" cy="160" rx="40" ry="14"/></g>
    ${[[0,250,110,"#ffab91"],[110,200,100,"#90caf9"],[210,270,90,"#a5d6a7"],[300,220,100,"#ffe082"]].map(([x,y,w,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${560-y}" fill="${c}"/>`+Array.from({length:6},(_,i)=>`<rect x="${x+15+(i%2)*(w/2)}" y="${y+20+Math.floor(i/2)*70}" width="${w/2-30}" height="40" rx="4" fill="#fff" opacity=".75"/>`).join("")).join("")}
    <rect y="560" width="400" height="160" fill="#9e9e9e"/><rect y="560" width="400" height="16" fill="#bdbdbd"/>
    <rect x="40" y="440" width="14" height="120" fill="#6d4c41"/><circle cx="47" cy="430" r="44" fill="#66bb6a"/>`,
    `<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#81d4fa"/><stop offset="1" stop-color="#e1f5fe"/></linearGradient>`);
  case "cafe": return sv(`<rect width="400" height="720" fill="#f5e1c8"/><rect y="0" width="400" height="40" fill="#8d6e63"/>
    <rect x="40" y="90" width="180" height="150" rx="10" fill="#37474f"/><g fill="#fff" font-family="sans-serif" font-weight="700" font-size="20"><text x="62" y="128">MENU</text></g><g stroke="#fff" stroke-width="4" opacity=".8"><path d="M62 150 H190 M62 176 H170 M62 202 H180"/></g>
    ${[110,290].map(x=>`<path d="M${x} 40 V100" stroke="#5d4037" stroke-width="3"/><path d="M${x-30} 130 Q${x} 90 ${x+30} 130Z" fill="#ffb74d"/>`).join("")}
    <rect x="250" y="300" width="110" height="120" rx="12" fill="#b0bec5"/><rect x="270" y="320" width="70" height="40" rx="6" fill="#455a64"/><rect x="290" y="380" width="30" height="36" rx="4" fill="#fff"/>
    <rect y="420" width="400" height="40" fill="#6d4c41"/><rect y="460" width="400" height="260" fill="#8d6e63"/>
    ${[0,1,2,3,4].map(i=>`<rect x="${10+i*80}" y="480" width="60" height="220" rx="6" fill="#795548"/>`).join("")}`);
  case "salon": return sv(`<rect width="400" height="720" fill="url(#pw)"/>
    <circle cx="200" cy="230" r="110" fill="#ffd54f"/><circle cx="200" cy="230" r="96" fill="#e1f5fe"/><path d="M140 180 Q200 140 260 190" stroke="#fff" stroke-width="10" fill="none" opacity=".7"/>
    ${[40,320].map(x=>`<rect x="${x-20}" y="140" width="60" height="10" rx="4" fill="#bcaaa4"/><rect x="${x-14}" y="110" width="12" height="30" rx="4" fill="#f48fb1"/><rect x="${x+4}" y="100" width="12" height="40" rx="4" fill="#ce93d8"/><rect x="${x+22}" y="118" width="12" height="22" rx="4" fill="#80deea"/>`).join("")}
    <rect y="470" width="400" height="250" fill="#f8bbd0"/><rect y="470" width="400" height="12" fill="#f48fb1"/>
    <circle cx="40" cy="430" r="30" fill="#81c784"/><rect x="26" y="440" width="28" height="36" rx="6" fill="#fff"/>`,
    `<linearGradient id="pw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fce4ec"/><stop offset="1" stop-color="#f8bbd0"/></linearGradient>`);
  case "clinic": return sv(`<rect width="400" height="720" fill="#e3f2fd"/><rect y="0" width="400" height="300" fill="#e8f5e9" opacity=".6"/>
    <rect x="160" y="80" width="80" height="80" rx="12" fill="#fff"/><rect x="190" y="92" width="20" height="56" rx="4" fill="#e53935"/><rect x="172" y="110" width="56" height="20" rx="4" fill="#e53935"/>
    <rect x="30" y="200" width="90" height="120" rx="8" fill="#fff"/><path d="M45 230 H105 M45 255 H95 M45 280 H100" stroke="#90caf9" stroke-width="6"/>
    <rect x="270" y="210" width="100" height="110" rx="8" fill="#b3e5fc"/><circle cx="320" cy="250" r="22" fill="#fff"/>
    <rect y="470" width="400" height="250" fill="#cfd8dc"/><rect y="470" width="400" height="10" fill="#b0bec5"/>`);
  case "store": return sv(`<rect width="400" height="720" fill="#fff8e1"/><rect y="0" width="400" height="50" fill="#ff7043"/><g fill="#fff" font-family="sans-serif" font-weight="800" font-size="24"><text x="130" y="34">SUPERMARKET</text></g>
    ${[120,240,360].map(y=>`<rect x="10" y="${y}" width="380" height="12" fill="#a1887f"/>`+Array.from({length:9},(_,i)=>`<rect x="${18+i*42}" y="${y-56}" width="34" height="56" rx="4" fill="${["#ef5350","#42a5f5","#66bb6a","#ffca28","#ab47bc","#ff7043","#26c6da","#ec407a","#9ccc65"][(i+y/120)%9]}"/>`).join("")).join("")}
    <rect y="470" width="400" height="250" fill="#eceff1"/><path d="M0 560 H400 M0 650 H400" stroke="#cfd8dc" stroke-width="4"/>`);
  case "school": return sv(`<rect width="400" height="720" fill="#fff3e0"/>
    <rect x="40" y="90" width="320" height="200" rx="10" fill="#8d6e63"/><rect x="52" y="102" width="296" height="176" rx="6" fill="#2e7d32"/>
    <g fill="#fff" opacity=".85" font-family="sans-serif" font-weight="700" font-size="34"><text x="80" y="160">A B C</text><text x="200" y="230">1 2 3</text></g>
    <circle cx="340" cy="50" r="26" fill="#fff" stroke="#5d4037" stroke-width="5"/><path d="M340 50 V34 M340 50 H352" stroke="#5d4037" stroke-width="4"/>
    <rect y="470" width="400" height="250" fill="#ffcc80"/><rect y="470" width="400" height="10" fill="#ffb74d"/>`);
  case "party": return sv(`<rect width="400" height="720" fill="url(#pt)"/>
    <path d="M0 40 Q200 110 400 40" stroke="#7e57c2" stroke-width="3" fill="none"/>
    ${Array.from({length:9},(_,i)=>{const x=20+i*45,y=48+Math.sin(i/8*Math.PI)*34;return `<path d="M${x} ${y} l18 0 l-9 26Z" fill="${["#ff5c6c","#ffc83d","#20c997","#4fb3ff","#c18cff"][i%5]}"/>`;}).join("")}
    ${[[50,200,"#ff5c6c"],[340,170,"#4fb3ff"],[300,250,"#ffc83d"],[90,280,"#c18cff"]].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="26" ry="32" fill="${c}"/><path d="M${x} ${y+32} q-6 30 4 70" stroke="#999" fill="none"/>`).join("")}
    <rect y="470" width="400" height="250" fill="#d1c4e9"/>`,
    `<linearGradient id="pt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ede7f6"/><stop offset="1" stop-color="#d1c4e9"/></linearGradient>`);
  case "winter": return sv(`<rect width="400" height="720" fill="url(#wn)"/><circle cx="320" cy="90" r="30" fill="#fffde7"/>
    ${Array.from({length:30},(_,i)=>`<circle cx="${(i*53)%400}" cy="${(i*97)%460}" r="${2+i%3}" fill="#fff" opacity=".8"/>`).join("")}
    <path d="M0 420 L80 300 L160 420Z" fill="#c5cae9"/><path d="M120 420 L230 260 L340 420Z" fill="#9fa8da"/><path d="M60 330 L80 300 L100 330Z M200 300 L230 260 L260 300Z" fill="#fff"/>
    <rect x="300" y="330" width="80" height="90" fill="#8d6e63"/><path d="M290 335 L340 290 L390 335Z" fill="#fff"/><rect x="328" y="370" width="24" height="50" fill="#ffcc80"/>
    <rect y="420" width="400" height="300" fill="#f5f5f5"/>`,
    `<linearGradient id="wn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a237e"/><stop offset="1" stop-color="#5c6bc0"/></linearGradient>`);
  default: return bgSVG("living");
  }
}
const CAT_BG={food:"kitchen",comedy:"living",family:"living",beauty:"salon",oops:"school"};
const REEL_BG={"w1-04":"cafe","w1-12":"cafe","w1-08":"store","w1-21":"store","w1-41":"store","w1-26":"street","w1-23":"street","w1-24":"street","w1-36":"street","w1-18":"street",
  "w1-33":"clinic","w1-29":"school","w1-32":"school","w1-35":"party","w1-25":"party","w1-45":"salon","w1-13":"store","w1-02":"kitchen","w1-10":"kitchen"};
function reelBg(r){return r.bg||REEL_BG[r.id]||CAT_BG[r.c]||"living";}

/* ---------- expressions from the scene emoji ---------- */
const EXP=[[/[😂😄😊🥰😍😋🤩😎🙂😃🎉😁😆🤗]/u,"happy"],[/[😳😱😮😵🤯😲]/u,"surprised"],[/[😤😠🤨😡]/u,"angry"],[/[😢😩😰🥺😣🤒😴😥🥹]/u,"sad"]];
function expOf(e){for(const [re,x] of EXP)if(re.test(e))return x;return "";}

/* ---------- stage control (called from the reels player) ---------- */
function gl(t){try{return [...new Intl.Segmenter().segment(t)].length;}catch(e){return Array.from(t).length;}}
function castOf(r){const out=[];r.s.forEach(s=>{const w=s[3]&&s[3].w;if(w&&!out.includes(w))out.push(w);});return out;}
function actorHTML(id,side){const C=(window.CAST||{})[id];const nm=id==="mimi"?"Mimi":(id==="inas"?(window.NAME_FOR_REELS||"Inas"):(C?C.n:id));
  return `<div class="actor ${side} enter" data-id="${id}"><div class="bob">${charSVG(id)}</div><div class="anm">${nm}</div></div>`;}
window.ReelStage={
  build(el,r){ if(el.dataset.built)return; el.dataset.built="1";
    const bg=el.querySelector(".rbg");bg.innerHTML=bgSVG(reelBg(r))+`<div class="rshade"></div>`;
    const st=el.querySelector(".stage");st.className="stage2";st.innerHTML=`<div class="cam"><div class="actors"></div><div class="props"></div></div>`;
    el._slots=[null,null];el._cast=castOf(r);el._narr=!el._cast.length;
  },
  scene(el,r,i,fresh){
    const s=r.s[i],o=s[3]||{},who=o.w||null;const cam=el.querySelector(".cam");if(!cam)return;
    const acts=cam.querySelector(".actors"),props=cam.querySelector(".props");
    const ex=expOf(s[0]);
    if(el._narr){ // host Mimi presents
      if(!acts.querySelector('[data-id="mimi"]'))acts.innerHTML=actorHTML("mimi","left host");
      props.innerHTML=`<div class="prop big ${gl(s[0])>2?"multi":""}">${s[0]}</div>`;
    } else {
      let slots=el._slots;
      if(fresh||!slots[0]){slots[0]=el._cast[0]||null;slots[1]=el._cast[1]||null;acts.innerHTML=(slots[0]?actorHTML(slots[0],"left"):"")+(slots[1]?actorHTML(slots[1],"right"):"");}
      if(who&&!slots.includes(who)){const keep=el._last;const idx=slots[0]===keep?1:0;slots[idx]=who;const old=acts.querySelector(`.actor.${idx?"right":"left"}`);const tmp=document.createElement("div");tmp.innerHTML=actorHTML(who,idx?"right":"left");if(old)old.replaceWith(tmp.firstChild);else acts.appendChild(tmp.firstChild);}
      props.innerHTML=`<div class="prop ${who?"small":"big"} ${gl(s[0])>2?"multi":""}">${s[0]}</div>`;
    }
    const speaker=el._narr?"mimi":who;
    acts.querySelectorAll(".actor").forEach(a=>{const me=a.dataset.id===speaker;a.classList.toggle("speak",me);a.classList.toggle("idle",!!speaker&&!me);
      const svg=a.querySelector("svg");svg.classList.remove("exp-happy","exp-surprised","exp-angry","exp-sad");if(me&&ex)svg.classList.add("exp-"+ex);});
    if(who)el._last=who;
    cam.classList.remove("z");void cam.offsetWidth;cam.classList.add("z");
  },
  talk(el,on){const id=el._narr?"mimi":el._last;el.querySelectorAll(".actor").forEach(a=>{const svg=a.querySelector("svg");svg.classList.toggle("talk",!!on&&a.dataset.id===id&&a.classList.contains("speak"));});}
};
window.ReelLooks=LOOKS;
})();

// Phone training content.
// say = the caller's line, easy = the same thing in simpler words, r = two good replies
// (both are right), need = words that show she was understood, even with broken grammar.
// {name} slots change on each of the three steps, so every step is a new call to listen to.
const PHONE_KITS=[
  {title:"Stay in control",ar:"إنتِ تتحكمين بالمكالمة",items:[
    ["Hello, this is Inas.","هلو، آني إيناس.","The phone rings. You answer.","التلفون يرن وتجاوبين.","One moment, please."],
    ["Could you say that again, please?","ممكن تعيدين رجاءً؟","You didn't hear them.","ما سمعتيهم زين.","Hello, this is Inas."],
    ["Could you speak slowly, please?","ممكن تحچين على كيفچ رجاءً؟","They talk too fast.","يحچون بسرعة.","Thank you for your help. Goodbye."],
    ["One moment, please.","لحظة، رجاءً.","You need time to think or find a pen.","تحتاجين وقت تفكّرين لو تلگين قلم.","How do you spell that?"],
    ["I'm still learning English.","بعدني أتعلّم إنگليزي.","You want them to be patient.","تريديهم يصبرون عليچ.","Can you text me that, please?"]]},
  {title:"Get the details right",ar:"تأكّدي من التفاصيل",items:[
    ["What does that mean?","شنو معناها؟","They used a word you don't know.","گالوا كلمة ما تعرفيها.","Hello, this is Inas."],
    ["How do you spell that?","شلون تتهجّاها؟","You need to write a name.","تريدين تكتبين اسم.","Could you speak slowly, please?"],
    ["Can you text me that, please?","ممكن تدزّيلي إياها برسالة؟","They give you a long address.","ينطوچ عنوان طويل.","I'm still learning English."],
    ["I'd like an Arabic interpreter, please.","أريد مترجم عربي، رجاءً.","A clinic call is important and hard.","مكالمة العيادة مهمة وصعبة.","How do you spell that?"],
    ["Thank you for your help. Goodbye.","شكراً على المساعدة. مع السلامة.","You have what you need.","أخذتي اللي تحتاجيه.","What does that mean?"]]}
];
const PHONE_RESCUE=[
  ["repeat","🔁","Could you say that again, please?","عيدي رجاءً"],
  ["slow","🐢","Could you speak slowly, please?","على كيفچ"],
  ["mean","🤔","What does that mean?","شنو يعني؟"],
  ["wait","✋","One moment, please.","لحظة"]
];
const PHONE_ANSWERS={repeat:["Sure, no problem.","أكيد، ماكو مشكلة."],slow:["Of course. I'll go slower.","أكيد، راح أحچي أبطأ."],
  mean:["Sure. Let me say it another way.","أكيد، أگولها بطريقة ثانية."],wait:["Take your time.","خذي راحتچ."],miss:["Sorry, I didn't catch that.","آسف، ما سمعت زين."]};
const YES="\\b(yes|yeah|yep|ok|okay|sure|good|great|fine|works?|perfect|right|course)\\b";
const CANT="\\b(can not|not come|change|another|different)\\b|^no$";
const PHONE_CALLS=[
{id:"son",e:"💜",title:"Your son calls",ar:"ابنچ يتصل",who:"My son 💜",dir:"in",voice:"Aiden",
 intro:"Your son is calling, and today you speak only English.",introAr:"ابنچ يتصل، واليوم تحچون بس إنگليزي.",
 vars:[{time:"six",timeAr:"ستة",food:"dolma",foodAr:"دولمة"},{time:"seven",timeAr:"سبعة",food:"chicken and rice",foodAr:"دجاج وتمن"},{time:"five",timeAr:"خمسة",food:"lentil soup",foodAr:"شوربة عدس"}],
 turns:[
  {say:"Hi Mom! It's me. How are you?",ar:"هلو ماما! هذا آني. شلونچ؟",need:"good|fine|well|okay|ok|happy|tired|hi|hello|love|thank",r:[["I'm good, thank you.","آني زينة، شكراً."],["Hi, my love! I'm good.","هلا حبيبي! آني زينة."]]},
  {say:"What are you doing right now?",ar:"شدتسوين هسه؟",easy:"What are you doing?",easyAr:"شدتسوين؟",need:"tea|coffee|home|house|cook|watch|clean|sit|rest|learn|study|eat|drink|nothing|work|kitchen|tv|phone",r:[["I'm drinking tea.","دا أشرب چاي."],["I'm at home.","آني بالبيت."]]},
  {say:"Nice! I'm coming to see you at {time} tonight. Is that okay?",ar:"حلو! جاي أشوفچ الساعة {timeAr} الليلة. زين؟",easy:"I will come at {time}. Okay?",easyAr:"راح أجي الساعة {timeAr}. زين؟",need:YES+"|come|see you",r:[["Yes, that's great!","إي، كلش زين!"],["Okay, see you at {time}.","زين، أشوفك الساعة {timeAr}."]]},
  {say:"Can you make {food}? I miss your cooking.",ar:"تگدرين تسوين {foodAr}؟ مشتاق لأكلچ.",easy:"Please make {food}.",easyAr:"سوّي {foodAr} رجاءً.",need:YES+"|make|cook|will|no|can",r:[["Of course!","أكيد!"],["Yes, I will make it.","إي، راح أسويها."]]},
  {say:"You're the best. Love you, Mom. Bye!",ar:"إنتِ الأحسن. أحبچ ماما. باي!",need:"bye|love|see",r:[["I love you too. Bye!","وآني هم أحبك. باي!"],["Bye! See you tonight.","باي! أشوفك الليلة."]]}],
 check:{q:"What time is he coming?",ar:"يا ساعة جاي؟",key:"time"}},
{id:"wrong",e:"❓",title:"Wrong number",ar:"رقم غلط",who:"Unknown number",dir:"in",voice:"Ryan",
 intro:"You don't know this number. Stay calm, and don't tell a stranger your details.",introAr:"رقم ما تعرفيه. اهدئي، ولا تنطين معلوماتچ لغريب.",
 vars:[{name:"David",nameAr:"ديفيد"},{name:"Susan",nameAr:"سوزان"},{name:"Michael",nameAr:"مايكل"}],
 turns:[
  {say:"Hello, is {name} there, please?",ar:"هلو، {nameAr} موجود رجاءً؟",easy:"I want to talk to {name}.",easyAr:"أريد أحچي ويا {nameAr}.",need:"no|wrong|who|sorry|this is|not",r:[["Sorry, you have the wrong number.","آسفة، الرقم غلط."],["No, sorry.","لا، آسفة."]]},
  {say:"Oh, really? What number is this?",ar:"صدگ؟ هذا يا رقم؟",need:"what|call|wrong|sorry|no|not|which",r:[["What number did you call?","على يا رقم اتصلت؟"],["Sorry, I can't tell you.","آسفة، ما أگدر أگلك."]]},
  {say:"Never mind, it's my mistake. Sorry to bother you!",ar:"ما يخالف، الغلط مني. آسف على الإزعاج!",easy:"It's my mistake. Sorry!",easyAr:"الغلط مني. آسف!",need:"problem|ok|okay|bye|fine|right|worry|goodbye",r:[["No problem. Goodbye!","ماكو مشكلة. مع السلامة!"],["That's okay. Bye!","ما يخالف. باي!"]]}],
 check:{q:"Who did he want to talk to?",ar:"ويا منو چان يريد يحچي؟",key:"name"}},
{id:"pharmacy",e:"💊",title:"The pharmacy calls",ar:"الصيدلية تتصل",who:"Sunny Pharmacy",dir:"in",voice:"Vivian",
 intro:"Your medicine may be ready. Listen for the price.",introAr:"يمكن دواچ جاهز. ركّزي على السعر.",
 vars:[{time:"nine",timeAr:"تسعة",price:"twelve",priceAr:"١٢"},{time:"eight",timeAr:"ثمانية",price:"twenty",priceAr:"٢٠"},{time:"ten",timeAr:"عشرة",price:"fifteen",priceAr:"١٥"}],
 turns:[
  {say:"Hi, this is Sunny Pharmacy. Is this Inas?",ar:"هلو، هنا صيدلية صني. إنتِ إيناس؟",need:"yes|yeah|this is|speaking|inas|i am",r:[["Yes, this is Inas.","إي، آني إيناس."],["Yes, speaking.","إي، تفضلي."]]},
  {say:"Your medicine is ready. You can pick it up until {time} tonight.",ar:"دواچ جاهز. تگدرين تاخذينه لحد الساعة {timeAr} الليلة.",easy:"Your medicine is here. We close at {time}.",easyAr:"دواچ هنا. نسدّ الساعة {timeAr}.",need:YES+"|thank|thanks|come|will|today",r:[["Great, thank you.","زين، شكراً."],["Okay, I'll come today.","زين، أجي اليوم."]]},
  {say:"It's {price} dollars. Is that all right?",ar:"السعر {priceAr} دولار. زين؟",easy:"The price is {price} dollars. Okay?",easyAr:"السعر {priceAr} دولار. زين؟",need:YES+"|card|cash|pay|insurance|why|no",r:[["Yes, that's fine.","إي، زين."],["Okay. Can I pay with a card?","زين. أگدر أدفع بالبطاقة؟"]]},
  {say:"Perfect. Please bring your ID. Any questions?",ar:"تمام. جيبي هويتچ رجاءً. عندچ أي سؤال؟",easy:"Bring your ID card. Do you want to ask me something?",easyAr:"جيبي الهوية. تريدين تسألين شي؟",need:"no|yes|ok|okay|where|what|thank|thanks|bye|question|all",r:[["No, that's all. Thank you.","لا، هذا كل شي. شكراً."],["No, thank you. Goodbye.","لا، شكراً. مع السلامة."]]}],
 bye:["Thank you. Have a good day!","شكراً. يومچ سعيد!"],
 check:{q:"How much is the medicine?",ar:"بيش الدوا؟",key:"price",unit:" dollars"}},
{id:"dentist",e:"🦷",title:"A reminder call",ar:"تذكير بموعد",who:"Bright Smile Dental",dir:"in",voice:"Serena",
 intro:"The dentist's office is calling about your visit. Listen for the day.",introAr:"عيادة الأسنان تتصل على موعدچ. ركّزي على اليوم.",
 vars:[{day:"Monday",dayAr:"الاثنين",time:"ten",timeAr:"عشرة"},{day:"Wednesday",dayAr:"الأربعاء",time:"two",timeAr:"ثنتين"},{day:"Friday",dayAr:"الجمعة",time:"four",timeAr:"أربعة"}],
 turns:[
  {say:"Hello, this is Bright Smile Dental, calling for Inas.",ar:"هلو، هنا عيادة برايت سمايل للأسنان، نريد إيناس.",easy:"This is the dentist. Are you Inas?",easyAr:"هنا طبيب الأسنان. إنتِ إيناس؟",need:"yes|yeah|this is|speaking|inas|i am|hello|hi",r:[["Yes, this is Inas.","إي، آني إيناس."],["Yes, speaking.","إي، تفضلي."]]},
  {say:"I'm calling about your appointment on {day} at {time}. Can you still come?",ar:"أتصل على موعدچ يوم {dayAr} الساعة {timeAr}. بعدچ تگدرين تجين؟",easy:"Your visit is {day} at {time}. Can you come?",easyAr:"موعدچ {dayAr} الساعة {timeAr}. تگدرين تجين؟",need:YES+"|can|come|will|there",
   alt:[CANT,"No problem. You can call us back to change it.","ماكو مشكلة. تگدرين تتصلين بينا وتغيّريه."],r:[["Yes, I'll be there.","إي، راح أكون موجودة."],["Yes, I can come.","إي، أگدر أجي."]]},
  {say:"Please come fifteen minutes early to fill out a form.",ar:"تعالي قبل الموعد بربع ساعة حتى تملين استمارة، رجاءً.",easy:"Come early, please. There is a paper to write.",easyAr:"تعالي من وكت. أكو ورقة لازم تنكتب.",need:YES+"|early|thank|thanks|will|fifteen|15|problem",r:[["Okay, fifteen minutes early.","زين، قبل بربع ساعة."],["Sure, no problem.","أكيد، ماكو مشكلة."]]},
  {say:"Do you know where we are?",ar:"تعرفين وين مكاننا؟",easy:"Do you know our address?",easyAr:"تعرفين عنواننا؟",need:"yes|no|where|address|text|know|send|street",r:[["Yes, I do.","إي، أعرف."],["Can you text me the address?","ممكن تدزّيلي العنوان برسالة؟"]]}],
 bye:["Wonderful. See you then. Goodbye!","ممتاز. نشوفچ وقتها. مع السلامة!"],
 check:{q:"What day is the appointment?",ar:"يا يوم الموعد؟",key:"day"}},
{id:"salonBook",e:"💇‍♀️",title:"Book the salon",ar:"احجزي بالصالون",who:"Rose Hair Salon",dir:"out",voice:"Vivian",
 intro:"You call the salon. You want a haircut on Saturday.",introAr:"إنتِ تتصلين بالصالون. تريدين قصّة شعر يوم السبت.",
 vars:[{a:"eleven",aAr:"١١",b:"three",bAr:"٣",price:"forty-five",priceAr:"٤٥"},{a:"ten",aAr:"١٠",b:"two",bAr:"٢",price:"sixty",priceAr:"٦٠"},{a:"nine",aAr:"٩",b:"four",bAr:"٤",price:"fifty",priceAr:"٥٠"}],
 turns:[
  {say:"Rose Hair Salon, this is Jenny. How can I help you?",ar:"صالون روز، وياچ جيني. شلون أگدر أساعدچ؟",easy:"Hello, this is the salon. What do you need?",easyAr:"هلو، هنا الصالون. شتحتاجين؟",need:"appointment|haircut|hair|book|cut|trim|color",r:[["Hi, I'd like to book a haircut.","هلو، أريد أحجز قصّة شعر."],["A haircut, please.","قصّة شعر، رجاءً."]]},
  {say:"Sure! What day works for you?",ar:"أكيد! يا يوم يناسبچ؟",easy:"Which day do you want?",easyAr:"يا يوم تريدين؟",need:"monday|tuesday|wednesday|thursday|friday|saturday|sunday|today|tomorrow|week|any",r:[["Saturday, please.","السبت، رجاءً."],["Is Saturday okay?","السبت زين؟"]]},
  {say:"Let me see. We have {a} or {b}. Which do you prefer?",ar:"خلّي أشوف. عندنا الساعة {aAr} لو {bAr}. شتفضلين؟",easy:"You can come at {a}, or at {b}.",easyAr:"تگدرين تجين الساعة {aAr} لو {bAr}.",need:"one|two|three|four|five|nine|ten|eleven|\\d+|first|second|morning|afternoon|any|either",r:[["{a}, please.","الساعة {aAr}، رجاءً."],["{b} is better for me.","الساعة {bAr} أحسن إلي."]]},
  {say:"Okay. And your name, please?",ar:"زين. واسمچ رجاءً؟",any:true,r:[["My name is Inas.","اسمي إيناس."],["It's Inas. I, N, A, S.","إيناس. آي، إن، إي، إس."]]},
  {say:"Got it. A haircut is {price} dollars. Anything else today?",ar:"تمام. القصّة بـ{priceAr} دولار. تحتاجين شي ثاني؟",easy:"The price is {price} dollars. Is that all?",easyAr:"السعر {priceAr} دولار. هذا كل شي؟",need:"no|that|all|thank|thanks|yes|ok|okay|bye",r:[["No, that's all. Thank you.","لا، هذا كل شي. شكراً."],["No, thank you. Bye!","لا، شكراً. باي!"]]}],
 bye:["You're all set. See you soon!","كل شي جاهز. نشوفچ قريباً!"],
 check:{q:"How much is the haircut?",ar:"بيش القصّة؟",key:"price",unit:" dollars"}},
{id:"driver",e:"📦",title:"The lost driver",ar:"السايق ضايع",who:"Delivery driver",dir:"in",voice:"Ryan",
 intro:"A driver has your package and can't find your house.",introAr:"السايق عنده طردچ وما دا يلگي بيتچ.",
 vars:[{place:"gas station",placeAr:"محطة البنزين",color:"blue",colorAr:"الأزرگ"},{place:"school",placeAr:"المدرسة",color:"white",colorAr:"الأبيض"},{place:"park",placeAr:"المتنزه",color:"green",colorAr:"الأخضر"}],
 turns:[
  {say:"Hi, I have a package for you, but I can't find your house.",ar:"هلو، عندي طرد إلچ بس ما دا ألگي بيتچ.",easy:"I have your box. Where is your house?",easyAr:"عندي صندوقچ. وين بيتچ؟",need:"where|you|ok|okay|which|street|see|house|near|address|what|sorry",r:[["Okay. Where are you now?","زين. وينك هسه؟"],["What do you see?","شنو دا تشوف؟"]]},
  {say:"I'm next to the {place}. Do I turn left or right?",ar:"آني يم {placeAr}. أدور يسار لو يمين؟",easy:"I am at the {place}. Left or right?",easyAr:"آني يم {placeAr}. يسار لو يمين؟",need:"left|right|straight",r:[["Turn right, please.","دور يمين، رجاءً."],["Go left.","روح يسار."]]},
  {say:"Okay, I see it. Is it the house with the {color} door?",ar:"زين، شفته. هو البيت أبو الباب {colorAr}؟",easy:"Is your door {color}?",easyAr:"بابچ {colorAr}؟",need:YES+"|no|it is|that is|my",r:[["Yes, that's my house.","إي، هذا بيتي."],["Yes, that's it.","إي، هو هذا."]]},
  {say:"Should I leave it at the door?",ar:"أخلّيه يم الباب؟",need:YES+"|no|please|leave|coming|come|wait|door",r:[["Yes, please. Thank you.","إي، رجاءً. شكراً."],["Wait, I'm coming.","انتظر، آني جاية."]]}],
 bye:["No problem. Have a nice day!","ماكو مشكلة. يومچ سعيد!"],
 check:{q:"Where was the driver?",ar:"وين چان السايق؟",key:"place",pre:"At the "}},
{id:"doctor",e:"🩺",title:"Call the doctor",ar:"اتصلي بالطبيب",who:"Dr. Patel's Office",dir:"out",voice:"Serena",
 intro:"You don't feel well. You call for an appointment. Listen for the day.",introAr:"ما تحسّين زينة وتتصلين تحجزين موعد. ركّزي على اليوم.",
 vars:[{day:"Tuesday",dayAr:"الثلاثاء",time:"nine",timeAr:"تسعة"},{day:"Thursday",dayAr:"الخميس",time:"one",timeAr:"وحدة"},{day:"Monday",dayAr:"الاثنين",time:"three",timeAr:"ثلاثة"}],
 turns:[
  {say:"Doctor Patel's office. Can you hold, please?",ar:"عيادة دكتور باتيل. ممكن تنتظرين شوية؟",easy:"Please wait one minute. Okay?",easyAr:"انتظري دقيقة رجاءً. زين؟",need:YES+"|hold|problem|wait",r:[["Yes, sure.","إي، أكيد."],["Okay, no problem.","زين، ماكو مشكلة."]]},
  {say:"Thank you for waiting. How can I help you?",ar:"شكراً على الانتظار. شلون أساعدچ؟",need:"appointment|doctor|see|sick|pain|hurt|hurts|headache|cough|visit",r:[["I need an appointment, please.","أحتاج موعد، رجاءً."],["I'd like to see the doctor.","أريد أشوف الطبيب."]]},
  {say:"Okay. What's the problem today?",ar:"زين. شنو المشكلة اليوم؟",easy:"What hurts?",easyAr:"شنو يوجعچ؟",any:true,r:[["I have a headache.","عندي وجع راس."],["My back hurts.","ظهري يوجعني."]]},
  {say:"I'm sorry to hear that. Would you like an Arabic interpreter for your visit?",ar:"سلامتچ. تريدين مترجم عربي وقت الموعد؟",easy:"Do you want someone who speaks Arabic?",easyAr:"تريدين أحد يحچي عربي؟",need:YES+"|no|please|thank|need",r:[["Yes, please.","إي، رجاءً."],["No, thank you. I can try.","لا، شكراً. أگدر أحاول."]]},
  {say:"The doctor can see you on {day} at {time}. Does that work?",ar:"الطبيب يگدر يشوفچ يوم {dayAr} الساعة {timeAr}. يناسبچ؟",easy:"Come on {day} at {time}. Okay?",easyAr:"تعالي يوم {dayAr} الساعة {timeAr}. زين؟",need:YES+"|text|thank",
   alt:[CANT,"I understand. I'll save this time, and you can call us to change it.","أفهمچ. أحجزلچ هالوقت وتگدرين تتصلين وتغيّريه."],r:[["Yes, that works.","إي، يناسبني."],["Yes. Can you text me the time?","إي. ممكن تدزّيلي الوقت برسالة؟"]]}],
 bye:["You're all set. Feel better soon!","كل شي جاهز. سلامتچ!"],
 check:{q:"What day is the appointment?",ar:"يا يوم الموعد؟",key:"day"}},
{id:"salonMove",e:"🔄",title:"A change of plans",ar:"تغيّر الموعد",who:"Rose Hair Salon",dir:"in",voice:"Vivian",
 intro:"The salon is calling. Something has changed. Listen for the new day.",introAr:"الصالون يتصل. صار تغيير. ركّزي على اليوم الجديد.",
 vars:[{day:"Tuesday",dayAr:"الثلاثاء",time:"eleven",timeAr:"١١"},{day:"Sunday",dayAr:"الأحد",time:"two",timeAr:"٢"},{day:"Thursday",dayAr:"الخميس",time:"four",timeAr:"٤"}],
 turns:[
  {say:"Hi Inas, it's Jenny from Rose Hair Salon. Do you have a minute?",ar:"هلو إيناس، آني جيني من صالون روز. عندچ دقيقة؟",easy:"Hi, this is the salon. Can we talk?",easyAr:"هلو، هنا الصالون. نگدر نحچي؟",need:YES+"|hi|hello|speaking",r:[["Yes, of course.","إي، أكيد."],["Hi Jenny. Yes, I do.","هلو جيني. إي، عندي."]]},
  {say:"I'm so sorry, Maria is sick. Can we move your appointment to {day}?",ar:"كلش آسفة، ماريا مريضة. نگدر ننقل موعدچ ليوم {dayAr}؟",easy:"Maria is not here today. Can you come on {day}?",easyAr:"ماريا مو هنا اليوم. تگدرين تجين يوم {dayAr}؟",need:YES+"|time|problem|can|come",
   alt:[CANT,"I understand. I'll keep it for now, and you can call me back.","أفهمچ. أخلّيه هسه وتگدرين تتصلين بيّ."],r:[["Yes, that's okay.","إي، ما يخالف."],["Okay. I hope she feels better.","زين. إن شاء الله تتحسن."]]},
  {say:"Thank you! It's the same time, {time} o'clock. Is that good?",ar:"شكراً! نفس الوقت، الساعة {timeAr}. زين؟",easy:"Come at {time}. Okay?",easyAr:"تعالي الساعة {timeAr}. زين؟",need:YES+"|thank|problem|o ?clock|eleven|two|four|\\d+",r:[["Yes, that's good.","إي، زين."],["Okay, {time} o'clock.","زين، الساعة {timeAr}."]]},
  {say:"Great. We'll take ten dollars off. Sorry again!",ar:"تمام. راح ننزّل عشر دولارات. نعتذر مرة ثانية!",easy:"You will pay ten dollars less.",easyAr:"راح تدفعين أقل بعشر دولارات.",need:"thank|thanks|ok|okay|great|good|problem|nice|bye|worry",r:[["Thank you so much!","شكراً جزيلاً!"],["No problem. Thank you.","ماكو مشكلة. شكراً."]]}],
 bye:["See you on {day}. Bye!","نشوفچ يوم {dayAr}. باي!"],
 check:{q:"What is the new day?",ar:"شنو اليوم الجديد؟",key:"day"}},
{id:"menu",e:"🤖",title:"The robot menu",ar:"القائمة الآلية",who:"City Clinic",dir:"out",voice:"Serena",robot:true,
 intro:"A recording answers. You are a new patient and you want an appointment. Listen, then press the number.",introAr:"تجاوبچ آلة. إنتِ مريضة جديدة وتريدين موعد. اسمعي وبعدها اضغطي الرقم.",
 vars:[{h:"one",a:"two",p:"three",hAr:"١",aAr:"٢",pAr:"٣",key:"2",n:"one",nAr:"١",o:"two",oAr:"٢",nkey:"1",when:"today",whenAr:"اليوم"},{h:"two",a:"four",p:"one",hAr:"٢",aAr:"٤",pAr:"١",key:"4",n:"two",nAr:"٢",o:"one",oAr:"١",nkey:"2",when:"tomorrow",whenAr:"باچر"},{h:"five",a:"three",p:"two",hAr:"٥",aAr:"٣",pAr:"٢",key:"3",n:"seven",nAr:"٧",o:"eight",oAr:"٨",nkey:"7",when:"in one hour",whenAr:"بعد ساعة"}],
 turns:[
  {say:"Thank you for calling City Clinic. For English, press one.",ar:"شكراً لاتصالك بسيتي كلينيك. للإنگليزية اضغطي واحد.",key:"1"},
  {say:"For hours and directions, press {h}. For appointments, press {a}. For the pharmacy, press {p}.",ar:"للدوام والعنوان اضغطي {hAr}. للمواعيد اضغطي {aAr}. للصيدلية اضغطي {pAr}.",key:"{key}"},
  {say:"If you are a new patient, press {n}. If you have been here before, press {o}.",ar:"إذا مريضة جديدة اضغطي {nAr}. إذا جاية قبل اضغطي {oAr}.",key:"{nkey}"},
  {say:"Please say your name after the beep.",ar:"گولي اسمچ بعد الصفّارة، رجاءً.",beep:true,any:true,r:[["My name is Inas.","اسمي إيناس."],["Hello, I am Inas.","هلو، آني إيناس."]]}],
 bye:["Thank you. Someone will call you back {when}. Goodbye.","شكراً. راح يتصلون بيچ {whenAr}. مع السلامة."],
 check:{q:"When will they call you back?",ar:"شوكت يتصلون بيچ؟",key:"when"}},
{id:"voicemail",e:"📼",title:"Leave a message",ar:"اتركي رسالة صوتية",who:"Green Street Apartments",dir:"out",voice:"Aiden",robot:true,
 intro:"Your kitchen sink is broken. You call the building manager, and nobody answers.",introAr:"مغسلة المطبخ خربانة. تتصلين بمدير البناية ومحد يجاوب.",
 vars:[{name:"Carlos",nameAr:"كارلوس"},{name:"Kevin",nameAr:"كيفن"},{name:"Peter",nameAr:"پيتر"}],
 turns:[
  {say:"Hi, this is {name} at Green Street Apartments. I can't answer right now. Please leave a message after the beep.",ar:"هلو، آني {nameAr} من شقق گرين ستريت. ما أگدر أجاوب هسه. اتركوا رسالة بعد الصفّارة.",beep:true,task:"Say who you are.",taskAr:"گولي منو إنتِ.",any:true,r:[["Hello, this is Inas.","هلو، آني إيناس."],["Hi, my name is Inas. I live in apartment five.","هلو، اسمي إيناس. ساكنة بالشقة خمسة."]]},
  {task:"Say what is wrong.",taskAr:"گولي شنو المشكلة.",any:true,r:[["My kitchen sink is broken.","مغسلة المطبخ خربانة."],["I have a problem with my sink.","عندي مشكلة بالمغسلة."]]},
  {task:"Ask for a call back.",taskAr:"اطلبي يتصلون بيچ.",need:"call|back|phone|number|please|thank|bye",r:[["Please call me back. Thank you.","اتصلوا بيّ رجاءً. شكراً."],["Can you call me today, please?","ممكن تتصل بيّ اليوم رجاءً؟"]]}],
 check:{q:"Whose voicemail was it?",ar:"بريد منو چان؟",key:"name"}},
{id:"internet",e:"📶",title:"The internet is down",ar:"الإنترنت مگطوع",who:"QuickNet Help",dir:"out",voice:"Ryan",
 intro:"Your internet stopped working. You call for help.",introAr:"الإنترنت مالچ وگف. تتصلين حتى يساعدوچ.",
 vars:[{n:"ten",nAr:"١٠"},{n:"thirty",nAr:"٣٠"},{n:"twenty",nAr:"٢٠"}],
 turns:[
  {say:"Thank you for calling QuickNet, my name is Eric. What can I do for you?",ar:"شكراً لاتصالك بكويك نت، آني إيريك. شگدر أسوّيلچ؟",easy:"Hello, I'm Eric. What is the problem?",easyAr:"هلو، آني إيريك. شنو المشكلة؟",need:"internet|wifi|wi fi|not work|slow|down|help|broken|online",r:[["My internet is not working.","الإنترنت مالي ما يشتغل."],["No internet. Please help me.","ماكو إنترنت. ساعدني رجاءً."]]},
  {say:"I'm sorry about that. When did it stop working?",ar:"نعتذر عن هالشي. شوكت وگف؟",easy:"When did the problem start?",easyAr:"شوكت بدت المشكلة؟",need:"today|yesterday|morning|night|ago|last|hour|hours|day|days|now|afternoon",r:[["It stopped this morning.","وگف اليوم الصبح."],["Yesterday.","البارحة."]]},
  {say:"Okay. Please unplug the box, wait {n} seconds, and plug it back in.",ar:"زين. افصلي الجهاز من الكهرباء، انتظري {nAr} ثانية، ورجّعيه.",easy:"Take the cable out. Wait {n} seconds. Put it back.",easyAr:"طلّعي الكيبل. انتظري {nAr} ثانية. رجّعيه.",need:YES+"|done|wait|moment|did|minute|second|seconds|unplug|cable",r:[["Okay, I'm doing it now.","زين، دا أسويها هسه."],["Okay, I did it.","زين، سوّيتها."]]},
  {say:"Do you see a green light now?",ar:"تشوفين ضوه أخضر هسه؟",need:"yes|yeah|green|see|work|working|light",alt:["^no|not|red","That's okay. We'll send someone to your home tomorrow.","ما يخالف. راح ندزّ أحد لبيتچ باچر."],r:[["Yes, I see it.","إي، أشوفه."],["Yes, it's green.","إي، أخضر."]]},
  {say:"All right. Is there anything else I can help you with?",ar:"زين. أگدر أساعدچ بشي ثاني؟",easy:"Is that all?",easyAr:"هذا كل شي؟",need:"no|that|all|thank|thanks|yes|bye|goodbye",r:[["No, that's all. Thank you.","لا، هذا كل شي. شكراً."],["No, thank you. Goodbye.","لا، شكراً. مع السلامة."]]}],
 bye:["Thanks for calling. Have a great day!","شكراً لاتصالچ. يومچ سعيد!"],
 check:{q:"How many seconds did he say to wait?",ar:"چم ثانية گال تنتظرين؟",key:"n",unit:" seconds"}},
{id:"scam",e:"🛡️",title:"The fake call",ar:"مكالمة نصب",who:"Unknown number",dir:"in",voice:"Ryan",hang:true,
 intro:"Some callers lie to get your money. You never have to be polite to them. Say no, or just hang up.",introAr:"أكو ناس يكذبون حتى ياخذون فلوسچ. مو لازم تجاملينهم. گولي لا، أو بس سدّي التلفون.",
 vars:[{who:"your bank",whoAr:"البنك مالچ"},{who:"the government",whoAr:"الحكومة"},{who:"the electric company",whoAr:"شركة الكهرباء"}],
 turns:[
  {say:"Hello, this is {who}. There is a big problem with your account.",ar:"هلو، هنا {whoAr}. أكو مشكلة چبيرة بحسابچ.",need:"who|what|which|problem|no|not|call|bye|hello|yes|ok|okay",r:[["Who is this, please?","منو وياي رجاءً؟"],["What is the problem?","شنو المشكلة؟"]]},
  {say:"You must pay right now, or you will be in trouble! Tell me your card number.",ar:"لازم تدفعين هسه لو تصير مشكلة! گوليلي رقم بطاقتچ.",easy:"Give me your card number now!",easyAr:"انطيني رقم بطاقتچ هسه!",need:"no|not|never|bye|goodbye|call",trap:"\\b(yes|ok|okay|sure)\\b|\\d",r:[["No. I don't give my number on the phone.","لا. ما أنطي رقمي بالتلفون."],["No. I will call the real number.","لا. راح أتصل بالرقم الحقيقي."]]},
  {say:"Don't hang up! Just tell me the code on your phone!",ar:"لا تسدّين! بس گوليلي الرمز اللي وصل لتلفونچ!",need:"no|not|never|bye|goodbye|stop",trap:"\\b(yes|ok|okay|sure)\\b|\\d",r:[["No. Goodbye.","لا. مع السلامة."],["No. Don't call me again.","لا. لا تتصل بيّ مرة ثانية."]]}],
 check:{q:"Who did he say he was?",ar:"منو گال هو؟",key:"who"}}
];
// Real calls, from easiest to hardest. Each has a script she can read aloud.
const PHONE_REAL=[
  ["son","💜","One English minute","دقيقة إنگليزي","Ask your son to call you. Speak only English for one minute.","خلّي ابنچ يتصل بيچ، واحچوا إنگليزي بس دقيقة.",["Hello, this is Inas.","I'm good, thank you."]],
  ["listen","👂","Just listen","بس اسمعي","Call a big store after it closes. Listen to the recording, then hang up. You don't have to speak.","اتصلي بمحل چبير بعد ما يسدّ. اسمعي التسجيل وسدّي. ما تحتاجين تحچين.",[]],
  ["hours","🕘","Ask one question","سؤال واحد","Call a store and ask when it closes.","اتصلي بمحل واسألي شوكت يسدّ.",["Hi, what time do you close today?","Thank you for your help. Goodbye."]],
  ["price","💇‍♀️","Ask a price","اسألي عن سعر","Call a salon and ask how much a haircut is.","اتصلي بصالون واسألي بيش القصّة.",["Hi, how much is a haircut?","Thank you for your help. Goodbye."]],
  ["answer","📲","Answer a call","جاوبي مكالمة","Next time your pharmacy or doctor calls, answer it yourself.","من تتصل الصيدلية لو الطبيب، جاوبي إنتِ.",["Hello, this is Inas.","Could you speak slowly, please?"]],
  ["book","📅","Make an appointment","احجزي موعد","Book something yourself: the salon, the dentist or the doctor.","احجزي بنفسچ: صالون، طبيب أسنان، لو طبيب.",["Hi, I'd like to make an appointment.","Can you text me that, please?"]]
];

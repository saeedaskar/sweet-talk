const WORLDS = [
{id:"home", emoji:"🏡", title:"Home Sweet Home", ar:"البيت الحلو", place:"California", c1:"#ff7ab8", c2:"#c2185b", deco:["🌴","🍊","☀️","🏠"],
 levels:[
  {title:"Hello!", ar:"مرحباً!",
   words:[["hello","مرحباً","👋"],["good morning","صباح الخير","☀️"],["good night","تصبحين على خير","🌙"],["thank you","شكراً","🙏"],["please","من فضلك","💐"]],
   sentences:[
    {en:"Hello, my name is Inas.", ar:"مرحباً، اسمي إيناس.", gap:"is", opts:["is","am","are"]},
    {en:"Nice to meet you.", ar:"تشرفت بمعرفتك.", gap:"to", opts:["to","at","with"]},
    {en:"Thank you very much.", ar:"شكراً جزيلاً."},
    {en:"Good morning, how are you?", ar:"صباح الخير، كيف حالك؟", gap:"are", opts:["are","is","am"]}]},
  {title:"My Family", ar:"عائلتي",
   tip:[["I am from…","أنا من…"],["I live in…","أعيش في…"],["my son","ابني"],["my family","عائلتي"]],
   words:[["family","عائلة","👨‍👩‍👦"],["son","ابن","👦"],["mother","أم","👩"],["house","بيت","🏠"],["friend","صديق","🤝"]],
   sentences:[
    {en:"I love my family.", ar:"أحب عائلتي.", gap:"my", opts:["my","me","I"]},
    {en:"This is my son.", ar:"هذا ابني.", gap:"is", opts:["is","are","am"]},
    {en:"I am from Iraq.", ar:"أنا من العراق.", gap:"from", opts:["from","to","at"]},
    {en:"I live in California.", ar:"أعيش في كاليفورنيا.", gap:"in", opts:["in","on","at"]}]},
  {title:"In My Kitchen", ar:"في مطبخي",
   words:[["tea","شاي","🍵"],["coffee","قهوة","☕"],["bread","خبز","🍞"],["rice","رز","🍚"],["water","ماء","💧"]],
   sentences:[
    {en:"I drink tea in the morning.", ar:"أشرب الشاي في الصباح.", gap:"in", opts:["in","on","at"]},
    {en:"I want some water, please.", ar:"أريد بعض الماء من فضلك.", gap:"some", opts:["some","an","many"]},
    {en:"The bread is hot.", ar:"الخبز ساخن.", gap:"is", opts:["is","are","am"]},
    {en:"I cook rice with chicken.", ar:"أطبخ الرز مع الدجاج.", gap:"with", opts:["with","to","at"]}]},
  {title:"I Like It!", ar:"أحبه!",
   tip:[["I like tea.","أحب الشاي."],["I don't like fish.","لا أحب السمك."],["Do you like cake?","هل تحب الكعك؟"],["He likes / She likes","هو يحب / هي تحب (+s)"]],
   words:[["chicken","دجاج","🍗"],["fish","سمك","🐟"],["cake","كعكة","🍰"],["soup","شوربة","🍲"]],
   sentences:[
    {en:"I like chicken.", ar:"أحب الدجاج."},
    {en:"I don't like fish.", ar:"لا أحب السمك.", gap:"don't", opts:["don't","not","no"]},
    {en:"Do you like cake?", ar:"هل تحب الكعك؟", gap:"Do", opts:["Do","Are","Is"]},
    {en:"My son likes soup.", ar:"ابني يحب الشوربة.", gap:"likes", opts:["likes","like","liking"]}]}
 ]},
{id:"grocery", emoji:"🛒", title:"The Grocery Store", ar:"السوبرماركت", place:"California", c1:"#3ee0b0", c2:"#0f8f6c", deco:["🥕","🍎","🥖","🧺"],
 levels:[
  {title:"Fruits", ar:"الفواكه",
   tip:[["a banana · a lemon","نستخدم a مع أغلب الكلمات"],["an apple · an orange","ونستخدم an قبل a e i o u"]],
   words:[["apple","تفاحة","🍎"],["banana","موزة","🍌"],["orange","برتقالة","🍊"],["grapes","عنب","🍇"],["watermelon","بطيخ","🍉"]],
   sentences:[
    {en:"I want an apple.", ar:"أريد تفاحة.", gap:"an", opts:["an","a","two"]},
    {en:"The bananas are yellow.", ar:"الموز أصفر.", gap:"are", opts:["are","is","am"]},
    {en:"I love watermelon in summer.", ar:"أحب البطيخ في الصيف.", gap:"in", opts:["in","on","at"]},
    {en:"Grapes are my favorite fruit.", ar:"العنب فاكهتي المفضلة.", gap:"my", opts:["my","me","I"]}]},
  {title:"Vegetables", ar:"الخضروات",
   words:[["tomato","طماطم","🍅"],["potato","بطاطا","🥔"],["onion","بصل","🧅"],["carrot","جزر","🥕"],["garlic","ثوم","🧄"]],
   sentences:[
    {en:"I need tomatoes and onions.", ar:"أحتاج طماطم وبصل.", gap:"and", opts:["and","at","to"]},
    {en:"Where are the potatoes?", ar:"أين البطاطا؟", gap:"are", opts:["are","is","am"]},
    {en:"I make soup with carrots.", ar:"أعمل الشوربة بالجزر.", gap:"with", opts:["with","to","at"]}]},
  {title:"Shopping Talk", ar:"كلام التسوق",
   tip:[["I want to buy…","أريد أن أشتري…"],["I need to go…","أحتاج أن أذهب…"],["want + to + verb","أريد + أن + فعل"]],
   words:[["money","نقود","💵"],["card","بطاقة","💳"],["bag","كيس","🛍️"],["price","سعر","🏷️"]],
   sentences:[
    {en:"How much is this?", ar:"بكم هذا؟", gap:"much", opts:["much","many","very"]},
    {en:"I want to buy milk.", ar:"أريد أن أشتري حليباً.", gap:"to", opts:["to","for","at"]},
    {en:"Can I pay with a card?", ar:"هل يمكنني الدفع بالبطاقة؟", gap:"with", opts:["with","on","at"]},
    {en:"I need a bag, please.", ar:"أحتاج كيساً من فضلك.", gap:"a", opts:["a","an","many"]}]},
  {title:"At the Bakery", ar:"في المخبز",
   words:[["cookies","بسكويت","🍪"],["milk","حليب","🥛"],["cheese","جبن","🧀"],["eggs","بيض","🥚"]],
   sentences:[
    {en:"Do you have fresh bread?", ar:"هل عندكم خبز طازج؟", gap:"have", opts:["have","has","is"]},
    {en:"I would like six eggs.", ar:"أريد ست بيضات.", gap:"like", opts:["like","likes","liking"]},
    {en:"The cheese is for my son.", ar:"الجبن لابني.", gap:"for", opts:["for","at","on"]},
    {en:"Here you go.", ar:"تفضل."}]}
 ]},
{id:"yosemite", emoji:"🏞️", title:"Road Trip: Yosemite", ar:"رحلة إلى يوسمايت", place:"California", c1:"#5cbcff", c2:"#1565c0", deco:["🌲","⛰️","🦌","🏕️"],
 levels:[
  {title:"Nature", ar:"الطبيعة",
   words:[["mountain","جبل","⛰️"],["tree","شجرة","🌲"],["river","نهر","🏞️"],["car","سيارة","🚗"],["bear","دب","🐻"]],
   sentences:[
    {en:"The mountain is very big.", ar:"الجبل كبير جداً.", gap:"very", opts:["very","many","much"]},
    {en:"We go by car.", ar:"نذهب بالسيارة.", gap:"by", opts:["by","with","at"]},
    {en:"Look, there is a bear!", ar:"انظر، هناك دب!", gap:"is", opts:["is","are","am"]}]},
  {title:"In, On, At", ar:"in و on و at",
   tip:[["IN = inside","في / داخل — in the box"],["ON = on top","على / فوق — on the table"],["AT = a place or a time","عند / في — at home, at 5 o'clock"]],
   words:[["phone","هاتف","📱"],["box","صندوق","📦"],["bed","سرير","🛏️"],["door","باب","🚪"]],
   sentences:[
    {en:"The phone is on the table.", ar:"الهاتف على الطاولة.", gap:"on", opts:["on","in","to"]},
    {en:"The cat is in the box.", ar:"القطة في الصندوق.", gap:"in", opts:["in","to","from"]},
    {en:"I am at home.", ar:"أنا في البيت.", gap:"at", opts:["at","in","on"]},
    {en:"See you at 5 o'clock.", ar:"أراك الساعة الخامسة.", gap:"at", opts:["at","in","on"]}]},
  {title:"To, From, With", ar:"إلى، من، مع",
   tip:[["TO → going to a place","إلى"],["FROM → where it starts","من"],["WITH → together","مع"]],
   sentences:[
    {en:"I go to the park with my son.", ar:"أذهب إلى الحديقة مع ابني.", gap:"to", opts:["to","at","on"]},
    {en:"We drove from Los Angeles to Yosemite.", ar:"قدنا من لوس أنجلوس إلى يوسمايت.", gap:"from", opts:["from","with","at"]},
    {en:"I want to go with you.", ar:"أريد أن أذهب معك.", gap:"with", opts:["with","at","of"]},
    {en:"This gift is from my son.", ar:"هذه الهدية من ابني.", gap:"from", opts:["from","on","at"]}]},
  {title:"Where Is It?", ar:"أين هو؟",
   words:[["left","يسار","⬅️"],["right","يمين","➡️"],["near","قريب","📍"],["far","بعيد","🔭"],["bathroom","حمام","🚻"]],
   sentences:[
    {en:"Excuse me, where is the bathroom?", ar:"عفواً، أين الحمام؟", gap:"where", opts:["where","who","when"]},
    {en:"Turn left at the corner.", ar:"انعطفي يساراً عند الزاوية.", gap:"at", opts:["at","to","of"]},
    {en:"Is it far from here?", ar:"هل هو بعيد من هنا؟", gap:"from", opts:["from","to","with"]},
    {en:"The hotel is near the lake.", ar:"الفندق قريب من البحيرة."}]}
 ]},
{id:"istanbul", emoji:"🕌", title:"Istanbul, Here I Come!", ar:"إسطنبول، أنا قادمة!", place:"Türkiye", c1:"#ffab4a", c2:"#e65100", deco:["🧿","⛴️","🌷","🫖"],
 levels:[
  {title:"At the Airport", ar:"في المطار",
   words:[["passport","جواز السفر","🛂"],["ticket","تذكرة","🎫"],["plane","طائرة","✈️"],["suitcase","حقيبة سفر","🧳"],["airport","مطار","🛫"]],
   sentences:[
    {en:"Here is my passport.", ar:"تفضل، هذا جواز سفري.", gap:"my", opts:["my","me","I"]},
    {en:"My flight is at 10 o'clock.", ar:"رحلتي الساعة العاشرة.", gap:"at", opts:["at","in","on"]},
    {en:"I am going to Istanbul.", ar:"أنا ذاهبة إلى إسطنبول.", gap:"to", opts:["to","at","in"]},
    {en:"This is my suitcase.", ar:"هذه حقيبتي."}]},
  {title:"At the Hotel", ar:"في الفندق",
   tip:[["on the 5th floor","في الطابق الخامس — نقول on وليس in"]],
   words:[["hotel","فندق","🏨"],["room","غرفة","🛌"],["key","مفتاح","🔑"],["breakfast","فطور","🥐"],["elevator","مصعد","🛗"]],
   sentences:[
    {en:"I have a reservation.", ar:"عندي حجز.", gap:"a", opts:["a","an","is"]},
    {en:"What time is breakfast?", ar:"متى موعد الفطور؟", gap:"time", opts:["time","clock","watch"]},
    {en:"Can I have the key, please?", ar:"هل يمكنني أخذ المفتاح من فضلك؟", gap:"Can", opts:["Can","Am","Are"]},
    {en:"My room is on the fifth floor.", ar:"غرفتي في الطابق الخامس.", gap:"on", opts:["on","in","at"]}]},
  {title:"Exploring the City", ar:"نستكشف المدينة",
   words:[["market","سوق","🏪"],["boat","قارب","⛴️"],["mosque","مسجد","🕌"],["picture","صورة","📸"],["sea","بحر","🌊"]],
   sentences:[
    {en:"Can you take a picture of me?", ar:"هل يمكنك أن تلتقط صورة لي؟", gap:"of", opts:["of","to","at"]},
    {en:"How do I get to the market?", ar:"كيف أصل إلى السوق؟", gap:"to", opts:["to","at","in"]},
    {en:"I want to see the sea.", ar:"أريد أن أرى البحر.", gap:"to", opts:["to","for","at"]},
    {en:"This place is beautiful!", ar:"هذا المكان جميل!"}]},
  {title:"Turkish Food", ar:"الأكل التركي",
   words:[["kebab","كباب","🥙"],["ice cream","آيس كريم","🍦"],["dessert","حلويات","🍮"],["spicy","حار","🌶️"],["sweet","حلو","🍯"]],
   sentences:[
    {en:"Is it spicy?", ar:"هل هو حار؟", gap:"Is", opts:["Is","Are","Do"]},
    {en:"I would like a kebab, please.", ar:"أريد كباباً من فضلك.", gap:"a", opts:["a","an","many"]},
    {en:"This dessert is very sweet.", ar:"هذه الحلوى حلوة جداً.", gap:"very", opts:["very","many","much"]},
    {en:"Turkish tea is delicious.", ar:"الشاي التركي لذيذ."}]}
 ]},
{id:"italy", emoji:"🍕", title:"Italy: Pizza & Pasta", ar:"إيطاليا: بيتزا ومعكرونة", place:"Italy", c1:"#ff6b6b", c2:"#b71c1c", deco:["🍝","🛶","🍋","🧀"],
 fact:"🎤 Fun fact: Kadim Al Sahir filmed his song “Akrahouha” on the canals of Venice!",
 levels:[
  {title:"Italian Food", ar:"الأكل الإيطالي",
   words:[["pizza","بيتزا","🍕"],["pasta","معكرونة","🍝"],["salad","سلطة","🥗"],["olives","زيتون","🫒"],["juice","عصير","🧃"]],
   sentences:[
    {en:"Pizza is my favorite food.", ar:"البيتزا أكلتي المفضلة.", gap:"my", opts:["my","me","I"]},
    {en:"I want pasta with cheese.", ar:"أريد معكرونة بالجبن.", gap:"with", opts:["with","to","at"]},
    {en:"The salad is fresh.", ar:"السلطة طازجة.", gap:"is", opts:["is","are","am"]}]},
  {title:"At the Restaurant", ar:"في المطعم",
   words:[["waiter","نادل","🤵"],["menu","قائمة الطعام","📋"],["table","طاولة","🍽️"],["bill","الحساب","🧾"],["fork","شوكة","🍴"]],
   sentences:[
    {en:"A table for two, please.", ar:"طاولة لشخصين من فضلك.", gap:"for", opts:["for","to","with"]},
    {en:"Can I see the menu, please?", ar:"هل يمكنني رؤية القائمة من فضلك؟", gap:"see", opts:["see","look","watch"]},
    {en:"I would like the pasta.", ar:"أريد المعكرونة."},
    {en:"Can I have the bill, please?", ar:"هل يمكنني الحصول على الحساب من فضلك؟", gap:"have", opts:["have","has","am"]}]},
  {title:"Was It Good?", ar:"هل كان لذيذاً؟",
   tip:[["is → was","كان (لشخص أو شيء واحد)"],["are → were","كانوا (للجمع)"],["cook → cooked","أطبخ → طبخت"]],
   sentences:[
    {en:"The food was delicious!", ar:"كان الطعام لذيذاً!", gap:"was", opts:["was","were","be"]},
    {en:"We were very happy.", ar:"كنا سعداء جداً.", gap:"were", opts:["were","was","be"]},
    {en:"Yesterday I cooked pasta.", ar:"أمس طبخت المعكرونة.", gap:"cooked", opts:["cooked","cook","cooking"]},
    {en:"I ate too much!", ar:"أكلت كثيراً جداً!"}]},
  {title:"Venice", ar:"البندقية",
   words:[["gondola","جندول","🛶"],["bridge","جسر","🌉"],["city","مدينة","🏙️"],["beautiful","جميل","✨"],["love","حب","❤️"]],
   sentences:[
    {en:"I took a boat in Venice.", ar:"ركبت قارباً في البندقية.", gap:"in", opts:["in","on","of"]},
    {en:"The city is so beautiful.", ar:"المدينة جميلة جداً."},
    {en:"I fell in love with Italy.", ar:"وقعت في حب إيطاليا.", gap:"with", opts:["with","to","at"]},
    {en:"I want to come back.", ar:"أريد أن أعود.", gap:"to", opts:["to","for","at"]}]}
 ]},
{id:"coffee", emoji:"☕", title:"Coffee with Friends", ar:"قهوة مع الأصدقاء", place:"Everyday life", c1:"#c18cff", c2:"#6a1b9a", deco:["🧁","💬","🛋️","🫶"],
 levels:[
  {title:"Small Talk", ar:"دردشة",
   tip:[["How are you?","كيف حالك؟"],["I'm fine, thank you. And you?","أنا بخير، شكراً. وأنت؟"],["I'm = I am","أنا"]],
   sentences:[
    {en:"How are you today?", ar:"كيف حالك اليوم؟", gap:"are", opts:["are","is","am"]},
    {en:"I'm fine, thank you. And you?", ar:"أنا بخير، شكراً. وأنت؟"},
    {en:"What's your name?", ar:"ما اسمك؟", gap:"your", opts:["your","you","you're"]},
    {en:"Where are you from?", ar:"من أين أنت؟", gap:"from", opts:["from","of","with"]},
    {en:"I'm from Iraq, and I live here now.", ar:"أنا من العراق، وأعيش هنا الآن."}]},
  {title:"How Do You Feel?", ar:"كيف تشعرين؟",
   words:[["happy","سعيدة","😊"],["tired","متعبة","😴"],["hungry","جائعة","😋"],["cold","بردانة","🥶"],["sick","مريضة","🤒"]],
   sentences:[
    {en:"I am very tired today.", ar:"أنا متعبة جداً اليوم.", gap:"am", opts:["am","is","are"]},
    {en:"Are you hungry?", ar:"هل أنت جائع؟", gap:"Are", opts:["Are","Is","Do"]},
    {en:"I feel happy with my family.", ar:"أشعر بالسعادة مع عائلتي.", gap:"with", opts:["with","to","at"]}]},
  {title:"At the Doctor", ar:"عند الطبيب",
   words:[["doctor","طبيب","👩‍⚕️"],["medicine","دواء","💊"],["headache","صداع","🤕"],["pain","ألم","😣"],["appointment","موعد","📅"]],
   sentences:[
    {en:"I have a headache.", ar:"عندي صداع.", gap:"a", opts:["a","an","many"]},
    {en:"I have an appointment at 3 o'clock.", ar:"عندي موعد الساعة الثالثة.", gap:"an", opts:["an","a","many"]},
    {en:"My back hurts.", ar:"ظهري يؤلمني."},
    {en:"I need to see a doctor.", ar:"أحتاج أن أرى طبيباً.", gap:"to", opts:["to","for","at"]}]},
  {title:"On the Phone", ar:"على الهاتف",
   tip:[["Can you speak slowly, please?","جملة سحرية! استعمليها كثيراً 🪄"],["Sorry, I don't understand.","آسفة، لا أفهم."]],
   sentences:[
    {en:"Can you speak slowly, please?", ar:"هل يمكنك التحدث ببطء من فضلك؟", gap:"Can", opts:["Can","Is","Are"]},
    {en:"Can you repeat that, please?", ar:"هل يمكنك إعادة ذلك من فضلك؟"},
    {en:"Sorry, I don't understand.", ar:"آسفة، لا أفهم.", gap:"don't", opts:["don't","not","no"]},
    {en:"My English is not very good.", ar:"لغتي الإنجليزية ليست جيدة جداً.", gap:"is", opts:["is","am","are"]},
    {en:"I am learning English!", ar:"أنا أتعلم الإنجليزية!", gap:"learning", opts:["learning","learn","learns"]}]}
 ]},
{id:"xmas", emoji:"🎄", title:"Swiss Christmas Village", ar:"قرية عيد الميلاد في سويسرا", place:"Switzerland", c1:"#2ecc71", c2:"#c0392b", deco:["❄️","🎁","⛄","🔔"],
 levels:[
  {title:"Winter Words", ar:"كلمات الشتاء",
   words:[["snow","ثلج","❄️"],["snowman","رجل الثلج","⛄"],["scarf","وشاح","🧣"],["gloves","قفازات","🧤"],["fireplace","مدفأة","🔥"]],
   sentences:[
    {en:"It is very cold today.", ar:"الجو بارد جداً اليوم.", gap:"very", opts:["very","many","much"]},
    {en:"Let's make a snowman.", ar:"هيا نصنع رجل ثلج.", gap:"a", opts:["a","an","many"]},
    {en:"I wear my scarf in winter.", ar:"ألبس وشاحي في الشتاء.", gap:"in", opts:["in","on","at"]}]},
  {title:"Christmas Time", ar:"وقت عيد الميلاد",
   words:[["Christmas tree","شجرة عيد الميلاد","🎄"],["gift","هدية","🎁"],["star","نجمة","⭐"],["lights","أضواء","💡"],["Santa","بابا نويل","🎅"]],
   sentences:[
    {en:"Merry Christmas!", ar:"عيد ميلاد مجيد!"},
    {en:"I bought a gift for my son.", ar:"اشتريت هدية لابني.", gap:"for", opts:["for","to","at"]},
    {en:"The tree has many lights.", ar:"في الشجرة أضواء كثيرة.", gap:"many", opts:["many","much","very"]},
    {en:"We put a star on the tree.", ar:"نضع نجمة على الشجرة.", gap:"on", opts:["on","of","to"]}]},
  {title:"Christmas Kitchen", ar:"مطبخ عيد الميلاد",
   words:[["gingerbread","كعك الزنجبيل","🍪"],["turkey","ديك رومي","🦃"],["pie","فطيرة","🥧"],["candy","حلوى","🍬"]],
   sentences:[
    {en:"We bake cookies at Christmas.", ar:"نخبز الكعك في عيد الميلاد.", gap:"at", opts:["at","to","of"]},
    {en:"The turkey smells so good!", ar:"رائحة الديك الرومي طيبة جداً!"},
    {en:"Would you like some pie?", ar:"هل تريد بعض الفطيرة؟", gap:"some", opts:["some","many","an"]},
    {en:"Dinner is ready!", ar:"العشاء جاهز!", gap:"is", opts:["is","are","am"]}]},
  {title:"Happy New Year", ar:"سنة سعيدة",
   tip:[["I will…","سوف… / سـ"],["I will speak","سأتحدث"],["I will travel","سأسافر"]],
   sentences:[
    {en:"Happy New Year!", ar:"سنة جديدة سعيدة!"},
    {en:"Next year, I will speak English.", ar:"في السنة القادمة، سأتحدث الإنجليزية.", gap:"will", opts:["will","am","was"]},
    {en:"I will travel to Switzerland.", ar:"سأسافر إلى سويسرا.", gap:"to", opts:["to","at","of"]},
    {en:"I am proud of myself.", ar:"أنا فخورة بنفسي.", gap:"of", opts:["of","with","at"]}]}
 ]}
];
(window.MORE_WORLDS||[]).forEach(w=>{if(!WORLDS.find(x=>x.id===w.id))WORLDS.push(w);});
if(window.WORLD_ORDER){const by={};WORLDS.forEach(w=>by[w.id]=w);const ord=window.WORLD_ORDER.map(id=>by[id]).filter(Boolean);WORLDS.filter(w=>!ord.includes(w)).forEach(w=>ord.push(w));WORLDS.splice(0,WORLDS.length,...ord);}

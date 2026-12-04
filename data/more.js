/* =========================================================
   📚 MORE WORLDS (8 new × 4 levels) + bonus game foods + sticker album
   Same format as the worlds inside index.html.
   ========================================================= */
window.WORLD_ORDER = ["home","grocery","health","yosemite","errands","driving","istanbul","homeland","italy","job","coffee","paris","dubai","xmas","market"];

window.MORE_WORLDS = [
{id:"health", emoji:"🏃‍♀️", title:"Feeling Good", ar:"صحتي ولياقتي", place:"Everyday life", c1:"#4be3a0", c2:"#0e8f6a", deco:["🥗","💧","👟","🧘‍♀️"],
 levels:[
  {title:"My Body", ar:"جسمي",
   words:[["hand","يد","✋"],["foot","قدم","🦶"],["eye","عين","👁️"],["ear","أذن","👂"],["mouth","فم","👄"]],
   sentences:[
    {en:"I wash my hands.", ar:"أغسل يديّ.", gap:"my", opts:["my","me","I"]},
    {en:"My feet hurt after walking.", ar:"قدماي تؤلمانني بعد المشي.", gap:"after", opts:["after","at","of"]},
    {en:"I can hear you.", ar:"أستطيع سماعك.", gap:"can", opts:["can","am","is"]},
    {en:"Open your mouth, please.", ar:"افتحي فمكِ من فضلك."}]},
  {title:"Let's Move!", ar:"هيا نتحرك!",
   tip:[["I walk every day.","أمشي كل يوم."],["I like to swim.","أحب السباحة."],["Let's go for a walk!","هيا نتمشى!"]],
   words:[["walk","يمشي","🚶‍♀️"],["run","يركض","🏃‍♀️"],["swim","يسبح","🏊‍♀️"],["dance","يرقص","💃"],["stretch","تمارين الإطالة","🧘‍♀️"]],
   sentences:[
    {en:"I walk for thirty minutes every day.", ar:"أمشي لمدة ثلاثين دقيقة كل يوم.", gap:"for", opts:["for","since","at"]},
    {en:"Let's go for a walk!", ar:"هيا نتمشى!", gap:"for", opts:["for","to","at"]},
    {en:"I like to dance in the kitchen.", ar:"أحب الرقص في المطبخ.", gap:"to", opts:["to","for","at"]},
    {en:"Swimming is good for you.", ar:"السباحة مفيدة لكِ.", gap:"good", opts:["good","well","goodly"]}]},
  {title:"Healthy Food", ar:"أكل صحي",
   words:[["vegetables","خضار","🥦"],["fruit","فاكهة","🍓"],["fried food","أكل مقلي","🍟"],["nuts","مكسرات","🥜"],["healthy","صحي","💪"]],
   sentences:[
    {en:"I eat more vegetables now.", ar:"آكل خضاراً أكثر الآن.", gap:"more", opts:["more","much","very"]},
    {en:"I drink eight glasses of water a day.", ar:"أشرب ثمانية أكواب ماء في اليوم.", gap:"of", opts:["of","for","with"]},
    {en:"Fried food is not healthy.", ar:"الأكل المقلي ليس صحياً.", gap:"not", opts:["not","no","don't"]},
    {en:"Fruit is a healthy snack.", ar:"الفاكهة وجبة خفيفة صحية."}]},
  {title:"My Goals", ar:"أهدافي",
   tip:[["I want to lose weight.","أريد أن أخسر وزناً."],["I want to get fit.","أريد أن أصبح رشيقة."],["Little by little!","خطوة بخطوة!"]],
   words:[["weight","وزن","⚖️"],["goal","هدف","🎯"],["gym","نادي رياضي","🏋️‍♀️"],["steps","خطوات","👣"],["sleep","نوم","🛌"]],
   sentences:[
    {en:"I want to lose weight.", ar:"أريد أن أخسر وزناً.", gap:"lose", opts:["lose","loss","lost"]},
    {en:"My goal is ten thousand steps a day.", ar:"هدفي عشرة آلاف خطوة في اليوم.", gap:"is", opts:["is","are","am"]},
    {en:"I go to the gym three times a week.", ar:"أذهب إلى النادي ثلاث مرات في الأسبوع.", gap:"times", opts:["times","time","timing"]},
    {en:"I feel stronger every day!", ar:"أشعر أنني أقوى كل يوم!", gap:"stronger", opts:["stronger","strongly","more strong"]}]}
 ]},
{id:"errands", emoji:"🏦", title:"Errands in Town", ar:"مشاوير في المدينة", place:"California", c1:"#7fd1ff", c2:"#3949ab", deco:["🏦","📮","💊","🧾"],
 levels:[
  {title:"At the Pharmacy", ar:"في الصيدلية",
   words:[["pharmacist","صيدلي","🧑‍⚕️"],["prescription","وصفة طبية","📄"],["pills","حبوب","💊"],["cough","سعال","😷"],["cold medicine","دواء الزكام","🤧"]],
   sentences:[
    {en:"I need to pick up my prescription.", ar:"أحتاج أن أستلم وصفتي الطبية.", gap:"up", opts:["up","on","in"]},
    {en:"Do you have something for a cough?", ar:"هل عندكم شيء للسعال؟", gap:"for", opts:["for","to","at"]},
    {en:"How many pills a day?", ar:"كم حبة في اليوم؟", gap:"many", opts:["many","much","more"]},
    {en:"Take one pill after breakfast.", ar:"خذي حبة واحدة بعد الفطور.", gap:"after", opts:["after","of","on"]}]},
  {title:"At the Bank", ar:"في البنك",
   words:[["bank","بنك","🏦"],["account","حساب","📒"],["ATM","صراف آلي","🏧"],["coins","عملات معدنية","🪙"],["password","كلمة السر","🔒"]],
   sentences:[
    {en:"I want to open an account.", ar:"أريد أن أفتح حساباً.", gap:"an", opts:["an","a","many"]},
    {en:"Where is the ATM?", ar:"أين الصراف الآلي؟", gap:"is", opts:["is","are","am"]},
    {en:"I want to take out some cash.", ar:"أريد أن أسحب بعض النقود.", gap:"out", opts:["out","off","up"]},
    {en:"Never share your password.", ar:"لا تشاركي كلمة السر أبداً."}]},
  {title:"Paying Bills", ar:"دفع الفواتير",
   words:[["electricity","كهرباء","⚡"],["rent","إيجار","🏘️"],["internet","إنترنت","🌐"],["online","أونلاين / عبر الإنترنت","💻"]],
   sentences:[
    {en:"The rent is due on the first.", ar:"الإيجار مستحق في أول الشهر.", gap:"on", opts:["on","in","at"]},
    {en:"I pay the electricity bill online.", ar:"أدفع فاتورة الكهرباء أونلاين."},
    {en:"How much is the internet bill?", ar:"كم فاتورة الإنترنت؟", gap:"much", opts:["much","many","long"]},
    {en:"Can I pay with my phone?", ar:"هل يمكنني الدفع بهاتفي؟", gap:"with", opts:["with","at","of"]}]},
  {title:"At the Post Office", ar:"في مكتب البريد",
   words:[["letter","رسالة","✉️"],["package","طرد","📦"],["post office","مكتب البريد","🏤"],["mailbox","صندوق البريد","📫"]],
   sentences:[
    {en:"I want to send this package to Texas.", ar:"أريد أن أرسل هذا الطرد إلى تكساس.", gap:"to", opts:["to","at","for"]},
    {en:"How long does it take?", ar:"كم يستغرق من الوقت؟", gap:"long", opts:["long","far","very"]},
    {en:"I need a stamp for this letter.", ar:"أحتاج طابعاً لهذه الرسالة.", gap:"for", opts:["for","to","at"]},
    {en:"Please write your address here.", ar:"من فضلك اكتبي عنوانكِ هنا."}]}
 ]},
{id:"driving", emoji:"🚗", title:"Behind the Wheel", ar:"خلف المقود", place:"Driving & the DMV", c1:"#ffd54f", c2:"#ef6c00", deco:["🚦","🛑","🚙","🪪"],
 levels:[
  {title:"Car Words", ar:"كلمات السيارة",
   words:[["gas station","محطة بنزين","⛽"],["seat belt","حزام الأمان","💺"],["wheel","عجلة القيادة","🛞"],["mirror","مرآة","🪞"]],
   sentences:[
    {en:"Put on your seat belt.", ar:"اربطي حزام الأمان.", gap:"on", opts:["on","in","up"]},
    {en:"Check your mirrors before you turn.", ar:"افحصي المرايا قبل أن تنعطفي.", gap:"before", opts:["before","from","of"]},
    {en:"I need to get gas.", ar:"أحتاج أن أعبّئ بنزين.", gap:"to", opts:["to","for","at"]},
    {en:"Both hands on the wheel!", ar:"كلتا يديكِ على المقود!", gap:"on", opts:["on","in","at"]}]},
  {title:"Road Signs", ar:"إشارات الطريق",
   tip:[["STOP = stop completely","قفي تماماً"],["YIELD = let others go first","أعطي الأولوية للآخرين"],["Red · Yellow · Green","أحمر: قفي · أصفر: خففي · أخضر: انطلقي"]],
   words:[["stop sign","إشارة قف","🛑"],["traffic light","إشارة المرور","🚦"],["speed limit","حد السرعة","🏎️"],["crosswalk","ممر المشاة","🚸"]],
   sentences:[
    {en:"Stop at the red light.", ar:"قفي عند الإشارة الحمراء.", gap:"at", opts:["at","on","to"]},
    {en:"Slow down at the yellow light.", ar:"خففي السرعة عند الإشارة الصفراء.", gap:"down", opts:["down","up","off"]},
    {en:"The speed limit is thirty-five miles per hour.", ar:"حد السرعة خمسة وثلاثون ميلاً في الساعة.", gap:"per", opts:["per","of","to"]},
    {en:"Always stop for people in the crosswalk.", ar:"توقفي دائماً للمشاة في ممر العبور.", gap:"for", opts:["for","to","at"]}]},
  {title:"The Driving Test", ar:"اختبار القيادة",
   tip:[["Turn left / Turn right","انعطفي يساراً / يميناً"],["Change lanes","غيّري المسار"],["Park the car","اركني السيارة"],["Back up","ارجعي للخلف"]],
   words:[["lane","مسار","🛣️"],["park","يركن السيارة","🅿️"],["turn signal","إشارة الانعطاف","↪️"],["examiner","الممتحِن","🧑‍💼"]],
   sentences:[
    {en:"Use your turn signal.", ar:"استعملي إشارة الانعطاف.", gap:"your", opts:["your","you","you're"]},
    {en:"Change lanes to the left.", ar:"غيّري المسار إلى اليسار.", gap:"to", opts:["to","at","of"]},
    {en:"Park behind the white car.", ar:"اركني خلف السيارة البيضاء.", gap:"behind", opts:["behind","of","to"]},
    {en:"You passed the test!", ar:"لقد نجحتِ في الاختبار!", gap:"passed", opts:["passed","past","pass"]}]},
  {title:"At the DMV", ar:"في دائرة المرور",
   words:[["driver's license","رخصة القيادة","🪪"],["written test","الاختبار الكتابي","📝"],["form","استمارة","🗒️"],["eye test","فحص النظر","👓"]],
   sentences:[
    {en:"I have an appointment for a driver's license.", ar:"عندي موعد لرخصة القيادة.", gap:"for", opts:["for","to","at"]},
    {en:"Please fill out this form.", ar:"من فضلك املئي هذه الاستمارة.", gap:"out", opts:["out","up","off"]},
    {en:"Read the letters on the wall.", ar:"اقرئي الحروف على الحائط.", gap:"on", opts:["on","in","at"]},
    {en:"I'm ready for the written test.", ar:"أنا جاهزة للاختبار الكتابي.", gap:"for", opts:["for","to","at"]}]}
 ]},
{id:"homeland", emoji:"🌴", title:"Talking About Home", ar:"أحكي عن بلدي", place:"Iraq & Jordan", c1:"#ffb74d", c2:"#6d4c41", deco:["🌴","🐪","🏺","🫖"],
 levels:[
  {title:"Where I'm From", ar:"من أين أنا",
   words:[["country","بلد","🗺️"],["palm tree","نخلة","🌴"],["desert","صحراء","🏜️"],["hot weather","جو حار","🥵"]],
   sentences:[
    {en:"Iraq is a country in the Middle East.", ar:"العراق بلد في الشرق الأوسط.", gap:"in", opts:["in","on","at"]},
    {en:"There are many palm trees in Iraq.", ar:"يوجد الكثير من النخيل في العراق.", gap:"many", opts:["many","much","very"]},
    {en:"In summer, it is very hot.", ar:"في الصيف، الجو حار جداً.", gap:"In", opts:["In","On","At"]},
    {en:"I visited Jordan, too.", ar:"زرت الأردن أيضاً."}]},
  {title:"My Family Back Home", ar:"عائلتي هناك",
   words:[["aunt","عمة / خالة","👩‍🦱"],["uncle","عم / خال","👨‍🦱"],["cousin","ابن العم / ابن الخال","🧒"],["video call","مكالمة فيديو","🤳"]],
   sentences:[
    {en:"I call my family every week.", ar:"أتصل بعائلتي كل أسبوع.", gap:"every", opts:["every","all","many"]},
    {en:"I miss my family.", ar:"أشتاق لعائلتي.", gap:"miss", opts:["miss","missing","misses"]},
    {en:"We talk on video calls.", ar:"نتكلم بمكالمات الفيديو.", gap:"on", opts:["on","at","of"]},
    {en:"My cousin has three children.", ar:"ابن عمي عنده ثلاثة أطفال.", gap:"has", opts:["has","have","is"]}]},
  {title:"Iraqi Food for Friends", ar:"أحكي لأصدقائي عن الأكل العراقي",
   words:[["grilled fish","سمك مشوي","🐟"],["flatbread","خبز","🫓"],["lamb","لحم غنم","🍖"],["cardamom","هيل","🌿"]],
   sentences:[
    {en:"Masgouf is grilled fish from Iraq.", ar:"المسكوف سمك مشوي من العراق.", gap:"from", opts:["from","to","at"]},
    {en:"You should try it!", ar:"يجب أن تجربيه!"},
    {en:"We eat it with bread and salad.", ar:"نأكله مع الخبز والسلطة.", gap:"with", opts:["with","to","at"]},
    {en:"I can cook it for you.", ar:"أستطيع أن أطبخه لكِ.", gap:"for", opts:["for","to","at"]}]},
  {title:"Weddings & Parties", ar:"الأعراس والحفلات",
   words:[["wedding","عرس","💒"],["bride","عروس","👰‍♀️"],["music","موسيقى","🎶"],["guests","ضيوف","👥"]],
   sentences:[
    {en:"Iraqi weddings are big and loud!", ar:"الأعراس العراقية كبيرة وصاخبة!", gap:"are", opts:["are","is","am"]},
    {en:"Everybody dances all night.", ar:"الجميع يرقصون طوال الليل.", gap:"dances", opts:["dances","dancing","danced to"]},
    {en:"The bride looks beautiful.", ar:"العروس تبدو جميلة.", gap:"looks", opts:["looks","look","looking"]},
    {en:"We invited three hundred guests!", ar:"دعونا ثلاثمئة ضيف!"}]}
 ]},
{id:"job", emoji:"💼", title:"My First Job", ar:"وظيفتي الأولى", place:"One day… 💼", c1:"#90caf9", c2:"#283593", deco:["💼","📋","☕","⭐"],
 levels:[
  {title:"Jobs", ar:"المهن",
   words:[["cook","طبّاخ / طبّاخة","👩‍🍳"],["nurse","ممرّض / ممرّضة","🧑‍⚕️"],["hairdresser","مصففة شعر","💇‍♀️"],["babysitter","جليسة أطفال","🍼"],["cashier","أمين صندوق","💰"]],
   sentences:[
    {en:"I am a very good cook.", ar:"أنا طبّاخة ماهرة جداً.", gap:"a", opts:["a","an","many"]},
    {en:"She works at a hospital.", ar:"هي تعمل في مستشفى.", gap:"at", opts:["at","on","to"]},
    {en:"He works as a cashier.", ar:"هو يعمل أمين صندوق.", gap:"as", opts:["as","of","at"]},
    {en:"What do you do?", ar:"ما هو عملكِ؟", gap:"do", opts:["do","does","doing"]}]},
  {title:"My Skills", ar:"مهاراتي",
   tip:[["I can cook.","أستطيع الطبخ."],["I am good at…","أنا ماهرة في…"],["I am friendly and hardworking.","أنا ودودة ومجتهدة."]],
   words:[["friendly","ودود","🤗"],["hardworking","مجتهد","🐝"],["organized","منظّم","🗂️"],["patient","صبور","⏳"],["skill","مهارة","🛠️"]],
   sentences:[
    {en:"I am good at cooking.", ar:"أنا ماهرة في الطبخ.", gap:"at", opts:["at","in","on"]},
    {en:"I can speak Arabic and English.", ar:"أستطيع التحدث بالعربية والإنجليزية.", gap:"can", opts:["can","am","does"]},
    {en:"I am very patient with children.", ar:"أنا صبورة جداً مع الأطفال.", gap:"with", opts:["with","to","at"]},
    {en:"I learn new things fast.", ar:"أتعلم أشياء جديدة بسرعة.", gap:"fast", opts:["fast","fastly","fasting"]}]},
  {title:"The Job Interview", ar:"مقابلة العمل",
   words:[["interview","مقابلة","🗣️"],["experience","خبرة","⭐"],["full-time","دوام كامل","🕘"],["part-time","دوام جزئي","🕐"]],
   sentences:[
    {en:"Tell me about yourself.", ar:"حدّثيني عن نفسكِ.", gap:"about", opts:["about","of","for"]},
    {en:"I have five years of experience.", ar:"عندي خمس سنوات من الخبرة.", gap:"of", opts:["of","for","in"]},
    {en:"I can work part-time.", ar:"أستطيع العمل بدوام جزئي."},
    {en:"When can you start?", ar:"متى يمكنكِ البدء؟", gap:"When", opts:["When","Who","What"]}]},
  {title:"First Day at Work", ar:"أول يوم في العمل",
   words:[["boss","المدير / المديرة","👩‍💼"],["coworker","زميل عمل","🧑‍🤝‍🧑"],["lunch break","استراحة الغداء","🥪"],["schedule","جدول العمل","📆"]],
   sentences:[
    {en:"Nice to meet you. I'm the new cook.", ar:"تشرفت. أنا الطبّاخة الجديدة.", gap:"new", opts:["new","news","newly"]},
    {en:"What time is my lunch break?", ar:"متى استراحة الغداء؟", gap:"time", opts:["time","clock","watch"]},
    {en:"Can you show me how to do this?", ar:"هل يمكنكِ أن تريني كيف أفعل هذا؟", gap:"how", opts:["how","who","why"]},
    {en:"I'm proud of my first job!", ar:"أنا فخورة بوظيفتي الأولى!", gap:"of", opts:["of","with","at"]}]}
 ]},
{id:"paris", emoji:"🗼", title:"Paris, City of Love", ar:"باريس، مدينة الحب", place:"France", c1:"#f48fb1", c2:"#5e35b1", deco:["🥐","🎨","💐","🧀"],
 levels:[
  {title:"At the Café", ar:"في المقهى",
   words:[["croissant","كرواسون","🥐"],["hot chocolate","شوكولاتة ساخنة","🍫"],["crêpe","كريب","🥞"]],
   sentences:[
    {en:"Two croissants, please.", ar:"قطعتا كرواسون، من فضلك."},
    {en:"I would like a hot chocolate.", ar:"أريد شوكولاتة ساخنة.", gap:"a", opts:["a","an","many"]},
    {en:"Can we sit outside?", ar:"هل يمكننا الجلوس في الخارج؟", gap:"outside", opts:["outside","outer","outing"]},
    {en:"The view is beautiful from here.", ar:"المنظر جميل من هنا.", gap:"from", opts:["from","of","at"]}]},
  {title:"Sightseeing", ar:"زيارة المعالم",
   words:[["Eiffel Tower","برج إيفل","🗼"],["museum","متحف","🏛️"],["painting","لوحة","🖼️"],["tour","جولة","🚌"]],
   sentences:[
    {en:"How do I get to the Eiffel Tower?", ar:"كيف أصل إلى برج إيفل؟", gap:"to", opts:["to","at","in"]},
    {en:"The museum opens at nine.", ar:"المتحف يفتح الساعة التاسعة.", gap:"at", opts:["at","on","in"]},
    {en:"I love this painting!", ar:"أحب هذه اللوحة!", gap:"this", opts:["this","these","those"]},
    {en:"Let's take a bus tour.", ar:"هيا نأخذ جولة بالحافلة.", gap:"a", opts:["a","an","many"]}]},
  {title:"Shopping in Paris", ar:"التسوق في باريس",
   words:[["perfume","عطر","🌸"],["dress","فستان","👗"],["handbag","حقيبة يد","👜"],["fitting room","غرفة القياس","🪞"]],
   sentences:[
    {en:"Can I try this dress on?", ar:"هل يمكنني تجربة هذا الفستان؟", gap:"on", opts:["on","in","up"]},
    {en:"Do you have it in a bigger size?", ar:"هل عندكم مقاس أكبر؟", gap:"bigger", opts:["bigger","biggest","more big"]},
    {en:"Where is the fitting room?", ar:"أين غرفة القياس؟", gap:"is", opts:["is","are","am"]},
    {en:"It's too expensive!", ar:"إنه غالٍ جداً!", gap:"too", opts:["too","to","two"]}]},
  {title:"Asking for Help", ar:"طلب المساعدة",
   tip:[["Excuse me…","عفواً…"],["Do you speak English?","هل تتحدث الإنجليزية؟"],["I'm lost.","أنا تائهة."]],
   sentences:[
    {en:"Excuse me, do you speak English?", ar:"عفواً، هل تتحدث الإنجليزية؟", gap:"speak", opts:["speak","say","tell"]},
    {en:"I'm lost. Can you help me?", ar:"أنا تائهة. هل تساعدني؟", gap:"help", opts:["help","helping","helps"]},
    {en:"Where is the nearest metro station?", ar:"أين أقرب محطة مترو؟", gap:"nearest", opts:["nearest","near","nearly"]},
    {en:"Thank you so much for your help!", ar:"شكراً جزيلاً على مساعدتك!", gap:"for", opts:["for","to","of"]}]}
 ]},
{id:"dubai", emoji:"🏙️", title:"Dazzling Dubai", ar:"دبي المبهرة", place:"UAE", c1:"#ffd54f", c2:"#00897b", deco:["🐪","🏜️","💎","🌇"],
 levels:[
  {title:"Numbers & Prices", ar:"الأرقام والأسعار",
   tip:[["10 ten · 20 twenty · 50 fifty","عشرة · عشرون · خمسون"],["100 one hundred","مئة"],["How much is it?","بكم هذا؟"]],
   words:[["hundred","مئة","💯"],["thousand","ألف","💰"],["cheap","رخيص","🤑"],["expensive","غالي","💎"]],
   sentences:[
    {en:"How much is this bag?", ar:"بكم هذه الحقيبة؟", gap:"much", opts:["much","many","long"]},
    {en:"It's one hundred dirhams.", ar:"سعرها مئة درهم.", gap:"hundred", opts:["hundred","hundreds","hundredth"]},
    {en:"That's too expensive. Can you give me a discount?", ar:"هذا غالٍ جداً. هل تعطيني خصماً؟"},
    {en:"This one is cheaper.", ar:"هذا أرخص.", gap:"cheaper", opts:["cheaper","cheapest","more cheap"]}]},
  {title:"At the Mall", ar:"في المول",
   words:[["food court","ساحة الطعام","🍔"],["aquarium","حوض الأسماك","🐠"],["gold","ذهب","🥇"],["shop","متجر","🏬"]],
   sentences:[
    {en:"The mall is very big!", ar:"المول كبير جداً!", gap:"very", opts:["very","many","much"]},
    {en:"Let's meet at the food court.", ar:"لنلتقِ في ساحة الطعام.", gap:"at", opts:["at","on","to"]},
    {en:"I'm looking for a gold necklace.", ar:"أبحث عن عقد ذهب.", gap:"for", opts:["for","to","of"]},
    {en:"The aquarium is on the ground floor.", ar:"حوض الأسماك في الطابق الأرضي.", gap:"on", opts:["on","in","at"]}]},
  {title:"Desert Safari", ar:"رحلة الصحراء",
   words:[["camel","جمل","🐪"],["sand","رمل","🏖️"],["sunset","غروب الشمس","🌇"],["night sky","سماء الليل","🌌"]],
   sentences:[
    {en:"I want to ride a camel!", ar:"أريد أن أركب جملاً!", gap:"ride", opts:["ride","drive","sit"]},
    {en:"The sand is very hot.", ar:"الرمل ساخن جداً.", gap:"is", opts:["is","are","am"]},
    {en:"Look at the beautiful sunset!", ar:"انظري إلى الغروب الجميل!", gap:"at", opts:["at","to","on"]},
    {en:"We ate dinner under the stars.", ar:"تعشينا تحت النجوم.", gap:"under", opts:["under","in","of"]}]},
  {title:"At the Hotel Pool", ar:"عند مسبح الفندق",
   words:[["pool","مسبح","🏊"],["towel","منشفة","🧺"],["sunglasses","نظارة شمسية","🕶️"],["umbrella","مظلة","⛱️"]],
   sentences:[
    {en:"Can I have a towel, please?", ar:"ممكن منشفة من فضلك؟", gap:"a", opts:["a","an","many"]},
    {en:"Don't forget your sunglasses.", ar:"لا تنسي نظارتكِ الشمسية.", gap:"Don't", opts:["Don't","Not","No"]},
    {en:"I'm going to relax by the pool.", ar:"سأسترخي بجانب المسبح.", gap:"by", opts:["by","of","to"]},
    {en:"This is the best vacation ever!", ar:"هذه أفضل عطلة على الإطلاق!", gap:"best", opts:["best","better","good"]}]}
 ]},
{id:"market", emoji:"🎅", title:"Christmas Market", ar:"سوق عيد الميلاد", place:"Christmas time", c1:"#ff5252", c2:"#1b5e20", deco:["🎄","🍪","🧣","🕯️"],
 levels:[
  {title:"At the Market Stalls", ar:"عند أكشاك السوق",
   words:[["candle","شمعة","🕯️"],["snow globe","كرة الثلج","🔮"],["roasted nuts","مكسرات محمّصة","🌰"]],
   sentences:[
    {en:"How much is this candle?", ar:"بكم هذه الشمعة؟", gap:"this", opts:["this","these","those"]},
    {en:"These snow globes are so pretty!", ar:"كرات الثلج هذه جميلة جداً!", gap:"These", opts:["These","This","That"]},
    {en:"I'll take two, please.", ar:"سآخذ اثنتين من فضلك."},
    {en:"The roasted nuts smell amazing!", ar:"رائحة المكسرات المحمّصة رائعة!", gap:"smell", opts:["smell","smells","smelling"]}]},
  {title:"Christmas Shopping", ar:"تسوق الهدايا",
   words:[["sweater","كنزة صوف","🧶"],["toy","لعبة","🧸"],["ribbon","شريط","🎀"],["greeting card","بطاقة تهنئة","💌"]],
   sentences:[
    {en:"I'm buying a sweater for my son.", ar:"أشتري كنزة لابني.", gap:"for", opts:["for","to","at"]},
    {en:"Can you wrap it, please?", ar:"هل يمكنكِ تغليفها من فضلك؟", gap:"wrap", opts:["wrap","rap","wrapping"]},
    {en:"I need a card for my friend.", ar:"أحتاج بطاقة لصديقتي.", gap:"for", opts:["for","to","at"]},
    {en:"This toy is for my neighbor's kid.", ar:"هذه اللعبة لطفل جارتي.", gap:"neighbor's", opts:["neighbor's","neighbors","neighbor"]}]},
  {title:"Winter Fun", ar:"متعة الشتاء",
   words:[["ice skating","التزلج على الجليد","⛸️"],["sled","مزلجة","🛷"],["warm socks","جوارب دافئة","🧦"]],
   sentences:[
    {en:"Let's go ice skating!", ar:"هيا نتزلج على الجليد!", gap:"go", opts:["go","going","went"]},
    {en:"Hold my hand, I'm scared!", ar:"امسك يدي، أنا خائفة!", gap:"my", opts:["my","me","I"]},
    {en:"My nose is so cold.", ar:"أنفي بارد جداً.", gap:"is", opts:["is","are","am"]},
    {en:"I wear warm socks in winter.", ar:"ألبس جوارب دافئة في الشتاء.", gap:"warm", opts:["warm","warmly","warmth"]}]},
  {title:"Christmas Dinner Talk", ar:"حديث عشاء عيد الميلاد",
   tip:[["Could you pass the…?","هل يمكنك أن تناولني…؟"],["This is delicious!","هذا لذيذ!"],["Merry Christmas, everyone!","عيد ميلاد مجيد للجميع!"]],
   sentences:[
    {en:"Could you pass the salt, please?", ar:"هل يمكنك أن تناولني الملح من فضلك؟", gap:"pass", opts:["pass","passing","passed"]},
    {en:"Everything is delicious!", ar:"كل شيء لذيذ!", gap:"is", opts:["is","are","am"]},
    {en:"Thank you for inviting me.", ar:"شكراً لدعوتكم لي.", gap:"for", opts:["for","to","of"]},
    {en:"Merry Christmas, everyone!", ar:"عيد ميلاد مجيد للجميع!"}]}
 ]}
];

/* 🍬 Bonus game pieces: [emoji, singular, plural, arabic] */
window.BONUS_ITEMS = [
 ["🍎","apple","apples","تفاح"],["🍋","lemon","lemons","ليمون"],["🍇","grape","grapes","عنب"],["🍊","orange","oranges","برتقال"],
 ["🍓","strawberry","strawberries","فراولة"],["🍌","banana","bananas","موز"],["🥕","carrot","carrots","جزر"],["🍅","tomato","tomatoes","طماطم"],
 ["🧁","cupcake","cupcakes","كب كيك"],["🍩","donut","donuts","دونات"],["🍪","cookie","cookies","بسكويت"],["🍬","candy","candies","حلوى"],
 ["🥐","croissant","croissants","كرواسون"],["🍒","cherry","cherries","كرز"],["🍑","peach","peaches","خوخ"],["🥝","kiwi","kiwis","كيوي"]
];

/* 🎁 Sticker album: [word, arabic, emoji, set] */
window.STICKER_SETS = {food:{n:"Food",ar:"أكل",e:"🍲"},travel:{n:"Travel",ar:"سفر",e:"✈️"},home:{n:"Home",ar:"البيت",e:"🏠"},beauty:{n:"Beauty",ar:"جمال",e:"💄"},nature:{n:"Nature",ar:"الطبيعة",e:"🌿"},christmas:{n:"Christmas",ar:"عيد الميلاد",e:"🎄"}};
window.STICKERS = [
 ["avocado","أفوكادو","🥑","food"],["pineapple","أناناس","🍍","food"],["mushroom","فطر","🍄","food"],["corn","ذرة","🌽","food"],["coconut","جوز الهند","🥥","food"],["popcorn","فشار","🍿","food"],
 ["beach","شاطئ","🏖️","travel"],["island","جزيرة","🏝️","travel"],["tent","خيمة","⛺","travel"],["compass","بوصلة","🧭","travel"],["train","قطار","🚆","travel"],["ship","سفينة","🚢","travel"],
 ["sofa","كنبة","🛋️","home"],["broom","مكنسة","🧹","home"],["window","نافذة","🪟","home"],["plant","نبتة","🪴","home"],["clock","ساعة حائط","🕰️","home"],["soap","صابون","🧼","home"],
 ["nail polish","طلاء أظافر","💅","beauty"],["ring","خاتم","💍","beauty"],["crown","تاج","👑","beauty"],["high heels","كعب عالي","👠","beauty"],["hat","قبعة","👒","beauty"],["rose","وردة","🌹","beauty"],
 ["sunflower","دوار الشمس","🌻","nature"],["rainbow","قوس قزح","🌈","nature"],["butterfly","فراشة","🦋","nature"],["cloud","غيمة","☁️","nature"],["turtle","سلحفاة","🐢","nature"],["owl","بومة","🦉","nature"],
 ["reindeer","رنّة","🦌","christmas"],["elf","قزم","🧝","christmas"],["fireworks","ألعاب نارية","🎆","christmas"],["party popper","مفرقعة الحفلة","🎉","christmas"],["ice","جليد","🧊","christmas"],["bell","جرس","🔔","christmas"]
];

/* Extra phrases the app speaks (so they get natural recordings too) */
window.EXTRA_LINES = ["Sweet!","Yummy!","Delicious!","Amazing!","Level complete!","You found a new word!","Well done!","Let's play!","Match three!"];

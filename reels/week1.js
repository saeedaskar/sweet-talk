/* =========================================================
   🎞️ SWEET TALK REELS — WEEK 1 (50 reels)
   Scene format: [emoji, english, arabic, {w: speaker, t: tag, x: wrong-example, r: speed}]
   c (category): food | comedy | family | beauty | oops
   k: key words [english, arabic, emoji]   q: quiz {q, o:[correct, wrong, wrong]}
   ========================================================= */
window.CAST = Object.assign(window.CAST || {}, {
  inas:{n:"Inas", e:"🙋‍♀️", p:1.05, g:"f", v:"af_bella"},
  layla:{n:"Layla", e:"👩🏻", p:1.1, g:"f", v:"af_nicole"},
  linda:{n:"Linda", e:"👱‍♀️", p:1.3, g:"f", v:"af_sarah"},
  bob:{n:"Bob", e:"👨🏼‍🦰", p:0.75, g:"m", v:"am_michael"},
  adam:{n:"Adam", e:"👦🏻", p:1.35, g:"m", v:"am_puck"},
  son:{n:"Your son", e:"🧑🏻", p:0.9, g:"m", v:"am_fenrir"},
  waiter:{n:"Waiter", e:"🤵", p:0.85, g:"m", v:"bm_george"},
  barista:{n:"Barista", e:"🧑🏽", p:1.15, g:"f", v:"af_nova"},
  agent:{n:"Internet company", e:"🎧", p:0.95, g:"m", v:"bm_fable"},
  worker:{n:"Mall worker", e:"🧑🏽‍💼", p:0.85, g:"m", v:"am_fenrir"},
  teacher:{n:"Teacher", e:"👩🏼‍🏫", p:1.2, g:"f", v:"bf_emma"},
  doctor:{n:"Doctor", e:"👨🏽‍⚕️", p:0.8, g:"m", v:"am_michael"},
  stylist:{n:"Stylist", e:"💁🏼‍♀️", p:1.25, g:"f", v:"af_aoede"},
  clerk:{n:"Store worker", e:"🧑🏻‍💼", p:1.0, g:"m", v:"am_puck"},
  nails:{n:"Nail artist", e:"💅", p:1.3, g:"f", v:"af_kore"}
});

window.REELS = (window.REELS || []).concat([
/* ---------------- 🍲 FOOD (14) ---------------- */
{id:"w1-01", wk:1, c:"food", t:"Dolma in English", e:"🫑", s:[
 ["🫑🍅🧅","Let's make dolma in English!","هيا نعمل الدولمة بالإنجليزي!"],
 ["🍚","First, wash the rice.","أولاً، اغسلي الرز.",{t:"Step 1"}],
 ["🥩","Mix the rice with the meat.","اخلطي الرز مع اللحم.",{t:"Step 2"}],
 ["🧂","Add salt, pepper, and spices.","أضيفي الملح والفلفل والبهارات.",{t:"Step 3"}],
 ["🧅","Cut the top of the onions.","اقطعي رأس البصل.",{t:"Step 4"}],
 ["🥄","Stuff the vegetables.","احشي الخضار.",{t:"Step 5"}],
 ["🍃","Roll the grape leaves.","لفّي ورق العنب.",{t:"Step 6"}],
 ["🍲","Put everything in the pot.","ضعي كل شيء في القدر.",{t:"Step 7"}],
 ["💧🍋","Add water and lemon juice.","أضيفي الماء وعصير الليمون.",{t:"Step 8"}],
 ["⏰","Cook it for one hour.","اطبخيها لمدة ساعة.",{t:"Step 9"}],
 ["😋","Flip the pot. Enjoy your dolma!","اقلبي القدر. بالعافية!"]],
 k:[["stuff","يحشي","🥄"],["roll","يلفّ","🍃"],["pot","قدر","🍲"]],
 q:{q:"‘Stuff the vegetables’ means…", o:["احشي الخضار","اغسلي الخضار","اقطعي الخضار"]}},

{id:"w1-02", wk:1, c:"food", t:"Kitchen words in 15 seconds", e:"🔪", s:[
 ["🔪","This is a knife.","هذه سكين."],
 ["🍳","This is a pan.","هذه مقلاة."],
 ["🥄","This is a spoon.","هذه ملعقة."],
 ["🍲","And this is a pot.","وهذا قدر."]],
 k:[["knife","سكين","🔪"],["pan","مقلاة","🍳"],["spoon","ملعقة","🥄"]],
 q:{q:"You fry eggs in a…", o:["pan","spoon","knife"]}},

{id:"w1-03", wk:1, c:"food", t:"Kleicha, the Iraqi cookie", e:"🍪", s:[
 ["🍪","Kleicha is a famous Iraqi cookie.","الكليجة كعك عراقي مشهور."],
 ["🌴","We fill it with dates.","نحشيها بالتمر."],
 ["🌰","Some people use walnuts.","بعض الناس يستخدمون الجوز."],
 ["🧈","The dough has butter and cardamom.","العجينة فيها زبدة وهيل."],
 ["🔥","Bake it until it is golden.","اخبزيها حتى تصير ذهبية."],
 ["🍵","It's perfect with tea!","مثالية مع الشاي!"]],
 k:[["dates","تمر","🌴"],["dough","عجينة","🫓"],["bake","يخبز","🔥"]],
 q:{q:"‘Bake it until it is golden.’ Golden means…", o:["ذهبي","بارد","مالح"]}},

{id:"w1-04", wk:1, c:"food", t:"Ordering at a restaurant", e:"🍽️", s:[
 ["🍽️","Hi! Are you ready to order?","مرحباً! هل أنتِ جاهزة للطلب؟",{w:"waiter"}],
 ["🍗","Yes. Can I have the chicken, please?","نعم. ممكن الدجاج من فضلك؟",{w:"inas"}],
 ["🥗","Sure. Soup or salad?","أكيد. شوربة أم سلطة؟",{w:"waiter"}],
 ["🥗","Salad, please.","سلطة، من فضلك.",{w:"inas"}],
 ["🥤","Anything to drink?","هل تريدين شيئاً للشرب؟",{w:"waiter"}],
 ["💧","Just water, thank you.","ماء فقط، شكراً.",{w:"inas"}]],
 k:[["order","يطلب","📝"],["drink","يشرب / مشروب","🥤"],["salad","سلطة","🥗"]],
 q:{q:"The waiter asks: ‘Anything to drink?’ You say…", o:["Just water, thank you.","I am drink.","Yes, chicken."]}},

{id:"w1-05", wk:1, c:"food", t:"Taste words", e:"👅", s:[
 ["🍯","Honey is sweet.","العسل حلو."],
 ["🍋","Lemon is sour.","الليمون حامض."],
 ["🧂","Chips are salty.","الشيبس مالح."],
 ["🌶️","Hot peppers are spicy!","الفلفل الحار حار!"]],
 k:[["sweet","حلو","🍯"],["sour","حامض","🍋"],["salty","مالح","🧂"]],
 q:{q:"Lemon is…", o:["sour","sweet","salty"]}},

{id:"w1-06", wk:1, c:"food", t:"Iraqi biryani, step by step", e:"🍛", s:[
 ["🍛","Today: Iraqi biryani!","اليوم: برياني عراقي!"],
 ["🍗","Boil the chicken with spices.","اسلقي الدجاج مع البهارات.",{t:"Step 1"}],
 ["🥔","Fry small pieces of potato.","اقلي قطعاً صغيرة من البطاطا.",{t:"Step 2"}],
 ["🍝","Fry the thin noodles until brown.","اقلي الشعرية حتى تصير بنية.",{t:"Step 3"}],
 ["🫛🥕","Add the peas and carrots.","أضيفي البزاليا والجزر.",{t:"Step 4"}],
 ["🍚","Cook the rice in the chicken broth.","اطبخي الرز بمرق الدجاج.",{t:"Step 5"}],
 ["🥜","Fry almonds and raisins.","اقلي اللوز والزبيب.",{t:"Step 6"}],
 ["🥣","Mix everything together.","اخلطي كل شيء معاً.",{t:"Step 7"}],
 ["👨‍👩‍👦","Serve it hot for the family!","قدّميه ساخناً للعائلة!"]],
 k:[["boil","يسلق / يغلي","♨️"],["fry","يقلي","🍳"],["serve","يقدّم","🍽️"]],
 q:{q:"‘Boil the chicken’ means…", o:["اسلقي الدجاج","اقلي الدجاج","اخبزي الدجاج"]}},

{id:"w1-07", wk:1, c:"food", t:"What's for breakfast?", e:"🍳", s:[
 ["🍳","What do you eat for breakfast?","ماذا تأكلين على الفطور؟"],
 ["🥚🍞","I eat eggs and bread.","آكل البيض والخبز."],
 ["🧀🫒","Sometimes, cheese and olives.","أحياناً، جبن وزيتون."],
 ["🍯","Or cream with honey — gaimar!","أو قيمر مع العسل!"],
 ["🍵","And always, always tea!","ودائماً، دائماً الشاي!"]],
 k:[["breakfast","فطور","🍳"],["sometimes","أحياناً","🔄"],["always","دائماً","♾️"]],
 q:{q:"‘Sometimes’ means…", o:["أحياناً","دائماً","أبداً"]}},

{id:"w1-08", wk:1, c:"food", t:"My grocery list", e:"🛒", s:[
 ["📝","My grocery list:","قائمة مشترياتي:"],
 ["🥛🥚","milk, eggs,","حليب، بيض،"],
 ["🍅🧅","tomatoes, onions,","طماطم، بصل،"],
 ["🍞","and bread. Done!","وخبز. خلصت!"]],
 k:[["grocery list","قائمة المشتريات","📝"]],
 q:{q:"A grocery list is…", o:["قائمة مشتريات","قائمة طعام في مطعم","فاتورة"]}},

{id:"w1-09", wk:1, c:"food", t:"How to say ‘Sahtain’ in English", e:"😋", s:[
 ["😋","In Arabic, we say: Sahtain!","بالعربي نقول: صحتين!"],
 ["🍽️","In English, say: Enjoy your meal!","بالإنجليزي قولي: Enjoy your meal!"],
 ["🥰","Or say: Bon appétit!","أو قولي: Bon appétit!"]],
 k:[["Enjoy your meal!","صحتين / بالعافية","🍽️"]],
 q:{q:"Before eating, you can say…", o:["Enjoy your meal!","Good night!","See you later!"]}},

{id:"w1-10", wk:1, c:"food", t:"Hot or cold?", e:"🌡️", s:[
 ["🍵","The tea is hot.","الشاي ساخن."],
 ["🍦","The ice cream is cold.","الآيس كريم بارد."],
 ["🍲","Careful! The soup is very hot!","انتبهي! الشوربة ساخنة جداً!"]],
 k:[["hot","ساخن","🔥"],["cold","بارد","🧊"],["careful","انتبه / حذر","⚠️"]],
 q:{q:"Ice cream is…", o:["cold","hot","spicy"]}},

{id:"w1-11", wk:1, c:"food", t:"Making Iraqi tea", e:"🫖", s:[
 ["🫖","Let's make Iraqi tea!","هيا نعمل شاي عراقي!"],
 ["💧","Boil the water.","اغلي الماء.",{t:"Step 1"}],
 ["🍃","Add black tea and cardamom.","أضيفي الشاي الأسود والهيل.",{t:"Step 2"}],
 ["⏳","Let it brew slowly.","اتركيه يتخدّر على مهل.",{t:"Step 3"}],
 ["🍬","Pour it into a small glass with sugar.","صبّيه في استكان مع السكر.",{t:"Step 4"}],
 ["😌","Ahh… perfect!","آه… ممتاز!"]],
 k:[["pour","يصبّ","🫗"],["glass","كأس / استكان","🥛"],["sugar","سكر","🍬"]],
 q:{q:"‘Pour’ means…", o:["يصبّ","يشرب","يغلي"]}},

{id:"w1-12", wk:1, c:"food", t:"At the coffee shop", e:"☕", s:[
 ["☕","Hi! What can I get you?","مرحباً! ماذا أحضر لكِ؟",{w:"barista"}],
 ["🥛","A latte, please.","لاتيه، من فضلك.",{w:"inas"}],
 ["📏","What size? Small, medium, or large?","أي حجم؟ صغير، وسط، أم كبير؟",{w:"barista"}],
 ["🙂","Medium, please.","وسط، من فضلك.",{w:"inas"}],
 ["📝","Can I have your name?","ممكن اسمكِ؟",{w:"barista"}],
 ["😄","Inas. I, N, A, S.","إيناس. I، N، A، S.",{w:"inas"}]],
 k:[["size","حجم","📏"],["medium","وسط","🥤"],["large","كبير","🪣"]],
 q:{q:"The barista asks: ‘What size?’ You say…", o:["Medium, please.","Yes, please.","Coffee, size."]}},

{id:"w1-13", wk:1, c:"food", t:"Guess the fruit!", e:"🍉", s:[
 ["❓","It's big. It's green outside and red inside.","كبيرة. خضراء من الخارج وحمراء من الداخل."],
 ["🤔","What is it?","ما هي؟"],
 ["🍉","A watermelon!","بطيخة!"]],
 k:[["outside","الخارج","⬜"],["inside","الداخل","🟥"]],
 q:{q:"Green outside, red inside. It's a…", o:["watermelon","banana","lemon"]}},

{id:"w1-14", wk:1, c:"food", t:"Thanksgiving food", e:"🦃", s:[
 ["🦃","Thanksgiving is in November in America!","عيد الشكر في شهر نوفمبر في أمريكا!"],
 ["🍗","People eat turkey.","الناس يأكلون الديك الرومي."],
 ["🥔","Mashed potatoes and gravy.","بطاطا مهروسة مع الصلصة."],
 ["🥧","And pumpkin pie!","وفطيرة اليقطين!"],
 ["🙏","Families say what they are thankful for.","العائلات تقول ما يشعرون بالامتنان له."],
 ["💜","I am thankful for my family.","أنا ممتنة لعائلتي."]],
 k:[["thankful","ممتنّ","🙏"],["pie","فطيرة","🥧"],["turkey","ديك رومي","🦃"]],
 q:{q:"‘I am thankful for my family’ means…", o:["أنا ممتنة لعائلتي","أنا جائعة مع عائلتي","أنا متعبة من عائلتي"]}},

/* ---------------- 😂 COMEDY (12) — Apartment 3B + funny words ---------------- */
{id:"w1-15", wk:1, c:"comedy", sr:"Apartment 3B", ep:1, t:"Hello, Neighbor!", e:"🚪", s:[
 ["🚪","Knock knock!","طق طق!",{w:"linda"}],
 ["🚪","Hello? Who is it?","نعم؟ مَن هناك؟",{w:"layla"}],
 ["👋","Hi! I'm Linda, your new neighbor!","أهلاً! أنا ليندا، جارتكِ الجديدة!",{w:"linda"}],
 ["🥧","I made you an apple pie!","عملت لكِ فطيرة تفاح!",{w:"linda"}],
 ["😍","Oh, thank you! Come in, come in!","أوه، شكراً! تفضلي، تفضلي!",{w:"layla"}],
 ["🫖🍛","Tea? Coffee? Dolma? Biryani?","شاي؟ قهوة؟ دولمة؟ برياني؟",{w:"layla"}],
 ["😂","Wow… it's nine in the morning!","واو… الساعة تسعة الصبح!",{w:"linda"}]],
 k:[["neighbor","جار / جارة","🏘️"],["Come in!","تفضلي، ادخلي","🚪"]],
 q:{q:"‘Come in!’ means…", o:["تفضلي ادخلي","اخرجي","انتظري"]}},

{id:"w1-16", wk:1, c:"comedy", sr:"Apartment 3B", ep:2, t:"How Are You?", e:"🛗", s:[
 ["🛗","Hi Layla! How are you?","أهلاً ليلى! كيف حالكِ؟",{w:"linda"}],
 ["😩","Oh, my back hurts, my son doesn't call, and the rent is…","أوه، ظهري يؤلمني، وابني لا يتصل، والإيجار…",{w:"layla"}],
 ["🚶‍♀️","Great! See you later!","رائع! أراكِ لاحقاً!",{w:"linda"}],
 ["😳","…She didn't wait!","…لم تنتظر!",{w:"layla"}],
 ["💡","Tip: ‘How are you?’ is like ‘Hello’. Just say: Good, thanks!","نصيحة: How are you تشبه «مرحباً». فقط قولي: Good, thanks!",{t:"💡 Tip"}]],
 k:[["See you later!","أراكِ لاحقاً","👋"],["Good, thanks!","بخير، شكراً","🙂"]],
 q:{q:"In the elevator someone says ‘How are you?’ You say…", o:["Good, thanks!","My back hurts.","I am 42."]}},

{id:"w1-17", wk:1, c:"comedy", sr:"Apartment 3B", ep:3, t:"I'm Full!", e:"🍽️", s:[
 ["🍽️","Linda, eat more!","ليندا، كُلي أكثر!",{w:"layla"}],
 ["🙂","No, thank you. I'm full.","لا، شكراً. أنا شبعانة.",{w:"linda"}],
 ["🍛","Just a little more!","فقط قليلاً بعد!",{w:"layla"}],
 ["😅","Really, I'm full!","حقاً، أنا شبعانة!",{w:"linda"}],
 ["🍰","Okay… then dessert!","طيب… إذن الحلويات!",{w:"layla"}],
 ["😵","Help!","النجدة!",{w:"linda"}],
 ["💡","In America, ‘No, thank you’ means no. One time is enough!","في أمريكا «No, thank you» تعني لا. مرة واحدة تكفي!",{t:"💡 Tip"}]],
 k:[["full","شبعان","😮‍💨"],["a little more","قليلاً بعد","🤏"],["dessert","حلويات","🍰"]],
 q:{q:"‘I'm full’ means…", o:["أنا شبعانة","أنا جائعة","أنا مشغولة"]}},

{id:"w1-18", wk:1, c:"comedy", sr:"Apartment 3B", ep:4, t:"Bob's Barbecue", e:"🍖", s:[
 ["🍖","Layla! Come to our barbecue on Sunday!","ليلى! تعالي لحفلة الشواء يوم الأحد!",{w:"bob"}],
 ["😊","I'd love to! What should I bring?","بكل سرور! ماذا أجلب معي؟",{w:"layla"}],
 ["🤷","Nothing! Just bring yourself!","لا شيء! فقط تعالي بنفسكِ!",{w:"bob"}],
 ["🍲🍛🥗🍪🫖","I brought dolma, biryani, salad, kleicha, and tea!","جلبت دولمة وبرياني وسلطة وكليجة وشاي!",{w:"layla"}],
 ["🤩","Best barbecue ever!","أحلى حفلة شواء على الإطلاق!",{w:"bob"}]],
 k:[["I'd love to!","بكل سرور!","😊"],["bring","يجلب","🎒"],["barbecue","شواء","🍖"]],
 q:{q:"‘I'd love to!’ means…", o:["بكل سرور!","لا أستطيع","أنا آسفة"]}},

{id:"w1-19", wk:1, c:"comedy", sr:"Apartment 3B", ep:5, t:"The Phone Call", e:"📞", s:[
 ["📞","Hello, how can I help you today?","مرحباً، كيف أستطيع مساعدتكِ اليوم؟",{w:"agent"}],
 ["😰","My internet is not working.","الإنترنت عندي لا يعمل.",{w:"layla"}],
 ["⚡","Okay have you tried turning it off and on again?","حسناً هل جربتِ إطفاءه وتشغيله مرة ثانية؟ (قالها بسرعة!)",{w:"agent",r:1.7}],
 ["🐢","Can you speak slowly, please?","هل يمكنك التحدث ببطء من فضلك؟",{w:"layla"}],
 ["🙂","Of course. Turn it off… and turn it on again.","طبعاً. أطفئيه… ثم شغّليه مرة ثانية.",{w:"agent",r:0.7}],
 ["🎉","It works! Thank you!","اشتغل! شكراً!",{w:"layla"}]],
 k:[["turn off","يطفئ","📴"],["turn on","يشغّل","🔛"],["slowly","ببطء","🐢"]],
 q:{q:"To ask someone to talk slower, say…", o:["Can you speak slowly, please?","Speak small, please.","Talk down, please."]}},

{id:"w1-20", wk:1, c:"comedy", sr:"Apartment 3B", ep:6, t:"Adam the Teacher", e:"💡", s:[
 ["💡","Mom, don't say ‘open the light’. Say ‘turn on the light’!","ماما، لا تقولي open the light. قولي turn on the light!",{w:"adam"}],
 ["🤨","Okay, smart boy. Now say ‘Ayn’ like an Arab.","طيب يا ذكي. الآن قل حرف «ع» مثل العرب.",{w:"layla"}],
 ["😵","Aaa… Ahh… Ayyy…","آآ… آه… أيي…",{w:"adam"}],
 ["😂","See? Everybody is learning!","شفت؟ الكل يتعلم!",{w:"layla"}]],
 k:[["turn on the light","شغّل الضوء","💡"],["smart","ذكي","🧠"]],
 q:{q:"Which one is correct?", o:["Turn on the light.","Open the light.","Fire the light."]}},

{id:"w1-21", wk:1, c:"comedy", sr:"Apartment 3B", ep:7, t:"Lost in the Mall", e:"🛍️", s:[
 ["🛍️","Excuse me, where is the exit?","عفواً، أين المخرج؟",{w:"layla"}],
 ["👉","Go straight, then turn right.","امشي مستقيم، ثم انعطفي يميناً.",{w:"worker"}],
 ["🚶‍♀️","Straight… right… straight… right…","مستقيم… يمين… مستقيم… يمين…",{w:"layla"}],
 ["🍦","Wait. This is the ice cream shop.","لحظة. هذا محل الآيس كريم.",{w:"layla"}],
 ["😋","Well… one ice cream, please!","حسناً… آيس كريم واحد من فضلك!",{w:"layla"}]],
 k:[["exit","مخرج","🚪"],["straight","مستقيم","⬆️"],["turn right","انعطف يميناً","➡️"]],
 q:{q:"‘Exit’ means…", o:["مخرج","مدخل","مصعد"]}},

{id:"w1-22", wk:1, c:"comedy", sr:"Apartment 3B", ep:8, t:"Linda Tries Dolma", e:"🫑", s:[
 ["🫑","What is this?","ما هذا؟",{w:"linda"}],
 ["😊","It's dolma. Vegetables with rice and meat inside.","إنها دولمة. خضار محشية بالرز واللحم.",{w:"layla"}],
 ["😋","Mmm! This is amazing! Can you teach me?","ممم! هذا رائع! هل تعلّمينني؟",{w:"linda"}],
 ["😎","Yes! But first, you teach me English!","نعم! لكن أولاً، علّميني الإنجليزي!",{w:"layla"}],
 ["🤝","Deal!","اتفقنا!",{w:"linda"}]],
 k:[["Deal!","اتفقنا!","🤝"],["teach","يعلّم","👩‍🏫"],["amazing","رائع","🤩"]],
 q:{q:"‘Deal!’ means…", o:["اتفقنا!","مستحيل!","انتظري!"]}},

{id:"w1-23", wk:1, c:"comedy", t:"Fine… or a fine?", e:"🚓", s:[
 ["😊","‘Fine’ means okay. I'm fine!","«Fine» تعني بخير. I'm fine!"],
 ["🚓💸","But a ‘fine’ is also money you pay to the police!","لكن «fine» أيضاً غرامة تدفعينها للشرطة!"],
 ["😂","So drive slowly, and stay fine!","لذلك سوقي ببطء، وابقي بخير!"]],
 k:[["fine","بخير / غرامة","🚓"]],
 q:{q:"‘I got a fine’ means…", o:["أخذت مخالفة","أنا بخير","حصلت على هدية"]}},

{id:"w1-24", wk:1, c:"comedy", t:"Cool!", e:"😎", s:[
 ["❄️","‘Cool’ can mean a little cold.","«Cool» قد تعني بارد قليلاً."],
 ["😎","But ‘Cool!’ also means great!","لكن «Cool!» تعني أيضاً رائع!"],
 ["👍","Your son says ‘cool’? He means: nice!","ابنكِ يقول cool؟ يقصد: حلو!"]],
 k:[["cool","رائع / بارد قليلاً","😎"]],
 q:{q:"‘Your app is so cool!’ means…", o:["تطبيقكِ رائع!","تطبيقكِ بارد!","تطبيقكِ صعب!"]}},

{id:"w1-25", wk:1, c:"comedy", t:"Break a leg!", e:"🎭", s:[
 ["🎭","Before a show, people say: Break a leg!","قبل العرض يقولون: Break a leg!"],
 ["😱","Don't worry! Nobody wants to break your leg!","لا تقلقي! لا أحد يريد كسر رجلكِ!"],
 ["🍀","It means: Good luck!","معناها: بالتوفيق!"]],
 k:[["Good luck!","بالتوفيق!","🍀"]],
 q:{q:"‘Break a leg!’ means…", o:["Good luck!","Be careful!","Go home!"]}},

{id:"w1-26", wk:1, c:"comedy", t:"The GPS lady", e:"🚗", s:[
 ["🚗","The GPS says: In five hundred feet, turn left.","الـGPS يقول: بعد خمسمئة قدم، انعطفي يساراً."],
 ["🦶","Feet? How many feet is my car?!","أقدام؟ كم قدماً سيارتي؟!"],
 ["📏","Don't worry. One foot is about thirty centimeters.","لا تقلقي. القدم الواحدة حوالي ثلاثين سنتيمتراً."],
 ["🔄","Recalculating… recalculating…","إعادة الحساب… إعادة الحساب…"],
 ["😂","‘Recalculating’ means: you missed the turn!","«Recalculating» معناها: فاتكِ المنعطف!"]],
 k:[["turn left","انعطف يساراً","⬅️"],["foot / feet","قدم / أقدام","🦶"]],
 q:{q:"One foot is about…", o:["30 centimeters","1 meter","3 centimeters"]}},

/* ---------------- 👨‍👩‍👦 FAMILY (11) ---------------- */
{id:"w1-27", wk:1, c:"family", t:"Family words", e:"👨‍👩‍👧‍👦", s:[
 ["👩","This is my mother. I call her Mom.","هذه أمي. أناديها ماما."],
 ["👨","This is my father. I call him Dad.","هذا أبي. أناديه بابا."],
 ["👦👧","My brother and my sister.","أخي وأختي."],
 ["👵👴","My grandmother and my grandfather.","جدتي وجدي."],
 ["❤️","I love my family!","أحب عائلتي!"]],
 k:[["grandmother","جدة","👵"],["brother","أخ","👦"],["sister","أخت","👧"]],
 q:{q:"Your mother's mother is your…", o:["grandmother","sister","aunt"]}},

{id:"w1-28", wk:1, c:"family", t:"Did you eat?", e:"📱", s:[
 ["📱","Hi Mom! How are you?","أهلاً ماما! كيف حالكِ؟",{w:"son"}],
 ["🥰","Hi habibi! I'm good. Did you eat?","أهلاً حبيبي! أنا بخير. هل أكلت؟",{w:"inas"}],
 ["😄","Yes, Mom. I ate.","نعم ماما. أكلت.",{w:"son"}],
 ["🤨","What did you eat?","ماذا أكلت؟",{w:"inas"}],
 ["🍕","…Pizza.","…بيتزا.",{w:"son"}],
 ["😤","Pizza is not food! Come home, I made dolma!","البيتزا ليست أكلاً! تعال للبيت، عملت دولمة!",{w:"inas"}]],
 k:[["Did you eat?","هل أكلت؟","🍽️"],["I ate","أكلت","😋"]],
 q:{q:"‘I ate’ means…", o:["أكلت","آكل","سآكل"]}},

{id:"w1-29", wk:1, c:"family", t:"Meeting the teacher", e:"🏫", s:[
 ["🏫","Hello, I'm Adam's mother.","مرحباً، أنا والدة آدم.",{w:"layla"}],
 ["😊","Nice to meet you! Adam is a great student.","تشرفت بكِ! آدم طالب ممتاز.",{w:"teacher"}],
 ["🙂","Thank you! How is his English?","شكراً! كيف لغته الإنجليزية؟",{w:"layla"}],
 ["📚","Very good! And his math is excellent.","جيدة جداً! ورياضياته ممتازة.",{w:"teacher"}],
 ["🥹","I'm so proud of him!","أنا فخورة به جداً!",{w:"layla"}]],
 k:[["student","طالب","🎒"],["proud","فخور","🥹"],["excellent","ممتاز","🌟"]],
 q:{q:"‘I'm proud of him’ means…", o:["أنا فخورة به","أنا غاضبة منه","أنا قلقة عليه"]}},

{id:"w1-30", wk:1, c:"family", t:"Happy and sad", e:"😊", s:[
 ["😊","I'm happy when my family visits.","أنا سعيدة عندما تزورني عائلتي."],
 ["😢","I'm sad when they leave.","أنا حزينة عندما يرحلون."],
 ["🤗","Group hug!","حضن جماعي!"]],
 k:[["happy","سعيد","😊"],["sad","حزين","😢"],["visit","يزور","🚪"]],
 q:{q:"‘Sad’ means…", o:["حزينة","سعيدة","غاضبة"]}},

{id:"w1-31", wk:1, c:"family", t:"Weekend plans", e:"📅", s:[
 ["📅","What are you doing this weekend?","ماذا ستفعلين في عطلة نهاية الأسبوع؟"],
 ["🛒","On Saturday, I'm going shopping.","يوم السبت، سأذهب للتسوق."],
 ["🍲","On Sunday, I'm cooking for my family.","يوم الأحد، سأطبخ لعائلتي."],
 ["🎬","And at night, we're watching a movie!","وفي الليل، سنشاهد فيلماً!"],
 ["💡","For plans, use: I'm going… I'm cooking…","للخطط استعملي: I'm going… I'm cooking…",{t:"💡 Tip"}]],
 k:[["weekend","عطلة نهاية الأسبوع","📅"],["shopping","تسوّق","🛍️"]],
 q:{q:"‘This weekend’ means…", o:["عطلة نهاية هذا الأسبوع","الأسبوع الماضي","كل يوم"]}},

{id:"w1-32", wk:1, c:"family", t:"Days of the week", e:"🗓️", s:[
 ["🗓️","Monday, Tuesday, Wednesday,","الإثنين، الثلاثاء، الأربعاء،"],
 ["🗓️","Thursday, Friday,","الخميس، الجمعة،"],
 ["🎉","Saturday, and Sunday!","السبت، والأحد!"],
 ["💡","In America, the calendar starts on Sunday.","في أمريكا، التقويم يبدأ يوم الأحد.",{t:"💡 Tip"}]],
 k:[["Friday","الجمعة","🕌"],["Saturday","السبت","🎉"],["Sunday","الأحد","☀️"]],
 q:{q:"Which day comes after Friday?", o:["Saturday","Thursday","Monday"]}},

{id:"w1-33", wk:1, c:"family", t:"At the doctor with my son", e:"🩺", s:[
 ["🤒","My son has a fever.","ابني عنده حرارة.",{w:"layla"}],
 ["🩺","How long has he been sick?","منذ متى وهو مريض؟",{w:"doctor"}],
 ["📅","Since yesterday.","منذ أمس.",{w:"layla"}],
 ["💊","Give him this medicine twice a day.","أعطيه هذا الدواء مرتين في اليوم.",{w:"doctor"}],
 ["🙏","Thank you, doctor.","شكراً دكتور.",{w:"layla"}]],
 k:[["fever","حرارة / حمّى","🤒"],["twice a day","مرتين في اليوم","✌️"],["since yesterday","منذ أمس","📅"]],
 q:{q:"‘Twice a day’ means…", o:["مرتين في اليوم","مرة في الأسبوع","كل ساعة"]}},

{id:"w1-34", wk:1, c:"family", t:"Words of love", e:"❤️", s:[
 ["❤️","I love you.","أحبك."],
 ["🥺","I miss you.","اشتقت لك."],
 ["🤗","I'm proud of you.","أنا فخورة بك."],
 ["📱","Send one of these to your son today!","أرسلي واحدة منها لابنكِ اليوم!"]],
 k:[["I miss you","اشتقت لك","🥺"],["I love you","أحبك","❤️"]],
 q:{q:"‘I miss you’ means…", o:["اشتقت لك","أحبك","أراك لاحقاً"]}},

{id:"w1-35", wk:1, c:"family", t:"Birthday party", e:"🎂", s:[
 ["🎂","Happy birthday to you!","عيد ميلاد سعيد!"],
 ["🎁","This gift is for you.","هذه الهدية لك."],
 ["🕯️","Make a wish!","تمنّ أمنية!"],
 ["🌬️","Blow out the candles!","أطفئ الشموع!"],
 ["🍰","Who wants cake?","من يريد كيكة؟"]],
 k:[["make a wish","تمنَّ أمنية","🌠"],["candles","شموع","🕯️"],["gift","هدية","🎁"]],
 q:{q:"‘Make a wish!’ means…", o:["تمنّ أمنية!","اعمل كيكة!","افتح الهدية!"]}},

{id:"w1-36", wk:1, c:"family", t:"Talking to the neighbor", e:"🐶", s:[
 ["☀️","Nice weather today, isn't it?","الجو حلو اليوم، صح؟",{w:"linda"}],
 ["🙂","Yes, it's beautiful!","نعم، جميل!",{w:"inas"}],
 ["🐶","Your dog is so cute!","كلبكِ لطيف جداً!",{w:"inas"}],
 ["😄","Thank you! His name is Max.","شكراً! اسمه ماكس.",{w:"linda"}],
 ["👋","Have a nice day!","يومكِ سعيد!",{w:"linda"}],
 ["👋","You too!","وأنتِ أيضاً!",{w:"inas"}]],
 k:[["weather","طقس / جو","☀️"],["cute","لطيف","🐶"],["You too!","وأنت أيضاً!","👋"]],
 q:{q:"Someone says ‘Have a nice day!’ You say…", o:["You too!","Me too!","Yes, day!"]}},

{id:"w1-37", wk:1, c:"family", t:"A day in my life", e:"⏰", s:[
 ["⏰","I wake up at seven o'clock.","أستيقظ الساعة السابعة."],
 ["🪥","I brush my teeth and wash my face.","أفرّش أسناني وأغسل وجهي."],
 ["🍵","I drink tea and eat breakfast.","أشرب الشاي وآكل الفطور."],
 ["🧹","I clean the house.","أنظّف البيت."],
 ["🛒","At eleven, I go to the store.","الساعة الحادية عشرة، أذهب إلى المتجر."],
 ["🍲","At one, I cook lunch.","الساعة الواحدة، أطبخ الغداء."],
 ["📱","In the afternoon, I learn English!","بعد الظهر، أتعلم الإنجليزي!"],
 ["🍽️","At seven, we eat dinner together.","الساعة السابعة، نتعشى معاً."],
 ["📺","I watch my favorite show.","أشاهد مسلسلي المفضل."],
 ["😴","At eleven, I go to sleep. Good night!","الساعة الحادية عشرة، أنام. تصبحون على خير!"]],
 k:[["wake up","يستيقظ","⏰"],["lunch","غداء","🍲"],["dinner","عشاء","🍽️"]],
 q:{q:"‘I wake up’ means…", o:["أستيقظ","أنام","أطبخ"]}},

/* ---------------- 💄 BEAUTY (8) ---------------- */
{id:"w1-38", wk:1, c:"beauty", t:"At the hair salon", e:"💇‍♀️", s:[
 ["💇‍♀️","Hi! What would you like today?","أهلاً! ماذا تريدين اليوم؟",{w:"stylist"}],
 ["✂️","Just a trim, please. Not too short!","فقط تشذيب، من فضلك. ليس قصيراً جداً!",{w:"inas"}],
 ["🎨","Do you want color too?","هل تريدين صبغة أيضاً؟",{w:"stylist"}],
 ["🟤","Yes, dark brown, please.","نعم، بني غامق من فضلك.",{w:"inas"}],
 ["✨","Beautiful! You look amazing!","جميل! تبدين رائعة!",{w:"stylist"}]],
 k:[["trim","تشذيب / قص خفيف","✂️"],["hair color","صبغة شعر","🎨"],["short","قصير","📏"]],
 q:{q:"‘Just a trim’ means…", o:["قص خفيف فقط","قص قصير جداً","صبغة فقط"]}},

{id:"w1-39", wk:1, c:"beauty", t:"Makeup words", e:"💄", s:[
 ["💄","This is lipstick.","هذا أحمر شفاه."],
 ["👁️","Mascara is for your eyelashes.","الماسكارا لرموشكِ."],
 ["✏️","Eyeliner is for your eyes.","الآيلاينر لعيونكِ."],
 ["🌸","Blush is for your cheeks.","أحمر الخدود لخدودكِ."],
 ["🧴","And foundation is for your skin.","وكريم الأساس لبشرتكِ."]],
 k:[["lipstick","أحمر شفاه","💄"],["eyelashes","رموش","👁️"],["cheeks","خدود","🌸"]],
 q:{q:"Mascara is for your…", o:["eyelashes","lips","hair"]}},

{id:"w1-40", wk:1, c:"beauty", t:"My skincare routine", e:"🧴", s:[
 ["🌅","My morning skincare routine:","روتين العناية ببشرتي في الصباح:"],
 ["💧","First, I wash my face.","أولاً، أغسل وجهي.",{t:"Step 1"}],
 ["🧴","Then, I use moisturizer.","ثم أستعمل المرطّب.",{t:"Step 2"}],
 ["☀️","Last, sunscreen. Every day!","أخيراً، واقي الشمس. كل يوم!",{t:"Step 3"}],
 ["✨","Glowing skin!","بشرة مشرقة!"]],
 k:[["moisturizer","مرطّب","🧴"],["sunscreen","واقي الشمس","☀️"],["skin","بشرة","✨"]],
 q:{q:"Sunscreen protects you from…", o:["the sun","the rain","the cold"]}},

{id:"w1-41", wk:1, c:"beauty", t:"At the beauty store", e:"🛍️", s:[
 ["🛍️","Can I help you find something?","هل أساعدكِ في إيجاد شيء؟",{w:"clerk"}],
 ["🙂","Yes. I'm looking for a face cream.","نعم. أبحث عن كريم للوجه.",{w:"inas"}],
 ["🧴","For dry skin or oily skin?","لبشرة جافة أم دهنية؟",{w:"clerk"}],
 ["🏜️","Dry skin, please.","بشرة جافة، من فضلك.",{w:"inas"}],
 ["💳","Great. This one is twenty-four dollars.","ممتاز. هذا سعره أربعة وعشرون دولاراً.",{w:"clerk"}],
 ["💜","Can I try it first?","ممكن أجرّبه أولاً؟",{w:"inas"}]],
 k:[["I'm looking for…","أبحث عن…","🔍"],["dry","جاف","🏜️"],["try","يجرّب","🧪"]],
 q:{q:"‘I'm looking for…’ means…", o:["أبحث عن…","أنظر إلى…","أشتري…"]}},

{id:"w1-42", wk:1, c:"beauty", t:"Nice compliments", e:"🥰", s:[
 ["👗","I love your dress!","أحب فستانكِ!"],
 ["💇‍♀️","Your hair looks beautiful!","شعركِ يبدو جميلاً!"],
 ["😊","Thank you, that's so sweet!","شكراً، هذا لطيف جداً منكِ!"]],
 k:[["dress","فستان","👗"],["That's so sweet!","هذا لطيف جداً!","🥰"]],
 q:{q:"Someone says ‘I love your dress!’ You say…", o:["Thank you, that's so sweet!","Yes, I love.","No, it's old."]}},

{id:"w1-43", wk:1, c:"beauty", t:"At the nail salon", e:"💅", s:[
 ["💅","Manicure or pedicure?","مانيكير أم باديكير؟",{w:"nails"}],
 ["🙂","Both, please!","الاثنين، من فضلك!",{w:"inas"}],
 ["🎨","What color do you like?","أي لون يعجبكِ؟",{w:"nails"}],
 ["💜","Purple, of course!","البنفسجي، طبعاً!",{w:"inas"}],
 ["😍","Perfect choice!","اختيار ممتاز!",{w:"nails"}]],
 k:[["both","الاثنين","✌️"],["color","لون","🎨"],["choice","اختيار","👆"]],
 q:{q:"A pedicure is for your…", o:["feet","hands","hair"]}},

{id:"w1-44", wk:1, c:"beauty", t:"Colors", e:"🎨", s:[
 ["💜","Purple is my favorite color.","البنفسجي لوني المفضل."],
 ["❤️💙💚","Red, blue, green…","أحمر، أزرق، أخضر…"],
 ["🖤🤍🩷","Black, white, and pink!","أسود، أبيض، ووردي!"]],
 k:[["purple","بنفسجي","💜"],["pink","وردي","🩷"],["favorite","مفضّل","⭐"]],
 q:{q:"Inas's favorite color is…", o:["purple","green","black"]}},

{id:"w1-45", wk:1, c:"beauty", t:"Getting ready for a party", e:"👗", s:[
 ["🎉","Tonight is the party!","الليلة الحفلة!"],
 ["🚿","First, I take a shower.","أولاً، آخذ دوشاً.",{t:"Step 1"}],
 ["💇‍♀️","I dry and style my hair.","أجفف شعري وأسرّحه.",{t:"Step 2"}],
 ["💄","I put on my makeup.","أضع مكياجي.",{t:"Step 3"}],
 ["👗","Which dress? The black one or the purple one?","أي فستان؟ الأسود أم البنفسجي؟",{t:"Step 4"}],
 ["💜","The purple one, of course!","البنفسجي، طبعاً!"],
 ["👠","I put on my shoes.","ألبس حذائي.",{t:"Step 5"}],
 ["💍","A little jewelry…","قليل من المجوهرات…",{t:"Step 6"}],
 ["🌸","And perfume!","والعطر!",{t:"Step 7"}],
 ["🤳","Ready! Selfie time!","جاهزة! وقت السيلفي!"]],
 k:[["put on","يلبس / يضع","👠"],["shower","دوش / استحمام","🚿"],["perfume","عطر","🌸"]],
 q:{q:"‘Put on your shoes’ means…", o:["البسي حذاءكِ","اخلعي حذاءكِ","اشتري حذاءً"]}},

/* ---------------- ❌ DON'T SAY / SAY (5) ---------------- */
{id:"w1-46", wk:1, c:"oops", t:"Don't say ‘I am agree’", e:"🙅‍♀️", s:[
 ["❌","Don't say: I am agree.","لا تقولي: I am agree.",{t:"❌ Don't say",x:1}],
 ["✅","Say: I agree.","قولي: I agree.",{t:"✅ Say"}],
 ["👍","I agree with you!","أنا أوافقكِ!"]],
 k:[["I agree","أنا موافقة","👍"]],
 q:{q:"Which one is correct?", o:["I agree.","I am agree.","I agreeing."]}},

{id:"w1-47", wk:1, c:"oops", t:"Don't say ‘open the light’", e:"💡", s:[
 ["❌","Don't say: open the light.","لا تقولي: open the light.",{t:"❌ Don't say",x:1}],
 ["✅","Say: turn on the light.","قولي: turn on the light.",{t:"✅ Say"}],
 ["🌙","And at night: turn off the light.","وفي الليل: turn off the light."]],
 k:[["turn off the light","أطفئ الضوء","🌙"]],
 q:{q:"Before sleeping, you…", o:["turn off the light","close the light","kill the light"]}},

{id:"w1-48", wk:1, c:"oops", t:"He or she?", e:"👫", s:[
 ["👦","Adam is my son. He is tall.","آدم ابني. هو طويل."],
 ["👧","Sara is my friend. She is nice.","سارة صديقتي. هي لطيفة."],
 ["❌","Don't say: My mother? He is cooking.","لا تقولي: My mother? He is cooking.",{t:"❌ Don't say",x:1}],
 ["✅","Say: My mother? She is cooking.","قولي: My mother? She is cooking.",{t:"✅ Say"}],
 ["💡","A man is ‘he’. A woman is ‘she’.","الرجل = he. المرأة = she.",{t:"💡 Tip"}]],
 k:[["he","هو","👦"],["she","هي","👧"]],
 q:{q:"Linda is my neighbor. ___ is very kind.", o:["She","He","It"]}},

{id:"w1-49", wk:1, c:"oops", t:"Don't say ‘I have 42 years’", e:"🎂", s:[
 ["❌","Don't say: I have forty-two years.","لا تقولي: I have forty-two years.",{t:"❌ Don't say",x:1}],
 ["✅","Say: I am forty-two years old.","قولي: I am forty-two years old.",{t:"✅ Say"}],
 ["😉","Or just say: I'm twenty-nine!","أو قولي فقط: عمري تسعة وعشرون!"]],
 k:[["years old","عمري … سنة","🎂"]],
 q:{q:"Which one is correct?", o:["I am 42 years old.","I have 42 years.","I am 42 years."]}},

{id:"w1-50", wk:1, c:"oops", t:"Don't say ‘make a photo’", e:"📸", s:[
 ["❌","Don't say: make a photo.","لا تقولي: make a photo.",{t:"❌ Don't say",x:1}],
 ["✅","Say: take a photo.","قولي: take a photo.",{t:"✅ Say"}],
 ["📸","Can you take a photo of us?","هل يمكنك أن تلتقط لنا صورة؟"]],
 k:[["take a photo","يلتقط صورة","📸"]],
 q:{q:"Which one is correct?", o:["Take a photo","Make a photo","Do a photo"]}}
]);

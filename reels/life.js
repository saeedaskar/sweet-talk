/* Food, family, beauty and "Oops" reels — rewritten Dec 3 as small scenes with real people,
   feelings and a twist, instead of flat word lists. Each replaces the old reel with the same id. */
(function(){
const T=(e,en,ar,o)=>[e,en,ar,o||{}];
const NEW=[
/* ---------------- FOOD ---------------- */
{id:"w1-01",c:"food",t:"Sara learns dolma 🫑",e:"🫑",bg:"kitchen",s:[
 T("🫑","Inas, can you teach me how to make dolma?","إيناس، ممكن تعلّميني كيف أعمل دولمة؟",{w:"sara"}),
 T("😊","Of course! First, wash the rice and mix it with the meat.","طبعاً! أولاً، اغسلي الرز واخلطيه مع اللحم.",{w:"inas"}),
 T("🧂","Add salt, pepper, and a little lemon.","أضيفي الملح والفلفل وقليلاً من الليمون.",{w:"inas"}),
 T("🍃","Now we stuff the onions and roll the grape leaves.","الآن نحشي البصل ونلفّ ورق العنب.",{w:"inas"}),
 T("😅","Oh no… my grape leaf is falling apart!","يا إلهي… ورقة العنب مالتي تتفكك!",{w:"sara"}),
 T("🙂","Roll it tight, like this. Small and tight!","لفّيها بإحكام، هكذا. صغيرة ومشدودة!",{w:"inas"}),
 T("⏰","One hour later…","بعد ساعة…",{t:"🎬"}),
 T("🍲","Now the best part. One, two, three… flip the pot!","والآن أحلى جزء. واحد، اثنان، ثلاثة… اقلبي القدر!",{w:"inas"}),
 T("😍","Wow! It's perfect! Inas, you're a magician!","واو! إنها مثالية! إيناس، أنتِ ساحرة!",{w:"sara"})],
 k:[["stuff","يحشي","🥄"],["roll","يلفّ","🍃"],["flip","يقلب","🔄"]],
 q:{q:"‘Roll it tight’ means…",o:["لفّيها بإحكام","اقطعيها صغيرة","اغسليها جيداً"]}},

{id:"w1-02",c:"food",t:"Where is the pan? 🍳",e:"🍳",bg:"kitchen",s:[
 T("🍳","Mom, I want to make eggs. Where is the pan?","ماما، أريد أن أعمل بيض. أين المقلاة؟",{w:"son"}),
 T("🙂","The pan is in the cupboard, next to the pot.","المقلاة في الكبت، بجانب القدر.",{w:"inas"}),
 T("🔪","Okay. And I need a spoon… or a knife?","طيب. وأحتاج ملعقة… أو سكين؟",{w:"son"}),
 T("😳","A knife for eggs?! Use a spoon, habibi!","سكين للبيض؟! استعمل ملعقة يا حبيبي!",{w:"inas"}),
 T("😅","Mom… maybe you can make the eggs?","ماما… ممكن أنتِ تعملين البيض؟",{w:"son"}),
 T("😂","Sit down. I'll make them!","اجلس. أنا أعملها!",{w:"inas"})],
 k:[["pan","مقلاة","🍳"],["pot","قدر","🍲"],["spoon","ملعقة","🥄"],["knife","سكين","🔪"]],
 q:{q:"You fry eggs in a…",o:["pan","spoon","knife"]}},

{id:"w1-03",c:"food",t:"Grandma Rose tries kleicha 🍪",e:"🍪",bg:"kitchen",s:[
 T("🍪","Grandma Rose, try this! It's kleicha, an Iraqi cookie.","جدة روز، جرّبي هذه! إنها كليجة، كعك عراقي.",{w:"inas"}),
 T("😋","Mmm! What's inside?","ممم! ماذا في داخلها؟",{w:"nana"}),
 T("🌴","Dates! Some people use walnuts too.","تمر! وبعض الناس يستعملون الجوز أيضاً.",{w:"inas"}),
 T("🫖","And this lovely smell… what is it?","وهذه الرائحة الحلوة… ما هي؟",{w:"nana"}),
 T("🧈","Cardamom and butter in the dough. We bake it until it's golden.","هيل وزبدة في العجينة. نخبزها حتى تصير ذهبية.",{w:"inas"}),
 T("🥰","Can I have the recipe, dear?","ممكن تعطيني الوصفة يا عزيزتي؟",{w:"nana"}),
 T("😉","Sorry, it's my mother's secret! But you can have more cookies.","آسفة، إنها سرّ أمي! لكن يمكنكِ أخذ المزيد من الكعك.",{w:"inas"})],
 k:[["dates","تمر","🌴"],["dough","عجينة","🫓"],["bake","يخبز","🔥"],["recipe","وصفة","📜"]],
 q:{q:"‘Bake it until it's golden.’ Golden means…",o:["ذهبي","بارد","مالح"]}},

{id:"w1-04",c:"food",t:"Dinner out 🍽️",e:"🍽️",bg:"cafe",s:[
 T("🍽️","Good evening! Are you ready to order?","مساء الخير! هل أنتِ جاهزة للطلب؟",{w:"waiter"}),
 T("🙂","Yes. Can I have the grilled chicken, please?","نعم. ممكن الدجاج المشوي من فضلك؟",{w:"inas"}),
 T("🥗","Of course. It comes with soup or salad.","طبعاً. يأتي معه شوربة أو سلطة.",{w:"waiter"}),
 T("🥗","Salad, please. No onions.","سلطة، من فضلك. بدون بصل.",{w:"inas"}),
 T("🥤","And anything to drink?","وهل تريدين شيئاً للشرب؟",{w:"waiter"}),
 T("💧","Just water, thank you.","ماء فقط، شكراً.",{w:"inas"}),
 T("🍰","Would you like dessert today?","هل تريدين حلوى اليوم؟",{w:"waiter"}),
 T("😅","No, thank you… Okay, maybe one small piece of cake!","لا، شكراً… طيب، ربما قطعة كيك صغيرة!",{w:"inas"})],
 k:[["order","يطلب","📝"],["It comes with…","يأتي معه…","🥗"],["dessert","حلوى","🍰"]],
 q:{q:"The waiter asks: ‘Anything to drink?’ You say…",o:["Just water, thank you.","I am drink.","Yes, chicken."]}},

{id:"w1-05",c:"food",t:"The lemonade test 🍋",e:"🍋",bg:"kitchen",s:[
 T("🍋","Habibi, taste my lemonade. Is it good?","حبيبي، ذُق الليموناضة مالتي. هل هي طيبة؟",{w:"inas"}),
 T("😖","Mom, it's so sour!","ماما، إنها حامضة جداً!",{w:"son"}),
 T("🍬","Okay, I'll add sugar… How about now?","طيب، سأضيف سكراً… والآن؟",{w:"inas"}),
 T("🤢","Now it's sweet… but why is it salty?","الآن حلوة… لكن لماذا هي مالحة؟",{w:"son"}),
 T("😳","Oh no! That's not sugar… that's salt!","يا ويلي! هذا ليس سكراً… هذا ملح!",{w:"inas"}),
 T("😂","Mom! Sweet, sour, AND salty. It's all three!","ماما! حلوة، وحامضة، ومالحة. الثلاثة معاً!",{w:"son"})],
 k:[["sweet","حلو","🍯"],["sour","حامض","🍋"],["salty","مالح","🧂"]],
 q:{q:"Lemon is…",o:["sour","sweet","salty"]}},

{id:"w1-06",c:"food",t:"Biryani on a video call 🍛",e:"🍛",bg:"kitchen",s:[
 T("📱","Mom, I want to make your biryani. Teach me!","ماما، أريد أن أعمل البرياني مالتكِ. علّميني!",{w:"son"}),
 T("😍","Finally! First, boil the chicken with spices.","أخيراً! أولاً، اسلق الدجاج مع البهارات.",{w:"inas"}),
 T("🥔","Then fry small potatoes and the thin noodles until they're brown.","ثم اقلِ قطع بطاطا صغيرة والشعرية حتى تصير بنية.",{w:"inas"}),
 T("🫛","Peas and carrots too?","والبزاليا والجزر أيضاً؟",{w:"son"}),
 T("🍚","Yes! Then cook the rice in the chicken broth.","نعم! ثم اطبخ الرز بمرق الدجاج.",{w:"inas"}),
 T("🥜","Last, fry almonds and raisins for the top.","وأخيراً، اقلِ اللوز والزبيب للوجه.",{w:"inas"}),
 T("⏰","One hour later…","بعد ساعة…",{t:"🎬"}),
 T("😩","Mom… it doesn't taste like yours.","ماما… طعمه ليس مثل طبخكِ.",{w:"son"}),
 T("🥰","Because you forgot the secret ingredient: love! Come home on Friday.","لأنك نسيت المكوّن السري: الحب! تعال للبيت يوم الجمعة.",{w:"inas"})],
 k:[["boil","يسلق / يغلي","♨️"],["fry","يقلي","🍳"],["broth","مرق","🍲"]],
 q:{q:"‘Boil the chicken’ means…",o:["اسلق الدجاج","اقلِ الدجاج","اخبز الدجاج"]}},

{id:"w1-07",c:"food",t:"Linda's sad breakfast 🥣",e:"🍳",bg:"kitchen",s:[
 T("☕","Good morning! What do you usually eat for breakfast?","صباح الخير! ماذا تأكلين عادةً على الفطور؟",{w:"linda"}),
 T("🍳","Usually eggs, bread, cheese, and olives.","عادةً بيض، وخبز، وجبن، وزيتون.",{w:"inas"}),
 T("🍯","And on Fridays, gaimar with honey. It's thick cream.","ويوم الجمعة، قيمر مع العسل. إنه قشطة كثيفة.",{w:"inas"}),
 T("😮","Cream with honey for breakfast? That sounds amazing!","قشطة مع عسل على الفطور؟ يبدو رائعاً!",{w:"linda"}),
 T("🥣","I usually eat cereal. Every day.","أنا عادةً آكل حبوب الإفطار. كل يوم.",{w:"linda"}),
 T("😉","Every day? Come over on Friday. I'll make you a real breakfast!","كل يوم؟ تعالي يوم الجمعة. سأعمل لكِ فطوراً حقيقياً!",{w:"inas"})],
 k:[["usually","عادةً","🔄"],["every day","كل يوم","📅"],["Come over!","تعالي عندي!","🏠"]],
 q:{q:"‘Usually’ means…",o:["عادةً","أبداً","أمس"]}},

{id:"w1-08",c:"food",t:"The forgotten list 🛒",e:"🛒",bg:"store",s:[
 T("📱","Mom, are you at the store? Can you buy milk and eggs?","ماما، أنتِ في المتجر؟ ممكن تشترين حليب وبيض؟",{w:"son"}),
 T("📝","Okay, I'm writing a list. Milk, eggs…","طيب، أكتب قائمة. حليب، بيض…",{w:"inas"}),
 T("🍅","And tomatoes, onions, and bread, please.","وطماطم، وبصل، وخبز، من فضلكِ.",{w:"son"}),
 T("🛒","Thirty minutes later…","بعد ثلاثين دقيقة…",{t:"🎬"}),
 T("🛍️","I'm home! I bought cookies, chips, and flowers!","وصلت البيت! اشتريت كعك، وشيبس، وورد!",{w:"inas"}),
 T("🤨","Mom… where are the milk and eggs?","ماما… أين الحليب والبيض؟",{w:"son"}),
 T("😅","Oh no! The list is still in my pocket!","يا إلهي! القائمة ما زالت في جيبي!",{w:"inas"})],
 k:[["grocery list","قائمة المشتريات","📝"],["buy","يشتري","🛍️"],["pocket","جيب","👖"]],
 q:{q:"A grocery list is…",o:["قائمة مشتريات","قائمة طعام في مطعم","فاتورة"]}},

{id:"w1-09",c:"food",t:"How do you say ‘Sahtain’? 😋",e:"😋",bg:"kitchen",s:[
 T("🍽️","Dinner is ready! Sahtain!","العشاء جاهز! صحتين!",{w:"inas"}),
 T("🤔","Sah-tain? What does that mean?","صح-تين؟ ماذا تعني؟",{w:"linda"}),
 T("🙂","It's what we say before eating. How do you say it in English?","هذا ما نقوله قبل الأكل. كيف تقولونها بالإنجليزي؟",{w:"inas"}),
 T("😊","We say: Enjoy your meal! Or: Bon appétit!","نقول: Enjoy your meal! أو: Bon appétit!",{w:"linda"}),
 T("😄","Okay! Linda, enjoy your meal!","طيب! ليندا، Enjoy your meal!",{w:"inas"}),
 T("😋","Thank you! Mmm… it's delicious! Sahtain to you too!","شكراً! ممم… إنه لذيذ! صحتين لكِ أيضاً!",{w:"linda"})],
 k:[["Enjoy your meal!","صحتين / بالعافية","🍽️"],["delicious","لذيذ","😋"],["What does it mean?","ماذا تعني؟","🤔"]],
 q:{q:"Before eating, you can say…",o:["Enjoy your meal!","Good night!","See you later!"]}},

{id:"w1-10",c:"food",t:"Careful, it's hot! 🍵",e:"🍵",bg:"kitchen",s:[
 T("🍵","Careful, habibi! The tea is very hot.","انتبه يا حبيبي! الشاي حارّ جداً.",{w:"inas"}),
 T("😎","Don't worry, Mom. I'm fine.","لا تقلقي يا ماما. أنا بخير.",{w:"son"}),
 T("🥵","Ow! Hot, hot, hot!","آي! حار، حار، حار!",{w:"son"}),
 T("🧊","I told you! Here, drink some cold water.","قلت لك! خذ، اشرب ماء بارداً.",{w:"inas"}),
 T("😮‍💨","Ahh… thank you. Now my tongue is cold.","آه… شكراً. الآن لساني بارد.",{w:"son"}),
 T("😂","Next time, listen to your mom!","المرة القادمة، اسمع كلام أمك!",{w:"inas"})],
 k:[["hot","ساخن / حار","🔥"],["cold","بارد","🧊"],["careful","انتبه","⚠️"]],
 q:{q:"Ice cream is…",o:["cold","hot","spicy"]}},

{id:"w1-11",c:"food",t:"Iraqi tea for a Londoner 🫖",e:"🫖",bg:"kitchen",s:[
 T("🫖","Inas, I'm from London. I love tea!","إيناس، أنا من لندن. أحب الشاي!",{w:"emma"}),
 T("😊","Then you must try Iraqi tea! First, boil the water.","إذن لازم تجرّبين الشاي العراقي! أولاً، اغلي الماء.",{w:"inas"}),
 T("🍃","Add black tea and cardamom. Let it brew slowly.","أضيفي الشاي الأسود والهيل. اتركيه يتخدّر على مهل.",{w:"inas"}),
 T("🥛","Lovely! Do you add milk?","جميل! هل تضيفين حليباً؟",{w:"emma"}),
 T("😱","Milk?! No, no! Just sugar, in a small glass. We call it an istikan.","حليب؟! لا، لا! سكر فقط، في كأس صغير. نسمّيه استكان.",{w:"inas"}),
 T("😋","Mmm… strong and sweet! It's better than English tea!","ممم… ثقيل وحلو! أطيب من الشاي الإنجليزي!",{w:"emma"}),
 T("😉","Shh! Don't tell London!","هسّ! لا تقولي للندن!",{w:"inas"})],
 k:[["brew","يُخدِّر (الشاي)","⏳"],["strong","ثقيل / قوي","💪"],["glass","كأس / استكان","🥛"]],
 q:{q:"‘Strong tea’ means…",o:["شاي ثقيل","شاي بارد","شاي بالحليب"]}},

{id:"w1-12",c:"food",t:"Latte for… Enis? ☕",e:"☕",bg:"cafe",s:[
 T("☕","Hi! What can I get you?","أهلاً! ماذا أحضر لكِ؟",{w:"barista"}),
 T("🥛","A medium latte, please.","لاتيه وسط، من فضلك.",{w:"inas"}),
 T("🧊","Hot or iced?","ساخن أم مثلّج؟",{w:"barista"}),
 T("🔥","Hot, please. It's cold today!","ساخن، من فضلك. الجو بارد اليوم!",{w:"inas"}),
 T("📝","And your name?","واسمكِ؟",{w:"barista"}),
 T("🙂","Inas. I, N, A, S.","إيناس. I، N، A، S.",{w:"inas"}),
 T("📣","Medium latte for… Enis?","لاتيه وسط لـ… إينيس؟",{w:"barista"}),
 T("😅","Close enough! Thank you!","قريب بما يكفي! شكراً!",{w:"inas"})],
 k:[["medium","وسط","🥤"],["iced","مثلّج","🧊"],["What can I get you?","ماذا أحضر لك؟","☕"]],
 q:{q:"The barista asks: ‘What size?’ You say…",o:["Medium, please.","Yes, please.","Coffee, size."]}},

{id:"w1-13",c:"food",t:"Guess the fruit! 🍉",e:"🍉",bg:"store",s:[
 T("🍉","Mom, let's play a game. Guess the fruit!","ماما، لنلعب لعبة. احزري الفاكهة!",{w:"son"}),
 T("😄","Okay! Go!","طيب! ابدأ!",{w:"inas"}),
 T("❓","It's big and round. It's green outside and red inside.","إنها كبيرة ومدوّرة. خضراء من الخارج وحمراء من الداخل.",{w:"son"}),
 T("🤔","Hmm… Is it an apple?","ممم… هل هي تفاحة؟",{w:"inas"}),
 T("😂","An apple is not big, Mom! And this one has black seeds.","التفاحة ليست كبيرة يا ماما! وهذه فيها بذور سوداء.",{w:"son"}),
 T("🍉","Ah! A watermelon! My favorite in summer!","آه! بطيخة! المفضلة عندي في الصيف!",{w:"inas"}),
 T("🎉","Yes! Now it's your turn!","نعم! الآن دوركِ!",{w:"son"})],
 k:[["outside","الخارج","⬜"],["inside","الداخل","🟥"],["seeds","بذور","⚫"]],
 q:{q:"Green outside, red inside. It's a…",o:["watermelon","banana","lemon"]}},

{id:"w1-14",c:"food",t:"Thanksgiving at Linda's 🦃",e:"🦃",bg:"living",s:[
 T("🦃","Happy Thanksgiving, Inas! Come in!","عيد شكر سعيد يا إيناس! تفضلي!",{w:"linda"}),
 T("😊","Thank you! I brought dolma for the table.","شكراً! جلبتُ دولمة للسفرة.",{w:"inas"}),
 T("🍗","Perfect! We have turkey, mashed potatoes, and pumpkin pie.","ممتاز! عندنا ديك رومي، وبطاطا مهروسة، وفطيرة اليقطين.",{w:"linda"}),
 T("🙏","Now everyone says one thing they are thankful for.","والآن كل شخص يقول شيئاً واحداً هو ممتنّ له.",{w:"linda"}),
 T("🥹","I'm thankful for my family… and for my new friends here.","أنا ممتنة لعائلتي… ولأصدقائي الجدد هنا.",{w:"inas"}),
 T("🥰","That's beautiful. And I'm thankful for your dolma!","هذا جميل. وأنا ممتنة لدولمتكِ!",{w:"linda"})],
 k:[["thankful","ممتنّ","🙏"],["turkey","ديك رومي","🦃"],["pie","فطيرة","🥧"]],
 q:{q:"‘I'm thankful for my family’ means…",o:["أنا ممتنة لعائلتي","أنا جائعة مع عائلتي","أنا متعبة من عائلتي"]}},

/* ---------------- FAMILY ---------------- */
{id:"w1-27",c:"family",t:"The old family photo 📷",e:"📷",bg:"living",s:[
 T("📷","Is this a family photo? Who's this?","هل هذه صورة عائلية؟ من هذا؟",{w:"linda"}),
 T("👨‍👩","That's my mother and my father, in Baghdad.","هذه أمي وهذا أبي، في بغداد.",{w:"inas"}),
 T("👵","And that's my grandmother, next to my mother.","وهذه جدتي، بجانب أمي.",{w:"inas"}),
 T("👦👧","And these kids?","وهؤلاء الأطفال؟",{w:"linda"}),
 T("😄","My brother and my sister! We were so young.","أخي وأختي! كنا صغاراً جداً.",{w:"inas"}),
 T("🤔","And the baby in the corner?","والطفلة في الزاوية؟",{w:"linda"}),
 T("🥰","That's me! Look at my big cheeks!","هذه أنا! انظري إلى خدودي الكبيرة!",{w:"inas"}),
 T("😂","So cute! You have a beautiful family.","لطيفة جداً! عندكِ عائلة جميلة.",{w:"linda"})],
 k:[["grandmother","جدة","👵"],["brother","أخ","👦"],["sister","أخت","👧"]],
 q:{q:"Your mother's mother is your…",o:["grandmother","sister","aunt"]}},

{id:"w1-29",c:"family",t:"Meeting Adam's teacher 🏫",e:"🏫",bg:"school",s:[
 T("🏫","Hello, I'm Adam's mother, Layla.","مرحباً، أنا والدة آدم، ليلى.",{w:"layla"}),
 T("😊","Nice to meet you! Adam is a great student.","تشرفتُ بكِ! آدم طالب ممتاز.",{w:"teacher"}),
 T("🙂","Thank you! How is his English?","شكراً! كيف لغته الإنجليزية؟",{w:"layla"}),
 T("📚","Excellent! But… he talks a lot in class.","ممتازة! لكن… هو يتكلم كثيراً في الصف.",{w:"teacher"}),
 T("😅","Oh! He gets that from his father.","أوه! هذا ورثه من أبيه.",{w:"layla"}),
 T("😂","Well, it's good for his English!","حسناً، هذا مفيد للغته الإنجليزية!",{w:"teacher"}),
 T("🥹","I'm so proud of him.","أنا فخورة به جداً.",{w:"layla"})],
 k:[["student","طالب","🎒"],["proud","فخور","🥹"],["excellent","ممتاز","🌟"]],
 q:{q:"‘I'm proud of him’ means…",o:["أنا فخورة به","أنا غاضبة منه","أنا قلقة عليه"]}},

{id:"w1-31",c:"family",t:"Weekend plans 📅",e:"📅",bg:"street",s:[
 T("📅","Hi Inas! What are you doing this weekend?","أهلاً إيناس! ماذا ستفعلين في عطلة نهاية الأسبوع؟",{w:"sara"}),
 T("🛒","On Saturday, I'm going shopping with my sister.","يوم السبت، سأذهب للتسوق مع أختي.",{w:"inas"}),
 T("🍲","And on Sunday, I'm cooking for my family. My son is coming!","ويوم الأحد، سأطبخ لعائلتي. ابني قادم!",{w:"inas"}),
 T("🎬","Nice! We're watching a movie on Sunday night. Do you want to come?","حلو! سنشاهد فيلماً ليلة الأحد. تريدين أن تأتي؟",{w:"sara"}),
 T("😊","I'd love to! Can I bring dessert?","بكل سرور! ممكن أجلب حلويات؟",{w:"inas"}),
 T("😋","Yes, please! Bring your kleicha!","نعم، من فضلكِ! اجلبي الكليجة مالتكِ!",{w:"sara"}),
 T("💡","For plans, say: I'm going… I'm cooking… We're watching…","للخطط قولي: I'm going… I'm cooking… We're watching…",{t:"💡 Tip"})],
 k:[["weekend","عطلة نهاية الأسبوع","📅"],["I'm going…","سأذهب…","🚶‍♀️"],["I'd love to!","بكل سرور!","😊"]],
 q:{q:"‘This weekend’ means…",o:["عطلة نهاية هذا الأسبوع","الأسبوع الماضي","كل يوم"]}},

{id:"w1-32",c:"family",t:"Tuesday or Thursday? 🗓️",e:"🗓️",bg:"living",s:[
 T("📅","Mom, your doctor appointment is on Thursday.","ماما، موعدكِ عند الطبيب يوم الخميس.",{w:"son"}),
 T("🤔","Tuesday?","الثلاثاء؟",{w:"inas"}),
 T("🙂","No, Thursday! Tuesday comes after Monday. Thursday comes after Wednesday.","لا، الخميس! الثلاثاء يأتي بعد الإثنين. الخميس يأتي بعد الأربعاء.",{w:"son"}),
 T("😵","Tuesday, Thursday… they sound the same!","الثلاثاء، الخميس… أصواتهم متشابهة!",{w:"inas"}),
 T("🗓️","Say it with me: Monday, Tuesday, Wednesday, Thursday, Friday.","قوليها معي: الإثنين، الثلاثاء، الأربعاء، الخميس، الجمعة.",{w:"son"}),
 T("😄","Saturday, Sunday! And Sunday is family day!","السبت، الأحد! والأحد يوم العائلة!",{w:"inas"}),
 T("💡","Tuesday = الثلاثاء. Thursday = الخميس. Listen for the ‘th’!","Tuesday = الثلاثاء. Thursday = الخميس. انتبهي لصوت «th»!",{t:"💡 Tip"})],
 k:[["Tuesday","الثلاثاء","2️⃣"],["Thursday","الخميس","4️⃣"],["appointment","موعد","📅"]],
 q:{q:"Which day comes after Wednesday?",o:["Thursday","Tuesday","Monday"]}},

{id:"w1-33",c:"family",t:"Adam loves this doctor 🩺",e:"🩺",bg:"clinic",s:[
 T("🤒","Doctor, my son has a fever and a sore throat.","دكتور، ابني عنده حرارة والتهاب في الحلق.",{w:"layla"}),
 T("🩺","I see. How long has he been sick?","فهمت. منذ متى وهو مريض؟",{w:"doctor"}),
 T("📅","Since yesterday. He can't sleep.","منذ أمس. لا يستطيع أن ينام.",{w:"layla"}),
 T("💊","Give him this medicine twice a day, after food.","أعطيه هذا الدواء مرتين في اليوم، بعد الأكل.",{w:"doctor"}),
 T("🥺","Can I eat ice cream?","ممكن آكل آيس كريم؟",{w:"adam"}),
 T("🍦","Yes! Ice cream is good for a sore throat.","نعم! الآيس كريم مفيد لالتهاب الحلق.",{w:"doctor"}),
 T("😁","Mom, I love this doctor!","ماما، أحب هذا الدكتور!",{w:"adam"})],
 k:[["fever","حرارة / حمّى","🤒"],["sore throat","التهاب الحلق","😷"],["twice a day","مرتين في اليوم","✌️"]],
 q:{q:"‘Twice a day’ means…",o:["مرتين في اليوم","مرة في الأسبوع","كل ساعة"]}},

{id:"w1-34",c:"family",t:"A call from my son ❤️",e:"❤️",bg:"living",s:[
 T("📱","Hi Mom! I'm calling from work.","أهلاً ماما! أتصل من العمل.",{w:"son"}),
 T("🥰","Habibi! I miss you!","حبيبي! اشتقت لك!",{w:"inas"}),
 T("😊","I miss you too, Mom. I'll visit on Sunday.","وأنا اشتقت لكِ يا ماما. سأزوركِ يوم الأحد.",{w:"son"}),
 T("📚","Guess what? I finished level ten in my English app!","احزر ماذا؟ أنهيتُ المرحلة العاشرة في تطبيق الإنجليزي!",{w:"inas"}),
 T("🤩","Wow, Mom! I'm so proud of you!","واو يا ماما! أنا فخور بكِ جداً!",{w:"son"}),
 T("🥹","I love you, habibi.","أحبك يا حبيبي.",{w:"inas"}),
 T("❤️","I love you more!","أنا أحبكِ أكثر!",{w:"son"}),
 T("💡","Send one of these to someone you love today!","أرسلي واحدة من هذه الجمل لشخص تحبينه اليوم!",{t:"💡 Tip"})],
 k:[["I miss you","اشتقت لك","🥺"],["I'm proud of you","أنا فخور بك","🤩"],["I love you more","أحبك أكثر","❤️"]],
 q:{q:"‘I miss you’ means…",o:["اشتقت لك","أحبك","أراك لاحقاً"]}},

{id:"w1-35",c:"family",t:"Surprise! 🎂",e:"🎂",bg:"party",s:[
 T("🎉","Surprise! Happy birthday, Mom!","مفاجأة! عيد ميلاد سعيد يا ماما!",{w:"son"}),
 T("😱","What?! You remembered!","ماذا؟! تذكرتم!",{w:"inas"}),
 T("🎁","This gift is for you, Inas!","هذه الهدية لكِ يا إيناس!",{w:"linda"}),
 T("🥹","Thank you! You didn't have to!","شكراً! لم يكن عليكِ أن تتعبي نفسكِ!",{w:"inas"}),
 T("🕯️","Make a wish and blow out the candles!","تمنّي أمنية وأطفئي الشموع!",{w:"son"}),
 T("🌬️","I wish… to speak English like an American!","أتمنى… أن أتكلم الإنجليزية مثل الأمريكان!",{w:"inas"}),
 T("😂","Mom! Don't say your wish out loud, or it won't come true!","ماما! لا تقولي أمنيتكِ بصوت عالٍ، وإلا لن تتحقق!",{w:"son"})],
 k:[["make a wish","تمنَّ أمنية","🌠"],["blow out the candles","أطفئ الشموع","🕯️"],["gift","هدية","🎁"]],
 q:{q:"‘Make a wish!’ means…",o:["تمنّي أمنية!","اعملي كيكة!","افتحي الهدية!"]}},

{id:"w1-36",c:"family",t:"Max the bread thief 🐶",e:"🐶",bg:"street",s:[
 T("☀️","Good morning, Inas! Nice weather today, isn't it?","صباح الخير يا إيناس! الجو حلو اليوم، صح؟",{w:"linda"}),
 T("🙂","Yes, it's beautiful! Not too hot.","نعم، جميل! ليس حاراً جداً.",{w:"inas"}),
 T("🐶","Oh! Your dog is so cute! What's his name?","أوه! كلبكِ لطيف جداً! ما اسمه؟",{w:"inas"}),
 T("😄","This is Max. He's very friendly.","هذا ماكس. إنه ودود جداً.",{w:"linda"}),
 T("🥖","Max takes the bread from Inas's bag!","ماكس يأخذ الخبز من كيس إيناس!",{t:"🎬"}),
 T("😳","Max! That's my bread!","ماكس! هذا خبزي!",{w:"inas"}),
 T("🙈","I'm so sorry! Max, no!","أنا آسفة جداً! ماكس، لا!",{w:"linda"}),
 T("😂","It's okay. Have a nice day, Max!","لا بأس. يومك سعيد يا ماكس!",{w:"inas"})],
 k:[["weather","طقس / جو","☀️"],["cute","لطيف","🐶"],["friendly","ودود","🤗"]],
 q:{q:"Someone says ‘Have a nice day!’ You say…",o:["You too!","Me too!","Yes, day!"]}},

{id:"w1-37",c:"family",t:"A day in my life ⏰",e:"⏰",bg:"living",s:[
 T("⏰","Good morning! I wake up at seven… okay, seven-thirty.","صباح الخير! أستيقظ الساعة السابعة… طيب، السابعة والنصف.",{w:"inas"}),
 T("🍵","First, tea. Nothing happens before tea!","أولاً، الشاي. لا شيء يحدث قبل الشاي!",{w:"inas"}),
 T("🧹","Then I clean the house and listen to music.","ثم أنظّف البيت وأستمع إلى الموسيقى.",{w:"inas"}),
 T("🛒","At eleven, I go to the store.","الساعة الحادية عشرة، أذهب إلى المتجر.",{w:"inas"}),
 T("🍲","At one, I cook lunch. Today: dolma!","الساعة الواحدة، أطبخ الغداء. اليوم: دولمة!",{w:"inas"}),
 T("📱","In the afternoon, I learn English. Like right now!","بعد الظهر، أتعلم الإنجليزي. مثل الآن!",{w:"inas"}),
 T("🍽️","At seven, we eat dinner together.","الساعة السابعة، نتعشى معاً.",{w:"inas"}),
 T("😴","At eleven, I go to sleep. Good night!","الساعة الحادية عشرة، أنام. تصبحون على خير!",{w:"inas"})],
 k:[["wake up","يستيقظ","⏰"],["lunch","غداء","🍲"],["dinner","عشاء","🍽️"]],
 q:{q:"‘I wake up’ means…",o:["أستيقظ","أنام","أطبخ"]}},

/* ---------------- BEAUTY ---------------- */
{id:"w1-38",c:"beauty",t:"Ten years younger 💇‍♀️",e:"💇‍♀️",bg:"salon",s:[
 T("💇‍♀️","Hi, Inas! What are we doing today?","أهلاً إيناس! ماذا سنعمل اليوم؟",{w:"stylist"}),
 T("✂️","Just a trim, please. Only one inch. Not too short!","فقط قصّ خفيف، من فضلك. إنش واحد فقط. ليس قصيراً جداً!",{w:"inas"}),
 T("🙂","Got it. Just a little bit.","فهمت. قليلاً فقط.",{w:"stylist"}),
 T("🎨","Do you want to color your hair too?","هل تريدين صبغ شعركِ أيضاً؟",{w:"stylist"}),
 T("🤔","Hmm… maybe dark brown? To cover the gray hair.","ممم… ربما بني غامق؟ لتغطية الشعر الأبيض.",{w:"inas"}),
 T("🤫","What gray hair? I don't see any!","أي شعر أبيض؟ أنا لا أرى شيئاً!",{w:"stylist"}),
 T("⏳","One hour later…","بعد ساعة…",{t:"🎬"}),
 T("✨","Okay… look in the mirror!","طيب… انظري في المرآة!",{w:"stylist"}),
 T("😍","Wow! I look ten years younger!","واو! أبدو أصغر بعشر سنوات!",{w:"inas"})],
 k:[["trim","قصّ خفيف","✂️"],["gray hair","شعر أبيض / شيب","🤍"],["mirror","مرآة","🪞"]],
 q:{q:"‘Just a trim’ means…",o:["قصّ خفيف فقط","قصّ قصير جداً","صبغة فقط"]}},

{id:"w1-39",c:"beauty",t:"Wedding makeup 💄",e:"💄",bg:"salon",s:[
 T("💄","Inas, can you help me with my makeup? I have a wedding tonight!","إيناس، ممكن تساعديني بالمكياج؟ عندي عرس الليلة!",{w:"sara"}),
 T("😊","Of course! First, foundation for your skin.","طبعاً! أولاً، كريم الأساس لبشرتكِ.",{w:"inas"}),
 T("✏️","Now eyeliner… and mascara for your eyelashes.","الآن الآيلاينر… والماسكارا لرموشكِ.",{w:"inas"}),
 T("🌸","Blush too?","وأحمر الخدود أيضاً؟",{w:"sara"}),
 T("🙂","Yes, a little blush on your cheeks. And last, lipstick. Red or pink?","نعم، قليل من أحمر الخدود على خدّيكِ. وأخيراً، أحمر الشفاه. أحمر أم وردي؟",{w:"inas"}),
 T("🩷","Pink! … Wow! Inas, you should be a makeup artist!","وردي! … واو! إيناس، لازم تصيرين خبيرة مكياج!",{w:"sara"}),
 T("😉","In Baghdad, I did the makeup for all my cousins' weddings!","في بغداد، أنا كنت أعمل المكياج لكل أعراس بنات عمّي!",{w:"inas"})],
 k:[["mascara","ماسكارا","👁️"],["eyelashes","رموش","👁️"],["cheeks","خدود","🌸"],["lipstick","أحمر شفاه","💄"]],
 q:{q:"Mascara is for your…",o:["eyelashes","lips","hair"]}},

{id:"w1-40",c:"beauty",t:"Grandma Rose's secret 🧴",e:"🧴",bg:"living",s:[
 T("😍","Grandma Rose, your skin is so beautiful! What's your secret?","جدة روز، بشرتكِ جميلة جداً! ما سرّكِ؟",{w:"inas"}),
 T("🫖","Thank you, dear! It's a simple routine.","شكراً يا عزيزتي! إنه روتين بسيط.",{w:"nana"}),
 T("💧","In the morning, I wash my face with warm water.","في الصباح، أغسل وجهي بماء دافئ.",{w:"nana"}),
 T("🧴","Then I use a good moisturizer.","ثم أستعمل مرطّباً جيداً.",{w:"nana"}),
 T("☀️","And the most important thing: sunscreen. Every single day!","وأهم شيء: واقي الشمس. كل يوم بلا استثناء!",{w:"nana"}),
 T("😮","Even in winter?","حتى في الشتاء؟",{w:"inas"}),
 T("🌞","Even in winter, dear! The sun never sleeps.","حتى في الشتاء يا عزيزتي! الشمس لا تنام أبداً.",{w:"nana"}),
 T("😄","Okay! I'm buying sunscreen today!","طيب! سأشتري واقي شمس اليوم!",{w:"inas"})],
 k:[["moisturizer","مرطّب","🧴"],["sunscreen","واقي الشمس","☀️"],["skin","بشرة","✨"]],
 q:{q:"Sunscreen protects you from…",o:["the sun","the rain","the cold"]}},

{id:"w1-41",c:"beauty",t:"Something cheaper? 🛍️",e:"🛍️",bg:"store",s:[
 T("🛍️","Hi! Can I help you find something?","أهلاً! هل أساعدكِ في إيجاد شيء؟",{w:"clerk"}),
 T("🙂","Yes, I'm looking for a face cream for dry skin.","نعم، أبحث عن كريم وجه للبشرة الجافة.",{w:"inas"}),
 T("🧴","This one is great for dry skin. It's forty dollars.","هذا ممتاز للبشرة الجافة. سعره أربعون دولاراً.",{w:"clerk"}),
 T("😳","Forty dollars?! Do you have something cheaper?","أربعون دولاراً؟! عندكم شيء أرخص؟",{w:"inas"}),
 T("💡","Yes! This one is twelve dollars, and it's on sale.","نعم! هذا باثني عشر دولاراً، وعليه تخفيض.",{w:"clerk"}),
 T("😄","Perfect! Can I try it first?","ممتاز! ممكن أجرّبه أولاً؟",{w:"inas"}),
 T("😊","Of course. Here's a free sample.","طبعاً. تفضلي عيّنة مجانية.",{w:"clerk"})],
 k:[["I'm looking for…","أبحث عن…","🔍"],["cheaper","أرخص","💲"],["on sale","عليه تخفيض","🏷️"],["sample","عيّنة","🧪"]],
 q:{q:"‘Do you have something cheaper?’ means…",o:["عندكم شيء أرخص؟","عندكم شيء أكبر؟","عندكم شيء جديد؟"]}},

{id:"w1-42",c:"beauty",t:"Compliments at the party 🥰",e:"🥰",bg:"party",s:[
 T("👗","Inas! I love your dress! Where did you get it?","إيناس! أحب فستانكِ! من أين اشتريتِه؟",{w:"grace"}),
 T("😊","Thank you, that's so sweet! I got it at the mall.","شكراً، هذا لطيف جداً منكِ! اشتريته من المول.",{w:"inas"}),
 T("💇‍♀️","And your hair looks beautiful!","وشعركِ يبدو جميلاً!",{w:"grace"}),
 T("🥰","Thank you! And I love your earrings.","شكراً! وأنا أحب أقراطكِ.",{w:"inas"}),
 T("💍","Aww, thank you! They were my mother's.","أوه، شكراً! كانت لأمي.",{w:"grace"}),
 T("💡","When someone says something nice, say: Thank you, that's so sweet!","عندما يقول لكِ أحد كلاماً لطيفاً، قولي: Thank you, that's so sweet!",{t:"💡 Tip"})],
 k:[["dress","فستان","👗"],["earrings","أقراط","💍"],["That's so sweet!","هذا لطيف جداً!","🥰"]],
 q:{q:"Someone says ‘I love your dress!’ You say…",o:["Thank you, that's so sweet!","Yes, I love.","No, it's old."]}},

{id:"w1-43",c:"beauty",t:"Don't touch anything! 💅",e:"💅",bg:"salon",s:[
 T("💅","Hi! Manicure or pedicure today?","أهلاً! مانيكير أم باديكير اليوم؟",{w:"nails"}),
 T("🙂","Both, please! It's my birthday week.","الاثنين، من فضلك! إنه أسبوع عيد ميلادي.",{w:"inas"}),
 T("🎨","Happy birthday! What color do you like?","عيد ميلاد سعيد! أي لون يعجبكِ؟",{w:"nails"}),
 T("💜","Purple, of course!","البنفسجي، طبعاً!",{w:"inas"}),
 T("❄️","Do you want a design? Maybe a little snowflake for Christmas?","تريدين رسمة؟ ربما ندفة ثلج صغيرة لعيد الميلاد؟",{w:"nails"}),
 T("😍","Yes! One snowflake on each hand.","نعم! ندفة ثلج على كل يد.",{w:"inas"}),
 T("✨","All done! Now don't touch anything for ten minutes.","انتهينا! الآن لا تلمسي أي شيء لمدة عشر دقائق.",{w:"nails"}),
 T("📱","Ring ring! Inas's phone is ringing…","ترن ترن! هاتف إيناس يرنّ…",{t:"🎬"}),
 T("😅","Oh no… can you answer it for me?","يا إلهي… ممكن تردّين عليه بدلاً مني؟",{w:"inas"})],
 k:[["both","الاثنين","✌️"],["design","رسمة / تصميم","❄️"],["don't touch","لا تلمس","🚫"]],
 q:{q:"A pedicure is for your…",o:["feet","hands","hair"]}},

{id:"w1-44",c:"beauty",t:"Purple Christmas lights 🎄",e:"💜",bg:"winter",s:[
 T("🎄","Mom, which lights do you want on the Christmas tree?","ماما، أي أضواء تريدين على شجرة الميلاد؟",{w:"son"}),
 T("🤔","Hmm… Red and green are classic.","ممم… الأحمر والأخضر كلاسيكيان.",{w:"inas"}),
 T("💙","Blue and white look like snow.","الأزرق والأبيض يشبهان الثلج.",{w:"son"}),
 T("💜","What about purple?","وماذا عن البنفسجي؟",{w:"inas"}),
 T("😂","Mom, you want purple for everything!","ماما، أنتِ تريدين البنفسجي لكل شيء!",{w:"son"}),
 T("😎","Purple is my favorite color. Purple tree, purple life!","البنفسجي لوني المفضل. شجرة بنفسجية، حياة بنفسجية!",{w:"inas"})],
 k:[["purple","بنفسجي","💜"],["favorite color","اللون المفضل","⭐"],["lights","أضواء","✨"]],
 q:{q:"Inas's favorite color is…",o:["purple","green","black"]}},

{id:"w1-45",c:"beauty",t:"Five more minutes! 👗",e:"👗",bg:"living",s:[
 T("🚗","Mom, are you ready? The party starts at seven!","ماما، أنتِ جاهزة؟ الحفلة تبدأ الساعة السابعة!",{w:"son"}),
 T("🚿","Five minutes! I'm in the shower.","خمس دقائق! أنا في الحمّام.",{w:"inas"}),
 T("⏳","Thirty minutes later…","بعد ثلاثين دقيقة…",{t:"🎬"}),
 T("💇‍♀️","I'm drying my hair. I'm almost ready!","أنا أجفف شعري. أنا تقريباً جاهزة!",{w:"inas"}),
 T("⌚","Mom! It's seven o'clock!","ماما! الساعة صارت السابعة!",{w:"son"}),
 T("👗","Which dress? The black one or the purple one?","أي فستان؟ الأسود أم البنفسجي؟",{w:"inas"}),
 T("😩","The purple one! Please, let's go!","البنفسجي! أرجوكِ، لنذهب!",{w:"son"}),
 T("🌸","Okay, okay. Shoes, perfume… ready!","طيب، طيب. الحذاء، العطر… جاهزة!",{w:"inas"}),
 T("😂","Finally! Wait… Mom, your shoes are two different colors!","أخيراً! انتظري… ماما، حذاؤكِ بلونين مختلفين!",{w:"son"})],
 k:[["almost ready","تقريباً جاهز","⏳"],["put on","يلبس / يضع","👠"],["perfume","عطر","🌸"]],
 q:{q:"‘I'm almost ready’ means…",o:["أنا تقريباً جاهزة","أنا جاهزة تماماً","أنا لستُ جاهزة أبداً"]}},

/* ---------------- OOPS (common mistakes, each in a real moment) ---------------- */
{id:"w1-46",c:"oops",t:"Don't say ‘I am agree’ 🙅‍♀️",e:"🙅‍♀️",bg:"street",s:[
 T("🌷","Let's plant flowers in front of the building!","لنزرع ورداً أمام العمارة!",{w:"linda"}),
 T("👍","Yes! I am agree!","نعم! I am agree!",{w:"inas"}),
 T("🙂","Great! Small tip: we say ‘I agree’, without ‘am’.","رائع! نصيحة صغيرة: نقول «I agree» بدون «am».",{w:"linda"}),
 T("😊","Oh! I agree. I agree with you!","آه! I agree. أنا أوافقكِ!",{w:"inas"}),
 T("❌","Don't say: I am agree.","لا تقولي: I am agree.",{t:"❌ Don't say"}),
 T("✅","Say: I agree.","قولي: I agree.",{t:"✅ Say"})],
 k:[["I agree","أنا موافقة","👍"],["plant","يزرع","🌷"]],
 q:{q:"Which one is correct?",o:["I agree.","I am agree.","I agreeing."]}},

{id:"w1-47",c:"oops",t:"Don't say ‘open the light’ 💡",e:"💡",bg:"living",s:[
 T("🌙","Linda, it's dark in here. Can you open the light?","ليندا، المكان مظلم هنا. ممكن تفتحين الضوء؟",{w:"inas"}),
 T("🤔","Open the light? Like a window?","أفتح الضوء؟ مثل الشباك؟",{w:"linda"}),
 T("😅","Hmm… close the light?","ممم… أغلق الضوء؟",{w:"inas"}),
 T("😂","You mean: turn on the light!","تقصدين: turn on the light!",{w:"linda"}),
 T("💡","Turn on = ON. Turn off = OFF.","Turn on = شغّل. Turn off = أطفئ.",{w:"linda"}),
 T("😊","Okay! Please turn on the light. And at night, I turn it off!","طيب! من فضلكِ شغّلي الضوء. وفي الليل، أطفئه!",{w:"inas"})],
 k:[["turn on the light","شغّل الضوء","💡"],["turn off the light","أطفئ الضوء","🌙"],["dark","مظلم","🌑"]],
 q:{q:"Before sleeping, you…",o:["turn off the light","close the light","kill the light"]}},

{id:"w1-48",c:"oops",t:"He or she? 👫",e:"👫",bg:"clinic",s:[
 T("📞","Hello, Dr. Smith's office. How can I help you?","مرحباً، عيادة الدكتور سميث. كيف أساعدكِ؟",{w:"doctor"}),
 T("🤒","Hi. My brother is sick. She has a fever.","مرحباً. أخي مريض. She has a fever.",{w:"inas"}),
 T("🤔","She? Your brother?","She؟ أخوكِ؟",{w:"doctor"}),
 T("😳","Oh, sorry! HE has a fever.","أوه، آسفة! HE has a fever.",{w:"inas"}),
 T("🙂","No problem! Can he come in at three o'clock?","لا مشكلة! هل يستطيع أن يأتي الساعة الثالثة؟",{w:"doctor"}),
 T("👍","Yes, he can. Thank you!","نعم، يستطيع. شكراً!",{w:"inas"}),
 T("💡","A man is ‘he’. A woman is ‘she’.","الرجل = he. المرأة = she.",{t:"💡 Tip"})],
 k:[["he","هو","👦"],["she","هي","👧"],["Can he come in?","هل يستطيع أن يأتي؟","🏥"]],
 q:{q:"Linda is my neighbor. ___ is very kind.",o:["She","He","It"]}},

{id:"w1-49",c:"oops",t:"Don't say ‘I have 42 years’ 🎂",e:"🎂",bg:"store",s:[
 T("📋","Okay, ma'am. How old are you?","حسناً سيدتي. كم عمركِ؟",{w:"examiner"}),
 T("🙂","I have forty-two years.","I have forty-two years.",{w:"inas"}),
 T("🙂","Ah, you mean: I am forty-two years old.","آه، تقصدين: I am forty-two years old.",{w:"examiner"}),
 T("😊","Yes! I am forty-two years old.","نعم! I am forty-two years old.",{w:"inas"}),
 T("😉","Hmm… can I say I'm twenty-nine?","ممم… ممكن أقول عمري تسعة وعشرون؟",{w:"inas"}),
 T("😂","Sorry, ma'am. The computer knows!","آسف سيدتي. الكمبيوتر يعرف!",{w:"examiner"}),
 T("💡","Age = I am … years old. Never ‘I have … years’.","العمر = I am … years old. وليس I have … years.",{t:"💡 Tip"})],
 k:[["How old are you?","كم عمرك؟","🎂"],["years old","عمري … سنة","🔢"]],
 q:{q:"Which one is correct?",o:["I am 42 years old.","I have 42 years.","I am 42 years."]}},

{id:"w1-50",c:"oops",t:"Don't say ‘make a photo’ 📸",e:"📸",bg:"street",s:[
 T("🏞️","Excuse me! Can you make a photo of us?","عفواً! ممكن تعمل لنا صورة؟",{w:"inas"}),
 T("📸","Sure! You mean take a photo? No problem!","أكيد! تقصدين take a photo؟ لا مشكلة!",{w:"omar"}),
 T("😅","Yes, take a photo! Thank you!","نعم، take a photo! شكراً!",{w:"inas"}),
 T("🙂","Okay, everyone smile! One, two, three… cheese!","طيب، الكل يبتسم! واحد، اثنان، ثلاثة… تشيز!",{w:"omar"}),
 T("😁","Cheese!","تشيز!",{w:"inas"}),
 T("👍","Great photo! Big smiles!","صورة رائعة! ابتسامات كبيرة!",{w:"omar"}),
 T("💡","We take a photo. We don't make a photo.","نقول take a photo، وليس make a photo.",{t:"💡 Tip"})],
 k:[["take a photo","يلتقط صورة","📸"],["smile","ابتسم","😁"]],
 q:{q:"Which one is correct?",o:["Take a photo","Make a photo","Do a photo"]}}
];
const byId={};NEW.forEach(r=>byId[r.id]=r);
window.REELS=(window.REELS||[]).map(r=>{const n=byId[r.id];if(!n)return r;return Object.assign({},r,n,{wk:r.wk||1});});
})();

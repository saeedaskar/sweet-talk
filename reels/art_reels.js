/* 🎨 Week 2: 20 reels in four new art styles (5 each): 8-bit pixel, storybook painted, paper cut-out, comic book. */
(function(){
const T=(e,en,ar,o)=>[e,en,ar,o||{}];
const R=[
/* ===================== 👾 8-BIT PIXEL — real-life "levels" ===================== */
{id:"a2-01",art:"pixel",bgv:"shop",c:"food",t:"Drive-thru: Level 1 🍔",e:"🍔",s:[
 T("🎧","Welcome! What can I get for you today?","أهلاً! ماذا أحضر لكِ اليوم؟",{w:"worker"}),
 T("🍔","Hi! One chicken burger and a small coffee, please.","مرحباً! برغر دجاج واحد وقهوة صغيرة، من فضلك.",{w:"inas"}),
 T("🤔","Sorry, can you repeat that?","عفواً، ممكن تعيدين ذلك؟",{w:"worker"}),
 T("🙂","One… chicken… burger. And a small coffee.","واحد… برغر… دجاج. وقهوة صغيرة.",{w:"inas"}),
 T("👍","Got it! Anything else?","تمام! شيء آخر؟",{w:"worker"}),
 T("😊","No, that's all. Thank you!","لا، هذا كل شيء. شكراً!",{w:"inas"}),
 T("🏆","Level complete! New words: repeat, that's all.","المرحلة اكتملت! كلمات جديدة: repeat، that's all.",{t:"🎮 LEVEL UP"})],
 k:[["Can you repeat that?","ممكن تعيد ذلك؟","🔁"],["Anything else?","شيء آخر؟","➕"],["That's all.","هذا كل شيء.","✋"]],
 q:{q:"‘That's all’ means…",o:["هذا كل شيء","أريد المزيد","أنا جائعة"]}},

{id:"a2-02",art:"pixel",bgv:"shop",c:"comedy",t:"Self-checkout boss fight 🛒",e:"🛒",s:[
 T("🤖","Unexpected item in the bagging area.","يوجد غرض غير متوقع في منطقة الأكياس.",{t:"🤖 Machine"}),
 T("😳","What? It's just my bag!","ماذا؟ هذا كيسي فقط!",{w:"inas"}),
 T("🤖","Please wait for assistance.","يرجى انتظار المساعدة.",{t:"🤖 Machine"}),
 T("😩","Help! The machine is angry with me!","النجدة! الآلة غاضبة مني!",{w:"inas"}),
 T("🙂","Don't worry. Scan the item again, then put it in the bag.","لا تقلقي. امسحي الغرض مرة ثانية، ثم ضعيه في الكيس.",{w:"clerk"}),
 T("😄","Beep! It worked! I beat the machine!","بيب! اشتغلت! هزمتُ الآلة!",{w:"inas"})],
 k:[["scan","يمسح (الباركود)","📟"],["bag","كيس","🛍️"],["Help!","النجدة / ساعدوني","🆘"]],
 q:{q:"‘Scan the item’ means…",o:["امسحي الغرض","اشتري الغرض","ارمي الغرض"]}},

{id:"a2-03",art:"pixel",bgv:"shop",c:"oops",t:"The DMV quest 🚦",e:"🚦",s:[
 T("📋","Question one: What does a red octagon sign mean?","السؤال الأول: ماذا تعني الإشارة الحمراء ذات الأضلاع الثمانية؟",{w:"examiner"}),
 T("🛑","Stop! Always stop.","قف! دائماً قف.",{w:"inas"}),
 T("👍","Correct! Question two: What do you do at a yellow light?","صحيح! السؤال الثاني: ماذا تفعلين عند الضوء الأصفر؟",{w:"examiner"}),
 T("😎","Drive faster?","أسوق أسرع؟",{w:"inas"}),
 T("😳","No! Slow down and get ready to stop.","لا! خفّفي السرعة واستعدّي للتوقف.",{w:"examiner"}),
 T("😅","Slow down. Got it!","أخفف السرعة. فهمت!",{w:"inas"}),
 T("🎉","You passed! Welcome to the road!","نجحتِ! أهلاً بكِ على الطريق!",{w:"examiner"})],
 k:[["slow down","خفّف السرعة","🐢"],["stop sign","إشارة قف","🛑"],["yellow light","الضوء الأصفر","🟡"]],
 q:{q:"At a yellow light, you…",o:["slow down","drive faster","honk"]}},

{id:"a2-04",art:"pixel",bgv:"out",c:"family",t:"Gym level: Coach Kim 🏋️‍♀️",e:"🏋️‍♀️",s:[
 T("💪","Okay, Inas! Ten squats. Ready?","حسناً إيناس! عشر قرفصاءات. جاهزة؟",{w:"coach"}),
 T("😬","Ten? How about five?","عشرة؟ ما رأيكِ بخمسة؟",{w:"inas"}),
 T("🙂","Ten! You can do it! One, two, three…","عشرة! تستطيعين! واحد، اثنان، ثلاثة…",{w:"coach"}),
 T("🥵","Seven… eight… I can't feel my legs!","سبعة… ثمانية… لا أشعر برجليّ!",{w:"inas"}),
 T("🎉","Nine… ten! Great job!","تسعة… عشرة! أحسنتِ!",{w:"coach"}),
 T("😄","I did it! Now… where is the elevator?","فعلتُها! والآن… أين المصعد؟",{w:"inas"})],
 k:[["squats","قرفصاء","🏋️‍♀️"],["You can do it!","تستطيعين!","💪"],["Great job!","أحسنت!","🎉"]],
 q:{q:"‘You can do it!’ means…",o:["تستطيعين فعلها!","لا تفعليها!","افعليها غداً!"]}},

{id:"a2-05",art:"pixel",bgv:"shop",c:"family",t:"Job interview level 💼",e:"💼",s:[
 T("💼","Hello, Inas. Tell me about yourself.","مرحباً إيناس. حدّثيني عن نفسكِ.",{w:"emma"}),
 T("😊","I'm from Iraq. I love cooking, and I'm good with people.","أنا من العراق. أحب الطبخ، وأتعامل جيداً مع الناس.",{w:"inas"}),
 T("🙂","Great! Why do you want to work here?","رائع! لماذا تريدين العمل هنا؟",{w:"emma"}),
 T("🍰","Because I love your bakery, and I learn fast.","لأنني أحب مخبزكم، وأتعلم بسرعة.",{w:"inas"}),
 T("🤔","Can you work on weekends?","هل تستطيعين العمل في العطل؟",{w:"emma"}),
 T("👍","Yes, I can.","نعم، أستطيع.",{w:"inas"}),
 T("🎉","Wonderful. You start on Monday!","رائع. تبدئين يوم الإثنين!",{w:"emma"})],
 k:[["Tell me about yourself","حدّثني عن نفسك","🗣️"],["I learn fast","أتعلم بسرعة","⚡"],["weekends","عطلة نهاية الأسبوع","📅"]],
 q:{q:"‘You start on Monday!’ means…",o:["تبدئين العمل يوم الإثنين!","انتهى العمل يوم الإثنين!","تعالي يوم الإثنين للمقابلة!"]}},

/* ===================== 🌿 STORYBOOK PAINTED — warm moments ===================== */
{id:"a2-06",art:"story",bgv:"out",c:"family",t:"Picnic in Yosemite 🌲",e:"🌲",s:[
 T("🌲","Mom, look at the waterfall! It's so tall!","ماما، انظري إلى الشلال! إنه عالٍ جداً!",{w:"son"}),
 T("😍","Beautiful! Let's have our picnic here, under this tree.","جميل! لنعمل نزهتنا هنا، تحت هذه الشجرة.",{w:"inas"}),
 T("🥙","What did you bring?","ماذا جلبتِ؟",{w:"son"}),
 T("🧺","Dolma, bread, cheese, and tea, of course!","دولمة، خبز، جبن، وشاي طبعاً!",{w:"inas"}),
 T("🐿️","A squirrel runs to the basket!","سنجاب يركض نحو السلة!",{t:"🎬"}),
 T("😂","Mom! He wants your dolma too!","ماما! هو أيضاً يريد دولمتكِ!",{w:"son"}),
 T("😄","Okay, little friend. Just one!","طيب يا صديقي الصغير. واحدة فقط!",{w:"inas"})],
 k:[["waterfall","شلال","🏞️"],["picnic","نزهة","🧺"],["under the tree","تحت الشجرة","🌳"]],
 q:{q:"‘Under the tree’ means…",o:["تحت الشجرة","فوق الشجرة","بجانب الشجرة"]}},

{id:"a2-07",art:"story",bgv:"home",c:"family",t:"Rainy day tea ☔",e:"☔",s:[
 T("☔","Oh dear, it's raining so hard!","يا إلهي، المطر قوي جداً!",{w:"nana"}),
 T("🫖","Come in, Grandma Rose! I'll make some hot tea.","تفضلي يا جدة روز! سأعمل شاياً ساخناً.",{w:"inas"}),
 T("🥰","Thank you, dear. I love the sound of rain.","شكراً يا عزيزتي. أحب صوت المطر.",{w:"nana"}),
 T("🌧️","Me too. In Baghdad, rain was a special day.","وأنا أيضاً. في بغداد، كان يوم المطر يوماً مميزاً.",{w:"inas"}),
 T("😊","Then today is a special day here too.","إذن اليوم يوم مميز هنا أيضاً.",{w:"nana"}),
 T("🍪","And a special day needs kleicha!","واليوم المميز يحتاج كليجة!",{w:"inas"})],
 k:[["raining","تمطر","🌧️"],["hot tea","شاي ساخن","🫖"],["special day","يوم مميز","✨"]],
 q:{q:"‘It's raining so hard’ means…",o:["المطر قوي جداً","الجو حار جداً","الثلج يتساقط"]}},

{id:"a2-08",art:"story",bgv:"out",c:"food",t:"The mint garden 🌱",e:"🌱",s:[
 T("🌱","Inas, your garden is amazing! What are you growing?","إيناس، حديقتكِ رائعة! ماذا تزرعين؟",{w:"linda"}),
 T("🍅","Tomatoes, mint, and cucumbers.","طماطم، ونعناع، وخيار.",{w:"inas"}),
 T("🤩","Mint? For tea?","نعناع؟ للشاي؟",{w:"linda"}),
 T("😊","For tea, for salad, for everything!","للشاي، للسلطة، لكل شيء!",{w:"inas"}),
 T("🥺","Can you teach me? My plants always die.","ممكن تعلّميني؟ نباتاتي تموت دائماً.",{w:"linda"}),
 T("😂","Water them, Linda! Every morning!","اسقيها يا ليندا! كل صباح!",{w:"inas"})],
 k:[["garden","حديقة","🌱"],["grow","يزرع / ينمو","🌿"],["water the plants","اسقِ النباتات","💧"]],
 q:{q:"‘What are you growing?’ means…",o:["ماذا تزرعين؟","ماذا تطبخين؟","ماذا تشترين؟"]}},

{id:"a2-09",art:"story",bgv:"home",c:"food",t:"Baking bread with Grandma 🍞",e:"🍞",s:[
 T("🥖","Grandma Rose, can you show me how to bake bread?","جدة روز، ممكن تريني كيف أخبز الخبز؟",{w:"inas"}),
 T("😊","Of course! Mix flour, water, yeast, and a little salt.","طبعاً! اخلطي الطحين والماء والخميرة وقليلاً من الملح.",{w:"nana"}),
 T("👐","Now what?","والآن؟",{w:"inas"}),
 T("💪","Now we knead the dough for ten minutes.","الآن نعجن العجينة لمدة عشر دقائق.",{w:"nana"}),
 T("😅","Ten minutes? My arms are tired already!","عشر دقائق؟ ذراعاي تعبتا من الآن!",{w:"inas"}),
 T("⏳","One hour later…","بعد ساعة…",{t:"🎬"}),
 T("🍞","Look how it grew! Now we bake it.","انظري كيف كبرت! الآن نخبزها.",{w:"nana"}),
 T("🥹","Mmm… it smells like my mother's kitchen.","ممم… رائحتها مثل مطبخ أمي.",{w:"inas"})],
 k:[["flour","طحين","🌾"],["knead","يعجن","👐"],["dough","عجينة","🫓"]],
 q:{q:"‘Knead the dough’ means…",o:["اعجني العجينة","اخبزي الخبز","اقطعي الخبز"]}},

{id:"a2-10",art:"story",bgv:"night",c:"family",t:"Stars on the roof ✨",e:"✨",s:[
 T("🌙","Mom, can you see the stars tonight?","ماما، هل ترين النجوم الليلة؟",{w:"son"}),
 T("✨","Yes! Look, that one is very bright.","نعم! انظر، تلك لامعة جداً.",{w:"inas"}),
 T("🙂","In Iraq, did you look at the stars?","في العراق، هل كنتِ تنظرين إلى النجوم؟",{w:"son"}),
 T("🥹","Every summer night. We slept on the roof!","كل ليلة صيف. كنا ننام على السطح!",{w:"inas"}),
 T("😮","On the roof? Really?","على السطح؟ حقاً؟",{w:"son"}),
 T("😄","Yes! It was hot inside, and cool outside.","نعم! كان الجو حاراً في الداخل، ولطيفاً في الخارج.",{w:"inas"}),
 T("🥰","Tell me more, Mom.","احكي لي المزيد يا ماما.",{w:"son"})],
 k:[["stars","نجوم","✨"],["bright","لامع / ساطع","🌟"],["roof","سطح","🏠"]],
 q:{q:"‘We slept on the roof’ means…",o:["كنا ننام على السطح","كنا ننام في الحديقة","كنا نلعب على السطح"]}},

/* ===================== ✂️ PAPER CUT-OUT — making things ===================== */
{id:"a2-11",art:"paper",bgv:"home",c:"family",t:"Making Christmas cards 🎄",e:"🎄",s:[
 T("🎄","Let's make Christmas cards for our neighbors!","لنعمل بطاقات عيد الميلاد لجيراننا!",{w:"sara"}),
 T("✂️","Yes! I'll cut the paper, and you draw the trees.","نعم! أنا أقص الورق، وأنتِ ارسمي الأشجار.",{w:"inas"}),
 T("🖍️","What should we write inside?","ماذا نكتب في الداخل؟",{w:"sara"}),
 T("✍️","Merry Christmas and Happy New Year!","عيد ميلاد مجيد وسنة جديدة سعيدة!",{w:"inas"}),
 T("😂","Inas… you wrote it on the back!","إيناس… كتبتِها على الوجه الخلفي!",{w:"sara"}),
 T("😅","Oh! Then it's a surprise card!","أوه! إذن هي بطاقة مفاجأة!",{w:"inas"})],
 k:[["cut","يقص","✂️"],["draw","يرسم","🖍️"],["Merry Christmas","عيد ميلاد مجيد","🎄"]],
 q:{q:"‘I'll cut the paper’ means…",o:["سأقص الورق","سأرسم على الورق","سأطوي الورق"]}},

{id:"a2-12",art:"paper",bgv:"shop",c:"beauty",t:"The flower shop 💐",e:"💐",s:[
 T("💐","Hi! Are these flowers for someone special?","أهلاً! هل هذه الزهور لشخص مميز؟",{w:"clerk"}),
 T("😊","Yes, for my neighbor. She was sick.","نعم، لجارتي. كانت مريضة.",{w:"inas"}),
 T("🌷","How about tulips? They're bright and happy.","ما رأيكِ بالتوليب؟ ألوانه زاهية ومبهجة.",{w:"clerk"}),
 T("🤔","How much are they?","كم سعرها؟",{w:"inas"}),
 T("💵","Fifteen dollars for ten.","خمسة عشر دولاراً لعشر زهرات.",{w:"clerk"}),
 T("😍","Perfect! Can you wrap them, please?","ممتاز! ممكن تغلّفها من فضلك؟",{w:"inas"})],
 k:[["How much are they?","كم سعرها؟","💵"],["wrap","يغلّف","🎀"],["someone special","شخص مميز","💖"]],
 q:{q:"‘Can you wrap them?’ means…",o:["ممكن تغلّفها؟","ممكن ترميها؟","ممكن تسقيها؟"]}},

{id:"a2-13",art:"paper",bgv:"home",c:"comedy",t:"The pink button 🧵",e:"🧵",s:[
 T("👔","Mom, help! My shirt button fell off, and I have a meeting!","ماما، ساعديني! زر قميصي سقط، وعندي اجتماع!",{w:"son"}),
 T("🧵","Don't worry. Give me the needle and thread.","لا تقلق. أعطني الإبرة والخيط.",{w:"inas"}),
 T("⏰","Hurry, Mom! I'm late!","أسرعي يا ماما! تأخرت!",{w:"son"}),
 T("🪡","In, out, in, out… done!","داخل، خارج، داخل، خارج… انتهيت!",{w:"inas"}),
 T("😳","Mom… it's a pink button!","ماما… إنه زر وردي!",{w:"son"}),
 T("😂","It's the only one I have. Now you're stylish!","هذا الوحيد عندي. الآن أنت أنيق!",{w:"inas"})],
 k:[["button","زر","🔘"],["needle and thread","إبرة وخيط","🧵"],["Hurry!","أسرع!","⏰"]],
 q:{q:"‘Hurry!’ means…",o:["أسرع!","انتظر!","اهدأ!"]}},

{id:"a2-14",art:"paper",bgv:"home",c:"food",t:"Happy Birth… 🎂",e:"🎂",s:[
 T("🎂","The cake is ready! Let's decorate it for Sara's birthday.","الكيكة جاهزة! لنزيّنها لعيد ميلاد سارة.",{w:"linda"}),
 T("🍓","I'll put strawberries on top.","سأضع الفراولة على الوجه.",{w:"inas"}),
 T("🖊️","And I'll write: Happy Birthday, Sara!","وأنا سأكتب: عيد ميلاد سعيد يا سارة!",{w:"linda"}),
 T("😳","Linda, the letters are too big! There's no space for ‘day’!","ليندا، الحروف كبيرة جداً! لا يوجد مكان لكلمة «day»!",{w:"inas"}),
 T("😅","Happy Birth, Sara? It's… modern!","Happy Birth يا سارة؟ إنها… عصرية!",{w:"linda"}),
 T("😂","Let's add more strawberries and hide it!","لنضع المزيد من الفراولة ونخفيها!",{w:"inas"})],
 k:[["decorate","يزيّن","🎨"],["on top","على الوجه / فوق","⬆️"],["space","مكان / مساحة","↔️"]],
 q:{q:"‘On top’ means…",o:["فوق","تحت","داخل"]}},

{id:"a2-15",art:"paper",bgv:"home",c:"family",t:"Wrapping gifts 🎁",e:"🎁",s:[
 T("🎁","Habibi, help me wrap the gifts for the family.","حبيبي، ساعدني أغلّف الهدايا للعائلة.",{w:"inas"}),
 T("📦","Okay! Paper, scissors, and tape.","طيب! ورق، ومقص، وشريط لاصق.",{w:"son"}),
 T("🎀","Put a bow on top. Very nice!","ضع فيونكة على الوجه. جميل جداً!",{w:"inas"}),
 T("🤔","Mom, which gift is for who?","ماما، أي هدية لمن؟",{w:"son"}),
 T("😳","Oh no… I forgot to write the names!","يا إلهي… نسيتُ أن أكتب الأسماء!",{w:"inas"}),
 T("😂","Now everyone gets a surprise!","الآن الكل سيحصل على مفاجأة!",{w:"son"})],
 k:[["wrap","يغلّف","🎁"],["scissors","مقص","✂️"],["tape","شريط لاصق","📦"],["bow","فيونكة","🎀"]],
 q:{q:"‘I forgot to write the names’ means…",o:["نسيتُ أن أكتب الأسماء","كتبتُ الأسماء","أحب الأسماء"]}},

/* ===================== 💥 COMIC BOOK — English idioms ===================== */
{id:"a2-16",art:"comic",bgv:"out",c:"comedy",t:"Piece of cake 🍰",e:"🍰",s:[
 T("🚗","Don't worry about the driving test. It's a piece of cake!","لا تقلقي من اختبار القيادة. إنه قطعة كيك!",{w:"linda"}),
 T("😋","Cake? Where? I want a piece!","كيك؟ أين؟ أريد قطعة!",{w:"inas"}),
 T("😂","No! ‘Piece of cake’ means it's very easy!","لا! «Piece of cake» تعني أنه سهل جداً!",{w:"linda"}),
 T("😮","Oh! So the test is easy?","أوه! إذن الاختبار سهل؟",{w:"inas"}),
 T("👍","Yes! You will pass.","نعم! ستنجحين.",{w:"linda"}),
 T("😎","Okay. After I pass, we eat real cake!","طيب. بعد أن أنجح، نأكل كيكاً حقيقياً!",{w:"inas"})],
 k:[["a piece of cake","سهل جداً","🍰"],["driving test","اختبار القيادة","🚗"],["pass","ينجح","✅"]],
 q:{q:"‘It's a piece of cake’ means…",o:["إنه سهل جداً","إنه لذيذ","إنه غالي"]}},

{id:"a2-17",art:"comic",bgv:"home",c:"comedy",t:"Raining cats and dogs ☔",e:"☔",s:[
 T("☔","Mom, take an umbrella. It's raining cats and dogs!","ماما، خذي مظلة. إنها تمطر قططاً وكلاباً!",{w:"son"}),
 T("😱","Cats and dogs?! Where? Is it dangerous?","قطط وكلاب؟! أين؟ هل هو خطير؟",{w:"inas"}),
 T("😂","No, Mom! It means it's raining very hard!","لا يا ماما! تعني أنها تمطر بقوة!",{w:"son"}),
 T("😅","Oh! I was looking for the cats.","أوه! كنتُ أبحث عن القطط.",{w:"inas"}),
 T("🙂","Just take the umbrella, please.","فقط خذي المظلة، من فضلكِ.",{w:"son"}),
 T("😄","Okay. But if a cat falls, I'm keeping it!","طيب. لكن إذا سقطت قطة، سأحتفظ بها!",{w:"inas"})],
 k:[["raining cats and dogs","تمطر بغزارة","🌧️"],["umbrella","مظلة","☂️"],["dangerous","خطير","⚠️"]],
 q:{q:"‘It's raining cats and dogs’ means…",o:["تمطر بغزارة","القطط في الشارع","الجو مشمس"]}},

{id:"a2-18",art:"comic",bgv:"out",c:"comedy",t:"I could eat a horse 🐴",e:"🐴",s:[
 T("😩","I'm so hungry, I could eat a horse!","أنا جائع جداً، أستطيع أن آكل حصاناً!",{w:"bob"}),
 T("😳","A horse?! Bob, we don't have horse!","حصان؟! بوب، ليس عندنا حصان!",{w:"inas"}),
 T("😂","It's just an expression! It means I'm very, very hungry.","إنه مجرد تعبير! يعني أنني جائع جداً جداً.",{w:"bob"}),
 T("😄","Ahh! Then eat this biryani. It's bigger than a horse!","آه! إذن كُل هذا البرياني. إنه أكبر من حصان!",{w:"inas"}),
 T("😋","Mmm! Okay… now I'm full.","ممم! طيب… الآن شبعت.",{w:"bob"})],
 k:[["I could eat a horse","أنا جائع جداً","🐴"],["hungry","جائع","😩"],["expression","تعبير","💬"]],
 q:{q:"‘I could eat a horse’ means…",o:["أنا جائع جداً","أحب الخيول","أنا متعب"]}},

{id:"a2-19",art:"comic",bgv:"home",c:"comedy",t:"Don't spill the beans 🫘",e:"🫘",s:[
 T("🤫","Inas, we're planning a surprise party for Linda. Don't spill the beans!","إيناس، نخطط لحفلة مفاجأة لليندا. لا تكشفي السر!",{w:"sara"}),
 T("🤔","Beans? I didn't cook beans today.","فاصوليا؟ لم أطبخ فاصوليا اليوم.",{w:"inas"}),
 T("😂","No! ‘Spill the beans’ means tell the secret!","لا! «Spill the beans» تعني أن تكشفي السر!",{w:"sara"}),
 T("🤐","Oh! My mouth is closed. Zip!","آه! فمي مقفل. سحّاب!",{w:"inas"}),
 T("🚪","Linda walks in…","ليندا تدخل…",{t:"🎬"}),
 T("🙂","Hi! What are you two talking about?","أهلاً! عن ماذا تتكلمان؟",{w:"linda"}),
 T("😳","Nothing! No party! I mean… no beans!","لا شيء! لا حفلة! أقصد… لا فاصوليا!",{w:"inas"})],
 k:[["spill the beans","يكشف السر","🫘"],["secret","سر","🤫"],["surprise party","حفلة مفاجأة","🎉"]],
 q:{q:"‘Don't spill the beans’ means…",o:["لا تكشفي السر","لا توقعي الفاصوليا","لا تطبخي"]}},

{id:"a2-20",art:"comic",bgv:"home",c:"comedy",t:"Hold your horses! 🐎",e:"🐎",s:[
 T("🎁","Is that gift for me? Can I open it now?","هل هذه الهدية لي؟ ممكن أفتحها الآن؟",{w:"inas"}),
 T("✋","Hold your horses, Mom! Wait until dinner.","Hold your horses يا ماما! انتظري حتى العشاء.",{w:"son"}),
 T("🤔","Horses? Where are the horses?","خيول؟ أين الخيول؟",{w:"inas"}),
 T("😂","It means: wait, be patient!","تعني: انتظري، اصبري!",{w:"son"}),
 T("😅","Okay… I'm waiting… Is it dinner yet?","طيب… أنا أنتظر… هل جاء العشاء؟",{w:"inas"}),
 T("🙄","Mom, it's been one minute!","ماما، مرّت دقيقة واحدة فقط!",{w:"son"})],
 k:[["Hold your horses!","انتظر! اصبر!","🐎"],["be patient","كن صبوراً","⏳"],["until","حتى","➡️"]],
 q:{q:"‘Hold your horses!’ means…",o:["انتظر، اصبر!","اركب الحصان!","أسرع!"]}}
];
R.forEach(r=>{r.wk=2;});
window.REELS=(window.REELS||[]).concat(R);
window.ART_NAMES={pixel:"👾 8-bit",story:"🌿 Storybook",paper:"✂️ Paper",comic:"💥 Comic"};
})();

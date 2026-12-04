/* "Apartment 3B" — the comedy reels, rewritten Dec 3 so every joke has a setup, a punchline and a lesson.
   Each reel replaces the old one with the same id (likes and progress are kept). */
(function(){
window.CAST = Object.assign(window.CAST || {}, {
  officer:{n:"Officer Brown", e:"👮", p:0.9, g:"m", v:"am_michael"}
});
if (window.ReelLooks) window.ReelLooks.officer = {skin:"#c99272", hair:"short", hc:"#111111", shirt:"#1a237e", x:["cap"]};

const T = (e,en,ar,o) => [e,en,ar,o||{}];
const NEW = [
{id:"w1-15", wk:1, c:"comedy", sr:"Apartment 3B", ep:1, t:"Hello, Neighbor!", e:"🚪", bg:"living", s:[
 T("🚪","Knock, knock! Hi! I'm Linda, your new neighbor.","طق طق! أهلاً! أنا ليندا، جارتكِ الجديدة.",{w:"linda"}),
 T("😊","Welcome! I'm Layla. Come in, come in!","أهلاً وسهلاً! أنا ليلى. تفضلي، تفضلي!",{w:"layla"}),
 T("🥧","I made you a small apple pie.","عملتُ لكِ فطيرة تفاح صغيرة.",{w:"linda"}),
 T("🤩","Thank you! Sit down. I'll bring something small too.","شكراً! اجلسي. سأجلب شيئاً صغيراً أنا أيضاً.",{w:"layla"}),
 T("⏱️","Ten minutes later…","بعد عشر دقائق…",{t:"🎬"}),
 T("🍛🫖🥙🍲","Here you go! Dolma, biryani, kebab, and tea!","تفضلي! دولمة، برياني، كباب، وشاي!",{w:"layla"}),
 T("😳","Layla… this is not something small. This is a wedding!","ليلى… هذا ليس شيئاً صغيراً. هذا عرس!",{w:"linda"}),
 T("😂","In Iraq, this IS small!","في العراق، هذا صغير!",{w:"layla"})],
 k:[["neighbor","جار / جارة","🏘️"],["Come in!","تفضلي، ادخلي","🚪"],["small","صغير","🤏"]],
 q:{q:"‘Come in!’ means…", o:["تفضلي ادخلي","اخرجي","انتظري"]}},

{id:"w1-16", wk:1, c:"comedy", sr:"Apartment 3B", ep:2, t:"How Are You?", e:"🛗", bg:"living", s:[
 T("🛗","Good morning, Layla! How are you?","صباح الخير يا ليلى! كيف حالكِ؟",{w:"linda"}),
 T("😩","Oh, Linda… my back hurts, my son never calls, and the rent went up again…","أوه يا ليندا… ظهري يؤلمني، وابني لا يتصل أبداً، والإيجار ارتفع مرة ثانية…",{w:"layla"}),
 T("🔔","Ding! The elevator door opens.","دِنغ! باب المصعد يُفتح.",{t:"🎬"}),
 T("🙂","Great! Have a nice day!","رائع! يومكِ سعيد!",{w:"linda"}),
 T("😳","…But she asked me!","…لكنها هي التي سألتني!",{w:"layla"}),
 T("💡","In America, ‘How are you?’ is just hello. Say: Good, thanks! And you?","في أمريكا، «How are you?» تعني مرحباً فقط. قولي: Good, thanks! And you?",{t:"💡 Tip"})],
 k:[["How are you?","كيف حالك؟","🙂"],["Good, thanks!","بخير، شكراً","👍"],["Have a nice day!","يومك سعيد!","☀️"]],
 q:{q:"In the elevator someone says ‘How are you?’ You say…", o:["Good, thanks! And you?","My back hurts.","I am 42."]}},

{id:"w1-17", wk:1, c:"comedy", sr:"Apartment 3B", ep:3, t:"I'm Full!", e:"🍽️", bg:"kitchen", s:[
 T("🍽️","Linda, eat more! You ate nothing!","ليندا، كُلي أكثر! لم تأكلي شيئاً!",{w:"layla"}),
 T("🙂","No, thank you. I'm full.","لا، شكراً. أنا شبعانة.",{w:"linda"}),
 T("🍛","Just a little more rice!","فقط قليلاً من الرز!",{w:"layla"}),
 T("😅","Really, Layla, I'm full!","حقاً يا ليلى، أنا شبعانة!",{w:"linda"}),
 T("🙂","Okay, okay. No more food.","طيب، طيب. لا مزيد من الأكل.",{w:"layla"}),
 T("🍰🍉🫖","Only dessert, fruit, and tea!","فقط الحلويات والفواكه والشاي!",{w:"layla"}),
 T("😵","Layla… I can't move!","ليلى… لا أستطيع أن أتحرك!",{w:"linda"}),
 T("💡","In America, ‘No, thank you’ really means no. Ask only one time!","في أمريكا «No, thank you» تعني لا فعلاً. اسألي مرة واحدة فقط!",{t:"💡 Tip"})],
 k:[["full","شبعان","😮‍💨"],["a little more","قليلاً بعد","🤏"],["dessert","حلويات","🍰"]],
 q:{q:"‘I'm full’ means…", o:["أنا شبعانة","أنا جائعة","أنا مشغولة"]}},

{id:"w1-18", wk:1, c:"comedy", sr:"Apartment 3B", ep:4, t:"Bob's Barbecue", e:"🍖", bg:"street", s:[
 T("🍖","Layla! Come to our barbecue on Sunday!","ليلى! تعالي إلى حفلة الشواء عندنا يوم الأحد!",{w:"bob"}),
 T("😊","I'd love to! What should I bring?","بكل سرور! ماذا أجلب معي؟",{w:"layla"}),
 T("🤷","Nothing! Just bring yourself.","لا شيء! فقط تعالي بنفسكِ.",{w:"bob"}),
 T("📅","Sunday…","يوم الأحد…",{t:"🎬"}),
 T("🍲🍛🥗🍪","Hi Bob! I brought myself… and dolma, biryani, salad, and kleicha!","أهلاً بوب! جلبتُ نفسي… ودولمة، وبرياني، وسلطة، وكليجة!",{w:"layla"}),
 T("🤩","Everyone, forget my burgers. Layla is here!","يا جماعة، انسوا البرغر مالي. ليلى وصلت!",{w:"bob"}),
 T("💡","‘Just bring yourself’ means: you don't need to bring anything.","«Just bring yourself» تعني: لا تحتاجين أن تجلبي أي شيء.",{t:"💡 Tip"})],
 k:[["I'd love to!","بكل سرور!","😊"],["bring","يجلب","🎒"],["barbecue","حفلة شواء","🍖"]],
 q:{q:"‘I'd love to!’ means…", o:["بكل سرور!","لا أستطيع","أنا آسفة"]}},

{id:"w1-19", wk:1, c:"comedy", sr:"Apartment 3B", ep:5, t:"The Phone Call", e:"📞", bg:"living", s:[
 T("📞","Thank you for calling. How can I help you today?","شكراً لاتصالكِ. كيف أستطيع مساعدتكِ اليوم؟",{w:"agent"}),
 T("😰","Hi. My internet is not working.","مرحباً. الإنترنت عندي لا يعمل.",{w:"layla"}),
 T("⚡","Okay, ma'am, have you tried turning it off and on again?","حسناً سيدتي، هل جرّبتِ إطفاءه وتشغيله مرة ثانية؟ (قالها بسرعة كبيرة!)",{w:"agent",r:1.7}),
 T("🐢","Sorry… can you speak slowly, please?","عفواً… هل يمكنك أن تتكلم ببطء من فضلك؟",{w:"layla"}),
 T("🙂","Of course. Turn it off… wait ten seconds… and turn it on again.","طبعاً. أطفئيه… انتظري عشر ثوانٍ… ثم شغّليه مرة ثانية.",{w:"agent",r:0.7}),
 T("🎉","It works! Thank you!","اشتغل! شكراً!",{w:"layla"}),
 T("😎","You're welcome. That's my answer for everything!","عفواً. هذا جوابي على كل شيء!",{w:"agent"})],
 k:[["turn off","يطفئ","📴"],["turn on","يشغّل","🔛"],["slowly","ببطء","🐢"]],
 q:{q:"To ask someone to talk slower, say…", o:["Can you speak slowly, please?","Speak small, please.","Talk down, please."]}},

{id:"w1-20", wk:1, c:"comedy", sr:"Apartment 3B", ep:6, t:"Adam the Teacher", e:"💡", bg:"living", s:[
 T("💡","Mom, don't say ‘open the light.’ Say ‘turn on the light.’","ماما، لا تقولي «open the light». قولي «turn on the light».",{w:"adam"}),
 T("🤨","Okay, Mr. Teacher. Now you say the Arabic letter ‘Ayn’.","طيب يا أستاذ. الآن أنت قل حرف «ع».",{w:"layla"}),
 T("😵","Aaa… Ahh… Ayyy…","آآ… آه… أيي…",{w:"adam"}),
 T("😂","Ha! In this house, everybody is learning!","ها! في هذا البيت، الكل يتعلم!",{w:"layla"}),
 T("🙂","Okay, okay. Mom, can you turn on the light, please?","طيب، طيب. ماما، ممكن تشغّلين الضوء من فضلكِ؟",{w:"adam"}),
 T("😎","Yes, habibi. I'm turning it on!","نعم يا حبيبي. أنا أشغّله الآن!",{w:"layla"})],
 k:[["turn on the light","شغّل الضوء","💡"],["turn off the light","أطفئ الضوء","🌙"],["learning","يتعلّم","📚"]],
 q:{q:"Which one is correct?", o:["Turn on the light.","Open the light.","Fire the light."]}},

{id:"w1-21", wk:1, c:"comedy", sr:"Apartment 3B", ep:7, t:"Where is the restroom?", e:"🛍️", bg:"store", s:[
 T("🛍️","Excuse me, where is the restroom?","عفواً، أين الحمّام؟",{w:"layla"}),
 T("👉","Go straight, then turn left. It's next to the shoe store.","امشي مستقيماً، ثم انعطفي يساراً. إنه بجانب محل الأحذية.",{w:"worker"}),
 T("🚶‍♀️","Straight… left… next to the shoes. Straight… left… shoes…","مستقيم… يسار… بجانب الأحذية. مستقيم… يسار… أحذية…",{w:"layla"}),
 T("👠🏷️","She sees a big sign: fifty percent off!","ترى لافتة كبيرة: خصم خمسين بالمئة!",{t:"🎬"}),
 T("😍","Restroom? What restroom?","حمّام؟ أي حمّام؟",{w:"layla"}),
 T("😂","Ma'am… the restroom is still that way!","سيدتي… الحمّام ما زال من هناك!",{w:"worker"})],
 k:[["restroom","حمّام / دورة مياه","🚻"],["go straight","امشِ مستقيماً","⬆️"],["turn left","انعطف يساراً","⬅️"],["next to","بجانب","↔️"]],
 q:{q:"‘It's next to the shoe store’ means…", o:["إنه بجانب محل الأحذية","إنه خلف محل الأحذية","إنه داخل محل الأحذية"]}},

{id:"w1-22", wk:1, c:"comedy", sr:"Apartment 3B", ep:8, t:"Five hours?!", e:"🫑", bg:"kitchen", s:[
 T("🫑","Mmm! Layla, what is this?","ممم! ليلى، ما هذا؟",{w:"linda"}),
 T("😊","It's dolma. Vegetables with rice and meat inside.","إنها دولمة. خضار محشية بالرز واللحم.",{w:"layla"}),
 T("😋","It's amazing! How long does it take to make?","إنها رائعة! كم تستغرق من الوقت لتحضيرها؟",{w:"linda"}),
 T("🙂","About five hours.","حوالي خمس ساعات.",{w:"layla"}),
 T("😳","Five hours?! I ate it in five minutes!","خمس ساعات؟! أنا أكلتها في خمس دقائق!",{w:"linda"}),
 T("😂","I know. That's why I made one hundred!","أعرف. لهذا عملتُ مئة واحدة!",{w:"layla"})],
 k:[["How long does it take?","كم يستغرق من الوقت؟","⏳"],["inside","في الداخل","📦"],["amazing","رائع","🤩"]],
 q:{q:"‘How long does it take?’ means…", o:["كم يستغرق من الوقت؟","كم سعره؟","كم طوله؟"]}},

{id:"w1-23", wk:1, c:"comedy", sr:"Apartment 3B", ep:9, t:"Here's your fine", e:"🚓", bg:"street", s:[
 T("🚓","Good afternoon, ma'am. You were driving too fast.","مساء الخير سيدتي. كنتِ تقودين بسرعة كبيرة.",{w:"officer"}),
 T("😳","Oh! I'm sorry, officer.","أوه! أنا آسفة يا حضرة الشرطي.",{w:"layla"}),
 T("📝","Here is your fine.","تفضلي، هذه غرامتكِ.",{w:"officer"}),
 T("😊","Thank you! I'm fine too. How are you?","شكراً! أنا بخير أيضاً. كيف حالك؟",{w:"layla"}),
 T("🙂","No, ma'am… a fine is money. One hundred dollars.","لا يا سيدتي… الـ«fine» هنا غرامة. مئة دولار.",{w:"officer"}),
 T("😩","One hundred dollars?! Now I'm not fine.","مئة دولار؟! الآن أنا لستُ بخير.",{w:"layla"}),
 T("💡","‘I'm fine’ means I'm okay. ‘A fine’ is money you pay.","«I'm fine» تعني أنا بخير. «A fine» غرامة تدفعينها.",{t:"💡 Tip"})],
 k:[["fine","بخير / غرامة","🚓"],["too fast","سريع جداً","💨"],["officer","شرطي","👮"]],
 q:{q:"‘I got a fine’ means…", o:["أخذتُ مخالفة","أنا بخير","حصلتُ على هدية"]}},

{id:"w1-24", wk:1, c:"comedy", sr:"Apartment 3B", ep:10, t:"Cool!", e:"😎", bg:"living", s:[
 T("😎","Mom, your new English app is so cool!","ماما، تطبيق الإنجليزي الجديد مالكِ رائع جداً!",{w:"adam"}),
 T("🤨","Cool? Is it cold? Close the window!","Cool؟ هل هو بارد؟ أغلق الشباك!",{w:"layla"}),
 T("😂","No, Mom! ‘Cool’ means great! Awesome!","لا يا ماما! «Cool» تعني رائع! مذهل!",{w:"adam"}),
 T("🙂","Oh! Then… is my dolma cool too?","أوه! إذن… هل الدولمة مالتي cool أيضاً؟",{w:"layla"}),
 T("😋","Yes! Your dolma is very cool!","نعم! دولمتكِ cool جداً!",{w:"adam"}),
 T("😎","I know. I'm a cool mom.","أعرف. أنا أم cool.",{w:"layla"})],
 k:[["cool","رائع / بارد قليلاً","😎"],["awesome","مذهل","🤩"],["close the window","أغلق الشباك","🪟"]],
 q:{q:"‘Your app is so cool!’ means…", o:["تطبيقكِ رائع!","تطبيقكِ بارد!","تطبيقكِ صعب!"]}},

{id:"w1-25", wk:1, c:"comedy", sr:"Apartment 3B", ep:11, t:"Break a leg!", e:"🎭", bg:"school", s:[
 T("🎭","Mom, my school play is tonight. I'm so nervous!","ماما، مسرحية المدرسة الليلة. أنا متوتر جداً!",{w:"adam"}),
 T("🍀","Adam, break a leg!","آدم، Break a leg!",{w:"bob"}),
 T("😱","What?! Bob! Why do you want to break my son's leg?!","ماذا؟! بوب! لماذا تريد أن تكسر رِجل ابني؟!",{w:"layla"}),
 T("😂","No, no! ‘Break a leg’ means good luck!","لا، لا! «Break a leg» تعني بالتوفيق!",{w:"bob"}),
 T("😅","Oh… Then, Adam, break both legs!","أوه… إذن يا آدم، اكسر الرِّجلين!",{w:"layla"}),
 T("😳","Mom! One leg is enough!","ماما! رِجل واحدة تكفي!",{w:"adam"})],
 k:[["Break a leg!","بالتوفيق! (قبل العرض)","🍀"],["nervous","متوتر","😬"],["play","مسرحية","🎭"]],
 q:{q:"‘Break a leg!’ means…", o:["Good luck!","Be careful!","Go home!"]}},

{id:"w1-26", wk:1, c:"comedy", sr:"Apartment 3B", ep:12, t:"Feet?!", e:"🚗", bg:"street", s:[
 T("📱","In five hundred feet, turn right.","بعد خمسمئة قدم، انعطفي يميناً.",{t:"📱 GPS"}),
 T("😳","Feet?! I'm driving, not walking!","أقدام؟! أنا أسوق، لا أمشي!",{w:"layla"}),
 T("🙂","Mom, feet is distance, like meters. Turn right here!","ماما، القدم مسافة، مثل المتر. انعطفي يميناً هنا!",{w:"adam"}),
 T("⬅️🚗","She turns left.","تنعطف يساراً.",{t:"🎬"}),
 T("📱","Recalculating…","إعادة حساب المسار…",{t:"📱 GPS"}),
 T("😩","Even the phone is tired of me!","حتى الهاتف تعب مني!",{w:"layla"}),
 T("💡","‘Recalculating’ means you missed the turn. Don't worry, it finds a new way!","«Recalculating» تعني أن المنعطف فاتكِ. لا تقلقي، سيجد طريقاً جديداً!",{t:"💡 Tip"})],
 k:[["turn right","انعطف يميناً","➡️"],["turn left","انعطف يساراً","⬅️"],["Recalculating","إعادة حساب المسار","🔄"]],
 q:{q:"The GPS says ‘Recalculating…’ It means…", o:["فاتكِ المنعطف","وصلتِ","توقفي هنا"]}},

{id:"w1-51", wk:1, c:"comedy", sr:"Apartment 3B", ep:13, t:"The building party", e:"🎉", bg:"party", s:[
 T("🫖","Welcome to the building party, everyone!","أهلاً بالجميع في حفلة العمارة!",{w:"nana"}),
 T("👋","Hi! I'm Sara. I live next door.","أهلاً! أنا سارة. أسكن في الشقة المجاورة.",{w:"sara"}),
 T("🚕","I'm Omar. I drive a taxi.","أنا عمر. أسوق تاكسي.",{w:"omar"}),
 T("🏋️‍♀️","I'm Coach Kim. I teach exercise classes.","أنا المدربة كيم. أعطي دروس رياضة.",{w:"coach"}),
 T("🍳","And I'm Chef Leo. I brought the food!","وأنا الشيف ليو. أنا جلبتُ الأكل!",{w:"chef"}),
 T("😊","Nice to meet you all! I'm Layla, from 3B.","تشرفتُ بمعرفتكم جميعاً! أنا ليلى، من شقة 3B.",{w:"layla"}),
 T("🙂","So, Layla, do you remember everyone's name?","إذن يا ليلى، هل تتذكرين أسماء الجميع؟",{w:"nana"}),
 T("😅","Yes! Sara… Taxi… Chef… and… Grandma Tea!","نعم! سارة… تاكسي… شيف… و… جدة الشاي!",{w:"layla"}),
 T("😂","Close enough, dear!","قريب بما يكفي يا عزيزتي!",{w:"nana"})],
 k:[["Nice to meet you","تشرفتُ بمعرفتك","🤝"],["next door","المجاور / البيت الذي بجانبنا","🏠"],["remember","يتذكّر","🧠"]],
 q:{q:"‘Nice to meet you’ means…", o:["تشرفتُ بمعرفتك","أراك لاحقاً","مع السلامة"]}},

/* Family: a clearer story instead of three loose lines */
{id:"w1-30", wk:1, c:"family", t:"Happy and sad 😊", e:"😊", s:[
 T("🚪","When my son visits, I'm so happy!","عندما يزورني ابني، أكون سعيدة جداً!"),
 T("🍲","I cook all his favorite food.","أطبخ كل أكلاته المفضلة."),
 T("😢","When he leaves, I'm a little sad.","عندما يرحل، أحزن قليلاً."),
 T("📱","But then he calls: ‘See you Sunday, Mom!’","لكنه بعدها يتصل: «أراكِ يوم الأحد يا ماما!»"),
 T("🥰","And I'm happy again!","وأصير سعيدة من جديد!")],
 k:[["happy","سعيد","😊"],["sad","حزين","😢"],["visit","يزور","🚪"]],
 q:{q:"‘I'm a little sad’ means…", o:["أنا حزينة قليلاً","أنا سعيدة جداً","أنا غاضبة"]}}
];
const byId = {}; NEW.forEach(r => byId[r.id] = r);
window.REELS = (window.REELS || []).map(r => {
  const n = byId[r.id]; if (!n) return r;
  return Object.assign({}, n, {wk: r.wk || n.wk});
});
})();

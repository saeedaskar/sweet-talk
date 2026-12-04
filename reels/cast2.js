/* 🎭 More characters — each has their own natural Kokoro voice (v) */
window.CAST = Object.assign(window.CAST || {}, {
  mimi:{n:"Mimi", e:"👩🏻‍🏫", p:1.0, g:"f", v:"af_heart"},
  santa:{n:"Santa", e:"🎅", p:0.8, g:"m", v:"bm_george"},
  nana:{n:"Grandma Rose", e:"👵", p:1.0, g:"f", v:"bf_isabella"},
  sara:{n:"Sara", e:"👩🏽", p:1.1, g:"f", v:"af_kore"},
  omar:{n:"Omar", e:"👨🏽", p:0.85, g:"m", v:"am_fenrir"},
  chef:{n:"Chef Leo", e:"👨‍🍳", p:0.9, g:"m", v:"bm_fable"},
  coach:{n:"Coach Kim", e:"🏋️‍♀️", p:1.1, g:"f", v:"af_alloy"},
  examiner:{n:"Mr. Daniels", e:"🧑‍💼", p:0.85, g:"m", v:"bm_george"},
  emma:{n:"Emma", e:"👩🏼", p:1.15, g:"f", v:"bf_emma"},
  grace:{n:"Grace", e:"👩🏾‍💼", p:1.0, g:"f", v:"af_aoede"},
  alice:{n:"Alice", e:"👩🏻‍🦰", p:1.1, g:"f", v:"bf_isabella"},
  storyteller:{n:"Storyteller", e:"📖", p:0.9, g:"m", v:"bm_fable"}
});
/* A reel that introduces the new voices */
window.REELS = (window.REELS || []).concat([
{id:"w1-51", wk:1, c:"comedy", t:"Meet the new neighbors!", e:"🎭", bg:"street", s:[
 ["👋","Hi! I'm Sara. I live next door.","أهلاً! أنا سارة. أسكن في البيت المجاور.",{w:"sara"}],
 ["🚕","I'm Omar. I drive a taxi.","أنا عمر. أسوق تاكسي.",{w:"omar"}],
 ["🍳","I'm Chef Leo. I love cooking!","أنا الشيف ليو. أحب الطبخ!",{w:"chef"}],
 ["🏋️‍♀️","I'm Coach Kim. Let's get fit together!","أنا المدربة كيم. لنصبح رشيقين معاً!",{w:"coach"}],
 ["🪪","I'm Mr. Daniels. I give driving tests.","أنا السيد دانيالز. أُجري اختبارات القيادة.",{w:"examiner"}],
 ["🧳","I'm Emma, from London. I'm on holiday!","أنا إيما من لندن. أنا في عطلة!",{w:"emma"}],
 ["💼","I'm Grace. I'm a manager at a bakery.","أنا غريس. أنا مديرة في مخبز.",{w:"grace"}],
 ["🌸","I'm Alice. I have a flower shop.","أنا أليس. عندي محل ورد.",{w:"alice"}],
 ["🫖","And I'm Grandma Rose. Would you like some tea, dear?","وأنا الجدة روز. هل تريدين بعض الشاي يا عزيزتي؟",{w:"nana"}],
 ["🎅","Ho ho ho! I'm Santa. See you at Christmas!","هو هو هو! أنا بابا نويل. أراكم في عيد الميلاد!",{w:"santa"}]],
 k:[["next door","البيت المجاور","🏠"],["taxi","تاكسي","🚕"],["flower shop","محل ورد","🌸"]],
 q:{q:"Sara lives next door. ‘Next door’ means…", o:["البيت المجاور","بعيد جداً","في مدينة أخرى"]}}
]);

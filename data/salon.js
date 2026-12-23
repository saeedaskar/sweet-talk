// The Salon chapter: eight lessons, placed right after Italy. Ids are per world,
// so inserting a world never moves stars that were already earned.
// Each bracket marks the exact token to practise in the gap exercise.
(function(){
  function level(title,ar,words,...rows){
    return {title,ar,words,sentences:rows.map(([line,ar,a,b])=>{
      const gap=line.match(/\[(.+?)\]/)[1];
      return {en:line.replace(/[\[\]]/g,""),ar,gap,opts:[gap,a,b]};
    })};
  }
  const salon={id:"salon",emoji:"💇‍♀️",title:"At the Salon",ar:"بالصالون",place:"Rose Hair Salon",c1:"#ff9ec7",c2:"#8e2a6b",
    deco:["💇‍♀️","💅","🧴","✨"],open:true,levels:[
    level("Book a visit","حجز موعد",[["haircut","قصّة شعر","💇‍♀️"],["stylist","مصففة الشعر","👩‍🎨"],["walk-in","زبونة بدون موعد","🚶‍♀️"],["book","أحجز","📅"]],
      ["I'd [like] to book a haircut.","أريد أحجز قصّة شعر.","likes","liking"],
      ["Do you take walk-ins [on] Saturday?","تستقبلون بدون موعد يوم السبت؟","at","into"],
      ["Is Maria free [at] three o'clock?","ماريا فاضية الساعة ثلاثة؟","on","into"]),
    level("At the front desk","عند الاستقبال",[["front desk","الاستقبال","🛎️"],["waiting area","مكان الانتظار","🪑"],["late","متأخرة","⏰"],["magazine","مجلة","📖"]],
      ["I have an appointment [with] Maria.","عندي موعد ويا ماريا.","to","of"],
      ["I'm sorry, I'm ten minutes [late].","آسفة، تأخرت عشر دقايق.","later","lately"],
      ["Can I sit [in] the waiting area?","ممكن أگعد بمكان الانتظار؟","to","of"]),
    level("My hair","شعري",[["curly","مجعّد","🌀"],["straight hair","شعر ناعم","👩"],["thick hair","شعر كثيف","🦁"],["bangs","غُرّة","👧"],["split ends","أطراف متقصّفة","🌾"]],
      ["My hair [is] thick and curly.","شعري كثيف ومجعّد.","are","am"],
      ["My ends [are] very dry.","أطراف شعري كلش يابسة.","is","am"],
      ["I don't [want] bangs.","ما أريد غُرّة.","wants","wanting"]),
    level("The cut","القَصّة",[["trim","قص الأطراف بس","✂️"],["inch","إنچ","📏"],["shoulders","الأكتاف","💁‍♀️"],["photo","صورة","🤳"]],
      ["Just [a] trim, please.","بس قص الأطراف، رجاءً.","an","many"],
      ["Please don't cut it [too] short.","رجاءً لا تقصّينه قصير كلش.","to","two"],
      ["I want it down [to] my shoulders.","أريده يوصل لأكتافي.","at","of"],
      ["Can I show [you] a photo?","ممكن أراويچ صورة؟","your","yours"]),
    level("A new color","لون جديد",[["hair dye","صبغ الشعر","🎨"],["highlights","خُصَل فاتحة","🌟"],["roots","جذور الشعر","🌱"],["gray hair","شعر شايب","👵"],["allergy","حساسية","🤧"]],
      ["I want to cover [my] gray hair.","أريد أغطّي الشيب.","me","I"],
      ["I'm allergic [to] some hair dye.","عندي حساسية من بعض الأصباغ.","from","at"],
      ["Can we [do] a small test first?","ممكن نسوي تجربة صغيرة أول؟","does","doing"],
      ["I'd like it a little [lighter].","أريده أفتح شوية.","light","lightest"]),
    level("Wash and dry","غسل وتجفيف",[["shampoo","شامبو","🧴"],["conditioner","بلسم","🫧"],["hair dryer","سشوار","💨"],["hairbrush","فرشة شعر","🪮"]],
      ["The water is [too] hot.","الماي حار زيادة.","to","two"],
      ["Can you turn [down] the heat?","ممكن تنزّلين الحرارة؟","of","at"],
      ["Please be gentle [with] my hair.","رجاءً على كيفچ ويا شعري.","to","at"]),
    level("Nails and brows","أظافر وحواجب",[["manicure","مناكير","💅"],["pedicure","بديكير","🩴"],["nail polish","صبغ أظافر","🔴"],["eyebrows","حواجب","🤨"],["threading","تنظيف بالخيط","🧵"]],
      ["How much is [a] manicure?","بيش المناكير؟","an","many"],
      ["Can you shape [my] eyebrows?","ممكن تحدّدين حواجبي؟","me","I"],
      ["Let's go [with] the red polish.","خلّينا على الصبغ الأحمر.","of","at"]),
    level("Love it or fix it","حلو لو يحتاج تعديل",[["uneven","مو متساوي","📐"],["total","المجموع","🧮"],["tip","بقشيش","💝"],["receipt","وصل","🧾"]],
      ["One side is longer [than] the other.","جهة أطول من الثانية.","then","that"],
      ["Can you fix it [for] me?","ممكن تعدّلينه إلي؟","to","at"],
      ["Can I leave a tip [on] my card?","ممكن أخلّي البقشيش على البطاقة؟","at","into"],
      ["I love it! See you [in] six weeks.","يخبّل! أشوفچ بعد ستة أسابيع.","at","of"])
  ]};
  WORLDS.splice(WORLDS.findIndex(w=>w.id==="italy")+1,0,salon);
})();

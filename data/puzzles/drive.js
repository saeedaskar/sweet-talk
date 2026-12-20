(window.PUZZLE_LEVELS=window.PUZZLE_LEVELS||{}).drive=[
  { title:"🚗 Around the Block", ar:"لفّة حول البلوك",
    intro:"Today is your first drive! Coach Rosa, your driving teacher, sits next to you. Put on your seat belt and check your mirrors.",
    introAr:"اليوم أول سياقة إلچ! المدرّبة روزا گاعدة يمّچ. لبسي حزام الأمان وشوفي المرايات.",
    outro:"You drove around the block and came home safe. Coach Rosa says, \"Great first drive!\"",
    outroAr:"سقتي حول البلوك ورجعتي للبيت بالسلامة. روزا گالت: \"أول سياقة حلوة!\"",
    cols:4, rows:3,
    places:{8:"🏠 Home", 0:"🛑 Stop sign", 2:"🌳 Park"},
    rounds:[
      { start:8, cue:"Drive north two blocks to the stop sign. Stop, then go east two blocks to the park.", ar:"سوقي شمال ↑ مربعين لحد علامة الوقوف. وگفي، وبعدين روحي شرق → مربعين للحديقة.", moves:"N2 E2", to:2 },
      { cue:"Now drive south two blocks. Then go west two blocks to get home.", ar:"هسه سوقي جنوب ↓ مربعين. وبعدين روحي غرب ← مربعين حتى توصلين البيت.", moves:"S2 W2", to:8 }
    ] },

  { title:"🏫 School Pickup", ar:"نجيب الولد من المدرسة",
    intro:"Your friend Huda has a cold today. She asks you to pick up her son Ali from school. Remember, near a school the speed limit is twenty-five miles per hour.",
    introAr:"صديقتچ هدى مريضة اليوم، وطلبت منچ تجيبين ابنها علي من المدرسة. تذكري: يم المدرسة السرعة ٢٥ ميل بالساعة.",
    outro:"Ali is home with his mom, and he loved his ice cream. Huda says, \"Thank you so much!\"",
    outroAr:"علي وصل لأمه، وحبّ الآيس كريم. هدى گالت: \"شكراً هواية!\"",
    cols:4, rows:3,
    places:{8:"🏠 Home", 9:"🛑 Stop sign", 1:"🏫 School", 7:"🍦 Ice cream shop", 10:"🏡 Huda's house"},
    rounds:[
      { start:8, cue:"Drive east one block to the stop sign. Then go north two blocks to the school.", ar:"سوقي شرق → مربع واحد لحد علامة الوقوف. وبعدين روحي شمال ↑ مربعين للمدرسة.", moves:"E1 N2", to:1 },
      { cue:"Ali is in the car. Drive east two blocks, then south one block to the ice cream shop.", ar:"علي صعد بالسيارة. سوقي شرق → مربعين، وبعدين جنوب ↓ مربع واحد لمحل الآيس كريم.", moves:"E2 S1", to:7 },
      { cue:"Drive south one block, then west one block to Huda's house.", ar:"سوقي جنوب ↓ مربع واحد، وبعدين غرب ← مربع واحد لبيت هدى.", moves:"S1 W1", to:10 }
    ] },

  { title:"💊 The Pharmacy Run", ar:"مشوار الصيدلية",
    intro:"Your medicine is ready at the pharmacy. After that, you need fruit from the supermarket. Always come to a full stop at a stop sign.",
    introAr:"دواچ حاضر بالصيدلية، وبعدها تحتاجين فواكه من السوبرماركت. دائماً وگفي وگفة كاملة عند علامة الوقوف.",
    outro:"You have your medicine and a bag of fresh fruit. Three stops, all by yourself!",
    outroAr:"أخذتي دواچ وكيس فواكه طازة. ثلاث مشاوير، وحدچ!",
    cols:5, rows:3,
    places:{10:"🏠 Home", 12:"🛑 Stop sign", 3:"💊 Pharmacy", 9:"🛒 Supermarket"},
    rounds:[
      { start:10, cue:"Drive east two blocks to the stop sign. Then go north two blocks, and east one block to the pharmacy.", ar:"سوقي شرق → مربعين لحد علامة الوقوف. وبعدين شمال ↑ مربعين، وشرق → مربع واحد للصيدلية.", moves:"E2 N2 E1", to:3 },
      { cue:"Drive south one block, then east one block to the supermarket.", ar:"سوقي جنوب ↓ مربع واحد، وبعدين شرق → مربع واحد للسوبرماركت.", moves:"S1 E1", to:9 },
      { cue:"Drive south one block. Then go west four blocks to get home.", ar:"سوقي جنوب ↓ مربع واحد. وبعدين روحي غرب ← أربع مربعات حتى توصلين البيت.", moves:"S1 W4", to:10 }
    ] },

  { title:"🏋️ Off to the Gym", ar:"رايحة للنادي الرياضي",
    intro:"Today Coach Rosa says \"left\" and \"right\". Think about the way your car is going! And always signal before you turn.",
    introAr:"اليوم روزا تگول \"يمين\" و\"يسار\". فكري بالاتجاه اللي سيارتچ ماشية بي! ودائماً شغّلي الإشارة قبل ما تلفين.",
    outro:"You finished your workout and drank a healthy juice. Your body and your driving are getting stronger!",
    outroAr:"خلصتي التمرين وشربتي عصير صحي. جسمچ وسياقتچ دا يصيرون أقوى!",
    cols:4, rows:4,
    places:{12:"🏠 Home", 0:"🛑 Stop sign", 3:"🏋️ Gym", 2:"🌷 Flower shop", 10:"🥤 Juice bar"},
    rounds:[
      { start:12, cue:"Drive north three blocks to the stop sign. Turn right and go three blocks to the gym.", ar:"سوقي شمال ↑ ثلاث مربعات لحد علامة الوقوف. لفّي يمين وروحي ثلاث مربعات للنادي الرياضي.", moves:"N3 E3", to:3 },
      { cue:"After your workout, drive west one block to the flower shop. Turn left and go two blocks to the juice bar.", ar:"بعد التمرين، سوقي غرب ← مربع واحد لمحل الورد. لفّي يسار وروحي مربعين لمحل العصير.", moves:"W1 S2", to:10 },
      { cue:"You are driving south. Go one more block. Then turn right and go two blocks to get home.", ar:"إنتِ سايقة جنوب. كمّلي مربع واحد. وبعدين لفّي يمين وروحي مربعين حتى توصلين البيت.", moves:"S1 W2", to:12 }
    ] },

  { title:"💼 Job Interview Day", ar:"يوم مقابلة الشغل",
    intro:"Today you have a job interview at an office downtown. Leave early, so you are not late. When the light turns green, look left and right before you go.",
    introAr:"اليوم عندچ مقابلة شغل بمكتب وسط المدينة. اطلعي من وكت حتى ما تتأخرين. من تصير الإشارة خضرا، باوعي يمين ويسار قبل ما تمشين.",
    outro:"The interview went well! The manager smiled and said, \"We will call you on Friday.\"",
    outroAr:"المقابلة مشت زينة! المديرة ابتسمت وگالت: \"راح نتصل بيچ يوم الجمعة.\"",
    cols:5, rows:4,
    places:{15:"🏠 Home", 17:"🚦 Traffic light", 7:"☕ Café", 4:"🏢 Office", 14:"🏦 Bank"},
    rounds:[
      { start:15, cue:"Drive east two blocks to the traffic light. Turn left and go two blocks to the café.", ar:"سوقي شرق → مربعين لحد الإشارة. لفّي يسار وروحي مربعين للكافيه.", moves:"E2 N2", to:7 },
      { cue:"You have a cup of tea to calm down. Keep going north one block. Then turn right and go two blocks to the office.", ar:"شربتي استكان چاي حتى ترتاحين. كمّلي شمال ↑ مربع واحد. وبعدين لفّي يمين وروحي مربعين للمكتب.", moves:"N1 E2", to:4 },
      { cue:"You are facing east. Turn right and drive two blocks to the bank. Turn right again and go four blocks. Then turn left and go one block to get home.", ar:"وجهچ للشرق. لفّي يمين وسوقي مربعين للبنك. لفّي يمين مرة ثانية وروحي أربع مربعات. وبعدين لفّي يسار وروحي مربع واحد للبيت.", moves:"S2 W4 S1", to:15 }
    ] },

  { title:"🫖 Tea at Huda's House", ar:"چاي ببيت هدى",
    intro:"Huda is better now, and she invites you for tea. You want to bring something sweet. Yield to people in the crosswalk: they always go first.",
    introAr:"هدى صارت زينة، وعزمتچ على چاي. تريدين تاخذين وياچ شي حلو. خلّي الناس اللي يعبرون بممر المشاة يمشون أول، دائماً إلهم الأولوية.",
    outro:"You had chai with cardamom and sweets with Huda. Then you drove home alone, like a real driver!",
    outroAr:"شربتي چاي بالهيل وأكلتي حلويات ويا هدى. وبعدين رجعتي للبيت وحدچ، مثل سايقة حقيقية!",
    cols:5, rows:4,
    places:{19:"🏠 Home", 9:"🛑 Stop sign", 7:"🥐 Bakery", 6:"🌳 Park", 16:"🏡 Huda's house", 13:"📚 Library"},
    rounds:[
      { start:19, cue:"Drive north two blocks to the stop sign. Turn left and go two blocks to the bakery.", ar:"سوقي شمال ↑ مربعين لحد علامة الوقوف. لفّي يسار وروحي مربعين للمخبز.", moves:"N2 W2", to:7 },
      { cue:"Drive one more block to the park. Yield to the people in the crosswalk. Then turn left and go two blocks to Huda's house.", ar:"سوقي مربع واحد بعد للحديقة. خلّي الناس اللي يعبرون يمشون أول. وبعدين لفّي يسار وروحي مربعين لبيت هدى.", moves:"W1 S2", to:16 },
      { cue:"You are facing south. Turn left and drive three blocks home. You pass the library on your left.", ar:"وجهچ للجنوب. لفّي يسار وسوقي ثلاث مربعات للبيت. راح تعبرين المكتبة وتكون على يسارچ.", moves:"E3", to:19 }
    ] },

  { title:"🚧 Road Work Ahead", ar:"تصليحات بالشارع",
    intro:"Your tank is almost empty, and there is road work in your neighborhood. In a work zone, slow down and watch for workers.",
    introAr:"البانزين تقريباً خلص، وأكو تصليحات بالمنطقة. بمنطقة التصليحات، خففي السرعة وانتبهي للعمال.",
    outro:"Your tank is full and your car is clean. You drove around every closed road with no problem!",
    outroAr:"السيارة مليانة بانزين ونظيفة. لفّيتي على كل شارع مسدود بدون أي مشكلة!",
    cols:5, rows:4,
    places:{15:"🏠 Home", 9:"⛽ Gas station", 2:"🧽 Car wash"},
    blocked:[16,8],
    rounds:[
      { start:15, cue:"The street east of your house is closed. Drive north one block. Turn right and go four blocks. Then turn left and go one block to the gas station.", ar:"الشارع اللي شرق بيتچ مسدود. سوقي شمال ↑ مربع واحد. لفّي يمين وروحي أربع مربعات. وبعدين لفّي يسار وروحي مربع واحد لمحطة البانزين.", moves:"N1 E4 N1", to:9 },
      { cue:"The road to the west is closed too. Drive north one more block. Then turn left and go two blocks to the car wash.", ar:"الشارع اللي غربچ هم مسدود. سوقي شمال ↑ مربع واحد بعد. وبعدين لفّي يسار وروحي مربعين لغسل السيارات.", moves:"N1 W2", to:2 },
      { cue:"You are facing west. Turn left and drive two blocks. Turn right and go two blocks. Then turn left and go one block to get home.", ar:"وجهچ للغرب. لفّي يسار وسوقي مربعين. لفّي يمين وروحي مربعين. وبعدين لفّي يسار وروحي مربع واحد للبيت.", moves:"S2 W2 S1", to:15 }
    ] },

  { title:"🅿️ Parking Lot Practice", ar:"تمرين بالموقف",
    intro:"Coach Rosa takes you to a big parking lot to practice parking. When you back out of a space, look behind you and go slowly.",
    introAr:"روزا أخذتچ لموقف سيارات كبير حتى تتمرنين على الصفّ. من تطلعين من المكان بالريوس، باوعي وراچ وامشي على كيفچ.",
    outro:"You parked three times, and every time the car was straight. Coach Rosa says, \"You are almost ready for the test!\"",
    outroAr:"صفّيتي ثلاث مرات، وكل مرة السيارة چانت عدلة. روزا گالت: \"إنتِ تقريباً حاضرة للامتحان!\"",
    cols:5, rows:4,
    places:{4:"🏠 Home", 2:"🏦 Bank", 17:"🅿️ Parking lot", 10:"📮 Post office", 0:"🍦 Ice cream shop"},
    rounds:[
      { start:4, cue:"Drive west and take the second street on the left. The bank is on that corner. Then go three blocks to the parking lot.", ar:"سوقي غرب ← وخذي ثاني شارع على اليسار. البنك على ذاك الركن. وبعدين روحي ثلاث مربعات لموقف السيارات.", moves:"W2 S3", to:17 },
      { cue:"You are facing south. Turn right and drive two blocks. Turn right again, go past the post office, and stop at the ice cream shop at the end of the street.", ar:"وجهچ للجنوب. لفّي يمين وسوقي مربعين. لفّي يمين مرة ثانية، اعبري مكتب البريد، ووگفي عند محل الآيس كريم بآخر الشارع.", moves:"W2 N3", to:0 },
      { cue:"You are facing north. Turn right and drive four blocks. You go past the bank. Your home is at the end of the street.", ar:"وجهچ للشمال. لفّي يمين وسوقي أربع مربعات. راح تعبرين البنك. بيتچ بآخر الشارع.", moves:"E4", to:4 }
    ] },

  { title:"🏛️ Practice Route to the DMV", ar:"تمرين على طريق الـDMV",
    intro:"Tomorrow is your driving test! Today Coach Rosa drives the route to the DMV with you one more time. Check your mirrors every few seconds.",
    introAr:"باچر امتحان السياقة! اليوم روزا تسوق وياچ طريق الـDMV مرة أخيرة. باوعي على المرايات كل كم ثانية.",
    outro:"You know the way to the DMV and back, even with road work. Tonight, get some good sleep!",
    outroAr:"صرتي تعرفين الطريق للـDMV والرجعة، حتى ويا التصليحات. الليلة، نامي زين!",
    cols:5, rows:4,
    places:{15:"🏠 Home", 5:"🏫 School", 6:"🛑 Stop sign", 3:"🏦 Bank", 4:"🏛️ DMV"},
    blocked:[7,14],
    rounds:[
      { start:15, cue:"Drive north and take the second street on the right, by the school. Go one block to the stop sign.", ar:"سوقي شمال ↑ وخذي ثاني شارع على اليمين، يم المدرسة. روحي مربع واحد لحد علامة الوقوف.", moves:"N2 E1", to:6 },
      { cue:"The road ahead is closed. Turn left and go one block. Then turn right, go past the bank, and stop at the DMV at the end of the street.", ar:"الشارع اللي گدامچ مسدود. لفّي يسار وروحي مربع واحد. وبعدين لفّي يمين، اعبري البنك، ووگفي عند الـDMV بآخر الشارع.", moves:"N1 E3", to:4 },
      { cue:"You are facing east. Turn right and go one block. The road is closed again, so turn right and go one block. Turn left and go two blocks. Then turn right and drive three blocks home.", ar:"وجهچ للشرق. لفّي يمين وروحي مربع واحد. الشارع مسدود مرة ثانية، فلفّي يمين وروحي مربع واحد. لفّي يسار وروحي مربعين. وبعدين لفّي يمين وسوقي ثلاث مربعات للبيت.", moves:"S1 W1 S2 W3", to:15 }
    ] },

  { title:"🏆 The Driving Test", ar:"امتحان السياقة",
    intro:"Today is the big day: your California driving test! Your examiner, Mr. Lee, sits next to you. Listen carefully, signal before every turn, and check your blind spot.",
    introAr:"اليوم هو اليوم الكبير: امتحان السياقة بكاليفورنيا! الممتحن، السيد لي، گاعد يمّچ. اسمعي زين، شغّلي الإشارة قبل كل لفّة، وباوعي على المنطقة اللي ما تبين بالمراية.",
    outro:"Mr. Lee smiles and says, \"Congratulations, you passed!\" You are a California driver now, and your son is so proud of you.",
    outroAr:"السيد لي ابتسم وگال: \"مبروك، نجحتي!\" هسه إنتِ سايقة بكاليفورنيا، وابنچ فخور بيچ هواية.",
    cols:5, rows:4,
    places:{0:"🏛️ DMV", 2:"🏦 Bank", 12:"🛑 Stop sign", 13:"🏫 School", 14:"🚦 Traffic light", 16:"🌳 Park"},
    blocked:[15,10],
    rounds:[
      { start:0, cue:"Pull out when it is safe. Drive east and take the second street on the right, at the bank. Then drive two blocks to the stop sign.", ar:"اطلعي من تكون الطريق آمنة. سوقي شرق → وخذي ثاني شارع على اليمين، عند البنك. وبعدين سوقي مربعين لحد علامة الوقوف.", moves:"E2 S2", to:12 },
      { cue:"Make a complete stop. Then turn left. Drive slowly past the school and stop at the traffic light.", ar:"وگفي وگفة كاملة. وبعدين لفّي يسار. سوقي على كيفچ يم المدرسة ووگفي عند الإشارة.", moves:"E2", to:14 },
      { cue:"At the light, turn right and go one block. Then turn right again and drive three blocks. Pull over and stop at the park.", ar:"عند الإشارة، لفّي يمين وروحي مربع واحد. وبعدين لفّي يمين مرة ثانية وسوقي ثلاث مربعات. صفّي على جنب ووگفي عند الحديقة.", moves:"S1 W3", to:16 },
      { cue:"There is road work ahead. Turn right and go two blocks. Turn left and go one block. Then turn right and drive one block back to the DMV.", ar:"أكو تصليحات گدامچ. لفّي يمين وروحي مربعين. لفّي يسار وروحي مربع واحد. وبعدين لفّي يمين وسوقي مربع واحد ورجعي للـDMV.", moves:"N2 W1 N1", to:0 }
    ] }
];

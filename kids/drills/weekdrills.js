// 每週「整句填空 / 閱讀短文 / 句子重組」題庫池（配合當週單字＋當月文法）。
// 引擎依日期抽子集（填空 5/池、重組 4/池、短文 1/池），讓同一週每天不一樣。
// key = "<month>-<weekN>"。語音：audio/weekdrill/<key>/  (lb0..、ro0..、passage0..)
const WEEK_DRILLS = {
  "2026-07-1": {            // 第1週 旅行與時間 · 過去式/未來式
    listenBlank: [
      { full: "I bought a ticket for the train.", display: "I bought a ___ for the train.", answer: "ticket" },
      { full: "We will travel to Japan next month.", display: "We will ___ to Japan next month.", answer: "travel" },
      { full: "She visited a famous museum yesterday.", display: "She ___ a famous museum yesterday.", answer: "visited" },
      { full: "They are going to stay at a hotel.", display: "They are going to stay at a ___.", answer: "hotel" },
      { full: "Don't forget your passport and map.", display: "Don't forget your ___ and map.", answer: "passport" },
      { full: "We arrived at the airport very early.", display: "We arrived at the ___ very early.", answer: "airport" },
      { full: "He took many photos on the beach.", display: "He took many photos on the ___.", answer: "beach" },
      { full: "I am going to explore the mountains tomorrow.", display: "I am going to ___ the mountains tomorrow.", answer: "explore" },
      { full: "We will leave for our vacation soon.", display: "We will leave for our ___ soon.", answer: "vacation" },
      { full: "The tourist enjoyed the long holiday.", display: "The ___ enjoyed the long holiday.", answer: "tourist" },
      { full: "I will pack my bag tonight.", display: "I will pack my bag ___.", answer: "tonight" },
      { full: "They arrived a few days ago.", display: "They arrived a few days ___.", answer: "ago" },
      { full: "We will visit the old town soon.", display: "We will ___ the old town soon.", answer: "visit" },
      { full: "I kept my ticket in my bag.", display: "I kept my ___ in my bag.", answer: "ticket" },
      { full: "The bus to the museum was late.", display: "The bus to the ___ was late.", answer: "museum" },
      { full: "We are going to plan a long trip.", display: "We are going to ___ a long trip.", answer: "plan" },
      { full: "We will return home after the holiday.", display: "We will ___ home after the holiday.", answer: "return" },
      { full: "The map showed the way to the station.", display: "The ___ showed the way to the station.", answer: "map" }
    ],
    reorder: [
      { sentence: "We arrived at the airport early.", chunks: ["We", "arrived", "at the", "airport", "early."] },
      { sentence: "I will visit a famous museum.", chunks: ["I", "will", "visit", "a famous", "museum."] },
      { sentence: "They bought tickets for the trip.", chunks: ["They", "bought", "tickets", "for the", "trip."] },
      { sentence: "She is going to travel abroad next year.", chunks: ["She", "is going to", "travel", "abroad", "next year."] },
      { sentence: "We stayed at a small hotel.", chunks: ["We", "stayed", "at a", "small", "hotel."] },
      { sentence: "I took many photos yesterday.", chunks: ["I", "took", "many", "photos", "yesterday."] },
      { sentence: "He will explore the mountains.", chunks: ["He", "will", "explore", "the", "mountains."] },
      { sentence: "They are going to the beach tomorrow.", chunks: ["They", "are going", "to the", "beach", "tomorrow."] },
      { sentence: "We will travel by train next week.", chunks: ["We", "will", "travel", "by train", "next week."] },
      { sentence: "She bought a map at the station.", chunks: ["She", "bought", "a map", "at the", "station."] },
      { sentence: "I am going to pack my luggage.", chunks: ["I", "am going to", "pack", "my", "luggage."] },
      { sentence: "They visited the old temple yesterday.", chunks: ["They", "visited", "the old", "temple", "yesterday."] },
      { sentence: "We will return home on Sunday.", chunks: ["We", "will", "return", "home", "on Sunday."] },
      { sentence: "He sent a postcard from abroad.", chunks: ["He", "sent", "a postcard", "from", "abroad."] },
      { sentence: "The trip will start next month.", chunks: ["The trip", "will", "start", "next", "month."] },
      { sentence: "We bought gifts for our family.", chunks: ["We", "bought", "gifts", "for our", "family."] }
    ],
    reading: [
      {
        passage: "Last summer, my family took a trip to Taitung. We arrived by train and stayed at a small hotel near the beach. Every morning, I explored the mountains and took many photos. We ate local food and bought some gifts for our friends. Next year, we are going to travel abroad for the first time. I can't wait to visit a new country.",
        questions: [
          { q: "Where did the family go last summer?", choices: ["Taitung", "Japan", "Taipei", "Tainan"], answer: "Taitung" },
          { q: "How did they arrive?", choices: ["By train", "By plane", "By car", "By bus"], answer: "By train" },
          { q: "What did they buy?", choices: ["Gifts", "Tickets", "Maps", "Hats"], answer: "Gifts" },
          { q: "What are they going to do next year?", choices: ["Travel abroad", "Stay home", "Move house", "Buy a car"], answer: "Travel abroad" }
        ]
      },
      {
        passage: "Yesterday was a busy day. We went to the airport early in the morning to meet my grandparents. After that, we visited a famous old temple and took a lot of photos. At noon, we ate noodles at a small shop. Tomorrow, we are going to take a train to the mountains. I think it will be a wonderful weekend.",
        questions: [
          { q: "Where did they go in the morning?", choices: ["The airport", "The beach", "The museum", "School"], answer: "The airport" },
          { q: "Who did they meet?", choices: ["Grandparents", "Friends", "Teachers", "Cousins"], answer: "Grandparents" },
          { q: "What did they eat at noon?", choices: ["Noodles", "Rice", "Bread", "Pizza"], answer: "Noodles" },
          { q: "Where are they going tomorrow?", choices: ["The mountains", "Abroad", "The beach", "Home"], answer: "The mountains" }
        ]
      },
      {
        passage: "My sister loves traveling. Last month, she visited three different cities. She bought a small gift in each place and sent me a postcard. She said the hotels were comfortable and the people were kind. Next week, she is going to fly to a new country. She is going to learn about its culture and try new food. I hope she has a safe trip.",
        questions: [
          { q: "How many cities did she visit last month?", choices: ["Three", "Two", "Four", "Five"], answer: "Three" },
          { q: "What did she buy in each place?", choices: ["A small gift", "A ticket", "A map", "A hat"], answer: "A small gift" },
          { q: "How were the hotels?", choices: ["Comfortable", "Expensive", "Dirty", "Noisy"], answer: "Comfortable" },
          { q: "What is she going to do next week?", choices: ["Fly to a new country", "Stay home", "Move house", "Buy a car"], answer: "Fly to a new country" }
        ]
      },
      {
        passage: "Last winter, we went skiing in the mountains. The weather was cold, but the view was beautiful. We stayed at a warm hotel and drank hot cocoa every night. I fell down many times, but I had a lot of fun. Next winter, I am going to learn snowboarding. I think it will be even more exciting.",
        questions: [
          { q: "What did they do last winter?", choices: ["Went skiing", "Went swimming", "Went camping", "Went fishing"], answer: "Went skiing" },
          { q: "How was the weather?", choices: ["Cold", "Hot", "Rainy", "Windy"], answer: "Cold" },
          { q: "What did they drink at night?", choices: ["Hot cocoa", "Cold juice", "Tea", "Milk"], answer: "Hot cocoa" },
          { q: "What is the writer going to learn next winter?", choices: ["Snowboarding", "Skiing", "Skating", "Swimming"], answer: "Snowboarding" }
        ]
      },
      {
        passage: "My uncle is a pilot, so he travels a lot. Last week, he flew to three countries. He always brings me a small gift from each place. This time, he gave me a map of the world and some foreign coins. When I grow up, I am going to travel around the world like him. I will visit every continent and take many photos.",
        questions: [
          { q: "What is the uncle's job?", choices: ["A pilot", "A driver", "A teacher", "A doctor"], answer: "A pilot" },
          { q: "How many countries did he fly to last week?", choices: ["Three", "Two", "Four", "Five"], answer: "Three" },
          { q: "What did he give the writer this time?", choices: ["A map and coins", "A book", "A hat", "A ticket"], answer: "A map and coins" },
          { q: "What is the writer going to do when older?", choices: ["Travel around the world", "Become a pilot", "Stay home", "Buy a plane"], answer: "Travel around the world" }
        ]
      },
      {
        passage: "Yesterday, our class went on a school trip to the science museum. We took a bus and arrived at nine o'clock. Inside, we saw many cool machines and watched a space show. My favorite part was the dinosaur room. We ate lunch in the park nearby. Next month, we are going to visit a farm and learn about animals.",
        questions: [
          { q: "Where did the class go yesterday?", choices: ["The science museum", "The zoo", "The beach", "A farm"], answer: "The science museum" },
          { q: "How did they get there?", choices: ["By bus", "By train", "By car", "On foot"], answer: "By bus" },
          { q: "What was the writer's favorite part?", choices: ["The dinosaur room", "The space show", "The machines", "Lunch"], answer: "The dinosaur room" },
          { q: "Where are they going next month?", choices: ["A farm", "A museum", "The beach", "Abroad"], answer: "A farm" }
        ]
      },
      {
        passage: "Last summer, my family camped near a big lake. We put up our tent and cooked dinner outside. At night, we saw thousands of stars. In the morning, I went fishing with my dad and caught two fish. It was quiet and peaceful. Next year, we are going to camp in a forest and ride bikes on the mountain trails.",
        questions: [
          { q: "Where did they camp last summer?", choices: ["Near a lake", "In a forest", "On a mountain", "By the sea"], answer: "Near a lake" },
          { q: "What did they see at night?", choices: ["Stars", "Birds", "Fish", "Boats"], answer: "Stars" },
          { q: "What did the writer catch?", choices: ["Two fish", "A bird", "Nothing", "A frog"], answer: "Two fish" },
          { q: "Where are they going to camp next year?", choices: ["In a forest", "Near a lake", "On a beach", "In a city"], answer: "In a forest" }
        ]
      }
    ]
  },
  "2026-07-2": {            // 第2週 我的一天與社區 · 過去式/未來式（2026-07-06 重選，5~6級字）
    listenBlank: [
      {"full":"My apartment was quiet last night.","display":"My ___ was quiet last night.","answer":"apartment"},
      {"full":"I cleaned my bedroom before dinner yesterday.","display":"I cleaned my ___ before dinner yesterday.","answer":"bedroom"},
      {"full":"The bathroom will be clean soon.","display":"The ___ will be clean soon.","answer":"bathroom"},
      {"full":"We visited the bakery after school yesterday.","display":"We visited the ___ after school yesterday.","answer":"bakery"},
      {"full":"The cake was delicious at lunch today.","display":"The cake was ___ at lunch today.","answer":"delicious"},
      {"full":"Dad watered the garden before breakfast.","display":"Dad watered the ___ before breakfast.","answer":"garden"},
      {"full":"I will wait by the gate.","display":"I will wait by the ___.","answer":"gate"},
      {"full":"We mailed a card at the post office.","display":"We mailed a card at the ___.","answer":"post office"},
      {"full":"Our town was sunny this morning.","display":"Our ___ was sunny this morning.","answer":"town"},
      {"full":"We played ball in the yard yesterday.","display":"We played ball in the ___ yesterday.","answer":"yard"},
      {"full":"Did you borrow my book yesterday?","display":"Did you ___ my book yesterday?","answer":"borrow"},
      {"full":"I will finish math before dinner.","display":"I will ___ math before dinner.","answer":"finish"},
      {"full":"Dad will fix my bike tonight.","display":"Dad will ___ my bike tonight.","answer":"fix"},
      {"full":"I did not forget my book today.","display":"I did not ___ my book today.","answer":"forget"},
      {"full":"Please listen to Mom after lunch.","display":"Please ___ to Mom after lunch.","answer":"listen"},
      {"full":"We will meet near school tomorrow.","display":"We will ___ near school tomorrow.","answer":"meet"},
      {"full":"I will order lunch after class.","display":"I will ___ lunch after class.","answer":"order"},
      {"full":"Mom will prepare breakfast before seven.","display":"Mom will ___ breakfast before seven.","answer":"prepare"},
      {"full":"Did you remember the time yesterday?","display":"Did you ___ the time yesterday?","answer":"remember"},
      {"full":"I will ride my bike home.","display":"I will ___ my bike home.","answer":"ride"},
      {"full":"We will share the cake tomorrow.","display":"We will ___ the cake tomorrow.","answer":"share"}
    ],
    reorder: [
      {"sentence":"I will prepare breakfast in the apartment.","chunks":["I will","prepare breakfast","in the","apartment."]},
      {"sentence":"We visited the bakery after school yesterday.","chunks":["We visited","the bakery","after school","yesterday."]},
      {"sentence":"Dad will fix the gate this weekend.","chunks":["Dad will","fix","the gate","this weekend."]},
      {"sentence":"I did not forget my book today.","chunks":["I did not","forget","my book","today."]},
      {"sentence":"They will meet in the living room.","chunks":["They will","meet","in the","living room."]},
      {"sentence":"We will ride bikes around town.","chunks":["We will","ride bikes","around","town."]},
      {"sentence":"The garden was clean after rain.","chunks":["The garden","was clean","after","rain."]},
      {"sentence":"I will borrow a book before class.","chunks":["I will","borrow","a book","before class."]},
      {"sentence":"Mom will bake bread in the kitchen.","chunks":["Mom will","bake bread","in the","kitchen."]},
      {"sentence":"The post office was busy this morning.","chunks":["The post office","was busy","this","morning."]},
      {"sentence":"My favorite place was the yard.","chunks":["My favorite","place","was the","yard."]},
      {"sentence":"The bathroom will be clean after dinner.","chunks":["The bathroom","will be clean","after","dinner."]},
      {"sentence":"We listened to a story before bed.","chunks":["We listened","to a story","before","bed."]},
      {"sentence":"Please remember your important test tomorrow.","chunks":["Please remember","your important","test","tomorrow."]},
      {"sentence":"They will share snacks in the garden.","chunks":["They will","share snacks","in the","garden."]},
      {"sentence":"We usually finish homework before dinner.","chunks":["We usually","finish homework","before","dinner."]}
    ],
    reading: [
      {
        passage: "On Monday morning, Lily got up in her bedroom. She went to the bathroom and then ate breakfast in the living room. Her dad baked bread before seven, and it was delicious. Lily usually looks in her bag before school, but yesterday she forgot her book. Tomorrow she will prepare her bag after dinner and put the book by the gate.",
        questions: [
          {"q":"Where did Lily eat breakfast?","choices":["in the living room","in the garden","at the bakery","at the post office"],"answer":"in the living room"},
          {"q":"What did Dad bake?","choices":["bread","rice","noodles","fish"],"answer":"bread"},
          {"q":"What did Lily forget yesterday?","choices":["her book","her shoes","her lunch","her hat"],"answer":"her book"},
          {"q":"What will Lily prepare tomorrow?","choices":["her bag","the garden","a cake","the bathroom"],"answer":"her bag"}
        ]
      },
      {
        passage: "After school, Ben and his sister walked to the bakery near their apartment. Ben ordered two cakes, and his sister got a drink for Mom. The shop was small but convenient, so many people stopped there. Yesterday Ben forgot his wallet, and his sister helped him. Next Friday, he will share his own money and buy a snack for her.",
        questions: [
          {"q":"Where did Ben go after school?","choices":["the bakery","the post office","the garden","the bathroom"],"answer":"the bakery"},
          {"q":"What did Ben order?","choices":["two cakes","two drinks","two books","two cards"],"answer":"two cakes"},
          {"q":"Why did his sister help him?","choices":["He forgot his wallet","He lost his shoe","He missed the bus","He broke the gate"],"answer":"He forgot his wallet"},
          {"q":"What will Ben share next Friday?","choices":["his own money","his favorite book","his new bike","his school bag"],"answer":"his own money"}
        ]
      },
      {
        passage: "On Saturday, Amy helped Grandpa in the garden. They watered flowers in the yard and cleaned the old gate. The work was not easy, but Grandpa said Amy was helpful. Last week, the gate was broken, so Dad fixed it. Tomorrow Amy will meet two friends there, and they will ride bikes around the town after lunch.",
        questions: [
          {"q":"Who helped Grandpa?","choices":["Amy","Ben","Lily","Tom"],"answer":"Amy"},
          {"q":"What did they clean?","choices":["the old gate","the bathroom","the living room","the post office"],"answer":"the old gate"},
          {"q":"What happened to the gate last week?","choices":["It was broken","It was new","It was open","It was small"],"answer":"It was broken"},
          {"q":"What will Amy and her friends do tomorrow?","choices":["ride bikes around the town","bake cakes at home","borrow books after class","order lunch at school"],"answer":"ride bikes around the town"}
        ]
      },
      {
        passage: "Tom and his mom went to the post office yesterday. Tom wanted to mail a card to Dad. The line was long, but the woman there was helpful and kind. Tom listened to her and put the card in a box. Next week, he will write a new card and send it on Monday morning.",
        questions: [
          {"q":"Where did Tom go yesterday?","choices":["the post office","the bakery","the garden","the apartment"],"answer":"the post office"},
          {"q":"Who was the card for?","choices":["Dad","Mom","Grandpa","Ben"],"answer":"Dad"},
          {"q":"Who was helpful and kind?","choices":["the woman there","Tom's teacher","his sister","his friend"],"answer":"the woman there"},
          {"q":"What will Tom do next week?","choices":["write a new card","fix the gate","ride a bike","order a cake"],"answer":"write a new card"}
        ]
      },
      {
        passage: "May had an important test on Thursday. She usually studied in the living room, but last night she read in her bedroom because the TV was on. Her brother forgot his pencil, so May shared one with him. Tomorrow she will borrow a book and prepare with her friend after class. She will sleep early.",
        questions: [
          {"q":"What did May have on Thursday?","choices":["an important test","a birthday dinner","a new bike","a long trip"],"answer":"an important test"},
          {"q":"Where did May study last night?","choices":["in her bedroom","in the garden","at the bakery","near the gate"],"answer":"in her bedroom"},
          {"q":"What did May share with her brother?","choices":["a pencil","a cake","a book","a card"],"answer":"a pencil"},
          {"q":"What will May borrow tomorrow?","choices":["a book","a bike","a wallet","a bag"],"answer":"a book"}
        ]
      },
      {
        passage: "Kevin and his dad rode around town on Sunday. They left their apartment after breakfast and stopped at a small park. Kevin listened to birds and took pictures of the garden. Last month, he fell near the gate, but Dad helped him. Next Sunday, Kevin will ride to the post office and meet his friend there before lunch.",
        questions: [
          {"q":"When did Kevin ride around town?","choices":["on Sunday","on Monday","on Friday","on Thursday"],"answer":"on Sunday"},
          {"q":"Where did they stop?","choices":["at a small park","at the bakery","in the bathroom","in the bedroom"],"answer":"at a small park"},
          {"q":"What happened last month?","choices":["he fell near the gate","he forgot his book","he baked bread","he ordered lunch"],"answer":"he fell near the gate"},
          {"q":"Where will Kevin ride next Sunday?","choices":["to the post office","to the living room","to the yard","to the apartment"],"answer":"to the post office"}
        ]
      },
      {
        passage: "On Saturday night, Nina's family had dinner in the living room. Grandma baked a cake, and Nina told a funny story. Everyone laughed because the story was about a lost shoe. The cake was delicious, so Nina will order one from the bakery for her birthday next month. She will remember to share it with friends after school on Friday.",
        questions: [
          {"q":"Where did Nina's family have dinner?","choices":["in the living room","in the yard","at the post office","at the bakery"],"answer":"in the living room"},
          {"q":"Who baked a cake?","choices":["Grandma","Nina","Dad","Mom"],"answer":"Grandma"},
          {"q":"What was the story about?","choices":["a lost shoe","a new bike","a small town","a broken gate"],"answer":"a lost shoe"},
          {"q":"What will Nina order for her birthday?","choices":["a cake from the bakery","a card from the post office","a book from school","a bike from town"],"answer":"a cake from the bakery"}
        ]
      }
    ]
  },
  "2026-07-3": {            // 第3週 校園社團與班級挑戰 · 過去式/未來式（重選，Codex 起草、Claude 審核）
    listenBlank: [
      {"full":"Our club practiced after school yesterday.","display":"Our ___ practiced after school yesterday.","answer":"club"},
      {"full":"We will choose the drama club tomorrow.","display":"We will ___ the drama club tomorrow.","answer":"choose"},
      {"full":"My camera was in the classroom.","display":"My ___ was in the classroom.","answer":"camera"},
      {"full":"She will take a photo later.","display":"She will take a ___ later.","answer":"photo"},
      {"full":"Tom wrote a report after class yesterday.","display":"Tom wrote a ___ after class yesterday.","answer":"report"},
      {"full":"I will write in my diary tonight.","display":"I will write in my ___ tonight.","answer":"diary"},
      {"full":"We studied science in class yesterday.","display":"We studied ___ in class yesterday.","answer":"science"},
      {"full":"This subject was hard for me yesterday.","display":"This ___ was hard for me yesterday.","answer":"subject"},
      {"full":"The lesson will start after lunch.","display":"The ___ will start after lunch.","answer":"lesson"},
      {"full":"The quiz was very short yesterday.","display":"The ___ was very short yesterday.","answer":"quiz"},
      {"full":"Our exam will start at nine.","display":"Our ___ will start at nine.","answer":"exam"},
      {"full":"This question was easy for us.","display":"This ___ was easy for us.","answer":"question"},
      {"full":"Leo will answer after the quiz.","display":"Leo will ___ after the quiz.","answer":"answer"},
      {"full":"Our goal was to read ten pages.","display":"Our ___ was to read ten pages.","answer":"goal"},
      {"full":"The score will be on the board.","display":"The ___ will be on the board.","answer":"score"},
      {"full":"Ben will run in the race.","display":"Ben will run in the ___.","answer":"race"},
      {"full":"I sent a message after lunch.","display":"I sent a ___ after lunch.","answer":"message"},
      {"full":"We will practice before the show.","display":"We will ___ before the show.","answer":"practice"},
      {"full":"They will finish quickly after class.","display":"They will finish ___ after class.","answer":"quickly"},
      {"full":"Please be careful near the stairs.","display":"Please be ___ near the stairs.","answer":"careful"},
      {"full":"We were ready for the race.","display":"We were ___ for the race.","answer":"ready"}
    ],
    reorder: [
      {"sentence":"We will choose a new club tomorrow.","chunks":["We will","choose","a new","club tomorrow."]},
      {"sentence":"Mia wrote a report about science yesterday.","chunks":["Mia wrote","a report","about science","yesterday."]},
      {"sentence":"Our class will repeat the lesson tomorrow.","chunks":["Our class","will repeat","the lesson","tomorrow."]},
      {"sentence":"Leo sent a message before the quiz.","chunks":["Leo sent","a message","before","the quiz."]},
      {"sentence":"The exam was hard, but I was ready.","chunks":["The exam","was hard,","but I","was ready."]},
      {"sentence":"I will answer the question after class.","chunks":["I will","answer","the question","after class."]},
      {"sentence":"They were careful during the race yesterday.","chunks":["They were","careful","during the race","yesterday."]},
      {"sentence":"We will check the score after lunch.","chunks":["We will","check","the score","after lunch."]},
      {"sentence":"Nina took a photo with her camera.","chunks":["Nina took","a photo","with her","camera."]},
      {"sentence":"The drama club enjoyed the play yesterday.","chunks":["The drama club","enjoyed","the play","yesterday."]},
      {"sentence":"Sam will decide his goal tonight.","chunks":["Sam will","decide","his goal","tonight."]},
      {"sentence":"I believe our class will win tomorrow.","chunks":["I believe","our class","will win","tomorrow."]},
      {"sentence":"The teacher agreed with our answer yesterday.","chunks":["The teacher","agreed with","our answer","yesterday."]},
      {"sentence":"We had to follow the teacher today.","chunks":["We had","to follow","the teacher","today."]},
      {"sentence":"Ken will practice quickly before the exam.","chunks":["Ken will","practice quickly","before","the exam."]},
      {"sentence":"She will write in her diary tonight.","chunks":["She will","write in","her diary","tonight."]}
    ],
    reading: [
      {
        passage: "Yesterday, our science club met after lunch. We had one question: how can light help a plant? Amy wrote the answer, and Ben drew the plant for the report. The first try was slow, so we practiced again. Tomorrow we will choose a new question and make a short report. I hope everyone will be ready and careful. We liked the work.",
        questions: [
          {"q":"What club met after lunch?","choices":["science club","drama club","history club","camera club"],"answer":"science club"},
          {"q":"What did Amy write?","choices":["the answer","the score","a diary","a message"],"answer":"the answer"},
          {"q":"What will they choose tomorrow?","choices":["a new question","a new camera","a new race","a new exam"],"answer":"a new question"},
          {"q":"How did the writer feel about the work?","choices":["The writer liked it.","The writer hated it.","The writer forgot it.","The writer lost it."],"answer":"The writer liked it."}
        ]
      },
      {
        passage: "Last Friday, our drama club practiced a short play. I was not ready at first, but my friends helped me speak. Jenny used a camera, and Leo took each photo for our album. The teacher sent a message to our class. Next Friday, we will act again for our class. I believe we will enjoy the play and answer every question.",
        questions: [
          {"q":"What club practiced a play?","choices":["drama club","science club","photo club","race club"],"answer":"drama club"},
          {"q":"Who used a camera?","choices":["Jenny","Leo","the teacher","the writer"],"answer":"Jenny"},
          {"q":"What did the teacher send?","choices":["a message","a report","a diary","a score"],"answer":"a message"},
          {"q":"What will the club do next Friday?","choices":["act again","take an exam","run a race","write a diary"],"answer":"act again"}
        ]
      },
      {
        passage: "On Monday, our class had a race in the gym. I ran quickly, but Nora was faster and won. Our score was on the board, and our goal was to try again. We did not feel sad. Tomorrow we will practice before school and follow the teacher. I hope I will win one race this month, but I will be careful.",
        questions: [
          {"q":"Where did the class have a race?","choices":["in the gym","in the library","in the classroom","in the park"],"answer":"in the gym"},
          {"q":"Who won the race?","choices":["Nora","Ben","Mia","Leo"],"answer":"Nora"},
          {"q":"What was the class goal?","choices":["to try again","to go home","to miss school","to draw a plant"],"answer":"to try again"},
          {"q":"What will they do tomorrow?","choices":["practice before school","take photos","write diaries","choose cameras"],"answer":"practice before school"}
        ]
      },
      {
        passage: "Yesterday, I had a history lesson about old schools. The subject was new to me, so I wrote many words in my diary. At home, I asked Dad one question and found the answer in a book. Next week, I will write a report and read it to my class. I will choose three photos and make the report easy to read.",
        questions: [
          {"q":"What lesson did the writer have?","choices":["a history lesson","a science quiz","a drama lesson","a race lesson"],"answer":"a history lesson"},
          {"q":"Where did the writer write many words?","choices":["in my diary","on the board","in a message","on a photo"],"answer":"in my diary"},
          {"q":"Who did the writer ask?","choices":["Dad","Mom","Ben","Amy"],"answer":"Dad"},
          {"q":"What will the writer choose?","choices":["three photos","three races","three exams","three clubs"],"answer":"three photos"}
        ]
      },
      {
        passage: "Yesterday, the class wanted a new club day. We talked after lunch and did not agree at first. Some students wanted drama, and some wanted science. May sent a message with two club names. Tomorrow, everyone will choose one subject on the calendar. The teacher will read the answers. I hope we will decide before Friday and enjoy the new day.",
        questions: [
          {"q":"What did the class want?","choices":["a new club day","a new exam day","a new camera","a new diary"],"answer":"a new club day"},
          {"q":"Which two club names were in the message?","choices":["drama and science","race and photo","quiz and exam","goal and score"],"answer":"drama and science"},
          {"q":"What will everyone choose?","choices":["one subject","one camera","one report","one diary"],"answer":"one subject"},
          {"q":"When does the writer hope to decide?","choices":["before Friday","after Friday","next month","last Monday"],"answer":"before Friday"}
        ]
      },
      {
        passage: "Last night, I was not ready for the quiz. My brother gave me ten questions, and I repeated each answer. I was slow at first, but I was ready after dinner. The quiz was not an exam, but I wanted a good score. Tomorrow, I will practice again and ask the teacher one more question. I believe I will do better.",
        questions: [
          {"q":"What was the writer not ready for?","choices":["the quiz","the race","the drama","the camera"],"answer":"the quiz"},
          {"q":"Who gave the writer ten questions?","choices":["My brother","My teacher","My friend","My classmate"],"answer":"My brother"},
          {"q":"What was not an exam?","choices":["the quiz","the report","the lesson","the message"],"answer":"the quiz"},
          {"q":"What will the writer ask tomorrow?","choices":["one more question","one new score","one photo","one diary"],"answer":"one more question"}
        ]
      },
      {
        passage: "Yesterday, a new student came to our class. He did not know the lesson, so I gave him my book and answered his question. At lunch, we practiced the words together and wrote them in a diary. He read quickly after that. Tomorrow, I will send him a message about the next subject. I hope he will enjoy our class and feel ready.",
        questions: [
          {"q":"Who came to the class?","choices":["a new student","a new teacher","a new brother","a new winner"],"answer":"a new student"},
          {"q":"What did the writer give him?","choices":["my book","my camera","my photo","my score"],"answer":"my book"},
          {"q":"When did they practice the words?","choices":["at lunch","at night","after dinner","before school"],"answer":"at lunch"},
          {"q":"What will the writer send?","choices":["a message","a report","an exam","a race"],"answer":"a message"}
        ]
      }
    ]
  },
  "2026-07-4": {            // 第4週 週末露營與家庭小任務 · 過去式/未來式（重選，Codex 起草、Claude 審核）
    listenBlank: [
      {"full":"We will camp by the lake tomorrow.","display":"We will ___ by the lake tomorrow.","answer":"camp"},
      {"full":"Dad washed my bottle after breakfast.","display":"Dad washed my ___ after breakfast.","answer":"bottle"},
      {"full":"I used a blanket on the bus.","display":"I used a ___ on the bus.","answer":"blanket"},
      {"full":"Mia will bring a flashlight tonight.","display":"Mia will bring a ___ tonight.","answer":"flashlight"},
      {"full":"Tom pulled the rope very hard.","display":"Tom pulled the ___ very hard.","answer":"rope"},
      {"full":"We carried the basket to Grandma.","display":"We carried the ___ to Grandma.","answer":"basket"},
      {"full":"Mom will add eggs to lunch.","display":"Mom will ___ eggs to lunch.","answer":"add"},
      {"full":"We will mix fruit with milk.","display":"We will ___ fruit with milk.","answer":"mix"},
      {"full":"Grandpa will boil water for tea.","display":"Grandpa will ___ water for tea.","answer":"boil"},
      {"full":"Ben will fry rice for us.","display":"Ben will ___ rice for us.","answer":"fry"},
      {"full":"I wrote the new name carefully.","display":"I wrote the new name ___.","answer":"carefully"},
      {"full":"The brave child helped his brother.","display":"The ___ child helped his brother.","answer":"brave"},
      {"full":"The room was quiet after nine.","display":"The room was ___ after nine.","answer":"quiet"},
      {"full":"The music was loud last night.","display":"The music was ___ last night.","answer":"loud"},
      {"full":"That box was too heavy yesterday.","display":"That box was too ___ yesterday.","answer":"heavy"},
      {"full":"The cup was empty after lunch.","display":"The cup was ___ after lunch.","answer":"empty"},
      {"full":"What will happen after the game?","display":"What will ___ after the game?","answer":"happen"},
      {"full":"We finally found the lost key.","display":"We ___ found the lost key.","answer":"finally"},
      {"full":"The bridge will be safe soon.","display":"The bridge will be ___ soon.","answer":"safe"},
      {"full":"Mom was worried about the rain.","display":"Mom was ___ about the rain.","answer":"worried"},
      {"full":"Sam solved the problem before class.","display":"Sam solved the ___ before class.","answer":"problem"}
    ],
    reorder: [
      {"sentence":"We will camp by the lake tomorrow.","chunks":["We will","camp by","the lake","tomorrow."]},
      {"sentence":"Dad will repair the old chair tomorrow.","chunks":["Dad will","repair","the old chair","tomorrow."]},
      {"sentence":"She packed a blanket for the trip.","chunks":["She packed","a blanket","for the","trip."]},
      {"sentence":"The basket was heavy after lunch.","chunks":["The basket","was heavy","after","lunch."]},
      {"sentence":"We will fill the bottle with water.","chunks":["We will","fill the","bottle with","water."]},
      {"sentence":"Ben found a tool under the table.","chunks":["Ben found","a tool","under the","table."]},
      {"sentence":"Mom will fry rice after school.","chunks":["Mom will","fry rice","after","school."]},
      {"sentence":"We will mix the sauce carefully.","chunks":["We will","mix the","sauce","carefully."]},
      {"sentence":"The forest was quiet after rain.","chunks":["The forest","was quiet","after","rain."]},
      {"sentence":"A loud sound woke us up.","chunks":["A loud","sound","woke us","up."]},
      {"sentence":"Mia was worried about the dark sky.","chunks":["Mia was","worried about","the dark","sky."]},
      {"sentence":"The brave boy carried the rope.","chunks":["The brave","boy carried","the","rope."]},
      {"sentence":"We will boil eggs before breakfast.","chunks":["We will","boil eggs","before","breakfast."]},
      {"sentence":"They finally reached home before dinner.","chunks":["They finally","reached home","before","dinner."]},
      {"sentence":"This tent will stay dry tonight.","chunks":["This tent","will stay","dry","tonight."]},
      {"sentence":"A small problem happened during cooking.","chunks":["A small","problem happened","during","cooking."]}
    ],
    reading: [
      {
        passage: "Last Saturday, our family went to a small camp near the forest. Dad put up the tent, and I held the flashlight. My brother tied a rope to a tree, but it fell. We fixed it before dinner. The night was quiet and safe. Tomorrow, we will bring one more blanket and rest before we walk home. Mom said the work was good.",
        questions: [
          {"q":"Where did the family go?","choices":["a small camp","a big store","a school club","a bus stop"],"answer":"a small camp"},
          {"q":"What did the speaker hold?","choices":["a flashlight","a basket","a stone","a bottle"],"answer":"a flashlight"},
          {"q":"What fell from the tree?","choices":["a rope","a tent","a blanket","a tool"],"answer":"a rope"},
          {"q":"What will they bring tomorrow?","choices":["one more blanket","a new chair","two eggs","a loud radio"],"answer":"one more blanket"}
        ]
      },
      {
        passage: "On Sunday morning, Grandma opened her basket in our kitchen. She found rice, eggs, and one empty bottle. I helped her add water, mix eggs, and boil soup. My sister will fry rice tonight, so Grandma helped her carefully. The soup was hot, but no one was hurt. Finally, we ate lunch and washed every bowl before Dad came home from work.",
        questions: [
          {"q":"Who opened the basket?","choices":["Grandma","Dad","my sister","my brother"],"answer":"Grandma"},
          {"q":"What was empty?","choices":["one bottle","one bowl","one bag","one cup"],"answer":"one bottle"},
          {"q":"What will the sister fry?","choices":["rice","eggs","soup","bread"],"answer":"rice"},
          {"q":"When did Dad come home?","choices":["after lunch","before breakfast","at midnight","during school"],"answer":"after lunch"}
        ]
      },
      {
        passage: "Yesterday afternoon, our old box had a problem. It hit a stone, and one part of wood broke. Dad was worried. The box was heavy. He used a tool to repair it, and I held the small part. We will fill the box with toys tomorrow. Finally, the box moved again, and we felt happy at home after dinner together.",
        questions: [
          {"q":"What had a problem?","choices":["an old box","a new bike","a small tent","a heavy bag"],"answer":"an old box"},
          {"q":"What did the box hit?","choices":["a stone","a bottle","a table","a tree"],"answer":"a stone"},
          {"q":"What did Dad use?","choices":["a tool","a rope","a blanket","a basket"],"answer":"a tool"},
          {"q":"What will they put in the box?","choices":["toys","rice","water","wood"],"answer":"toys"}
        ]
      },
      {
        passage: "A loud wind came before our picnic. My little sister was worried, so I packed the basket fast. Dad checked the fire and made it safe. We sat on a blanket under the roof and ate apples. The rain stopped at four. Next Friday, we will try the picnic again, and I will be brave if the wind comes back.",
        questions: [
          {"q":"What came before the picnic?","choices":["a loud wind","a quiet cat","a heavy box","a safe fire"],"answer":"a loud wind"},
          {"q":"Who was worried?","choices":["my little sister","Dad","Mom","Grandma"],"answer":"my little sister"},
          {"q":"Where did they sit?","choices":["under the roof","in the forest","near the lake","by the bus"],"answer":"under the roof"},
          {"q":"When will they try again?","choices":["Next Friday","Last Friday","This morning","At midnight"],"answer":"Next Friday"}
        ]
      },
      {
        passage: "Last month, our family cleaned the forest path. We found an empty bottle near a stone and old wood by the water. I picked them up carefully when ants were there. Nothing bad happened, and the path looked clean again. Next month, we will go back with bags. We will keep the forest safe for children and our family too.",
        questions: [
          {"q":"What did the family clean?","choices":["the forest path","the kitchen floor","the school bus","the bedroom wall"],"answer":"the forest path"},
          {"q":"What did they find?","choices":["an empty bottle","a new tent","a loud radio","a warm blanket"],"answer":"an empty bottle"},
          {"q":"How did the speaker pick things up?","choices":["carefully","loudly","quickly","angrily"],"answer":"carefully"},
          {"q":"What will they bring next month?","choices":["bags","eggs","chairs","books"],"answer":"bags"}
        ]
      },
      {
        passage: "Yesterday, our family carried water to a small garden. The basket was heavy, but every bottle was full. I had a problem when one bottle fell, and water ran on my shoes. Mom helped me fill it again. We rested under a tree after lunch. Tomorrow, we will carry two bottles and take more rest, so we stay safe there.",
        questions: [
          {"q":"Where did the family carry water?","choices":["a small garden","a dark forest","a music room","a train station"],"answer":"a small garden"},
          {"q":"What was heavy?","choices":["the basket","the blanket","the rope","the tent"],"answer":"the basket"},
          {"q":"What fell?","choices":["one bottle","one stone","one tool","one apple"],"answer":"one bottle"},
          {"q":"What will they carry tomorrow?","choices":["two bottles","three baskets","four boxes","five bags"],"answer":"two bottles"}
        ]
      },
      {
        passage: "Last night, Dad wanted a quiet dinner in the yard. We built a small fire and put wood by it. Mom asked me to add tomatoes to soup and mix it. A loud sound came from the street, and my baby brother cried. We will eat at the table tomorrow if that happens again. Finally, we all ate and felt safe.",
        questions: [
          {"q":"What kind of dinner did Dad want?","choices":["a quiet dinner","a loud dinner","a cold dinner","a quick dinner"],"answer":"a quiet dinner"},
          {"q":"What did they build?","choices":["a small fire","a big tent","a stone wall","a wood box"],"answer":"a small fire"},
          {"q":"What did Mom ask the speaker to add?","choices":["tomatoes","eggs","rice","water"],"answer":"tomatoes"},
          {"q":"Where will they eat tomorrow?","choices":["at the table","in the yard","near the street","under the tree"],"answer":"at the table"}
        ]
      }
    ]
  },
  "2026-08-1": {            // 第1週 夏日戶外與安全 · 比較級/現在完成式
    listenBlank: [
      { full: "We have been camping for three days.", display: "We have been ___ for three days.", answer: "camping" },
      { full: "The ocean is much bigger than the pond.", display: "The ___ is much bigger than the pond.", answer: "ocean" },
      { full: "I have never tried surfing before.", display: "I have never tried ___ before.", answer: "surfing" },
      { full: "My sister bought a new swimsuit.", display: "My sister bought a new ___.", answer: "swimsuit" },
      { full: "The pool is safer than the river.", display: "The ___ is safer than the river.", answer: "pool" },
      { full: "We went hiking in the woods.", display: "We went ___ in the woods.", answer: "hiking" },
      { full: "The waterfall was louder than the wind.", display: "The ___ was louder than the wind.", answer: "waterfall" },
      { full: "A mosquito bit me last night.", display: "A ___ bit me last night.", answer: "mosquito" },
      { full: "The sand was hotter than the road.", display: "The ___ was hotter than the road.", answer: "sand" },
      { full: "We have visited the fire station twice.", display: "We have visited the ___ twice.", answer: "fire station" },
      { full: "A police officer taught us the rules.", display: "A ___ taught us the rules.", answer: "police officer" },
      { full: "This trail is more dangerous than that one.", display: "This trail is more ___ than that one.", answer: "dangerous" },
      { full: "Please watch your little brother.", display: "Please ___ your little brother.", answer: "watch" },
      { full: "The pond is smaller than the lake.", display: "The ___ is smaller than the lake.", answer: "pond" },
      { full: "Dad has gone fishing with my uncle.", display: "Dad has gone ___ with my uncle.", answer: "fishing" },
      { full: "We rented a small boat yesterday.", display: "We rented a small ___ yesterday.", answer: "boat" },
      { full: "I was scared of the big waves.", display: "I was ___ of the big waves.", answer: "scared" },
      { full: "The water near the rocks is very deep.", display: "The water near the rocks is very ___.", answer: "deep" },
      { full: "Every camper must follow this rule.", display: "Every camper must follow this ___.", answer: "rule" },
      { full: "We stayed outside until dark.", display: "We stayed ___ until dark.", answer: "outside" },
      { full: "I love walking in nature.", display: "I love walking in ___.", answer: "nature" },
      { full: "We learned about water safety today.", display: "We learned about water ___ today.", answer: "safety" },
      { full: "My brother likes mountain-climbing.", display: "My brother likes ___.", answer: "mountain-climbing" },
      { full: "The policeman helped us find the way.", display: "The ___ helped us find the way.", answer: "policeman" },
      { full: "I have enjoyed traveling with my family.", display: "I have enjoyed ___ with my family.", answer: "traveling" }
    ],
    reorder: [
      { sentence: "We have been camping for three days.", chunks: ["We", "have been", "camping", "for", "three days."] },
      { sentence: "The ocean is bigger than the pond.", chunks: ["The ocean", "is", "bigger than", "the pond."] },
      { sentence: "I have never gone surfing before.", chunks: ["I", "have never", "gone", "surfing", "before."] },
      { sentence: "She put on her new swimsuit.", chunks: ["She", "put on", "her new", "swimsuit."] },
      { sentence: "The pool is safer than the river.", chunks: ["The pool", "is", "safer than", "the river."] },
      { sentence: "We went hiking in the woods.", chunks: ["We", "went", "hiking", "in the woods."] },
      { sentence: "The waterfall is taller than our school.", chunks: ["The waterfall", "is", "taller than", "our school."] },
      { sentence: "A mosquito bit my arm last night.", chunks: ["A mosquito", "bit", "my arm", "last night."] },
      { sentence: "The sand was hotter than the water.", chunks: ["The sand", "was", "hotter than", "the water."] },
      { sentence: "We have visited the fire station twice.", chunks: ["We", "have visited", "the fire station", "twice."] },
      { sentence: "The police officer taught us three rules.", chunks: ["The police officer", "taught us", "three", "rules."] },
      { sentence: "This path is more dangerous than that one.", chunks: ["This path", "is", "more dangerous", "than that one."] },
      { sentence: "Please watch your brother near the pond.", chunks: ["Please", "watch", "your brother", "near the pond."] },
      { sentence: "Dad has gone fishing with my uncle.", chunks: ["Dad", "has gone", "fishing", "with my uncle."] },
      { sentence: "We rented a small boat yesterday.", chunks: ["We", "rented", "a small boat", "yesterday."] },
      { sentence: "I have learned the safety rules.", chunks: ["I", "have learned", "the safety", "rules."] },
      { sentence: "The woods are quieter than the beach.", chunks: ["The woods", "are", "quieter than", "the beach."] },
      { sentence: "My cousin has never seen the ocean.", chunks: ["My cousin", "has never", "seen", "the ocean."] },
      { sentence: "We stayed outside until the sun went down.", chunks: ["We", "stayed outside", "until", "the sun", "went down."] },
      { sentence: "Swimming here is more dangerous than it looks.", chunks: ["Swimming here", "is", "more dangerous", "than it looks."] }
    ],
    reading: [
      {
        passage: "Last weekend my family went camping in the woods. The trip was longer than last year's, but it was more fun. On Saturday we walked to a waterfall. The water there was much colder than the pool at home. I have never seen a waterfall that tall. At night a mosquito bit my leg, so Mom put some cream on it. I want to go camping again next month.",
        questions: [
          { q: "Where did the family go?", choices: ["The woods", "The beach", "The pool", "The city"], answer: "The woods" },
          { q: "What did they walk to on Saturday?", choices: ["A waterfall", "A pond", "A fire station", "A boat"], answer: "A waterfall" },
          { q: "How was the water compared with the pool?", choices: ["Colder", "Warmer", "Deeper", "Cleaner"], answer: "Colder" },
          { q: "What bit the writer at night?", choices: ["A mosquito", "A dog", "A fish", "A bird"], answer: "A mosquito" }
        ]
      },
      {
        passage: "Our school took us to the fire station on Friday. A police officer came too, and she taught us the safety rules. She said the ocean is more dangerous than the pool because the waves are strong. She also told us to watch small children near water. I have learned a lot from her. Now I always tell my little brother to stay outside the deep part.",
        questions: [
          { q: "Where did the school go?", choices: ["The fire station", "The police station", "The beach", "The woods"], answer: "The fire station" },
          { q: "Who taught the rules?", choices: ["A police officer", "A teacher", "A doctor", "A driver"], answer: "A police officer" },
          { q: "Why is the ocean more dangerous?", choices: ["The waves are strong", "The water is warm", "It is small", "It has sand"], answer: "The waves are strong" },
          { q: "What does the writer tell his brother?", choices: ["Stay outside the deep part", "Swim faster", "Go home", "Bring a boat"], answer: "Stay outside the deep part" }
        ]
      },
      {
        passage: "My uncle has a small boat. Last Sunday he took me fishing on the pond near his house. The pond is smaller than the lake, but there are more fish. I caught two fish, and my uncle caught five. Fishing is quieter than surfing, so I like it better. We have gone fishing three times this summer.",
        questions: [
          { q: "Whose boat did they use?", choices: ["My uncle's", "My dad's", "My friend's", "The school's"], answer: "My uncle's" },
          { q: "Where did they go fishing?", choices: ["The pond", "The ocean", "The pool", "The waterfall"], answer: "The pond" },
          { q: "How many fish did the writer catch?", choices: ["Two", "Five", "Three", "Seven"], answer: "Two" },
          { q: "Why does the writer like fishing?", choices: ["It is quieter", "It is faster", "It is cheaper", "It is warmer"], answer: "It is quieter" }
        ]
      },
      {
        passage: "This summer I tried surfing for the first time. My sister bought me a new swimsuit before the trip. The sand was so hot that I had to run to the water. I was scared at first because the waves were bigger than I thought. My teacher told me that safety comes first, so I stayed near her. After one hour, surfing became easier than swimming.",
        questions: [
          { q: "What did the writer try?", choices: ["Surfing", "Fishing", "Camping", "Hiking"], answer: "Surfing" },
          { q: "Who bought the swimsuit?", choices: ["My sister", "My mother", "My teacher", "My uncle"], answer: "My sister" },
          { q: "Why was the writer scared?", choices: ["The waves were big", "The water was cold", "The sand was hot", "The boat was small"], answer: "The waves were big" },
          { q: "What happened after one hour?", choices: ["Surfing became easier", "He went home", "He lost his swimsuit", "It started to rain"], answer: "Surfing became easier" }
        ]
      },
      {
        passage: "My class went hiking last Tuesday. The path in the woods was steeper than the one near school, so we walked slowly. Our teacher said mountain-climbing is more dangerous than hiking, so we must follow every rule. We saw a pond with small fish in it. I have never enjoyed nature so much. Traveling with my classmates made the day even better, and we will hike there again next month.",
        questions: [
          { q: "When did the class go hiking?", choices: ["Last Tuesday", "Last Sunday", "Yesterday", "Next week"], answer: "Last Tuesday" },
          { q: "How was the path?", choices: ["Steeper", "Shorter", "Wider", "Flatter"], answer: "Steeper" },
          { q: "What did they see?", choices: ["A pond", "A waterfall", "An ocean", "A boat"], answer: "A pond" },
          { q: "What is more dangerous than hiking?", choices: ["Mountain-climbing", "Swimming", "Fishing", "Camping"], answer: "Mountain-climbing" }
        ]
      }
    ]
  },
  "2026-08-2": {            // 第2週 廚房與料理 · 比較級/現在完成式
    listenBlank: [
      { full: "Mom has been cooking since five o'clock.", display: "Mom has been ___ since five o'clock.", answer: "cooking" },
      { full: "Please put the fork next to the plate.", display: "Please put the ___ next to the plate.", answer: "fork" },
      { full: "This knife is sharper than that one.", display: "This ___ is sharper than that one.", answer: "knife" },
      { full: "I need a spoon for my soup.", display: "I need a ___ for my soup.", answer: "spoon" },
      { full: "Dad washed every plate after dinner.", display: "Dad washed every ___ after dinner.", answer: "plate" },
      { full: "The pan is hotter than the pot.", display: "The ___ is hotter than the pot.", answer: "pan" },
      { full: "Grandma has used this pot for years.", display: "Grandma has used this ___ for years.", answer: "pot" },
      { full: "We baked the bread in the oven.", display: "We baked the bread in the ___.", answer: "oven" },
      { full: "The microwave is faster than the stove.", display: "The ___ is faster than the stove.", answer: "microwave" },
      { full: "Please turn off the stove now.", display: "Please turn off the ___ now.", answer: "stove" },
      { full: "The ice cream is in the freezer.", display: "The ice cream is in the ___.", answer: "freezer" },
      { full: "Mom put a clean table cloth on the table.", display: "Mom put a clean ___ on the table.", answer: "table cloth" },
      { full: "Grandpa filled the teapot with hot water.", display: "Grandpa filled the ___ with hot water.", answer: "teapot" },
      { full: "Take a napkin before you eat.", display: "Take a ___ before you eat.", answer: "napkin" },
      { full: "My brother added too much soy-sauce.", display: "My brother added too much ___.", answer: "soy-sauce" },
      { full: "Be careful, the oil is very hot.", display: "Be careful, the ___ is very hot.", answer: "oil" },
      { full: "This soup needs more pepper.", display: "This soup needs more ___.", answer: "pepper" },
      { full: "My sister likes ketchup on her eggs.", display: "My sister likes ___ on her eggs.", answer: "ketchup" },
      { full: "I have put butter on my bread.", display: "I have put ___ on my bread.", answer: "butter" },
      { full: "Please bring me a glass of water.", display: "Please bring me a ___ of water.", answer: "glass" },
      { full: "The faucet is leaking again.", display: "The ___ is leaking again.", answer: "faucet" },
      { full: "I will mop the floor after lunch.", display: "I will ___ the floor after lunch.", answer: "mop" },
      { full: "This dessert is sweeter than the cake.", display: "This ___ is sweeter than the cake.", answer: "dessert" },
      { full: "Grandma keeps sugar in a glass jar.", display: "Grandma keeps sugar in a glass ___.", answer: "jar" },
      { full: "Put the rice in a small bowl.", display: "Put the rice in a small ___.", answer: "bowl" }
    ],
    reorder: [
      { sentence: "Mom has been cooking all morning.", chunks: ["Mom", "has been", "cooking", "all morning."] },
      { sentence: "Please put the fork on the plate.", chunks: ["Please", "put", "the fork", "on the plate."] },
      { sentence: "This knife is sharper than that one.", chunks: ["This knife", "is", "sharper than", "that one."] },
      { sentence: "I need a spoon for my soup.", chunks: ["I", "need", "a spoon", "for my soup."] },
      { sentence: "Dad washed every plate after dinner.", chunks: ["Dad", "washed", "every plate", "after dinner."] },
      { sentence: "The pan is hotter than the pot.", chunks: ["The pan", "is", "hotter than", "the pot."] },
      { sentence: "Grandma has used this pot for years.", chunks: ["Grandma", "has used", "this pot", "for years."] },
      { sentence: "We baked the bread in the oven.", chunks: ["We", "baked", "the bread", "in the oven."] },
      { sentence: "The microwave is faster than the stove.", chunks: ["The microwave", "is", "faster than", "the stove."] },
      { sentence: "Please turn off the stove now.", chunks: ["Please", "turn off", "the stove", "now."] },
      { sentence: "The ice cream is in the freezer.", chunks: ["The ice cream", "is", "in the", "freezer."] },
      { sentence: "Mom put a clean table cloth on the table.", chunks: ["Mom", "put", "a clean table cloth", "on the table."] },
      { sentence: "Grandpa filled the teapot with hot water.", chunks: ["Grandpa", "filled", "the teapot", "with hot water."] },
      { sentence: "My brother added too much soy-sauce.", chunks: ["My brother", "added", "too much", "soy-sauce."] },
      { sentence: "This soup needs more pepper than salt.", chunks: ["This soup", "needs", "more pepper", "than salt."] },
      { sentence: "I have put butter on my bread.", chunks: ["I", "have put", "butter", "on my bread."] },
      { sentence: "Please bring me a glass of water.", chunks: ["Please", "bring me", "a glass", "of water."] },
      { sentence: "I will mop the floor after lunch.", chunks: ["I", "will mop", "the floor", "after lunch."] },
      { sentence: "This dessert is sweeter than the cake.", chunks: ["This dessert", "is", "sweeter than", "the cake."] },
      { sentence: "Put the rice in a small bowl.", chunks: ["Put", "the rice", "in a", "small bowl."] }
    ],
    reading: [
      {
        passage: "My mother has been cooking for our family since I was small. Tonight she made soup in a big pot on the stove. She asked me to put a fork, a spoon and a napkin next to every plate. I also put a clean table cloth on the table. Cooking at home is cheaper than eating outside, and it tastes better too.",
        questions: [
          { q: "How long has the mother been cooking for the family?", choices: ["Since the writer was small", "Since last year", "Since Monday", "Since dinner"], answer: "Since the writer was small" },
          { q: "What did she make?", choices: ["Soup", "Rice", "Bread", "Cake"], answer: "Soup" },
          { q: "What did the writer put next to every plate?", choices: ["A fork, a spoon and a napkin", "A knife and a jar", "A pan and a pot", "A teapot"], answer: "A fork, a spoon and a napkin" },
          { q: "Why is cooking at home better?", choices: ["It is cheaper and tastes better", "It is faster", "It is easier", "It is louder"], answer: "It is cheaper and tastes better" }
        ]
      },
      {
        passage: "Today I helped Dad in the kitchen for the first time. He told me that a knife is more dangerous than a spoon, so I must be careful. First we put some oil in the pan. Then we cooked eggs on the stove. Dad added a little pepper, but I asked for ketchup. I have never made breakfast before, and it was fun.",
        questions: [
          { q: "Who did the writer help?", choices: ["Dad", "Mom", "Grandma", "A friend"], answer: "Dad" },
          { q: "What is more dangerous than a spoon?", choices: ["A knife", "A pan", "A napkin", "A plate"], answer: "A knife" },
          { q: "What did they cook?", choices: ["Eggs", "Soup", "Rice", "Bread"], answer: "Eggs" },
          { q: "What did the writer ask for?", choices: ["Ketchup", "Pepper", "Butter", "Oil"], answer: "Ketchup" }
        ]
      },
      {
        passage: "Grandma keeps her sugar in a glass jar next to the teapot. Every afternoon she makes tea and puts a small saucer under each cup. Yesterday she baked a dessert in the oven. It was sweeter than the cake we bought last week. After tea, I helped her sweep the floor and wash the tableware.",
        questions: [
          { q: "Where does Grandma keep the sugar?", choices: ["In a glass jar", "In the freezer", "In a pot", "In the oven"], answer: "In a glass jar" },
          { q: "What does she put under each cup?", choices: ["A saucer", "A napkin", "A plate", "A bowl"], answer: "A saucer" },
          { q: "How was the dessert?", choices: ["Sweeter than the cake", "Colder than ice", "Hotter than soup", "Smaller than bread"], answer: "Sweeter than the cake" },
          { q: "What did the writer do after tea?", choices: ["Sweep the floor", "Mop the table", "Open the faucet", "Cook eggs"], answer: "Sweep the floor" }
        ]
      },
      {
        passage: "Our new kitchen has a microwave oven and a big refrigerator. The microwave is faster than the oven, so we use it when we are late. Mom keeps ice cream in the freezer for hot days. Last night the faucet started leaking, and water went all over the floor. Dad fixed it, and I used a mop to clean up.",
        questions: [
          { q: "What is faster than the oven?", choices: ["The microwave", "The stove", "The pan", "The pot"], answer: "The microwave" },
          { q: "What does Mom keep in the freezer?", choices: ["Ice cream", "Butter", "Soup", "Bread"], answer: "Ice cream" },
          { q: "What happened last night?", choices: ["The faucet leaked", "The oven broke", "The pot fell", "The light went out"], answer: "The faucet leaked" },
          { q: "What did the writer use to clean up?", choices: ["A mop", "A napkin", "A table cloth", "A spoon"], answer: "A mop" }
        ]
      },
      {
        passage: "On Sunday my brother and I cooked lunch by ourselves. We put rice in a bowl and soup in a pot. My brother added too much soy-sauce, so the soup was saltier than usual. I put butter on the bread and made a small dessert. Mom said our lunch was better than she expected. We have decided to cook again next weekend.",
        questions: [
          { q: "Who cooked lunch?", choices: ["The writer and his brother", "Mom and Dad", "Grandma", "The writer alone"], answer: "The writer and his brother" },
          { q: "What did the brother add too much of?", choices: ["Soy-sauce", "Pepper", "Ketchup", "Oil"], answer: "Soy-sauce" },
          { q: "What did the writer put on the bread?", choices: ["Butter", "Ketchup", "Oil", "Sugar"], answer: "Butter" },
          { q: "What did Mom say?", choices: ["The lunch was better than she expected", "The lunch was too salty", "She would cook next time", "She was not hungry"], answer: "The lunch was better than she expected" }
        ]
      }
    ]
  },
  "2026-08-3": {            // 複習週① 7 月總複習 · 比較級/現在完成式
    listenBlank: [
      { full: "We want to explore the old town.", display: "We want to ___ the old town.", answer: "explore" },
      { full: "My cousin has studied abroad for a year.", display: "My cousin has studied ___ for a year.", answer: "abroad" },
      { full: "Her luggage is heavier than mine.", display: "Her ___ is heavier than mine.", answer: "luggage" },
      { full: "A tourist asked me for directions.", display: "A ___ asked me for directions.", answer: "tourist" },
      { full: "We waited at the airport for two hours.", display: "We waited at the ___ for two hours.", answer: "airport" },
      { full: "The museum is quieter than the mall.", display: "The ___ is quieter than the mall.", answer: "museum" },
      { full: "They have visited the beach three times.", display: "They have visited the ___ three times.", answer: "beach" },
      { full: "I drew a small map for my friend.", display: "I drew a small ___ for my friend.", answer: "map" },
      { full: "Our apartment is on the fifth floor.", display: "Our ___ is on the fifth floor.", answer: "apartment" },
      { full: "The bakery opens earlier than the store.", display: "The ___ opens earlier than the store.", answer: "bakery" },
      { full: "Please clean the bathroom before dinner.", display: "Please clean the ___ before dinner.", answer: "bathroom" },
      { full: "My bedroom is smaller than my sister's.", display: "My ___ is smaller than my sister's.", answer: "bedroom" },
      { full: "Someone is waiting at the gate.", display: "Someone is waiting at the ___.", answer: "gate" },
      { full: "We watch TV in the living room.", display: "We watch TV in the ___.", answer: "living room" },
      { full: "I mailed the card at the post office.", display: "I mailed the card at the ___.", answer: "post office" },
      { full: "May I borrow your pencil?", display: "May I ___ your pencil?", answer: "borrow" },
      { full: "She has joined the science club.", display: "She has joined the science ___.", answer: "club" },
      { full: "Our class will put on a short drama.", display: "Our class will put on a short ___.", answer: "drama" },
      { full: "Dad has bought a new camera.", display: "Dad has bought a new ___.", answer: "camera" },
      { full: "I finished my book report last night.", display: "I finished my book ___ last night.", answer: "report" },
      { full: "Please put the empty bottle in the box.", display: "Please put the empty ___ in the box.", answer: "bottle" },
      { full: "My favorite subject is English.", display: "My favorite ___ is English.", answer: "subject" },
      { full: "Her goal is to swim faster.", display: "Her ___ is to swim faster.", answer: "goal" },
      { full: "Grandma washed the blanket yesterday.", display: "Grandma washed the ___ yesterday.", answer: "blanket" },
      { full: "Please boil the water before you drink it.", display: "Please ___ the water before you drink it.", answer: "boil" }
    ],
    reorder: [
      { sentence: "We have explored the old town twice.", chunks: ["We", "have explored", "the old town", "twice."] },
      { sentence: "My cousin has studied abroad for a year.", chunks: ["My cousin", "has studied", "abroad", "for a year."] },
      { sentence: "Her luggage is heavier than mine.", chunks: ["Her luggage", "is", "heavier than", "mine."] },
      { sentence: "A tourist asked me for directions.", chunks: ["A tourist", "asked me", "for", "directions."] },
      { sentence: "We waited at the airport for two hours.", chunks: ["We", "waited", "at the airport", "for two hours."] },
      { sentence: "The museum is quieter than the mall.", chunks: ["The museum", "is", "quieter than", "the mall."] },
      { sentence: "They have visited the beach three times.", chunks: ["They", "have visited", "the beach", "three times."] },
      { sentence: "I drew a small map for my friend.", chunks: ["I", "drew", "a small map", "for my friend."] },
      { sentence: "Our apartment is on the fifth floor.", chunks: ["Our apartment", "is", "on the", "fifth floor."] },
      { sentence: "The bakery opens earlier than the store.", chunks: ["The bakery", "opens", "earlier than", "the store."] },
      { sentence: "Please clean the bathroom before dinner.", chunks: ["Please", "clean", "the bathroom", "before dinner."] },
      { sentence: "My bedroom is smaller than my sister's.", chunks: ["My bedroom", "is", "smaller than", "my sister's."] },
      { sentence: "Someone is waiting at the gate.", chunks: ["Someone", "is waiting", "at the gate."] },
      { sentence: "We watch TV in the living room.", chunks: ["We", "watch TV", "in the living room."] },
      { sentence: "I mailed the card at the post office.", chunks: ["I", "mailed", "the card", "at the post office."] },
      { sentence: "She has joined the science club.", chunks: ["She", "has joined", "the science club."] },
      { sentence: "Our class will put on a short drama.", chunks: ["Our class", "will put on", "a short", "drama."] },
      { sentence: "The brave boy climbed the tree carefully.", chunks: ["The brave boy", "climbed", "the tree", "carefully."] },
      { sentence: "We finally found the way back.", chunks: ["We", "finally", "found", "the way back."] },
      { sentence: "They have camped near the lake before.", chunks: ["They", "have camped", "near the lake", "before."] }
    ],
    reading: [
      {
        passage: "Last month my aunt came home from abroad. Her luggage was heavier than ours because she brought gifts for everyone. We met her at the airport with a big sign. On the way home she showed us photos on her camera. She has traveled to eight countries, and she says Japan is cleaner than most places she has seen.",
        questions: [
          { q: "Where did the aunt come home from?", choices: ["Abroad", "The beach", "School", "The museum"], answer: "Abroad" },
          { q: "Why was her luggage heavier?", choices: ["She brought gifts", "It was old", "It was wet", "It was full of books"], answer: "She brought gifts" },
          { q: "Where did they meet her?", choices: ["The airport", "The train station", "The gate of the school", "At home"], answer: "The airport" },
          { q: "How many countries has she traveled to?", choices: ["Eight", "Three", "Two", "Ten"], answer: "Eight" }
        ]
      },
      {
        passage: "Our class went to the museum on Friday. A guide told us about old maps and how people explored the world. The science room was more interesting than I expected. Later we wrote a short report about what we saw. Our teacher said I had written mine carefully.",
        questions: [
          { q: "Where did the class go?", choices: ["The museum", "The bakery", "The beach", "The post office"], answer: "The museum" },
          { q: "What did the guide talk about?", choices: ["Old maps and exploring", "Food and drinks", "Sports", "Animals"], answer: "Old maps and exploring" },
          { q: "Which room was more interesting than expected?", choices: ["The science room", "The drama room", "The club room", "The map room"], answer: "The science room" },
          { q: "What did they write afterwards?", choices: ["A short report", "A letter", "A map", "A story"], answer: "A short report" }
        ]
      },
      {
        passage: "We moved to a new apartment last summer. My bedroom is smaller than the old one, but the living room is much bigger. There is a bakery near the gate of our building, so I can smell bread every morning. The post office is only two minutes away. I have never lived in a place this convenient.",
        questions: [
          { q: "When did they move?", choices: ["Last summer", "Last winter", "Last week", "This month"], answer: "Last summer" },
          { q: "How is the new bedroom?", choices: ["Smaller than the old one", "Bigger than the old one", "The same size", "Very dark"], answer: "Smaller than the old one" },
          { q: "What is near the gate?", choices: ["A bakery", "A museum", "A post office", "A club"], answer: "A bakery" },
          { q: "How does the writer feel about the place?", choices: ["It is very convenient", "It is too small", "It is noisy", "It is far from everything"], answer: "It is very convenient" }
        ]
      },
      {
        passage: "My brother joined the drama club this year, and I joined the science club. He says acting is harder than it looks. Last week he was brave enough to speak in front of the whole school. I helped him practice at home every night. Finally, on Saturday, his group won second place.",
        questions: [
          { q: "Which club did the brother join?", choices: ["The drama club", "The science club", "The music club", "The sports club"], answer: "The drama club" },
          { q: "What does he say about acting?", choices: ["It is harder than it looks", "It is easy", "It is boring", "It is too short"], answer: "It is harder than it looks" },
          { q: "How did the writer help?", choices: ["Practiced with him at home", "Wrote his lines", "Made his clothes", "Took photos"], answer: "Practiced with him at home" },
          { q: "What happened on Saturday?", choices: ["His group won second place", "He was late", "He forgot his lines", "School closed"], answer: "His group won second place" }
        ]
      },
      {
        passage: "Every summer our family goes camping near the beach. Dad boils water for tea while Mom puts a blanket on the sand. I always bring a bottle of cold juice and a map of the trails. This year the water was warmer than last year, so we swam longer. Camping is more fun than staying in a hotel.",
        questions: [
          { q: "Where does the family go camping?", choices: ["Near the beach", "In the woods", "Near a lake", "Downtown"], answer: "Near the beach" },
          { q: "What does Dad do?", choices: ["Boils water for tea", "Puts up the tent", "Draws a map", "Cooks fish"], answer: "Boils water for tea" },
          { q: "What does the writer bring?", choices: ["A bottle of juice and a map", "A camera", "A blanket", "A bottle of milk"], answer: "A bottle of juice and a map" },
          { q: "Why did they swim longer this year?", choices: ["The water was warmer", "The day was longer", "It did not rain", "They came early"], answer: "The water was warmer" }
        ]
      }
    ]
  },
  "2026-08-4": {            // 複習週② 8 月上半總複習 · 比較級/現在完成式
    listenBlank: [
      { full: "The sign warns us about danger.", display: "The sign warns us about ___.", answer: "danger" },
      { full: "Swimming alone is dangerous.", display: "Swimming alone is ___.", answer: "dangerous" },
      { full: "Our teacher talks about safety every Monday.", display: "Our teacher talks about ___ every Monday.", answer: "safety" },
      { full: "I feel calm when I am close to nature.", display: "I feel calm when I am close to ___.", answer: "nature" },
      { full: "My family goes camping every August.", display: "My family goes ___ every August.", answer: "camping" },
      { full: "My uncle enjoys mountain-climbing.", display: "My uncle enjoys ___.", answer: "mountain-climbing" },
      { full: "I think hiking is cheaper than traveling.", display: "I think ___ is cheaper than traveling.", answer: "hiking" },
      { full: "We will hike to the top tomorrow.", display: "We will ___ to the top tomorrow.", answer: "hike" },
      { full: "My swimsuit is still wet.", display: "My ___ is still wet.", answer: "swimsuit" },
      { full: "The boat is smaller than I remembered.", display: "The ___ is smaller than I remembered.", answer: "boat" },
      { full: "We heard the waterfall before we saw it.", display: "We heard the ___ before we saw it.", answer: "waterfall" },
      { full: "Ducks are swimming in the pond.", display: "Ducks are swimming in the ___.", answer: "pond" },
      { full: "The ocean looks calmer today.", display: "The ___ looks calmer today.", answer: "ocean" },
      { full: "Birds sing in the woods every morning.", display: "Birds sing in the ___ every morning.", answer: "woods" },
      { full: "A mosquito flew into my room.", display: "A ___ flew into my room.", answer: "mosquito" },
      { full: "Please pass me the big bowl.", display: "Please pass me the big ___.", answer: "bowl" },
      { full: "The milk is in the refrigerator.", display: "The milk is in the ___.", answer: "refrigerator" },
      { full: "Grandma put the cup on a saucer.", display: "Grandma put the cup on a ___.", answer: "saucer" },
      { full: "We washed all the tableware after the party.", display: "We washed all the ___ after the party.", answer: "tableware" },
      { full: "I think cooking is more fun than cleaning.", display: "I think ___ is more fun than cleaning.", answer: "cooking" },
      { full: "Be careful with that sharp knife.", display: "Be careful with that sharp ___.", answer: "knife" },
      { full: "There is one cookie left on the plate.", display: "There is one cookie left on the ___.", answer: "plate" },
      { full: "The bread has been in the oven for ten minutes.", display: "The bread has been in the ___ for ten minutes.", answer: "oven" },
      { full: "Heat the soup in the microwave.", display: "Heat the soup in the ___.", answer: "microwave" },
      { full: "Turn off the stove when you finish.", display: "Turn off the ___ when you finish.", answer: "stove" }
    ],
    reorder: [
      { sentence: "The sign warns us about danger.", chunks: ["The sign", "warns us", "about danger."] },
      { sentence: "Swimming alone is more dangerous than you think.", chunks: ["Swimming alone", "is", "more dangerous", "than you think."] },
      { sentence: "Our teacher talks about safety every Monday.", chunks: ["Our teacher", "talks about", "safety", "every Monday."] },
      { sentence: "I feel calm when I am in nature.", chunks: ["I", "feel calm", "when I am", "in nature."] },
      { sentence: "My family goes camping every August.", chunks: ["My family", "goes camping", "every August."] },
      { sentence: "My uncle has enjoyed mountain-climbing for years.", chunks: ["My uncle", "has enjoyed", "mountain-climbing", "for years."] },
      { sentence: "Hiking is cheaper than traveling abroad.", chunks: ["Hiking", "is", "cheaper than", "traveling abroad."] },
      { sentence: "We will hike to the top tomorrow.", chunks: ["We", "will hike", "to the top", "tomorrow."] },
      { sentence: "My swimsuit is still wet.", chunks: ["My swimsuit", "is", "still wet."] },
      { sentence: "The boat is smaller than I remembered.", chunks: ["The boat", "is", "smaller than", "I remembered."] },
      { sentence: "We heard the waterfall before we saw it.", chunks: ["We", "heard", "the waterfall", "before we saw it."] },
      { sentence: "The ocean looks calmer today.", chunks: ["The ocean", "looks", "calmer", "today."] },
      { sentence: "A mosquito flew into my room.", chunks: ["A mosquito", "flew", "into my room."] },
      { sentence: "Please pass me the big bowl.", chunks: ["Please", "pass me", "the big bowl."] },
      { sentence: "Mom keeps the ice cream in the freezer.", chunks: ["Mom", "keeps", "the ice cream", "in the freezer."] },
      { sentence: "Grandma put a napkin next to each plate.", chunks: ["Grandma", "put", "a napkin", "next to each plate."] },
      { sentence: "We washed all the tableware after the party.", chunks: ["We", "washed", "all the tableware", "after the party."] },
      { sentence: "Dad has filled the teapot with hot water.", chunks: ["Dad", "has filled", "the teapot", "with hot water."] },
      { sentence: "Please put a clean table cloth on the table.", chunks: ["Please", "put", "a clean table cloth", "on the table."] },
      { sentence: "Turn off the stove when you finish.", chunks: ["Turn off", "the stove", "when you finish."] }
    ],
    reading: [
      {
        passage: "Last weekend our family went camping in the woods again. It was my third time this summer, so I have learned the safety rules well. Dad said the river is more dangerous than it looks, so we stayed near the pond. At night a mosquito kept me awake. Even so, sleeping in nature is better than sleeping at home.",
        questions: [
          { q: "How many times has the writer been camping this summer?", choices: ["Three", "One", "Two", "Five"], answer: "Three" },
          { q: "What did Dad say about the river?", choices: ["It is more dangerous than it looks", "It is shallow", "It is clean", "It is far away"], answer: "It is more dangerous than it looks" },
          { q: "What kept the writer awake?", choices: ["A mosquito", "The rain", "The wind", "A bird"], answer: "A mosquito" },
          { q: "What does the writer think?", choices: ["Sleeping in nature is better", "Home is better", "Camping is boring", "The pond is too cold"], answer: "Sleeping in nature is better" }
        ]
      },
      {
        passage: "Our class walked to the waterfall on Tuesday. Hiking there took two hours, which is longer than our teacher expected. On the way we saw a small boat on the pond. One boy forgot his swimsuit, so he could not swim with us. Our teacher reminded everyone that safety comes before fun.",
        questions: [
          { q: "Where did the class walk to?", choices: ["The waterfall", "The ocean", "The woods", "The pond"], answer: "The waterfall" },
          { q: "How long did the hiking take?", choices: ["Two hours", "One hour", "Three hours", "All day"], answer: "Two hours" },
          { q: "Why could one boy not swim?", choices: ["He forgot his swimsuit", "He was sick", "He was scared", "He came late"], answer: "He forgot his swimsuit" },
          { q: "What did the teacher remind them?", choices: ["Safety comes before fun", "To walk faster", "To bring water", "To stay together"], answer: "Safety comes before fun" }
        ]
      },
      {
        passage: "My grandmother has cooked for our family for forty years. This morning she took a bowl of eggs from the refrigerator and made breakfast. She heated the milk in the microwave because it is faster than the stove. Then she put a clean table cloth on the table and a napkin beside every plate. Her breakfast is better than any restaurant's.",
        questions: [
          { q: "How long has Grandma cooked for the family?", choices: ["Forty years", "Four years", "Fourteen years", "All summer"], answer: "Forty years" },
          { q: "Where did she take the eggs from?", choices: ["The refrigerator", "The freezer", "The oven", "A jar"], answer: "The refrigerator" },
          { q: "Why did she use the microwave?", choices: ["It is faster than the stove", "It is cleaner", "It is quieter", "It is bigger"], answer: "It is faster than the stove" },
          { q: "What did she put on the table?", choices: ["A table cloth and napkins", "A teapot", "A saucer", "A bowl of soup"], answer: "A table cloth and napkins" }
        ]
      },
      {
        passage: "Dad taught me how to use a knife safely today. He said a sharp knife is safer than a dull one if you hold it correctly. First we cut vegetables and put them on a plate. Then we baked bread in the oven for twenty minutes. Cooking has become my favorite thing to do on Sundays.",
        questions: [
          { q: "What did Dad teach?", choices: ["How to use a knife safely", "How to bake bread", "How to wash plates", "How to boil water"], answer: "How to use a knife safely" },
          { q: "What did they do first?", choices: ["Cut vegetables", "Bake bread", "Wash the plate", "Heat the oven"], answer: "Cut vegetables" },
          { q: "How long was the bread in the oven?", choices: ["Twenty minutes", "Ten minutes", "One hour", "Two minutes"], answer: "Twenty minutes" },
          { q: "What has become the writer's favorite Sunday activity?", choices: ["Cooking", "Hiking", "Swimming", "Reading"], answer: "Cooking" }
        ]
      },
      {
        passage: "The ocean near my grandparents' house is calmer in the morning than in the afternoon. My cousin and I have swum there every summer since we were six. This year we rented a small boat and rowed to a rock. On the way back my swimsuit got caught on the side of the boat. We laughed the whole way home.",
        questions: [
          { q: "When is the ocean calmer?", choices: ["In the morning", "In the afternoon", "At night", "On Sunday"], answer: "In the morning" },
          { q: "How long have they swum there?", choices: ["Since they were six", "For one year", "Since last summer", "For ten days"], answer: "Since they were six" },
          { q: "What did they rent this year?", choices: ["A small boat", "A swimsuit", "A bowl", "A camera"], answer: "A small boat" },
          { q: "What happened on the way back?", choices: ["The swimsuit got caught", "The boat sank", "It rained", "They got lost"], answer: "The swimsuit got caught" }
        ]
      }
    ]
  },
  "2026-09-1": {            // 第3週 商店與購物 · 比較級/現在完成式
    listenBlank: [
      { full: "We went shopping on Saturday morning.", display: "We went ___ on Saturday morning.", answer: "shopping" },
      { full: "I bought milk at the convenience store.", display: "I bought milk at the ___.", answer: "convenience store" },
      { full: "The department store is bigger than the mall.", display: "The ___ is bigger than the mall.", answer: "department store" },
      { full: "Mom bought medicine at the drugstore.", display: "Mom bought medicine at the ___.", answer: "drugstore" },
      { full: "Dad stopped at the flower shop.", display: "Dad stopped at the ___.", answer: "flower shop" },
      { full: "I need a new pen from the stationery store.", display: "I need a new pen from the ___.", answer: "stationery store" },
      { full: "The clerk helped me find my size.", display: "The ___ helped me find my size.", answer: "clerk" },
      { full: "The shopkeeper opened the door early.", display: "The ___ opened the door early.", answer: "shopkeeper" },
      { full: "These shoes are on sale today.", display: "These shoes are on ___ today.", answer: "sale" },
      { full: "They sell fresh bread every morning.", display: "They ___ fresh bread every morning.", answer: "sell" },
      { full: "How much does this book cost?", display: "How much does this book ___?", answer: "cost" },
      { full: "I found an old coin in my pocket.", display: "I found an old ___ in my pocket.", answer: "coin" },
      { full: "My sister lost her purse yesterday.", display: "My sister lost her ___ yesterday.", answer: "purse" },
      { full: "Dad keeps his cards in a brown wallet.", display: "Dad keeps his cards in a brown ___.", answer: "wallet" },
      { full: "The mall is closer than the market.", display: "The ___ is closer than the market.", answer: "mall" },
      { full: "I sent a postcard to my grandma.", display: "I sent a ___ to my grandma.", answer: "postcard" },
      { full: "She bought new stationery for school.", display: "She bought new ___ for school.", answer: "stationery" },
      { full: "My uncle still uses a cd player.", display: "My uncle still uses a ___.", answer: "cd player" },
      { full: "Grandpa listens to the radio every night.", display: "Grandpa listens to the ___ every night.", answer: "radio" },
      { full: "This blouse is cheaper than that dress.", display: "This ___ is cheaper than that dress.", answer: "blouse" },
      { full: "I lost one glove on the bus.", display: "I lost one ___ on the bus.", answer: "glove" },
      { full: "My sneakers are more comfortable than my boots.", display: "My ___ are more comfortable than my boots.", answer: "sneakers" },
      { full: "We packed everything in a big suitcase.", display: "We packed everything in a big ___.", answer: "suitcase" },
      { full: "I paid with cash instead of a card.", display: "I paid with ___ instead of a card.", answer: "cash" },
      { full: "The salesman was very friendly.", display: "The ___ was very friendly.", answer: "salesman" }
    ],
    reorder: [
      { sentence: "We went shopping on Saturday morning.", chunks: ["We", "went shopping", "on Saturday", "morning."] },
      { sentence: "I bought milk at the convenience store.", chunks: ["I", "bought", "milk", "at the convenience store."] },
      { sentence: "The department store is bigger than the mall.", chunks: ["The department store", "is", "bigger than", "the mall."] },
      { sentence: "Mom bought medicine at the drugstore.", chunks: ["Mom", "bought", "medicine", "at the drugstore."] },
      { sentence: "Dad stopped at the flower shop.", chunks: ["Dad", "stopped", "at the", "flower shop."] },
      { sentence: "I need a pen from the stationery store.", chunks: ["I", "need", "a pen", "from the stationery store."] },
      { sentence: "The clerk helped me find my size.", chunks: ["The clerk", "helped me", "find", "my size."] },
      { sentence: "These shoes are on sale today.", chunks: ["These shoes", "are", "on sale", "today."] },
      { sentence: "They sell fresh bread every morning.", chunks: ["They", "sell", "fresh bread", "every morning."] },
      { sentence: "This book costs more than that one.", chunks: ["This book", "costs", "more than", "that one."] },
      { sentence: "I found an old coin in my pocket.", chunks: ["I", "found", "an old coin", "in my pocket."] },
      { sentence: "My sister has lost her purse again.", chunks: ["My sister", "has lost", "her purse", "again."] },
      { sentence: "Dad keeps his cards in a wallet.", chunks: ["Dad", "keeps", "his cards", "in a wallet."] },
      { sentence: "The mall is closer than the market.", chunks: ["The mall", "is", "closer than", "the market."] },
      { sentence: "I have sent a postcard to Grandma.", chunks: ["I", "have sent", "a postcard", "to Grandma."] },
      { sentence: "This blouse is cheaper than that dress.", chunks: ["This blouse", "is", "cheaper than", "that dress."] },
      { sentence: "I lost one glove on the bus.", chunks: ["I", "lost", "one glove", "on the bus."] },
      { sentence: "My sneakers are more comfortable than my boots.", chunks: ["My sneakers", "are", "more comfortable", "than my boots."] },
      { sentence: "We packed everything in a big suitcase.", chunks: ["We", "packed", "everything", "in a big suitcase."] },
      { sentence: "The salesman showed us three radios.", chunks: ["The salesman", "showed us", "three", "radios."] }
    ],
    reading: [
      {
        passage: "On Saturday my mother took me shopping at the department store. It is much bigger than the convenience store near our house. Many shoes were on sale, so I bought a pair of sneakers. They were cheaper than the ones I saw last month. The clerk was friendly and helped me find my size. I paid with cash from my own purse.",
        questions: [
          { q: "Where did they go?", choices: ["The department store", "The drugstore", "The flower shop", "The mall"], answer: "The department store" },
          { q: "What did the writer buy?", choices: ["Sneakers", "A blouse", "A glove", "A suitcase"], answer: "Sneakers" },
          { q: "How were the sneakers compared with last month?", choices: ["Cheaper", "More expensive", "Bigger", "Heavier"], answer: "Cheaper" },
          { q: "How did the writer pay?", choices: ["With cash", "With a credit card", "With a coin", "With a postcard"], answer: "With cash" }
        ]
      },
      {
        passage: "My father needed a birthday gift for my mother, so we went to the flower shop first. Then we walked to the stationery store because Mom loves nice paper. The shopkeeper there has known our family for years. He gave us a small card for free. Dad said the gift was less important than the thought. I have never seen my mother so happy.",
        questions: [
          { q: "Where did they go first?", choices: ["The flower shop", "The stationery store", "The drugstore", "The mall"], answer: "The flower shop" },
          { q: "Why did they go to the stationery store?", choices: ["Mom loves nice paper", "It was on sale", "It was near", "Dad needed a pen"], answer: "Mom loves nice paper" },
          { q: "What did the shopkeeper give them?", choices: ["A small card", "A flower", "A coin", "A bag"], answer: "A small card" },
          { q: "What did Dad say?", choices: ["The thought is more important than the gift", "The gift was expensive", "The shop was far", "Mom was busy"], answer: "The thought is more important than the gift" }
        ]
      },
      {
        passage: "Last week I lost my wallet at the mall. Inside there were two coins and my bus card. I told a salesman, and he called the office for me. An hour later a customer brought it to the front desk. Nothing was missing. I have learned to keep my wallet in my front pocket. Losing money is worse than losing time.",
        questions: [
          { q: "Where did the writer lose the wallet?", choices: ["At the mall", "At school", "On the bus", "At the drugstore"], answer: "At the mall" },
          { q: "What was inside?", choices: ["Two coins and a bus card", "A credit card", "A postcard", "A glove"], answer: "Two coins and a bus card" },
          { q: "Who brought it back?", choices: ["A customer", "A clerk", "A salesman", "A teacher"], answer: "A customer" },
          { q: "What has the writer learned?", choices: ["To keep it in his front pocket", "To buy a new wallet", "To carry less money", "To walk faster"], answer: "To keep it in his front pocket" }
        ]
      },
      {
        passage: "My grandfather still uses an old cd player and a radio. He says music sounds warmer on them than on a phone. Last month we went to a shop that sells old machines. The clerk showed us a tape recorder and even a vcr. Grandpa smiled and told me that his first video cost him a whole month of work.",
        questions: [
          { q: "What does Grandpa still use?", choices: ["A cd player and a radio", "A phone and a tv", "A video and a camera", "A wallet"], answer: "A cd player and a radio" },
          { q: "Why does he like them?", choices: ["Music sounds warmer", "They are cheaper", "They are smaller", "They are new"], answer: "Music sounds warmer" },
          { q: "What did the clerk show them?", choices: ["A tape recorder and a vcr", "A blouse", "A suitcase", "Sneakers"], answer: "A tape recorder and a vcr" },
          { q: "What did Grandpa say about his first video?", choices: ["It cost a month of work", "It was free", "It was broken", "It was a gift"], answer: "It cost a month of work" }
        ]
      },
      {
        passage: "We are going to visit my aunt next week, so Mom bought a new suitcase at the mall. It is lighter than our old one but holds more clothes. I packed my favorite blouse, two pairs of gloves and my sneakers. Mom also bought postcards at the convenience store to send to my classmates. Shopping before a trip is more exciting than the trip itself.",
        questions: [
          { q: "Why did Mom buy a suitcase?", choices: ["They are visiting the aunt", "The old one was lost", "It was on sale", "For school"], answer: "They are visiting the aunt" },
          { q: "How is the new suitcase?", choices: ["Lighter but holds more", "Heavier but smaller", "Older", "The same"], answer: "Lighter but holds more" },
          { q: "What did the writer pack?", choices: ["A blouse, gloves and sneakers", "A radio", "A wallet", "A teapot"], answer: "A blouse, gloves and sneakers" },
          { q: "Where did Mom buy the postcards?", choices: ["The convenience store", "The flower shop", "The drugstore", "The department store"], answer: "The convenience store" }
        ]
      }
    ]
  },
  "2026-09-2": {            // 第4週 城市與交通 · 比較級/現在完成式
    listenBlank: [
      { full: "The airplane landed ten minutes late.", display: "The ___ landed ten minutes late.", answer: "airplane" },
      { full: "We took a taxi to the hospital.", display: "We took a ___ to the hospital.", answer: "taxi" },
      { full: "The subway is faster than the bus.", display: "The ___ is faster than the bus.", answer: "subway" },
      { full: "My father rides a motorcycle to work.", display: "My father rides a ___ to work.", answer: "motorcycle" },
      { full: "The driver stopped at the corner.", display: "The ___ stopped at the corner.", answer: "driver" },
      { full: "We stopped at the gas station first.", display: "We stopped at the ___ first.", answer: "gas station" },
      { full: "Dad found a space in the parking lot.", display: "Dad found a space in the ___.", answer: "parking lot" },
      { full: "I waited for my cousin at the train station.", display: "I waited for my cousin at the ___.", answer: "train station" },
      { full: "We were stuck in a traffic jam.", display: "We were stuck in a ___.", answer: "traffic jam" },
      { full: "Please wait for the green traffic light.", display: "Please wait for the green ___.", answer: "traffic light" },
      { full: "The traffic sign says no bicycles.", display: "The ___ says no bicycles.", answer: "traffic sign" },
      { full: "My aunt works downtown.", display: "My aunt works ___.", answer: "downtown" },
      { full: "That building is taller than our school.", display: "That ___ is taller than our school.", answer: "building" },
      { full: "Turn left at the next corner.", display: "Turn left at the next ___.", answer: "corner" },
      { full: "The entrance is on the other side.", display: "The ___ is on the other side.", answer: "entrance" },
      { full: "Please use the back exit.", display: "Please use the back ___.", answer: "exit" },
      { full: "We will get on the bus at eight.", display: "We will ___ the bus at eight.", answer: "get on" },
      { full: "Don't get off before the last stop.", display: "Don't ___ before the last stop.", answer: "get off" },
      { full: "Dad keeps his car in the garage.", display: "Dad keeps his car in the ___.", answer: "garage" },
      { full: "We had a flat tire on the highway.", display: "We had a ___ on the highway.", answer: "flat tire" },
      { full: "One wheel was making a strange sound.", display: "One ___ was making a strange sound.", answer: "wheel" },
      { full: "The traffic today is worse than yesterday.", display: "The ___ today is worse than yesterday.", answer: "traffic" },
      { full: "Please walk on the sidewalk.", display: "Please walk on the ___.", answer: "sidewalk" },
      { full: "The highway was busier than usual.", display: "The ___ was busier than usual.", answer: "highway" },
      { full: "Every passenger must wear a seat belt.", display: "Every ___ must wear a seat belt.", answer: "passenger" }
    ],
    reorder: [
      { sentence: "The airplane landed ten minutes late.", chunks: ["The airplane", "landed", "ten minutes", "late."] },
      { sentence: "We took a taxi to the hospital.", chunks: ["We", "took", "a taxi", "to the hospital."] },
      { sentence: "The subway is faster than the bus.", chunks: ["The subway", "is", "faster than", "the bus."] },
      { sentence: "My father rides a motorcycle to work.", chunks: ["My father", "rides", "a motorcycle", "to work."] },
      { sentence: "The driver stopped at the corner.", chunks: ["The driver", "stopped", "at the corner."] },
      { sentence: "We stopped at the gas station first.", chunks: ["We", "stopped", "at the gas station", "first."] },
      { sentence: "Dad found a space in the parking lot.", chunks: ["Dad", "found", "a space", "in the parking lot."] },
      { sentence: "I waited for my cousin at the train station.", chunks: ["I", "waited for", "my cousin", "at the train station."] },
      { sentence: "We were stuck in a traffic jam.", chunks: ["We", "were stuck", "in a", "traffic jam."] },
      { sentence: "Please wait for the green traffic light.", chunks: ["Please", "wait for", "the green", "traffic light."] },
      { sentence: "That building is taller than our school.", chunks: ["That building", "is", "taller than", "our school."] },
      { sentence: "Turn left at the next corner.", chunks: ["Turn left", "at the", "next corner."] },
      { sentence: "The entrance is on the other side.", chunks: ["The entrance", "is", "on the", "other side."] },
      { sentence: "We will get on the bus at eight.", chunks: ["We", "will", "get on", "the bus", "at eight."] },
      { sentence: "Dad keeps his car in the garage.", chunks: ["Dad", "keeps", "his car", "in the garage."] },
      { sentence: "We had a flat tire on the highway.", chunks: ["We", "had", "a flat tire", "on the highway."] },
      { sentence: "The traffic today is worse than yesterday.", chunks: ["The traffic", "today", "is worse than", "yesterday."] },
      { sentence: "Please walk on the sidewalk.", chunks: ["Please", "walk", "on the", "sidewalk."] },
      { sentence: "Every passenger must wear a seat belt.", chunks: ["Every passenger", "must wear", "a seat belt."] },
      { sentence: "I have never taken the subway alone.", chunks: ["I", "have never", "taken", "the subway", "alone."] }
    ],
    reading: [
      {
        passage: "Every morning my mother takes the subway to work downtown. She says the subway is faster than a taxi because there is no traffic jam under the ground. Last Friday the trains were late, so she took a bus instead. She got off at the wrong stop and had to walk ten minutes. Now she leaves home earlier than before.",
        questions: [
          { q: "How does the mother usually go to work?", choices: ["By subway", "By taxi", "By bus", "By motorcycle"], answer: "By subway" },
          { q: "Why is the subway faster?", choices: ["There is no traffic jam", "It is cheaper", "It is newer", "It is quieter"], answer: "There is no traffic jam" },
          { q: "What happened last Friday?", choices: ["The trains were late", "The bus broke", "She lost her wallet", "It rained"], answer: "The trains were late" },
          { q: "What does she do now?", choices: ["Leaves home earlier", "Takes a taxi", "Walks to work", "Works at home"], answer: "Leaves home earlier" }
        ]
      },
      {
        passage: "My uncle is a taxi driver in the city. He knows every street and every traffic sign. He told me that driving downtown is harder than driving on the highway because there are more traffic lights. Once a passenger got in with a big bag and left it behind, and my uncle drove back to return it. He said honesty is more important than money.",
        questions: [
          { q: "What is the uncle's job?", choices: ["A taxi driver", "A police officer", "A clerk", "A salesman"], answer: "A taxi driver" },
          { q: "What is harder than driving on the highway?", choices: ["Driving downtown", "Parking a car", "Walking", "Riding a bicycle"], answer: "Driving downtown" },
          { q: "What did a passenger leave?", choices: ["A bag", "A wallet", "A coin", "A suitcase"], answer: "A bag" },
          { q: "What did the uncle say?", choices: ["Honesty is more important than money", "Money is important", "The city is small", "Traffic is easy"], answer: "Honesty is more important than money" }
        ]
      },
      {
        passage: "Last Sunday we drove to the mountains. On the way, Dad stopped at a gas station to fill the car. Half an hour later, we had a flat tire on the highway. Dad changed the wheel by himself, but it took longer than he expected. We arrived after dark, so we could not see the waterfall. I have never had such a long trip.",
        questions: [
          { q: "Where did Dad stop first?", choices: ["A gas station", "A parking lot", "A train station", "A garage"], answer: "A gas station" },
          { q: "What happened on the highway?", choices: ["A flat tire", "A traffic jam", "Heavy rain", "A wrong turn"], answer: "A flat tire" },
          { q: "Who changed the wheel?", choices: ["Dad", "A driver", "A passenger", "The writer"], answer: "Dad" },
          { q: "Why could they not see the waterfall?", choices: ["They arrived after dark", "It was closed", "It was raining", "They were tired"], answer: "They arrived after dark" }
        ]
      },
      {
        passage: "There is a new building near the train station. It is taller than every other building downtown. On the first floor there is a big parking lot, and the entrance is on the corner. My brother and I went there by bicycle and rode along the sidewalk. A guard told us that bicycles must use the road, not the sidewalk. We have learned a new rule today.",
        questions: [
          { q: "Where is the new building?", choices: ["Near the train station", "Near the airport", "In the park", "Near our school"], answer: "Near the train station" },
          { q: "How tall is it?", choices: ["Taller than every other building downtown", "Shorter than the school", "The same as the mall", "Very small"], answer: "Taller than every other building downtown" },
          { q: "How did they get there?", choices: ["By bicycle", "By taxi", "By subway", "On foot"], answer: "By bicycle" },
          { q: "What did the guard say?", choices: ["Bicycles must use the road", "Bicycles are not allowed", "The building is closed", "They must pay"], answer: "Bicycles must use the road" }
        ]
      },
      {
        passage: "My grandfather has lived in this city for fifty years. He says the traffic now is much worse than before. When he was young, there were fewer cars, and bicycle riding was everywhere. Today he still walks to the market instead of taking the mrt. He tells me that walking is healthier than sitting in a car. I get on the bus with him only when it rains.",
        questions: [
          { q: "How long has Grandpa lived in this city?", choices: ["Fifty years", "Fifteen years", "Five years", "Two years"], answer: "Fifty years" },
          { q: "How was the traffic before?", choices: ["Better than now", "Worse than now", "The same as now", "Very busy"], answer: "Better than now" },
          { q: "How does he go to the market?", choices: ["He walks", "By mrt", "By taxi", "By bicycle"], answer: "He walks" },
          { q: "When do they take the bus?", choices: ["When it rains", "Every day", "On Sunday", "Never"], answer: "When it rains" }
        ]
      }
    ]
  },
  "2026-08-5": {            // 第5週 新學期與課表 · 比較級/現在完成式
    listenBlank: [
      { full: "Our class has thirty students this year.", display: "Our ___ has thirty students this year.", answer: "class" },
      { full: "She was chosen as the new class leader.", display: "She was chosen as the new ___.", answer: "class leader" },
      { full: "My cousin still goes to elementary school.", display: "My cousin still goes to ___.", answer: "elementary school" },
      { full: "My sister will start senior high school.", display: "My sister will start ___.", answer: "senior high school" },
      { full: "My brother is in first grade.", display: "My brother is in ___.", answer: "first grade" },
      { full: "The children in kindergarten sing every morning.", display: "The children in ___ sing every morning.", answer: "kindergarten" },
      { full: "My schoolmate lives on the same street.", display: "My ___ lives on the same street.", answer: "schoolmate" },
      { full: "I think math is harder than English.", display: "I think ___ is harder than English.", answer: "math" },
      { full: "Please write the date on the calendar.", display: "Please write the date on the ___.", answer: "calendar" },
      { full: "We have swimming class every weekday.", display: "We have swimming class every ___.", answer: "weekday" },
      { full: "Ms. Lin will teach us this semester.", display: "Ms. Lin will ___ us this semester.", answer: "teach" },
      { full: "We made cards for teacher's day.", display: "We made cards for ___.", answer: "teacher's day" },
      { full: "The test took a quarter of an hour.", display: "The test took a ___ of an hour.", answer: "quarter" },
      { full: "This book is for my level.", display: "This book is for my ___.", answer: "level" },
      { full: "I am still a beginner at the piano.", display: "I am still a ___ at the piano.", answer: "beginner" },
      { full: "The beginning of the story was slow.", display: "The ___ of the story was slow.", answer: "beginning" },
      { full: "We have a daily meeting before class.", display: "We have a ___ meeting before class.", answer: "daily" },
      { full: "The meeting starts at eight.", display: "The ___ starts at eight.", answer: "meeting" },
      { full: "My sister loves pop music.", display: "My sister loves ___.", answer: "pop music" },
      { full: "He plays the trumpet in the school band.", display: "He plays the ___ in the school band.", answer: "trumpet" },
      { full: "My aunt is a famous artist.", display: "My aunt is a famous ___.", answer: "artist" },
      { full: "Her painting is bigger than mine.", display: "Her ___ is bigger than mine.", answer: "painting" },
      { full: "The campus is quieter during the holiday.", display: "The ___ is quieter during the holiday.", answer: "campus" },
      { full: "I signed up for a drawing course.", display: "I signed up for a drawing ___.", answer: "course" },
      { full: "This semester is shorter than the last one.", display: "This ___ is shorter than the last one.", answer: "semester" }
    ],
    reorder: [
      { sentence: "Our class has thirty students this year.", chunks: ["Our class", "has", "thirty students", "this year."] },
      { sentence: "She has become our new class leader.", chunks: ["She", "has become", "our new", "class leader."] },
      { sentence: "My cousin still goes to elementary school.", chunks: ["My cousin", "still goes", "to elementary school."] },
      { sentence: "My sister will start senior high school.", chunks: ["My sister", "will start", "senior high school."] },
      { sentence: "My brother is in first grade.", chunks: ["My brother", "is", "in first grade."] },
      { sentence: "The children in kindergarten sing every morning.", chunks: ["The children", "in kindergarten", "sing", "every morning."] },
      { sentence: "My schoolmate lives on the same street.", chunks: ["My schoolmate", "lives", "on the same street."] },
      { sentence: "Math is harder than English for me.", chunks: ["Math", "is", "harder than", "English for me."] },
      { sentence: "Please write the date on the calendar.", chunks: ["Please", "write", "the date", "on the calendar."] },
      { sentence: "We have swimming class every weekday.", chunks: ["We", "have", "swimming class", "every weekday."] },
      { sentence: "Ms. Lin will teach us this semester.", chunks: ["Ms. Lin", "will teach", "us", "this semester."] },
      { sentence: "We made cards for teacher's day.", chunks: ["We", "made cards", "for", "teacher's day."] },
      { sentence: "The test took a quarter of an hour.", chunks: ["The test", "took", "a quarter", "of an hour."] },
      { sentence: "I am still a beginner at the piano.", chunks: ["I", "am still", "a beginner", "at the piano."] },
      { sentence: "We have a daily meeting before class.", chunks: ["We", "have", "a daily meeting", "before class."] },
      { sentence: "He plays the trumpet in the band.", chunks: ["He", "plays", "the trumpet", "in the band."] },
      { sentence: "Her painting is bigger than mine.", chunks: ["Her painting", "is", "bigger than", "mine."] },
      { sentence: "The campus is quieter during the holiday.", chunks: ["The campus", "is", "quieter", "during the holiday."] },
      { sentence: "I have signed up for a drawing course.", chunks: ["I", "have signed up", "for a", "drawing course."] },
      { sentence: "This semester is shorter than the last one.", chunks: ["This semester", "is", "shorter than", "the last one."] }
    ],
    reading: [
      {
        passage: "The new semester started on Monday. Our class has thirty students, and five of them are new schoolmates. Ms. Lin will teach us math this year. She says math is easier than most students think, but we must practice daily. We also have a short meeting every weekday morning. I am a little nervous, but I am more excited than nervous.",
        questions: [
          { q: "When did the semester start?", choices: ["On Monday", "On Friday", "Last week", "Next month"], answer: "On Monday" },
          { q: "How many students are in the class?", choices: ["Thirty", "Five", "Thirteen", "Twenty"], answer: "Thirty" },
          { q: "Who will teach math?", choices: ["Ms. Lin", "Mr. Wang", "The class leader", "An artist"], answer: "Ms. Lin" },
          { q: "How does the writer feel?", choices: ["More excited than nervous", "Very sad", "Bored", "Angry"], answer: "More excited than nervous" }
        ]
      },
      {
        passage: "My little brother started kindergarten this year, and my sister is in second grade at the same elementary school. I am the oldest, so I walk them to the campus every morning. My brother cried on the first day, but now he likes it better than staying home. Next year my sister will move to a new level, and I will start senior high school.",
        questions: [
          { q: "Who started kindergarten?", choices: ["The little brother", "The sister", "The writer", "A schoolmate"], answer: "The little brother" },
          { q: "Which grade is the sister in?", choices: ["Second grade", "First grade", "Kindergarten", "Senior high school"], answer: "Second grade" },
          { q: "Who walks them to school?", choices: ["The writer", "Their mother", "Their father", "A teacher"], answer: "The writer" },
          { q: "What will the writer do next year?", choices: ["Start senior high school", "Stay home", "Change class", "Teach"], answer: "Start senior high school" }
        ]
      },
      {
        passage: "Our teacher put a big calendar on the wall. She marked teacher's day and the last day of the semester in red. Every period is forty minutes long, and we get a quarter of an hour to rest between classes. My favorite course is art, because our teacher is a real artist. Her painting of the campus hangs by the entrance.",
        questions: [
          { q: "What did the teacher put on the wall?", choices: ["A calendar", "A painting", "A sign", "A photo"], answer: "A calendar" },
          { q: "How long is each period?", choices: ["Forty minutes", "A quarter of an hour", "One hour", "Thirty minutes"], answer: "Forty minutes" },
          { q: "What is the writer's favorite course?", choices: ["Art", "Math", "Music", "English"], answer: "Art" },
          { q: "Where does the painting hang?", choices: ["By the entrance", "In the classroom", "At home", "In the office"], answer: "By the entrance" }
        ]
      },
      {
        passage: "I joined the school band at the beginning of this semester. I chose the trumpet because it is louder than the piano. I am still a beginner, so my sound is not very good. Our teacher says practice is more important than talent. We play pop music at the school meeting every month. My parents have come to watch us twice.",
        questions: [
          { q: "What did the writer join?", choices: ["The school band", "The art class", "A meeting", "A course"], answer: "The school band" },
          { q: "Why did the writer choose the trumpet?", choices: ["It is louder than the piano", "It is easier", "It is smaller", "It is cheaper"], answer: "It is louder than the piano" },
          { q: "What does the teacher say?", choices: ["Practice is more important than talent", "Talent matters most", "Music is hard", "Play every day"], answer: "Practice is more important than talent" },
          { q: "How often do they play at the meeting?", choices: ["Every month", "Every week", "Every day", "Twice a year"], answer: "Every month" }
        ]
      },
      {
        passage: "Our class chose a new class leader today. Three students wanted the job, so we had a short meeting and voted. The winner was my schoolmate Anna, who is quieter than the other two but works harder. She said her first plan is to make a daily cleaning list. Our teacher told us that a good leader listens more than she speaks.",
        questions: [
          { q: "What did the class do today?", choices: ["Chose a new class leader", "Had a test", "Went outside", "Changed teachers"], answer: "Chose a new class leader" },
          { q: "How many students wanted the job?", choices: ["Three", "Two", "Five", "Thirty"], answer: "Three" },
          { q: "What is Anna like?", choices: ["Quieter but works harder", "The loudest", "The tallest", "The newest"], answer: "Quieter but works harder" },
          { q: "What did the teacher say?", choices: ["A good leader listens more than she speaks", "A leader must be loud", "A leader must be smart", "Leaders work alone"], answer: "A good leader listens more than she speaks" }
        ]
      }
    ]
  },
  "2026-09-3": {            // 第3週 中秋與家人 · 情態動詞/連接詞
    listenBlank: [
      { full: "We eat moon cakes at the mid-autumn festival.", display: "We eat moon cakes at the ___.", answer: "mid-autumn festival" },
      { full: "My grandmother made a moon cake for me.", display: "My grandmother made a ___ for me.", answer: "moon cake" },
      { full: "The lantern festival comes after Chinese New Year.", display: "The ___ comes after Chinese New Year.", answer: "lantern festival" },
      { full: "We watch boat races at the dragon-boat festival.", display: "We watch boat races at the ___.", answer: "dragon-boat festival" },
      { full: "My family name is easy to spell.", display: "My ___ is easy to spell.", answer: "family name" },
      { full: "Each parent must sign the school form.", display: "Each ___ must sign the school form.", answer: "parent" },
      { full: "Grandma hugged her granddaughter at the door.", display: "Grandma hugged her ___ at the door.", answer: "granddaughter" },
      { full: "Her grandson helped her carry the bags.", display: "Her ___ helped her carry the bags.", answer: "grandson" },
      { full: "My aunt is a housewife and she is always busy.", display: "My aunt is a ___ and she is always busy.", answer: "housewife" },
      { full: "I must finish my housework before supper.", display: "I must finish my ___ before supper.", answer: "housework" },
      { full: "We gave Mom flowers on mother's day.", display: "We gave Mom flowers on ___.", answer: "mother's day" },
      { full: "Their daughter can play the piano well.", display: "Their ___ can play the piano well.", answer: "daughter" },
      { full: "Her husband cooks dinner every Friday.", display: "Her ___ cooks dinner every Friday.", answer: "husband" },
      { full: "His wife works at the shop near our school.", display: "His ___ works at the shop near our school.", answer: "wife" },
      { full: "Every visitor should sign in at the gate.", display: "Every ___ should sign in at the gate.", answer: "visitor" },
      { full: "We had one guest for dinner last night.", display: "We had one ___ for dinner last night.", answer: "guest" },
      { full: "The party will start after the moon rises.", display: "The ___ will start after the moon rises.", answer: "party" },
      { full: "We can have supper on the balcony tonight.", display: "We can have ___ on the balcony tonight.", answer: "supper" },
      { full: "I wrapped a present for my cousin.", display: "I wrapped a ___ for my cousin.", answer: "present" },
      { full: "They walked to the temple and lit a candle.", display: "They walked to the ___ and lit a candle.", answer: "temple" },
      { full: "Dad started the barbecue because the sky was clear.", display: "Dad started the ___ because the sky was clear.", answer: "barbecue" },
      { full: "My niece painted a paper lantern.", display: "My niece painted a paper ___.", answer: "lantern" },
      { full: "My cousin felt homesick but he called home.", display: "My cousin felt ___ but he called home.", answer: "homesick" },
      { full: "My nephew can carry the heavy box.", display: "My ___ can carry the heavy box.", answer: "nephew" },
      { full: "Her niece brought a small cake to school.", display: "Her ___ brought a small cake to school.", answer: "niece" },
    ],
    reorder: [
      { sentence: "My mom will bake moon cakes tonight.", chunks: ["My mom","will bake","moon cakes","tonight."] },
      { sentence: "The whole family sat down for supper.", chunks: ["The whole family","sat down","for supper."] },
      { sentence: "We had twelve people altogether.", chunks: ["We","had","twelve people","altogether."] },
      { sentence: "This meal is bigger than last year's.", chunks: ["This meal","is bigger than","last year's."] },
      { sentence: "The old couple walked to the temple.", chunks: ["The old couple","walked","to the temple."] },
      { sentence: "The baby called her mommy loudly.", chunks: ["The baby","called","her mommy","loudly."] },
      { sentence: "My niece painted a paper lantern.", chunks: ["My niece","painted","a paper lantern."] },
      { sentence: "We can have a barbecue on the roof.", chunks: ["We","can have","a barbecue","on the roof."] },
      { sentence: "Dad lit the fire because the sky was clear.", chunks: ["Dad","lit the fire","because","the sky was clear."] },
      { sentence: "My cousin felt homesick but he smiled.", chunks: ["My cousin","felt homesick","but","he smiled."] },
      { sentence: "Every visitor should take off their shoes.", chunks: ["Every visitor","should take off","their shoes."] },
      { sentence: "Grandma gave her grandson a red present.", chunks: ["Grandma","gave","her grandson","a red present."] },
      { sentence: "Each parent must sign the form.", chunks: ["Each parent","must sign","the form."] },
      { sentence: "We watch boat races at the dragon-boat festival.", chunks: ["We","watch","boat races","at the dragon-boat festival."] },
      { sentence: "The lantern festival comes after Chinese New Year.", chunks: ["The lantern festival","comes","after","Chinese New Year."] },
      { sentence: "My aunt does the housework before work.", chunks: ["My aunt","does","the housework","before work."] },
      { sentence: "Her husband cooked the whole meal.", chunks: ["Her husband","cooked","the whole meal."] },
      { sentence: "We will visit my uncle on Sunday.", chunks: ["We","will visit","my uncle","on Sunday."] },
      { sentence: "The guest brought a moon cake.", chunks: ["The guest","brought","a moon cake."] },
      { sentence: "My family name is easy to spell.", chunks: ["My family name","is easy","to spell."] },
    ],
    reading: [
      {
        passage: "Every year my family gets together for the mid-autumn festival. My mom starts cooking early because we always have many guests. This year twelve people came altogether. After supper we carried our chairs up to the roof and watched the moon. My little niece said the moon looked like a huge moon cake, and everyone laughed.",
        questions: [
          { q: "Which festival is the family celebrating?", choices: ["The mid-autumn festival","The lantern festival","The dragon-boat festival","Mother's day"], answer: "The mid-autumn festival" },
          { q: "Why does the mom start cooking early?", choices: ["Because many guests come","Because she works late","Because the stove is slow","Because she is hungry"], answer: "Because many guests come" },
          { q: "How many people came this year?", choices: ["Twelve","Two","Twenty","Five"], answer: "Twelve" },
          { q: "What did the niece say the moon looked like?", choices: ["A huge moon cake","A lantern","A white plate","A balloon"], answer: "A huge moon cake" },
        ]
      },
      {
        passage: "My grandmother has been a housewife for forty years. She says housework is never finished, but she still sings while she works. Last Saturday my brother and I helped her clean the kitchen before the party. She gave each of us a small present and told us that a home is not a building, it is the people inside.",
        questions: [
          { q: "How long has the grandmother been a housewife?", choices: ["Forty years","Four years","Fourteen years","Ten years"], answer: "Forty years" },
          { q: "What does she do while she works?", choices: ["She sings","She listens to the radio","She talks on the phone","She watches TV"], answer: "She sings" },
          { q: "When did the children help her?", choices: ["Last Saturday","Last Sunday","This morning","Last night"], answer: "Last Saturday" },
          { q: "What did she tell them about a home?", choices: ["It is the people inside","It must be big","It must be clean","It needs a garden"], answer: "It is the people inside" },
        ]
      },
      {
        passage: "On the night of the lantern festival my father takes us to the temple near the river. Hundreds of red lanterns hang over the street, and the whole road turns warm and bright. My nephew is only four, so my father carries him on his shoulders. Last year my cousin felt homesick because he studies far from home, but when he saw the lanterns he said he felt better.",
        questions: [
          { q: "Where does the father take them?", choices: ["The temple near the river","The school","The park","The train station"], answer: "The temple near the river" },
          { q: "What colour are the lanterns?", choices: ["Red","Blue","White","Green"], answer: "Red" },
          { q: "Why does the father carry the nephew?", choices: ["The nephew is only four","The nephew is tired","The nephew is sick","The nephew cannot walk"], answer: "The nephew is only four" },
          { q: "How did the cousin feel after he saw the lanterns?", choices: ["Better","Angry","Bored","Sleepy"], answer: "Better" },
        ]
      },
      {
        passage: "In Taiwan many families have a barbecue at the mid-autumn festival. My uncle says nobody knows exactly why we started, but now every street smells of grilled food that night. This year my aunt's family joined us, so we needed two grills. My cousin cannot eat meat, so my mother made her a plate of corn and mushrooms. We ate until the moon was high.",
        questions: [
          { q: "What do many families in Taiwan do at the mid-autumn festival?", choices: ["Have a barbecue","Fly kites","Row boats","Plant trees"], answer: "Have a barbecue" },
          { q: "Why did they need two grills?", choices: ["The aunt's family joined them","The first grill broke","They cooked twice","The food was wet"], answer: "The aunt's family joined them" },
          { q: "What did the mother make for the cousin?", choices: ["Corn and mushrooms","Fish and rice","Hot soup","Moon cakes"], answer: "Corn and mushrooms" },
          { q: "When did they stop eating?", choices: ["When the moon was high","At six o'clock","When it rained","Before supper"], answer: "When the moon was high" },
        ]
      },
      {
        passage: "My brother and I play a farm game together after our housework is done. In the game there is an autumn festival where everyone in the village brings food and watches the lights on the water. Last night a visitor came to our farm and gave us a present because we had helped him in the spring. My brother said the game feels like our own mid-autumn festival, only quieter.",
        questions: [
          { q: "When do the children play the game?", choices: ["After their housework","Before breakfast","At school","On the bus"], answer: "After their housework" },
          { q: "What happens at the festival in the game?", choices: ["Everyone brings food and watches the lights","Everyone races boats","Everyone plants seeds","Everyone sings songs"], answer: "Everyone brings food and watches the lights" },
          { q: "Why did the visitor give them a present?", choices: ["They had helped him in the spring","They paid him","They won a race","It was his birthday"], answer: "They had helped him in the spring" },
          { q: "What did the brother say about the game?", choices: ["It feels like their own mid-autumn festival","It is too hard","It is too short","It is boring"], answer: "It feels like their own mid-autumn festival" },
        ]
      },
    ]
  },
  "2026-09-4": {            // 第4週 天氣與季節 · 情態動詞/連接詞
    listenBlank: [
      { full: "My raincoat keeps me dry in the rain.", display: "My ___ keeps me dry in the rain.", answer: "raincoat", exclude: ["sweater","scarf","gloves"] },
      { full: "It's only a light shower, so we don't need an umbrella.", display: "It's only a light ___, so we don't need an umbrella.", answer: "shower", exclude: ["storm","stormy"] },
      { full: "The children built a snowman with a carrot nose.", display: "The children built a ___ with a carrot nose.", answer: "snowman" },
      { full: "On snowy days, we can build a snowman.", display: "On ___ days, we can build a snowman.", answer: "snowy", exclude: ["foggy","stormy","freezing","fog"] },
      { full: "We heard loud thunder after the lightning.", display: "We heard loud ___ after the lightning.", answer: "thunder" },
      { full: "The temperature today is thirty-five degrees.", display: "The ___ today is thirty-five degrees.", answer: "temperature" },
      { full: "The fog was so thick that the plane could not land.", display: "The ___ was so thick that the plane could not land.", answer: "fog", exclude: ["shower","storm","typhoon"] },
      { full: "Water turns to ice when it is freezing.", display: "Water turns to ice when it is ___.", answer: "freezing", exclude: ["snowy","stormy","foggy"] },
      { full: "The sun will shine again after the rain.", display: "The sun will ___ again after the rain.", answer: "shine" },
      { full: "This wool sweater keeps my body warm.", display: "This wool ___ keeps my body warm.", answer: "sweater", exclude: ["raincoat","scarf","gloves"] },
      { full: "Wrap this scarf around your neck.", display: "Wrap this ___ around your neck.", answer: "scarf", exclude: ["sweater","raincoat"] },
      { full: "I wear gloves to keep my fingers warm.", display: "I wear ___ to keep my fingers warm.", answer: "gloves", exclude: ["sweater","scarf","raincoat"] },
      { full: "Keelung is in the north of Taiwan.", display: "Keelung is in the ___ of Taiwan.", answer: "north" },
      { full: "Kenting is in the south of Taiwan.", display: "Kenting is in the ___ of Taiwan.", answer: "south" },
      { full: "The sun rises in the east.", display: "The sun rises in the ___.", answer: "east" },
      { full: "The sun sets in the west.", display: "The sun sets in the ___.", answer: "west" },
      { full: "The earth moves around the sun.", display: "The ___ moves around the sun.", answer: "earth" },
      { full: "We had a day off from school because of a typhoon.", display: "We had a day off from school because of a ___.", answer: "typhoon", exclude: ["storm"] },
      { full: "A rainbow is a curve of seven colors in the sky.", display: "A ___ is a curve of seven colors in the sky.", answer: "rainbow", exclude: ["raincoat","sweater","scarf","snowman"] },
      { full: "A flash of lightning lit up the sky.", display: "A flash of ___ lit up the sky.", answer: "lightning" },
      { full: "When the air is hot and wet, we say it is humid.", display: "When the air is hot and wet, we say it is ___.", answer: "humid", exclude: ["stormy","foggy"] },
      { full: "In winter, northern Taiwan is colder than southern Taiwan.", display: "In winter, ___ Taiwan is colder than southern Taiwan.", answer: "northern", exclude: ["north","south","east","west","eastern","western"] },
      { full: "Pingtung is in southern Taiwan.", display: "Pingtung is in ___ Taiwan.", answer: "southern", exclude: ["south","west","western"] },
      { full: "Hualien is on the eastern side of Taiwan.", display: "Hualien is on the ___ side of Taiwan.", answer: "eastern", exclude: ["east"] },
      { full: "Taichung is on the western side of Taiwan.", display: "Taichung is on the ___ side of Taiwan.", answer: "western", exclude: ["west"] },
    ],
    reorder: [
      { sentence: "You should wear a raincoat today.", chunks: ["You","should wear","a raincoat","today."] },
      { sentence: "It will be stormy tomorrow afternoon.", chunks: ["It","will be","stormy","tomorrow afternoon."] },
      { sentence: "We can't go out because of the typhoon.", chunks: ["We","can't go out","because of","the typhoon."] },
      { sentence: "The sun rises in the east.", chunks: ["The sun","rises","in the east."] },
      { sentence: "The sun sets in the west.", chunks: ["The sun","sets","in the west."] },
      { sentence: "Put on your gloves and your scarf.", chunks: ["Put on","your gloves","and","your scarf."] },
      { sentence: "The temperature will drop tonight.", chunks: ["The temperature","will drop","tonight."] },
      { sentence: "It was foggy, so the bus was late.", chunks: ["It was foggy,","so","the bus","was late."] },
      { sentence: "I saw lightning, but I didn't hear thunder.", chunks: ["I saw lightning,","but","I didn't hear","thunder."] },
      { sentence: "We built a snowman in the snowy park.", chunks: ["We","built","a snowman","in the snowy park."] },
      { sentence: "A rainbow came out after the shower.", chunks: ["A rainbow","came out","after","the shower."] },
      { sentence: "The earth goes around the sun.", chunks: ["The earth","goes around","the sun."] },
      { sentence: "Astronauts live in outer space for months.", chunks: ["Astronauts","live in outer space","for months."] },
      { sentence: "It is humid in southern Taiwan.", chunks: ["It is","humid","in southern Taiwan."] },
      { sentence: "Winter is cold in northern Taiwan.", chunks: ["Winter","is cold","in northern Taiwan."] },
      { sentence: "Hualien is in eastern Taiwan.", chunks: ["Hualien","is","in eastern Taiwan."] },
      { sentence: "Most people live in western Taiwan.", chunks: ["Most people","live","in western Taiwan."] },
      { sentence: "My sweater is too warm for today.", chunks: ["My sweater","is","too warm","for today."] },
      { sentence: "It is freezing, so you must stay inside.", chunks: ["It is freezing,","so","you must","stay inside."] },
      { sentence: "The sun will shine after the storm.", chunks: ["The sun","will shine","after","the storm."] },
    ],
    reading: [
      {
        passage: "Last week a strong typhoon came to Taiwan. There was no school, so my brother and I stayed home. The wind was loud, and we saw lightning and heard thunder all night. Mom said we must not go outside. The next morning the storm was gone, and we saw a big rainbow over the river.",
        questions: [
          { q: "Why was there no school?", choices: ["A strong typhoon came","It was Sunday","The teacher was sick","It snowed"], answer: "A strong typhoon came" },
          { q: "What did they see and hear at night?", choices: ["Lightning and thunder","Fireworks","A rainbow","Snow"], answer: "Lightning and thunder" },
          { q: "What did Mom say?", choices: ["They must not go outside","They should play outside","They can go to the river","They will go to school"], answer: "They must not go outside" },
          { q: "What did they see the next morning?", choices: ["A big rainbow over the river","A snowman","Thick fog","Another typhoon"], answer: "A big rainbow over the river" },
        ]
      },
      {
        passage: "Our class went hiking with a map and a compass. The teacher asked, \"Where does the sun rise?\" Ben said, \"In the east!\" In the afternoon the sun moved to the west. We walked north to the lake and then walked south back to the bus. It was hot and humid, so everyone drank a lot of water.",
        questions: [
          { q: "Where does the sun rise?", choices: ["In the east","In the west","In the north","In the south"], answer: "In the east" },
          { q: "Where was the sun in the afternoon?", choices: ["In the west","In the east","In the north","Under the lake"], answer: "In the west" },
          { q: "Which way did they walk to the lake?", choices: ["North","South","East","West"], answer: "North" },
          { q: "Why did everyone drink a lot of water?", choices: ["It was hot and humid","It was freezing","It was snowy","They were sick"], answer: "It was hot and humid" },
        ]
      },
      {
        passage: "In winter it can be freezing on Hehuan Mountain in central Taiwan. Last year we saw snow there for the first time! I wore my sweater, my scarf and my gloves, but my ears were still cold. My sister and I built a small snowman. The temperature was below zero, so Dad made hot chocolate for everyone.",
        questions: [
          { q: "Where did they see snow?", choices: ["On Hehuan Mountain","In Taipei","In Kenting","At the beach"], answer: "On Hehuan Mountain" },
          { q: "What did the writer wear?", choices: ["A sweater, a scarf and gloves","A raincoat","A T-shirt","Shorts"], answer: "A sweater, a scarf and gloves" },
          { q: "What did the children build?", choices: ["A small snowman","A house","A rainbow","A boat"], answer: "A small snowman" },
          { q: "Why did Dad make hot chocolate?", choices: ["Because it was very cold","Because it was a birthday","Because they were hungry","Because it rained"], answer: "Because it was very cold" },
        ]
      },
      {
        passage: "My cousin wants to be an astronaut. He says the earth looks blue from outer space. In space there is no rain, no fog and no rainbow, because there is no air. He showed me a photo taken from space. The storm in it looked like a big white circle. \"One day I will see the earth from space with my own eyes,\" he said.",
        questions: [
          { q: "What does the cousin want to be?", choices: ["An astronaut","A pilot","A teacher","A farmer"], answer: "An astronaut" },
          { q: "What color does the earth look from outer space?", choices: ["Blue","Red","Yellow","Black"], answer: "Blue" },
          { q: "Why is there no rain in space?", choices: ["There is no air","It is too hot","It is always night","The sun is too far"], answer: "There is no air" },
          { q: "What did the storm look like from space?", choices: ["A big white circle","A rainbow","A snowman","A black line"], answer: "A big white circle" },
        ]
      },
      {
        passage: "In our farm game, every season has different weather. In spring there are many rainy days, so we don't need to water the crops. In summer there are storms with thunder and lightning. In winter it is snowy, and almost nothing grows on the farm. My brother likes stormy days because lightning sometimes hits a tree! I like foggy mornings, because the farm looks quiet and soft.",
        questions: [
          { q: "Why don't they need to water the crops in spring?", choices: ["There are many rainy days","The crops are dead","It is freezing","They have no seeds"], answer: "There are many rainy days" },
          { q: "What comes with the summer storms?", choices: ["Thunder and lightning","Snow","Fog","A rainbow"], answer: "Thunder and lightning" },
          { q: "What happens on the farm in winter?", choices: ["Almost nothing grows","Crops grow faster","It is humid","It is sunny every day"], answer: "Almost nothing grows" },
          { q: "Why does the writer like foggy mornings?", choices: ["The farm looks quiet and soft","It is warm","There is no work","The crops grow"], answer: "The farm looks quiet and soft" },
        ]
      },
    ]
  },
  "2026-10-1": {            // 第1週 圖書館與閱讀 · 動名詞/不定詞
    listenBlank: [
      { full: "Please put the books back on a shelf in the bookcase.", display: "Please put the books back on a shelf in the ___.", answer: "bookcase", exclude: ["printer","typewriter"] },
      { full: "A dictionary tells you what a word means.", display: "A ___ tells you what a word means.", answer: "dictionary", exclude: ["textbook","workbook","vocabulary"] },
      { full: "This magazine comes out every month.", display: "This ___ comes out every month.", answer: "magazine", exclude: ["comic","article","review"] },
      { full: "Grandpa told us a funny story before bed.", display: "Grandpa told us a funny ___ before bed.", answer: "story", exclude: ["poem","comic","article","title","history"] },
      { full: "Open your English textbook to page twenty.", display: "Open your English ___ to page twenty.", answer: "textbook", exclude: ["workbook","dictionary","magazine","comic","album","story","reading test","review","article","poem","letter","history"] },
      { full: "My workbook has exercises for every lesson.", display: "My ___ has exercises for every lesson.", answer: "workbook", exclude: ["textbook","reading test","magazine","comic","dictionary","review"] },
      { full: "We had a reading test, so we read a story and answered questions.", display: "We had a ___, so we read a story and answered questions.", answer: "reading test", exclude: ["review","note","letter","sheet","poem","comic","chapter","magazine","textbook","workbook"] },
      { full: "Can you print this page for me?", display: "Can you ___ this page for me?", answer: "print", exclude: ["review","e-mail","email","note","title"] },
      { full: "The printer is out of paper.", display: "The ___ is out of paper.", answer: "printer", exclude: ["typewriter"] },
      { full: "Please give me a sheet of paper.", display: "Please give me a ___ of paper.", answer: "sheet", exclude: ["leaf"] },
      { full: "My pen is out of ink.", display: "My pen is out of ___.", answer: "ink" },
      { full: "Write the address on the front of the envelope.", display: "Write the address on the front of the ___.", answer: "envelope", exclude: ["letter","note","magazine","comic","album"] },
      { full: "I sent my teacher an e-mail last night.", display: "I sent my teacher an ___ last night.", answer: "e-mail", exclude: ["email","envelope","article","album"] },
      { full: "Let's review the new words before the test.", display: "Let's ___ the new words before the test.", answer: "review", exclude: ["print","note","e-mail","email"] },
      { full: "We learn about old kings in history class.", display: "We learn about old kings in ___ class.", answer: "history", exclude: ["vocabulary","story"] },
      { full: "Please read the poem aloud so everyone can hear.", display: "Please read the poem ___ so everyone can hear.", answer: "aloud", exclude: ["title","review"] },
      { full: "We keep our family photos in a photo album.", display: "We keep our family photos in a photo ___.", answer: "album", exclude: ["magazine","comic","bookcase","envelope","dictionary","textbook","workbook"] },
      { full: "I finished the first chapter of the book.", display: "I finished the first ___ of the book.", answer: "chapter", exclude: ["story","poem","article","comic","letter","note","reading test","review"] },
      { full: "A comic tells a story with pictures and speech bubbles.", display: "A ___ tells a story with pictures and speech bubbles.", answer: "comic", exclude: ["magazine","story","album","poem","article"] },
      { full: "Grandma wrote me a long letter by hand.", display: "Grandma wrote me a long ___ by hand.", answer: "letter", exclude: ["note","poem","story","article","review","chapter","comic","history","reading test"] },
      { full: "Before computers, people used a typewriter to write.", display: "Before computers, people used a ___ to write.", answer: "typewriter", exclude: ["printer","marker"] },
      { full: "The title of the book is on the cover.", display: "The ___ of the book is on the cover.", answer: "title", exclude: ["review","note","poem","comic","story"] },
      { full: "Reading helps you learn new vocabulary.", display: "Reading helps you learn new ___.", answer: "vocabulary", exclude: ["history"] },
      { full: "A poem often has lines that rhyme.", display: "A ___ often has lines that rhyme.", answer: "poem", exclude: ["story","letter","article","comic","review","chapter"] },
      { full: "Take the cap off the marker before you write.", display: "Take the cap off the ___ before you write.", answer: "marker", exclude: ["printer","ink","typewriter"] },
    ],
    reorder: [
      { sentence: "I like reading comic books.", chunks: ["I","like reading","comic books."] },
      { sentence: "She wants to borrow a magazine.", chunks: ["She","wants to borrow","a magazine."] },
      { sentence: "We need to print this article.", chunks: ["We","need to print","this article."] },
      { sentence: "Reading aloud helps me remember.", chunks: ["Reading aloud","helps me","remember."] },
      { sentence: "Please put the dictionary on the bookcase.", chunks: ["Please put","the dictionary","on the bookcase."] },
      { sentence: "He forgot to bring his workbook.", chunks: ["He","forgot to bring","his workbook."] },
      { sentence: "I enjoy writing poems.", chunks: ["I","enjoy writing","poems."] },
      { sentence: "The printer needs more ink.", chunks: ["The printer","needs","more ink."] },
      { sentence: "Don't forget to write the title.", chunks: ["Don't forget","to write","the title."] },
      { sentence: "Let's review chapter three tonight.", chunks: ["Let's review","chapter three","tonight."] },
      { sentence: "My sister likes making photo albums.", chunks: ["My sister","likes making","photo albums."] },
      { sentence: "I sent an e-mail to my friend.", chunks: ["I","sent an e-mail","to my friend."] },
      { sentence: "Put the letter in the envelope.", chunks: ["Put","the letter","in the envelope."] },
      { sentence: "Learning new vocabulary is fun.", chunks: ["Learning","new vocabulary","is fun."] },
      { sentence: "We have a reading test on Friday.", chunks: ["We have","a reading test","on Friday."] },
      { sentence: "My grandpa still uses a typewriter.", chunks: ["My grandpa","still uses","a typewriter."] },
      { sentence: "Can I have a sheet of paper?", chunks: ["Can I have","a sheet","of paper?"] },
      { sentence: "I like learning about history.", chunks: ["I","like learning","about history."] },
      { sentence: "Open your textbook to page ten.", chunks: ["Open","your textbook","to page ten."] },
      { sentence: "Write the answer with a marker.", chunks: ["Write","the answer","with a marker."] },
    ],
    reading: [
      {
        passage: "Every Saturday I go to the library with my brother. He likes reading comics, but I enjoy reading stories about history. Last week I found a big dictionary on the top shelf of the bookcase. The librarian asked us to speak quietly, so we did not read aloud. Before we left, I borrowed two magazines.",
        questions: [
          { q: "What does the brother like reading?", choices: ["Comics","Poems","Dictionaries","Letters"], answer: "Comics" },
          { q: "Where was the big dictionary?", choices: ["On the top shelf of the bookcase","On the floor","In a box","Next to the printer"], answer: "On the top shelf of the bookcase" },
          { q: "Why didn't they read aloud?", choices: ["They had to speak quietly","They were tired","The books were boring","They forgot how"], answer: "They had to speak quietly" },
          { q: "What did the writer borrow?", choices: ["Two magazines","Three comics","A dictionary","A typewriter"], answer: "Two magazines" },
        ]
      },
      {
        passage: "Grandma doesn't use e-mail, so she writes letters. Last week an envelope came with my name on it. Inside there was a letter and a red leaf from her garden. At the end she wrote a short poem about autumn. I want to write back, so I need to buy some stamps.",
        questions: [
          { q: "Why does Grandma write letters?", choices: ["She doesn't use e-mail","She likes stamps","Her phone is broken","She has a printer"], answer: "She doesn't use e-mail" },
          { q: "What was inside the envelope?", choices: ["A letter and a red leaf","Some money","A photo album","A comic book"], answer: "A letter and a red leaf" },
          { q: "What did Grandma write at the end?", choices: ["A short poem","A long story","A reading test","A list of words"], answer: "A short poem" },
          { q: "What does the writer need to buy?", choices: ["Some stamps","A typewriter","Some ink","A magazine"], answer: "Some stamps" },
        ]
      },
      {
        passage: "My history report was due today. Last night I wanted to print it, but the printer was out of ink. Dad tried to fix it, but it still didn't work. In the end, I copied my report by hand on three sheets of paper. My teacher said the title was very good.",
        questions: [
          { q: "What did the writer want to print?", choices: ["A history report","A comic","A photo","A poem"], answer: "A history report" },
          { q: "What was wrong with the printer?", choices: ["It was out of ink","It had no paper","It was too old","It was lost"], answer: "It was out of ink" },
          { q: "What did the writer do in the end?", choices: ["Copied the report by hand","Bought a new printer","Wrote a poem","Used a typewriter"], answer: "Copied the report by hand" },
          { q: "What did the teacher like?", choices: ["The title","The pictures","The colors","The envelope"], answer: "The title" },
        ]
      },
      {
        passage: "In Grandpa's room there is an old typewriter. He used it to write letters when he was young. Yesterday he showed me a photo album from 1975. In one photo, he was sitting at the typewriter and smiling. \"Typing was slow, but I loved it,\" he said.",
        questions: [
          { q: "What is in Grandpa's room?", choices: ["An old typewriter","A new printer","A comic book","A big dictionary"], answer: "An old typewriter" },
          { q: "What did Grandpa use it for?", choices: ["To write letters","To print photos","To play games","To read stories"], answer: "To write letters" },
          { q: "What did he show the writer?", choices: ["A photo album","A magazine","A textbook","A workbook"], answer: "A photo album" },
          { q: "What did Grandpa say about typing?", choices: ["It was slow, but he loved it","It was fast and easy","It was boring","It was too hard"], answer: "It was slow, but he loved it" },
        ]
      },
      {
        passage: "In our farm game, the library and the museum are in the same building. When we find old books on the farm, we give them to the library and read them later. Each book has a title and a short story inside. My brother likes collecting them, and I like reading them aloud to him. We want to find all the books before winter.",
        questions: [
          { q: "What is in the same building as the library?", choices: ["The museum","A shop","A school","The farm"], answer: "The museum" },
          { q: "What does each book have?", choices: ["A title and a short story","A map","A photo album","Nothing inside"], answer: "A title and a short story" },
          { q: "What does the brother like doing?", choices: ["Collecting the books","Writing poems","Printing pages","Selling books"], answer: "Collecting the books" },
          { q: "What do they want to do before winter?", choices: ["Find all the books","Build a bookcase","Buy a printer","Write a letter"], answer: "Find all the books" },
        ]
      },
    ]
  },
  "2026-10-2": {            // 第2週 朋友與情緒 · 動名詞/不定詞
    listenBlank: [
      { full: "Don't be afraid. The dog is very friendly.", display: "Don't be ___. The dog is very friendly.", answer: "afraid", exclude: ["nervous","rude","impolite","unfriendly","angry","careless","crazy","sorry","unhappy","alone","bored"] },
      { full: "Leo got angry when he saw the broken chair.", display: "Leo got ___ when he saw the broken chair.", answer: "angry", exclude: ["crazy","excited","unhappy","nervous","rude","afraid","bored","calm","impolite","unfriendly"] },
      { full: "I don't like eating alone. Let's have lunch together.", display: "I don't like eating ___. Let's have lunch together.", answer: "alone", exclude: ["afraid","angry","bored","excited","nervous","unhappy"] },
      { full: "I have a feeling that it will rain today.", display: "I have a ___ that it will rain today.", answer: "feeling", exclude: ["fear","joke"] },
      { full: "My two cats always fight over the same toy.", display: "My two cats always ___ over the same toy.", answer: "fight", exclude: ["argue","shout","laugh","smile"] },
      { full: "Please smile for the photo!", display: "Please ___ for the photo!", answer: "smile", exclude: ["laugh","shout","fight","argue"] },
      { full: "I'm sorry I broke your cup.", display: "I'm ___ I broke your cup.", answer: "sorry", exclude: ["unhappy","glad","afraid","angry","nervous","excited","calm","careless"] },
      { full: "He was unhappy because he lost his favorite cap.", display: "He was ___ because he lost his favorite cap.", answer: "unhappy", exclude: ["angry","sorry","crazy","nervous","afraid","bored","calm","careless","excited","glad","unfriendly","rude","impolite"] },
      { full: "The new boy looked unfriendly, but he was just shy.", display: "The new boy looked ___, but he was just shy.", answer: "unfriendly", exclude: ["rude","impolite","angry","unhappy","nervous","bored","calm","afraid","careless","crazy","lovely","boring","sorry"] },
      { full: "Grandma takes good care of her garden.", display: "Grandma takes good ___ of her garden.", answer: "care" },
      { full: "I made a careless mistake on the math test.", display: "I made a ___ mistake on the math test.", answer: "careless", exclude: ["crazy","rude","boring","nervous","sorry"] },
      { full: "Please don't shout. The baby is sleeping.", display: "Please don't ___. The baby is sleeping.", answer: "shout", exclude: ["laugh","argue","fight","joke"] },
      { full: "She sings in a sweet voice.", display: "She sings in a sweet ___.", answer: "voice" },
      { full: "I'm glad you came to my party!", display: "I'm ___ you came to my party!", answer: "glad", exclude: ["excited","sorry","afraid","angry","unhappy","nervous","calm"] },
      { full: "Take a deep breath and stay calm.", display: "Take a deep breath and stay ___.", answer: "calm", exclude: ["alone","angry","excited","glad"] },
      { full: "I always feel nervous before a big test.", display: "I always feel ___ before a big test.", answer: "nervous", exclude: ["afraid","excited","unhappy","calm","bored","angry","glad","sorry","crazy","alone"] },
      { full: "What a lovely day for a picnic!", display: "What a ___ day for a picnic!", answer: "lovely", exclude: ["boring","crazy","calm","sorry"] },
      { full: "It is rude to talk with your mouth full.", display: "It is ___ to talk with your mouth full.", answer: "rude", exclude: ["impolite","unfriendly","crazy","boring","careless"] },
      { full: "Ben told a funny joke, and everyone laughed.", display: "Ben told a funny ___, and everyone laughed.", answer: "joke" },
      { full: "Let's welcome the new student with a big smile.", display: "Let's ___ the new student with a big smile.", answer: "welcome", exclude: ["fight","pardon"] },
      { full: "I beg your pardon? I didn't hear you.", display: "I beg your ___? I didn't hear you.", answer: "pardon", exclude: ["sorry"] },
      { full: "My brother and I often argue about what to watch on TV.", display: "My brother and I often ___ about what to watch on TV.", answer: "argue", exclude: ["fight","shout","laugh","care","joke"] },
      { full: "I'm bored. There is nothing to do.", display: "I'm ___. There is nothing to do.", answer: "bored", exclude: ["unhappy","alone","sorry","angry","crazy","nervous","calm","afraid","glad","excited","boring"] },
      { full: "This movie is so boring that I fell asleep.", display: "This movie is so ___ that I fell asleep.", answer: "boring", exclude: ["calm"] },
      { full: "We are so excited about the festival tomorrow!", display: "We are so ___ about the festival tomorrow!", answer: "excited", exclude: ["nervous","glad","crazy","calm","afraid","unhappy","sorry","angry","careless","impolite","rude","boring"] },
    ],
    reorder: [
      { sentence: "I like making new friends.", chunks: ["I","like","making new friends."] },
      { sentence: "She wants to say sorry.", chunks: ["She","wants","to say sorry."] },
      { sentence: "Don't be afraid to ask questions.", chunks: ["Don't be afraid","to ask","questions."] },
      { sentence: "Laughing makes me feel better.", chunks: ["Laughing","makes me","feel better."] },
      { sentence: "He stopped shouting and smiled.", chunks: ["He stopped","shouting","and smiled."] },
      { sentence: "We enjoy telling jokes.", chunks: ["We","enjoy","telling jokes."] },
      { sentence: "Try to stay calm.", chunks: ["Try","to stay","calm."] },
      { sentence: "I'm sorry for being rude.", chunks: ["I'm sorry","for being","rude."] },
      { sentence: "Our friendship is very important to me.", chunks: ["Our friendship","is very important","to me."] },
      { sentence: "It's impolite to shout in class.", chunks: ["It's impolite","to shout","in class."] },
      { sentence: "He hates being alone at night.", chunks: ["He hates","being alone","at night."] },
      { sentence: "Please remember to use a quiet voice.", chunks: ["Please remember","to use","a quiet voice."] },
      { sentence: "They decided to stop arguing.", chunks: ["They decided","to stop","arguing."] },
      { sentence: "You are welcome to join us!", chunks: ["You are welcome","to join","us!"] },
      { sentence: "Fear can make you feel nervous.", chunks: ["Fear","can make you","feel nervous."] },
      { sentence: "Don't forget to check for careless mistakes.", chunks: ["Don't forget","to check for","careless mistakes."] },
      { sentence: "My dog goes crazy when I come home.", chunks: ["My dog","goes crazy","when I come home."] },
      { sentence: "I care about my friends.", chunks: ["I","care about","my friends."] },
      { sentence: "It's okay to feel angry sometimes.", chunks: ["It's okay","to feel angry","sometimes."] },
      { sentence: "Giving gifts makes villagers glad.", chunks: ["Giving gifts","makes villagers","glad."] },
    ],
    reading: [
      {
        passage: "Last Friday, Kevin and I had a fight about a soccer game. He shouted at me, and I was very angry. On Saturday I felt unhappy and played alone. On Sunday, Kevin came to my house and said, \"I'm sorry.\" We laughed and played soccer again. Our friendship is stronger now.",
        questions: [
          { q: "What did they fight about?", choices: ["A soccer game","A video game","A book","Their lunch"], answer: "A soccer game" },
          { q: "How did the writer feel on Saturday?", choices: ["Unhappy","Excited","Glad","Lovely"], answer: "Unhappy" },
          { q: "What did Kevin say on Sunday?", choices: ["\"I'm sorry.\"","\"Welcome!\"","\"Pardon?\"","\"Go away!\""], answer: "\"I'm sorry.\"" },
          { q: "What is true now?", choices: ["Their friendship is stronger","They never play together","Kevin moved away","The writer is still angry"], answer: "Their friendship is stronger" },
        ]
      },
      {
        passage: "Amy had to give a speech in front of her class. She felt nervous, and her voice was very quiet. Her teacher said, \"Take a deep breath and stay calm.\" Amy smiled at her best friend in the front row. Then she spoke slowly, and everyone clapped at the end.",
        questions: [
          { q: "Why was Amy nervous?", choices: ["She had to give a speech","She lost her bag","She was late for school","She had a fight"], answer: "She had to give a speech" },
          { q: "How was her voice at first?", choices: ["Very quiet","Very loud","Angry","Funny"], answer: "Very quiet" },
          { q: "What did the teacher tell her to do?", choices: ["Stay calm","Shout","Sit down","Go home"], answer: "Stay calm" },
          { q: "What happened at the end?", choices: ["Everyone clapped","Everyone laughed at her","Amy cried","Amy forgot her speech"], answer: "Everyone clapped" },
        ]
      },
      {
        passage: "In our farm game, every villager has different feelings about gifts. One villager is glad when you give her flowers. Another one gets angry if you give him trash! My brother is careless, so he once gave a fish to the wrong person. Now I always check what each villager likes before I give a gift.",
        questions: [
          { q: "What makes one villager glad?", choices: ["Flowers","Trash","A fish","Nothing"], answer: "Flowers" },
          { q: "When does another villager get angry?", choices: ["When you give him trash","When it rains","When you say hello","When you give him flowers"], answer: "When you give him trash" },
          { q: "Why did the brother give a fish to the wrong person?", choices: ["He is careless","He is rude","He was bored","He was afraid"], answer: "He is careless" },
          { q: "What does the writer do now?", choices: ["Checks what each villager likes","Gives everyone a fish","Stops playing the game","Gives trash to everyone"], answer: "Checks what each villager likes" },
        ]
      },
      {
        passage: "A new student, Daniel, joined our class this week. At first, some kids were unfriendly to him. One boy laughed at his accent, and that was very rude. Our teacher said, \"Let's welcome Daniel to our class.\" Now we eat lunch together, and Daniel tells the best jokes.",
        questions: [
          { q: "Who joined the class this week?", choices: ["A new student","A new teacher","A dog","A cook"], answer: "A new student" },
          { q: "How were some kids at first?", choices: ["Unfriendly","Lovely","Excited","Calm"], answer: "Unfriendly" },
          { q: "What did one boy do?", choices: ["Laughed at Daniel's accent","Gave Daniel a gift","Helped Daniel with homework","Sang a song"], answer: "Laughed at Daniel's accent" },
          { q: "What does Daniel do now?", choices: ["Tells the best jokes","Eats lunch alone","Argues with everyone","Feels afraid"], answer: "Tells the best jokes" },
        ]
      },
      {
        passage: "My little sister has a fear of thunder. Last night there was a big storm, and she was so afraid that she couldn't sleep. I told her jokes until she laughed. Our dog went crazy at every loud sound. In the end, we all fell asleep on the sofa.",
        questions: [
          { q: "What is the sister afraid of?", choices: ["Thunder","Dogs","Jokes","The sofa"], answer: "Thunder" },
          { q: "Why couldn't she sleep?", choices: ["She was afraid of the storm","She was hungry","She was bored","She was excited"], answer: "She was afraid of the storm" },
          { q: "What did the writer do?", choices: ["Told her jokes","Went outside","Played games alone","Shouted at her"], answer: "Told her jokes" },
          { q: "Where did they all fall asleep?", choices: ["On the sofa","In the car","In the garden","At school"], answer: "On the sofa" },
        ]
      },
    ]
  },
  "2026-10-3": {            // 第3週 運動與比賽 · 動名詞/不定詞
    listenBlank: [
      { full: "My dad and I watched a baseball game on TV last night.", display: "My dad and I watched a ___ game on TV last night.", answer: "baseball", exclude: ["football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","running","roller skating","skating","skiing","team","gym","exercise","physical education","playground"] },
      { full: "In England, people call soccer football.", display: "In England, people call soccer ___.", answer: "football", exclude: ["baseball","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","running","roller skating","skating","skiing"] },
      { full: "My sister plays softball. The ball is bigger than a baseball.", display: "My sister plays ___. The ball is bigger than a baseball.", answer: "softball", exclude: ["baseball","football","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","running","roller skating","skating","skiing","catch"] },
      { full: "We played volleyball on the beach and hit the ball over the net.", display: "We played ___ on the beach and hit the ball over the net.", answer: "volleyball", exclude: ["baseball","football","softball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","running","roller skating","skating","skiing"] },
      { full: "Bring your racket. Let's play tennis this afternoon.", display: "Bring your racket. Let's play ___ this afternoon.", answer: "tennis", exclude: ["baseball","football","softball","volleyball","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","running","roller skating","skating","skiing"] },
      { full: "We play table tennis on a small green table.", display: "We play ___ on a small green table.", answer: "table tennis", exclude: ["baseball","football","softball","volleyball","tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","running","roller skating","skating","skiing"] },
      { full: "In dodgeball, you have to move fast so the ball doesn't hit you.", display: "In ___, you have to move fast so the ball doesn't hit you.", answer: "dodgeball", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","frisbee","golf","badminton","bowling","jogging","running","roller skating","skating","skiing","gym","physical education","exercise"] },
      { full: "My dog loves to catch a frisbee in the park.", display: "My dog loves to catch a ___ in the park.", answer: "frisbee", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","golf","badminton","bowling","jogging","running","roller skating","skating","skiing","throw"] },
      { full: "When Grandpa plays golf, he hits a tiny ball into a hole.", display: "When Grandpa plays ___, he hits a tiny ball into a hole.", answer: "golf", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","badminton","bowling","jogging","running","roller skating","skating","skiing"] },
      { full: "It was raining, so we had P.E. class in the gym.", display: "It was raining, so we had P.E. class in the ___.", answer: "gym", exclude: ["playground"] },
      { full: "Dad goes jogging in the park every morning.", display: "Dad goes ___ in the park every morning.", answer: "jogging", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","running","roller skating","skating","skiing"] },
      { full: "Ken is very fast. He came first in the running race.", display: "Ken is very fast. He came first in the ___ race.", answer: "running", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","roller skating","skating","skiing","ski","team","gym","playground","roller skate","skate"] },
      { full: "I fell down a lot the first time I went roller skating.", display: "I fell down a lot the first time I went ___.", answer: "roller skating", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","running","skating","skiing"] },
      { full: "Can you skate on ice?", display: "Can you ___ on ice?", answer: "skate", exclude: ["ski","throw","catch","exercise","roller skate"] },
      { full: "We went skiing on a snowy mountain in Japan.", display: "We went ___ on a snowy mountain in Japan.", answer: "skiing", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","running","roller skating","skating"] },
      { full: "Throw me the ball, and I'll catch it.", display: "Throw me the ball, and I'll ___ it.", answer: "catch", exclude: ["throw","skate","ski"] },
      { full: "The winner of the race gets a prize.", display: "The ___ of the race gets a prize.", answer: "winner", exclude: ["team"] },
      { full: "I play badminton with my sister after school.", display: "I play ___ with my sister after school.", answer: "badminton", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","bowling","jogging","running","roller skating","skating","skiing","catch"] },
      { full: "We went bowling with Grandma on Sunday.", display: "We went ___ with Grandma on Sunday.", answer: "bowling", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","jogging","running","roller skating","skating","skiing"] },
      { full: "Doctors say kids need an hour of exercise every day.", display: "Doctors say kids need an hour of ___ every day.", answer: "exercise", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","running","roller skating","skating","skiing","gym","physical education","catch"] },
      { full: "My favorite class is physical education because we can play outside.", display: "My favorite class is ___ because we can play outside.", answer: "physical education", exclude: ["baseball","football","softball","volleyball","tennis","table tennis","pingpong","dodge ball","dodgeball","frisbee","golf","badminton","bowling","jogging","running","roller skating","skating","skiing","exercise","gym"] },
      { full: "The kids are playing tag on the playground.", display: "The kids are playing tag on the ___.", answer: "playground", exclude: ["gym"] },
      { full: "Our class team won the game.", display: "Our class ___ won the game.", answer: "team", exclude: ["winner"] },
      { full: "Don't throw the ball too hard.", display: "Don't ___ the ball too hard.", answer: "throw", exclude: ["catch","skate","ski"] },
      { full: "A victory is a win in a game or a race.", display: "A ___ is a win in a game or a race.", answer: "victory" },
    ],
    reorder: [
      { sentence: "I enjoy playing badminton.", chunks: ["I","enjoy","playing badminton."] },
      { sentence: "We want to join the baseball team.", chunks: ["We want","to join","the baseball team."] },
      { sentence: "Running every morning keeps me healthy.", chunks: ["Running every morning","keeps","me healthy."] },
      { sentence: "She is good at throwing the ball.", chunks: ["She is good at","throwing","the ball."] },
      { sentence: "Let's go jogging after school.", chunks: ["Let's go","jogging","after school."] },
      { sentence: "He learned to ski last winter.", chunks: ["He learned","to ski","last winter."] },
      { sentence: "My brother hopes to be the winner.", chunks: ["My brother","hopes to be","the winner."] },
      { sentence: "Playing dodgeball is so much fun.", chunks: ["Playing dodgeball","is","so much fun."] },
      { sentence: "Don't forget to bring your tennis racket.", chunks: ["Don't forget","to bring","your tennis racket."] },
      { sentence: "We practiced catching the frisbee.", chunks: ["We practiced","catching","the frisbee."] },
      { sentence: "They decided to go bowling on Sunday.", chunks: ["They decided","to go bowling","on Sunday."] },
      { sentence: "I like skating on the ice.", chunks: ["I like","skating","on the ice."] },
      { sentence: "It's fun to play volleyball on the beach.", chunks: ["It's fun","to play volleyball","on the beach."] },
      { sentence: "Our team practiced hard to win the game.", chunks: ["Our team","practiced hard","to win the game."] },
      { sentence: "Kids need to get exercise every day.", chunks: ["Kids need","to get exercise","every day."] },
      { sentence: "We have physical education on Tuesdays.", chunks: ["We have","physical education","on Tuesdays."] },
      { sentence: "Please stop throwing sand on the playground.", chunks: ["Please stop","throwing sand","on the playground."] },
      { sentence: "My dad taught me to play golf.", chunks: ["My dad","taught me","to play golf."] },
      { sentence: "Watching baseball games is exciting.", chunks: ["Watching","baseball games","is exciting."] },
      { sentence: "Ben loves playing football in the plaza.", chunks: ["Ben loves","playing football","in the plaza."] },
    ],
    reading: [
      {
        passage: "Our school had Sports Day last Friday. Our class team ran in the relay race. I was nervous, but I ran very fast. Our team won! After the race, we played dodgeball on the playground. It was the best day of the year.",
        questions: [
          { q: "When was Sports Day?", choices: ["Last Friday","Last Sunday","Next Friday","Next week"], answer: "Last Friday" },
          { q: "Which race was the class team in?", choices: ["The relay race","The swimming race","The bike race","The skating race"], answer: "The relay race" },
          { q: "Who was the winner?", choices: ["The writer's team","The teacher","Another class","Nobody"], answer: "The writer's team" },
          { q: "What did they play after the race?", choices: ["Dodgeball","Golf","Tennis","Bowling"], answer: "Dodgeball" },
        ]
      },
      {
        passage: "Lisa loves playing badminton. Her brother Tom likes tennis better. A tennis ball is heavier than a badminton shuttlecock. The shuttlecock is very light. On weekends, they play together in the park. Lisa usually wins at badminton, and Tom usually wins at tennis.",
        questions: [
          { q: "What does Lisa love?", choices: ["Playing badminton","Playing golf","Skiing","Bowling"], answer: "Playing badminton" },
          { q: "What sport does Tom like better?", choices: ["Tennis","Badminton","Baseball","Volleyball"], answer: "Tennis" },
          { q: "What is very light?", choices: ["A badminton shuttlecock","A tennis ball","A baseball","A bowling ball"], answer: "A badminton shuttlecock" },
          { q: "Who usually wins at tennis?", choices: ["Tom","Lisa","Their dad","Nobody"], answer: "Tom" },
        ]
      },
      {
        passage: "In our town game, Ben is a villager who loves playing football. Every morning, he goes jogging around the plaza. I wanted to make him happy, so I gave him a ball. He said, \"Let's play together!\" We kicked the ball until it got dark. Now he likes me more.",
        questions: [
          { q: "What sport does Ben love?", choices: ["Football","Golf","Skiing","Table tennis"], answer: "Football" },
          { q: "What does Ben do every morning?", choices: ["He goes jogging","He goes skiing","He plays golf","He sleeps late"], answer: "He goes jogging" },
          { q: "What did the writer give Ben?", choices: ["A ball","A fish","A flower","A book"], answer: "A ball" },
          { q: "What did Ben say?", choices: ["\"Let's play together!\"","\"Go away!\"","\"I'm tired.\"","\"Pardon?\""], answer: "\"Let's play together!\"" },
        ]
      },
      {
        passage: "It rained on Tuesday, so we couldn't go to the playground. Our P.E. teacher took us to the gym. We played volleyball and table tennis there. I am not good at volleyball, but I really like table tennis. Exercise is fun, even on a rainy day.",
        questions: [
          { q: "Why couldn't they go to the playground?", choices: ["It rained","It was too hot","It was closed","They were sick"], answer: "It rained" },
          { q: "Where did the teacher take them?", choices: ["To the gym","To the park","To the library","Home"], answer: "To the gym" },
          { q: "What does the writer really like?", choices: ["Table tennis","Volleyball","Golf","Skiing"], answer: "Table tennis" },
          { q: "What does the writer think about exercise?", choices: ["It is fun","It is boring","It is scary","It is too hard"], answer: "It is fun" },
        ]
      },
      {
        passage: "Last winter, my family went to Japan. It was my first time skiing. I fell down many times, but my dad helped me. On the last day, I could ski down the hill without falling. Next winter, I want to try skating on the ice.",
        questions: [
          { q: "Where did the family go?", choices: ["Japan","Canada","France","India"], answer: "Japan" },
          { q: "What did the writer do for the first time?", choices: ["Skiing","Swimming","Bowling","Jogging"], answer: "Skiing" },
          { q: "Who helped the writer?", choices: ["Dad","Mom","A teacher","A friend"], answer: "Dad" },
          { q: "What does the writer want to try next winter?", choices: ["Skating","Golf","Baseball","Volleyball"], answer: "Skating" },
        ]
      },
    ]
  },
  "2026-10-4": {            // 第4週 身體與健康 · 動名詞/不定詞
    listenBlank: [
      { full: "The baby is asleep, so please be quiet.", display: "The baby is ___, so please be quiet.", answer: "asleep", exclude: ["sleepy","sick","ill","healthy"] },
      { full: "Grandpa has a long white beard.", display: "Grandpa has a long white ___.", answer: "beard", exclude: ["eyebrow","skin","tooth","toothbrush"] },
      { full: "Cover your mouth when you cough.", display: "Cover your mouth when you ___.", answer: "cough" },
      { full: "I have a fever, so Mom is taking me to the doctor.", display: "I have a fever, so Mom is taking me to the ___.", answer: "doctor", exclude: ["nurse","dentist"] },
      { full: "Her face is very hot. I think she has a fever.", display: "Her face is very hot. I think she has a ___.", answer: "fever", exclude: ["headache","stomachache","toothache","sore throat","runny nose","cough","pain","illness"] },
      { full: "Too much noise gives me a headache.", display: "Too much noise gives me a ___.", answer: "headache", exclude: ["pain","stomachache","toothache","fever"] },
      { full: "Rosa teaches us how to stay in good health.", display: "Rosa teaches us how to stay in good ___.", answer: "health" },
      { full: "Your heart beats faster when you run.", display: "Your ___ beats faster when you run.", answer: "heart" },
      { full: "The school nurse gave me some ice for my ankle.", display: "The school ___ gave me some ice for my ankle.", answer: "nurse", exclude: ["doctor","dentist"] },
      { full: "I fell down and felt a sharp pain in my ankle.", display: "I fell down and felt a sharp ___ in my ankle.", answer: "pain", exclude: ["fever"] },
      { full: "I have a runny nose, so I need some tissues.", display: "I have a ___, so I need some tissues.", answer: "runny nose", exclude: ["cough","sore throat","fever","headache"] },
      { full: "Tom is sick today, so he stayed home.", display: "Tom is ___ today, so he stayed home.", answer: "sick", exclude: ["ill","asleep","sleepy"] },
      { full: "Wear a hat to keep the sun off your skin.", display: "Wear a hat to keep the sun off your ___.", answer: "skin", exclude: ["health","heart","eyebrow","beard","throat"] },
      { full: "I stayed up late last night, so I feel sleepy in class.", display: "I stayed up late last night, so I feel ___ in class.", answer: "sleepy", exclude: ["sick","ill","asleep"] },
      { full: "I can't sing today because I have a sore throat.", display: "I can't sing today because I have a ___.", answer: "sore throat", exclude: ["headache","stomachache","toothache","runny nose","cough","fever","pain","illness"] },
      { full: "I ate too much ice cream, and now I have a stomachache.", display: "I ate too much ice cream, and now I have a ___.", answer: "stomachache", exclude: ["headache","toothache","pain","fever","sore throat","cough","runny nose"] },
      { full: "Food goes down your throat when you swallow.", display: "Food goes down your ___ when you swallow.", answer: "throat" },
      { full: "My little brother lost his first tooth today.", display: "My little brother lost his first ___ today.", answer: "tooth", exclude: ["toothbrush"] },
      { full: "I have a toothache, so I'm going to see the dentist.", display: "I have a ___, so I'm going to see the dentist.", answer: "toothache", exclude: ["headache","stomachache","pain","fever","sore throat"] },
      { full: "I brush my teeth with a toothbrush.", display: "I brush my teeth with a ___.", answer: "toothbrush", exclude: ["doctor","nurse","dentist"] },
      { full: "Call an ambulance! Someone is hurt.", display: "Call an ___! Someone is hurt.", answer: "ambulance", exclude: ["doctor","nurse","dentist"] },
      { full: "I hurt my ankle when I jumped off the wall.", display: "I hurt my ___ when I jumped off the wall.", answer: "ankle", exclude: ["beard","eyebrow","heart","skin","throat","tooth","blood","brain"] },
      { full: "The nurse cleaned the blood off my knee.", display: "The nurse cleaned the ___ off my knee.", answer: "blood", exclude: ["medicine","skin"] },
      { full: "Sleep helps your brain remember new words.", display: "Sleep helps your ___ remember new words.", answer: "brain", exclude: ["heart","doctor","nurse","dentist"] },
      { full: "The doctor gave me some medicine to take after dinner.", display: "The doctor gave me some ___ to take after dinner.", answer: "medicine" },
    ],
    reorder: [
      { sentence: "I need to see a dentist.", chunks: ["I need","to see","a dentist."] },
      { sentence: "Brushing your teeth keeps them healthy.", chunks: ["Brushing your teeth","keeps them","healthy."] },
      { sentence: "Remember to take your medicine after lunch.", chunks: ["Remember","to take your medicine","after lunch."] },
      { sentence: "She stopped coughing after a few days.", chunks: ["She stopped","coughing","after a few days."] },
      { sentence: "Drinking water is good for your health.", chunks: ["Drinking water","is good","for your health."] },
      { sentence: "The doctor told me to stay in bed.", chunks: ["The doctor","told me","to stay in bed."] },
      { sentence: "I don't feel like eating because I'm sick.", chunks: ["I don't feel like","eating","because I'm sick."] },
      { sentence: "He wants to be a nurse in the future.", chunks: ["He wants","to be a nurse","in the future."] },
      { sentence: "Try to go to bed before ten.", chunks: ["Try","to go to bed","before ten."] },
      { sentence: "Eating too much candy can give you a toothache.", chunks: ["Eating too much candy","can give you","a toothache."] },
      { sentence: "My sister enjoys reading before bed.", chunks: ["My sister enjoys","reading","before bed."] },
      { sentence: "It's important to wash your hands.", chunks: ["It's important","to wash","your hands."] },
      { sentence: "I hope to get well soon.", chunks: ["I hope","to get well","soon."] },
      { sentence: "Exercising every day makes your heart strong.", chunks: ["Exercising every day","makes your heart","strong."] },
      { sentence: "Grandpa decided to grow a beard.", chunks: ["Grandpa decided","to grow","a beard."] },
      { sentence: "Mom is busy taking care of my sick brother.", chunks: ["Mom is busy","taking care of","my sick brother."] },
      { sentence: "Don't forget to bring your toothbrush.", chunks: ["Don't forget","to bring","your toothbrush."] },
      { sentence: "The dentist asked me to open my mouth.", chunks: ["The dentist","asked me","to open my mouth."] },
      { sentence: "Getting enough sleep is good for your brain.", chunks: ["Getting enough sleep","is good","for your brain."] },
      { sentence: "Rosa says eating well keeps us healthy.", chunks: ["Rosa says","eating well","keeps us healthy."] },
    ],
    reading: [
      {
        passage: "In Stardew Valley, my farmer fought monsters in the mine all day. He didn't eat any food, so his health went down to zero. He passed out and woke up in the clinic. The doctor, Harvey, said, \"Please be more careful.\" Now I always bring food to the mine.",
        questions: [
          { q: "Where did the farmer fight monsters?", choices: ["In the mine","On the farm","At the beach","At school"], answer: "In the mine" },
          { q: "Why did his health go down to zero?", choices: ["He didn't eat any food","He ate too much candy","He stayed up late","He hurt his ankle"], answer: "He didn't eat any food" },
          { q: "Where did he wake up?", choices: ["In the clinic","In his bed","In the mine","On the bus"], answer: "In the clinic" },
          { q: "What does the writer always do now?", choices: ["Bring food to the mine","Stay in the mine all night","Eat more candy","Skip breakfast"], answer: "Bring food to the mine" },
        ]
      },
      {
        passage: "Last Monday, I had a sore throat and a fever, so I couldn't go to school. Mom took me to the doctor. The doctor said it was just a cold, not a serious illness. He gave me some medicine and told me to drink lots of warm water. After three days, I felt much better.",
        questions: [
          { q: "What was wrong with the writer last Monday?", choices: ["A sore throat and a fever","A toothache","A stomachache","A broken ankle"], answer: "A sore throat and a fever" },
          { q: "Who took the writer to the doctor?", choices: ["Mom","Dad","A teacher","A nurse"], answer: "Mom" },
          { q: "What did the doctor give the writer?", choices: ["Some medicine","Some candy","A toothbrush","A new book"], answer: "Some medicine" },
          { q: "When did the writer feel much better?", choices: ["After three days","After one hour","After a month","The same day"], answer: "After three days" },
        ]
      },
      {
        passage: "Kevin loves eating candy, but he doesn't like brushing his teeth. Last week, he had a terrible toothache. His dad took him to the dentist. The dentist found a hole in one tooth. Now Kevin brushes his teeth twice a day with his new blue toothbrush.",
        questions: [
          { q: "What does Kevin love?", choices: ["Eating candy","Brushing his teeth","Going to the dentist","Drinking milk"], answer: "Eating candy" },
          { q: "Why did Kevin go to the dentist?", choices: ["He had a toothache","He had a fever","He hurt his ankle","He had a runny nose"], answer: "He had a toothache" },
          { q: "What did the dentist find?", choices: ["A hole in one tooth","A new toothbrush","Some candy","Blood on his skin"], answer: "A hole in one tooth" },
          { q: "How often does Kevin brush his teeth now?", choices: ["Twice a day","Once a week","Never","Once a month"], answer: "Twice a day" },
        ]
      },
      {
        passage: "During P.E. class, Amy fell and hurt her ankle. It was very painful, and she couldn't walk. Our teacher called the school nurse. The nurse put some ice on Amy's ankle. After school, her dad took her to see a doctor. A week later, Amy could run again.",
        questions: [
          { q: "When did Amy hurt her ankle?", choices: ["During P.E. class","At lunch","On the way home","In music class"], answer: "During P.E. class" },
          { q: "Who did the teacher call?", choices: ["The school nurse","An ambulance","Amy's mom","The dentist"], answer: "The school nurse" },
          { q: "What did the nurse put on Amy's ankle?", choices: ["Some ice","Some medicine","A toothbrush","Warm water"], answer: "Some ice" },
          { q: "Who took Amy to see a doctor?", choices: ["Her dad","Her teacher","The nurse","Her friend"], answer: "Her dad" },
        ]
      },
      {
        passage: "In our town game, Rosa is the town doctor. She always says, \"Eat well, sleep well, and have fun.\" Every morning, she goes for a walk to keep her heart healthy. When a villager is ill, she visits them with some medicine. Everybody in town loves her.",
        questions: [
          { q: "What is Rosa's job?", choices: ["She is a doctor","She is a nurse","She is a dentist","She is a farmer"], answer: "She is a doctor" },
          { q: "What does Rosa do every morning?", choices: ["She goes for a walk","She eats candy","She sleeps late","She goes fishing"], answer: "She goes for a walk" },
          { q: "Why does Rosa walk every morning?", choices: ["To keep her heart healthy","To find a toothbrush","To catch fish","To visit the dentist"], answer: "To keep her heart healthy" },
          { q: "What does Rosa bring when a villager is ill?", choices: ["Some medicine","Some candy","A ball","A book"], answer: "Some medicine" },
        ]
      },
    ]
  },
  "2026-11-1": {            // 11 月第1週 食物與營養 · 食物句型（would like／some・any／a loaf of）
    listenBlank: [
      { full: "Red bean soup is a sweet dessert in Taiwan.", display: "Red ___ soup is a sweet dessert in Taiwan.", answer: "bean", exclude: ["tomato","onion"] },
      { full: "A cabbage is big and round, with many green leaves.", display: "A ___ is big and round, with many green leaves.", answer: "cabbage", exclude: ["lettuce"] },
      { full: "A carrot is long and orange. Rabbits love it.", display: "A ___ is long and orange. Rabbits love it.", answer: "carrot", exclude: ["mango"] },
      { full: "Every morning, I pour milk on my cereal and eat it with a spoon.", display: "Every morning, I pour milk on my ___ and eat it with a spoon.", answer: "cereal", exclude: ["corn","honey","flour","tofu","fried rice","noodles","instant noodles","mango","guava"] },
      { full: "Mice love cheese. It's yellow and has holes in it.", display: "Mice love ___. It's yellow and has holes in it.", answer: "cheese", exclude: ["corn","cereal"] },
      { full: "In Stardew Valley, corn grows tall in summer and fall.", display: "In Stardew Valley, ___ grows tall in summer and fall.", answer: "corn" },
      { full: "Hamburgers and French fries are fast food.", display: "Hamburgers and French fries are ___.", answer: "fast food" },
      { full: "Grandma cooked chicken in hot oil. This dish is called fried chicken.", display: "Grandma cooked chicken in hot oil. This dish is called ___.", answer: "fried chicken", exclude: ["meat","fast food"] },
      { full: "Mom used last night's rice to make fried rice with eggs.", display: "Mom used last night's rice to make ___ with eggs.", answer: "fried rice", exclude: ["noodles","fast food"] },
      { full: "A grapefruit looks like a big orange, but it tastes a little sour.", display: "A ___ looks like a big orange, but it tastes a little sour.", answer: "grapefruit" },
      { full: "A guava is green outside and white or pink inside.", display: "A ___ is green outside and white or pink inside.", answer: "guava", exclude: ["cabbage","lettuce","grapefruit"] },
      { full: "A hamburger has meat, cheese and lettuce between two pieces of bread.", display: "A ___ has meat, cheese and lettuce between two pieces of bread.", answer: "hamburger" },
      { full: "Add hot water to the instant noodles and wait three minutes.", display: "Add hot water to the ___ and wait three minutes.", answer: "instant noodles", exclude: ["noodles","cereal","flour"] },
      { full: "We often eat lettuce in salads. It has soft green leaves.", display: "We often eat ___ in salads. It has soft green leaves.", answer: "lettuce", exclude: ["cabbage"] },
      { full: "I bring my lunch to school in a lunch box.", display: "I bring my lunch to school in a ___.", answer: "lunch box" },
      { full: "A mango is yellow and sweet inside. It's my favorite summer fruit.", display: "A ___ is yellow and sweet inside. It's my favorite summer fruit.", answer: "mango", exclude: ["grapefruit"] },
      { full: "I'd like a chocolate milk shake to drink, please.", display: "I'd like a chocolate ___ to drink, please.", answer: "milk shake" },
      { full: "You can eat noodles with chopsticks. They are long and thin.", display: "You can eat ___ with chopsticks. They are long and thin.", answer: "noodles", exclude: ["instant noodles"] },
      { full: "Cutting an onion makes me cry.", display: "Cutting an ___ makes me cry.", answer: "onion" },
      { full: "We cut a potato into long, thin pieces to make French fries.", display: "We cut a ___ into long, thin pieces to make French fries.", answer: "potato" },
      { full: "My grandma makes tofu from beans. It's soft and white.", display: "My grandma makes ___ from beans. It's soft and white.", answer: "tofu", exclude: ["cheese"] },
      { full: "A tomato is red and round. You can put it in a salad.", display: "A ___ is red and round. You can put it in a salad.", answer: "tomato" },
      { full: "The food you usually eat is your diet.", display: "The food you usually eat is your ___.", answer: "diet", exclude: ["lunch box","menu"] },
      { full: "Bread is made from flour. It is white and soft like snow.", display: "Bread is made from ___. It is white and soft like snow.", answer: "flour", exclude: ["corn","potato","bean","cheese","tofu","honey"] },
      { full: "Bees make honey. It's sweet and golden.", display: "Bees make ___. It's sweet and golden.", answer: "honey" },
      { full: "Nora baked a loaf of bread this morning.", display: "Nora baked a ___ of bread this morning.", answer: "loaf" },
      { full: "Beef and chicken are kinds of meat.", display: "Beef and chicken are kinds of ___.", answer: "meat", exclude: ["fast food"] },
      { full: "Look at the menu. It shows all the food and the prices.", display: "Look at the ___. It shows all the food and the prices.", answer: "menu", exclude: ["lunch box"] },
      { full: "Don't drink the vinegar! It's very sour.", display: "Don't drink the ___! It's very sour.", answer: "vinegar", exclude: ["grapefruit","milk shake"] },
      { full: "Babies cry because of hunger. They need milk.", display: "Babies cry because of ___. They need milk.", answer: "hunger" },
    ],
    reorder: [
      { sentence: "What would you like to eat?", chunks: ["What","would you like","to eat?"] },
      { sentence: "I'd like some fried rice, please.", chunks: ["I'd like","some fried rice,","please."] },
      { sentence: "Would you like a milk shake?", chunks: ["Would you","like","a milk shake?"] },
      { sentence: "We don't have any onions.", chunks: ["We don't have","any","onions."] },
      { sentence: "Can I have some honey, please?", chunks: ["Can I have","some honey,","please?"] },
      { sentence: "Nora bought a loaf of bread.", chunks: ["Nora bought","a loaf of","bread."] },
      { sentence: "How many tomatoes do we need?", chunks: ["How many tomatoes","do we","need?"] },
      { sentence: "How much flour is in the bag?", chunks: ["How much flour","is in","the bag?"] },
      { sentence: "Fast food is not good for your health.", chunks: ["Fast food","is not good","for your health."] },
      { sentence: "There is some cheese in the fridge.", chunks: ["There is","some cheese","in the fridge."] },
      { sentence: "Are there any mangoes on the table?", chunks: ["Are there","any mangoes","on the table?"] },
      { sentence: "My lunch box is full of fried chicken.", chunks: ["My lunch box","is full of","fried chicken."] },
      { sentence: "I don't eat meat, so I eat tofu.", chunks: ["I don't eat meat,","so I eat","tofu."] },
      { sentence: "Let's look at the menu first.", chunks: ["Let's look","at the menu","first."] },
      { sentence: "Eating vegetables is good for you.", chunks: ["Eating vegetables","is good","for you."] },
      { sentence: "Instant noodles are quick to cook.", chunks: ["Instant noodles","are quick","to cook."] },
      { sentence: "Would you like some potatoes or some corn?", chunks: ["Would you like","some potatoes","or some corn?"] },
      { sentence: "Put a little vinegar in the soup.", chunks: ["Put","a little vinegar","in the soup."] },
      { sentence: "A healthy diet keeps you strong.", chunks: ["A healthy diet","keeps you","strong."] },
      { sentence: "No, thank you. I'm not hungry.", chunks: ["No, thank you. I'm","not","hungry."] },
    ],
    reading: [
      {
        passage: "In Stardew Valley, my farmer grows potatoes in spring and corn in summer. Corn is great because it keeps growing in fall, too. When my farmer is tired, he eats some food to get his energy back. He sells most of his vegetables, but he always keeps some corn in his bag for a snack.",
        questions: [
          { q: "When does the farmer grow potatoes?", choices: ["In spring","In summer","In fall","In winter"], answer: "In spring" },
          { q: "Why is corn great?", choices: ["It keeps growing in fall, too","It grows in winter","It is very cheap","It tastes sour"], answer: "It keeps growing in fall, too" },
          { q: "What does the farmer do when he is tired?", choices: ["He eats some food","He sells his corn","He goes fishing","He plants potatoes"], answer: "He eats some food" },
          { q: "What does he keep in his bag?", choices: ["Some corn","Some potatoes","A hamburger","Some cheese"], answer: "Some corn" },
        ]
      },
      {
        passage: "Every morning, I eat cereal with milk and a guava. My brother doesn't like cereal, so he eats a cheese sandwich. On Sundays, Mom makes pancakes with flour, eggs and milk. We put honey on them. They are soft and sweet. Sunday breakfast is the best!",
        questions: [
          { q: "What does the writer eat every morning?", choices: ["Cereal with milk and a guava","A cheese sandwich","Pancakes with honey","Fried rice"], answer: "Cereal with milk and a guava" },
          { q: "Why does the brother eat a cheese sandwich?", choices: ["He doesn't like cereal","He is sick","He has no milk","He is very hungry"], answer: "He doesn't like cereal" },
          { q: "What does Mom use to make pancakes?", choices: ["Flour, eggs and milk","Rice and eggs","Cheese and bread","Honey and vinegar"], answer: "Flour, eggs and milk" },
          { q: "What do they put on the pancakes?", choices: ["Honey","Vinegar","Cheese","Onions"], answer: "Honey" },
        ]
      },
      {
        passage: "Kevin loves fast food. Last month, he ate fried chicken and hamburgers and drank milk shakes almost every day. He often felt tired and sleepy in class. The school nurse told him to change his diet. Now Kevin brings a lunch box from home with rice, tofu and vegetables. He feels much better.",
        questions: [
          { q: "What does Kevin love?", choices: ["Fast food","Vegetables","Tofu","Guavas"], answer: "Fast food" },
          { q: "How did Kevin often feel in class last month?", choices: ["Tired and sleepy","Happy and excited","Cold and wet","Angry"], answer: "Tired and sleepy" },
          { q: "Who told him to change his diet?", choices: ["The school nurse","His teacher","His mom","A cook"], answer: "The school nurse" },
          { q: "What does Kevin bring now?", choices: ["A lunch box from home","A milk shake","Some fried chicken","Instant noodles"], answer: "A lunch box from home" },
        ]
      },
      {
        passage: "Last Saturday, my family went to a small restaurant. I looked at the menu and ordered beef noodles. My sister wanted fried rice, but they didn't have any. So she had dumplings. Dad put some vinegar on his dumplings. \"It makes them taste better,\" he said. After dinner, we were all very full.",
        questions: [
          { q: "Where did the family go?", choices: ["To a small restaurant","To a night market","To the farm","To school"], answer: "To a small restaurant" },
          { q: "What did the writer order?", choices: ["Beef noodles","Fried rice","Dumplings","A hamburger"], answer: "Beef noodles" },
          { q: "Why didn't the sister get fried rice?", choices: ["They didn't have any","She didn't like it","It was too expensive","She wasn't hungry"], answer: "They didn't have any" },
          { q: "What did Dad put on his dumplings?", choices: ["Some vinegar","Some honey","Some cheese","Some flour"], answer: "Some vinegar" },
        ]
      },
      {
        passage: "In our town game, Nora is the baker. Every morning, she bakes ten loaves of bread with flour, milk and honey. Jack brings her fresh fish, and she gives him a loaf of warm bread. This week, the town is building a restaurant. Nora wants to write a menu with healthy food for everyone.",
        questions: [
          { q: "What is Nora's job?", choices: ["She is a baker","She is a doctor","She is a fisherman","She is a farmer"], answer: "She is a baker" },
          { q: "How many loaves of bread does Nora bake every morning?", choices: ["Ten","Two","Five","Twenty"], answer: "Ten" },
          { q: "What does Jack bring her?", choices: ["Fresh fish","Flour","Honey","Bread"], answer: "Fresh fish" },
          { q: "What does Nora want to write?", choices: ["A menu with healthy food","A letter to Jack","A story about fish","A song for the town"], answer: "A menu with healthy food" },
        ]
      },
    ]
  },
  "2026-11-2": {            // 11 月第2週 動物與棲地 · 第三人稱（lives／has／does）、Does it…? Yes, it does.
    listenBlank: [
      { full: "Dogs bark when strangers come near the house.", display: "Dogs ___ when strangers come near the house.", answer: "bark" },
      { full: "A crab walks sideways on the beach. Watch out for its claws!", display: "A ___ walks sideways on the beach. Watch out for its claws!", answer: "crab", exclude: ["spider"] },
      { full: "In the forest, a deer is quietly eating grass.", display: "In the forest, a ___ is quietly eating grass.", answer: "deer", exclude: ["goat","donkey","zebra","kangaroo","hippopotamus","goose","bug","insect","puppy"] },
      { full: "The dinosaur in this museum is a T. rex.", display: "The ___ in this museum is a T. rex.", answer: "dinosaur" },
      { full: "A dolphin is a smart sea animal. It likes to jump out of the water and play.", display: "A ___ is a smart sea animal. It likes to jump out of the water and play.", answer: "dolphin", exclude: ["whale","shark"] },
      { full: "A donkey looks like a small horse with long ears.", display: "A ___ looks like a small horse with long ears.", answer: "donkey", exclude: ["zebra"] },
      { full: "The eagle is a big bird. It flies high in the sky and catches fish with its sharp claws.", display: "The ___ is a big bird. It flies high in the sky and catches fish with its sharp claws.", answer: "eagle" },
      { full: "Grandpa has a farm with cows, pigs and chickens.", display: "Grandpa has a ___ with cows, pigs and chickens.", answer: "farm", exclude: ["field","cage"] },
      { full: "A goat can climb rocks, and it gives us milk.", display: "A ___ can climb rocks, and it gives us milk.", answer: "goat", exclude: ["deer","donkey"] },
      { full: "A goose is a big white bird. It honks loudly at people.", display: "A ___ is a big white bird. It honks loudly at people.", answer: "goose", exclude: ["pigeon","parrot","eagle"] },
      { full: "The hippopotamus is very big and spends most of the day in the river.", display: "The ___ is very big and spends most of the day in the river.", answer: "hippopotamus", exclude: ["crab","whale","dolphin","shark"] },
      { full: "A bee is an insect. It has six legs.", display: "A bee is an ___. It has six legs.", answer: "insect", exclude: ["bug"] },
      { full: "A kangaroo carries its baby in a pouch on its belly.", display: "A ___ carries its baby in a pouch on its belly.", answer: "kangaroo" },
      { full: "The bird made a nest in the tree with small sticks.", display: "The bird made a ___ in the tree with small sticks.", answer: "nest", exclude: ["cage"] },
      { full: "My parrot can say \"Hello!\" It has bright green feathers.", display: "My ___ can say \"Hello!\" It has bright green feathers.", answer: "parrot" },
      { full: "A trained pigeon can carry a message back to its home.", display: "A trained ___ can carry a message back to its home.", answer: "pigeon", exclude: ["parrot","eagle","goose","puppy"] },
      { full: "A puppy is a baby dog.", display: "A ___ is a baby dog.", answer: "puppy" },
      { full: "Swim away fast! A shark has hundreds of sharp teeth.", display: "Swim away fast! A ___ has hundreds of sharp teeth.", answer: "shark", exclude: ["whale","dolphin","hippopotamus","crab","wolf"] },
      { full: "This spider has eight legs and makes a web to catch bugs.", display: "This ___ has eight legs and makes a web to catch bugs.", answer: "spider", exclude: ["bug"] },
      { full: "My dog wags its tail when it's happy.", display: "My dog wags its ___ when it's happy.", answer: "tail" },
      { full: "The blue whale is the biggest animal in the world.", display: "The blue ___ is the biggest animal in the world.", answer: "whale", exclude: ["shark","dinosaur","dolphin"] },
      { full: "At night, the wolf howls to other wolves.", display: "At night, the ___ howls to other wolves.", answer: "wolf" },
      { full: "In the Stardew Valley mines, a bat flies out of the dark.", display: "In the Stardew Valley mines, a ___ flies out of the dark.", answer: "bat", exclude: ["bug","insect","cockroach","pigeon","eagle","parrot","goose"] },
      { full: "There is a little bug on my sandwich. Is it an ant?", display: "There is a little ___ on my sandwich. Is it an ant?", answer: "bug", exclude: ["insect","spider","cockroach"] },
      { full: "Our hamster lives in a cage in my bedroom.", display: "Our hamster lives in a ___ in my bedroom.", answer: "cage", exclude: ["nest"] },
      { full: "I saw a big brown cockroach in the kitchen! It has six legs and two long antennae.", display: "I saw a big brown ___ in the kitchen! It has six legs and two long antennae.", answer: "cockroach", exclude: ["bug","insect"] },
      { full: "This bird lost a feather. It's soft and light.", display: "This bird lost a ___. It's soft and light.", answer: "feather" },
      { full: "The cows are eating grass in the field.", display: "The cows are eating grass in the ___.", answer: "field", exclude: ["farm","cage"] },
      { full: "Lions and tigers are wild animals. They don't live with people.", display: "Lions and tigers are ___ animals. They don't live with people.", answer: "wild", exclude: ["farm"] },
      { full: "A zebra looks like a horse with black and white stripes.", display: "A ___ looks like a horse with black and white stripes.", answer: "zebra", exclude: ["donkey"] },
    ],
    reorder: [
      { sentence: "Where does a whale live?", chunks: ["Where does","a whale","live?"] },
      { sentence: "It lives in the sea.", chunks: ["It lives","in","the sea."] },
      { sentence: "Does a bat sleep during the day?", chunks: ["Does a bat","sleep","during the day?"] },
      { sentence: "Yes, it does.", chunks: ["Yes,","it","does."] },
      { sentence: "A kangaroo can jump very far.", chunks: ["A kangaroo","can jump","very far."] },
      { sentence: "The eagle builds its nest in a tall tree.", chunks: ["The eagle builds","its nest","in a tall tree."] },
      { sentence: "My puppy wags its tail when it sees me.", chunks: ["My puppy wags","its tail","when it sees me."] },
      { sentence: "Don't feed the wild animals.", chunks: ["Don't feed","the wild","animals."] },
      { sentence: "A spider is not an insect.", chunks: ["A spider","is not","an insect."] },
      { sentence: "A zebra doesn't eat meat.", chunks: ["A zebra","doesn't eat","meat."] },
      { sentence: "There are some goats on the farm.", chunks: ["There are","some goats","on the farm."] },
      { sentence: "The parrot doesn't live in a cage.", chunks: ["The parrot","doesn't live","in a cage."] },
      { sentence: "Does a dolphin breathe air?", chunks: ["Does a dolphin","breathe","air?"] },
      { sentence: "No, it doesn't. It eats grass.", chunks: ["No, it doesn't.","It eats","grass."] },
      { sentence: "What does a hippopotamus eat?", chunks: ["What does","a hippopotamus","eat?"] },
      { sentence: "The goose is chasing my little brother!", chunks: ["The goose","is chasing","my little brother!"] },
      { sentence: "Dinosaurs lived on Earth a long time ago.", chunks: ["Dinosaurs lived","on Earth","a long time ago."] },
      { sentence: "A wolf has a long tail and sharp teeth.", chunks: ["A wolf has","a long tail","and sharp teeth."] },
      { sentence: "Pigeons are flying over the field.", chunks: ["Pigeons","are flying","over the field."] },
      { sentence: "My uncle has a donkey on his farm.", chunks: ["My uncle","has a donkey","on his farm."] },
    ],
    reading: [
      {
        passage: "In Stardew Valley, my farmer has two goats and a puppy on his farm. Every morning, he gives the goats some hay. His goats give him milk every other day. The puppy follows him to the field. At night, he goes into the mines. Bats fly out of the dark, so he always brings his sword.",
        questions: [
          { q: "What animals does the farmer have?", choices: ["Two goats and a puppy","Two cows and a cat","A donkey and a parrot","Three chickens"], answer: "Two goats and a puppy" },
          { q: "What do the goats give him?", choices: ["Milk","Eggs","Feathers","Hay"], answer: "Milk" },
          { q: "Where does the puppy follow him?", choices: ["To the field","To the mines","To the beach","To school"], answer: "To the field" },
          { q: "Why does he always bring his sword to the mines?", choices: ["Bats fly out of the dark","He wants to cut hay","He wants to catch fish","The puppy likes it"], answer: "Bats fly out of the dark" },
        ]
      },
      {
        passage: "Last Friday, our class went to the zoo. First, we saw a big hippopotamus. It stayed in the water most of the time. Then we watched the kangaroos. A baby kangaroo was in its mother's pouch. My favorite animal was the zebra. Its black and white stripes are so beautiful. I want to go again!",
        questions: [
          { q: "Where did the class go last Friday?", choices: ["To the zoo","To a farm","To the beach","To a museum"], answer: "To the zoo" },
          { q: "Where did the hippopotamus stay most of the time?", choices: ["In the water","In a tree","In a cage","In the field"], answer: "In the water" },
          { q: "Where was the baby kangaroo?", choices: ["In its mother's pouch","In the water","Next to the zebra","In a nest"], answer: "In its mother's pouch" },
          { q: "What was the writer's favorite animal?", choices: ["The zebra","The hippopotamus","The kangaroo","The eagle"], answer: "The zebra" },
        ]
      },
      {
        passage: "Whales, dolphins and sharks all live in the sea, but they are different. A shark is a fish. A whale and a dolphin are not fish. They have to come up to breathe air. Dolphins are very smart. They live in groups and talk to each other with clicks and whistles.",
        questions: [
          { q: "Where do whales, dolphins and sharks live?", choices: ["In the sea","In rivers","On the farm","In the forest"], answer: "In the sea" },
          { q: "Which one is a fish?", choices: ["The shark","The whale","The dolphin","All of them"], answer: "The shark" },
          { q: "Why do whales and dolphins come up?", choices: ["To breathe air","To eat grass","To sleep","To find sharks"], answer: "To breathe air" },
          { q: "How do dolphins talk to each other?", choices: ["With clicks and whistles","With letters","By writing words","They don't talk"], answer: "With clicks and whistles" },
        ]
      },
      {
        passage: "Last night, my sister screamed. There was a big cockroach in the kitchen! Dad caught it with a paper cup and put it outside. Then I saw a spider in the corner of my room. I didn't kill it. Spiders eat bugs, so they help us. Now I call my spider Mr. Eight Legs.",
        questions: [
          { q: "Why did the sister scream?", choices: ["There was a cockroach in the kitchen","She saw a spider","Dad broke a cup","She lost her puppy"], answer: "There was a cockroach in the kitchen" },
          { q: "How did Dad catch the cockroach?", choices: ["With a paper cup","With his hands","With a cage","With a book"], answer: "With a paper cup" },
          { q: "Why didn't the writer kill the spider?", choices: ["Spiders eat bugs","It was too big","Dad said no","It was outside"], answer: "Spiders eat bugs" },
          { q: "What does the writer call the spider?", choices: ["Mr. Eight Legs","Mr. Bug","Little Cockroach","Mr. Web"], answer: "Mr. Eight Legs" },
        ]
      },
      {
        passage: "In our town game, Jack saw a whale near the harbor this morning. Max told everyone to stay out of the water. \"Whales are wild animals, and they are very big,\" he said. Mia took a photo of the whale from the beach. Now the photo is on the library wall, and everyone stops to look at it.",
        questions: [
          { q: "What did Jack see this morning?", choices: ["A whale","A shark","A dolphin","An eagle"], answer: "A whale" },
          { q: "What did Max tell everyone to do?", choices: ["Stay out of the water","Swim with the whale","Feed the whale","Go fishing"], answer: "Stay out of the water" },
          { q: "What did Max say about whales?", choices: ["They are wild animals, and they are very big","They have sharp teeth","They are fish","They are small"], answer: "They are wild animals, and they are very big" },
          { q: "Where is the photo now?", choices: ["On the library wall","In Jack's boat","At the harbor","In Max's bag"], answer: "On the library wall" },
        ]
      },
    ]
  },
  "2026-11-3": {            // 11 月第3週 家事與幫忙 · 作息與時間（What time do you…? / at six forty-five）、have to、Can you help me…?
    listenBlank: [
      { full: "I take a bath every night before bed.", display: "I take a ___ every night before bed.", answer: "bath" },
      { full: "We have a soft red carpet on the living room floor.", display: "We have a soft red ___ on the living room floor.", answer: "carpet", exclude: ["couch","towel","curtain"] },
      { full: "I use a comb for my hair every morning.", display: "I use a ___ for my hair every morning.", answer: "comb", exclude: ["towel","soap"] },
      { full: "Dad is sleeping on the couch in the living room.", display: "Dad is sleeping on the ___ in the living room.", answer: "couch", exclude: ["carpet","floor","furniture","towel","toilet"] },
      { full: "Please open the curtain and let some sunlight in.", display: "Please open the ___ and let some sunlight in.", answer: "curtain", exclude: ["cabinet"] },
      { full: "Mom cleans the floor with a mop and a bucket of water.", display: "Mom cleans the ___ with a mop and a bucket of water.", answer: "floor", exclude: ["carpet","toilet","restroom","sink","couch","furniture","cabinet","shelf","bath","washing machine","trash can"] },
      { full: "We bought some new furniture: a bed, a desk and two chairs.", display: "We bought some new ___: a bed, a desk and two chairs.", answer: "furniture" },
      { full: "Please take out the garbage after dinner.", display: "Please take out the ___ after dinner.", answer: "garbage", exclude: ["trash can","bucket","towel","carpet","comb","couch","curtain","furniture","shelf","soap","washing machine","cabinet"] },
      { full: "Excuse me, where is the restroom? I need to wash my hands.", display: "Excuse me, where is the ___? I need to wash my hands.", answer: "restroom", exclude: ["sink","soap","towel","toilet","bath","bucket"] },
      { full: "Put the books back on the shelf, please.", display: "Put the books back on the ___, please.", answer: "shelf", exclude: ["cabinet","couch","floor","carpet","furniture","towel","washing machine","sink","toilet","bucket","trash can"] },
      { full: "Put your dirty dishes in the kitchen sink.", display: "Put your dirty dishes in the kitchen ___.", answer: "sink", exclude: ["bucket","cabinet","washing machine","trash can"] },
      { full: "Wash your hands with soap and water.", display: "Wash your hands with ___ and water.", answer: "soap" },
      { full: "Keep your room tidy, and you can find things easily.", display: "Keep your room ___, and you can find things easily.", answer: "tidy", exclude: ["clear"] },
      { full: "After you use the toilet, wash your hands.", display: "After you use the ___, wash your hands.", answer: "toilet", exclude: ["restroom","sink","bath","soap","towel","washing machine","trash can","bucket","comb","carpet","couch","curtain","floor","furniture","shelf","cabinet"] },
      { full: "Throw the empty bottle into the trash can.", display: "Throw the empty bottle into the ___.", answer: "trash can", exclude: ["bucket","garbage","sink","bath","toilet","cabinet","washing machine","restroom"] },
      { full: "Put your dirty clothes in the washing machine.", display: "Put your dirty clothes in the ___.", answer: "washing machine", exclude: ["bucket","cabinet","bath","sink","trash can","restroom"] },
      { full: "Grandpa carries a bucket of water to the garden.", display: "Grandpa carries a ___ of water to the garden.", answer: "bucket", exclude: ["trash can"] },
      { full: "The cups and plates are in the kitchen cabinet.", display: "The cups and plates are in the kitchen ___.", answer: "cabinet", exclude: ["sink","bucket","trash can"] },
      { full: "Please don't bother your sister. She is doing her homework.", display: "Please don't ___ your sister. She is doing her homework.", answer: "bother", exclude: ["avoid","aid","carry","collect","bring"] },
      { full: "My brother and I want to build a tree house this summer.", display: "My brother and I want to ___ a tree house this summer.", answer: "build", exclude: ["tidy","clear"] },
      { full: "After a bath, dry your body with a towel.", display: "After a bath, dry your body with a ___.", answer: "towel" },
      { full: "This box is too heavy. Can you help me carry it?", display: "This box is too heavy. Can you help me ___ it?", answer: "carry", exclude: ["bring","collect","clear"] },
      { full: "After dinner, I help my mom clear the table.", display: "After dinner, I help my mom ___ the table.", answer: "clear", exclude: ["tidy","carry","bring","build","collect"] },
      { full: "My little brother likes to collect pretty rocks.", display: "My little brother likes to ___ pretty rocks.", answer: "collect", exclude: ["bring","carry"] },
      { full: "Don't forget to bring your umbrella. It's going to rain.", display: "Don't forget to ___ your umbrella. It's going to rain.", answer: "bring", exclude: ["carry","collect"] },
      { full: "My parents don't allow me to play games before I finish my homework.", display: "My parents don't ___ me to play games before I finish my homework.", answer: "allow", exclude: ["aid"] },
      { full: "Wash your hands often to avoid getting sick.", display: "Wash your hands often to ___ getting sick.", answer: "avoid" },
      { full: "My cat is hiding behind the curtain.", display: "My cat is hiding ___ the curtain.", answer: "behind" },
      { full: "We keep a first aid kit in the bathroom cabinet.", display: "We keep a first ___ kit in the bathroom cabinet.", answer: "aid" },
      { full: "It's my duty to feed the fish every morning.", display: "It's my ___ to feed the fish every morning.", answer: "duty" },
    ],
    reorder: [
      { sentence: "What time do you take out the garbage?", chunks: ["What time do you","take out","the garbage?"] },
      { sentence: "I take out the garbage at seven thirty.", chunks: ["I take out","the garbage","at seven thirty."] },
      { sentence: "Does your brother clear the table?", chunks: ["Does your brother","clear","the table?"] },
      { sentence: "Yes, he does. He clears it after dinner.", chunks: ["Yes, he does. He","clears it","after dinner."] },
      { sentence: "Can you help me carry the bucket?", chunks: ["Can you","help me carry","the bucket?"] },
      { sentence: "I have to tidy my room before dinner.", chunks: ["I have to","tidy my room","before dinner."] },
      { sentence: "She puts the towels in the washing machine.", chunks: ["She puts","the towels","in the washing machine."] },
      { sentence: "My mom doesn't allow pets on the couch.", chunks: ["My mom","doesn't allow","pets on the couch."] },
      { sentence: "Put the soap next to the sink.", chunks: ["Put the soap","next to","the sink."] },
      { sentence: "The trash can is behind the door.", chunks: ["The trash can","is behind","the door."] },
      { sentence: "What time does Dad do the dishes?", chunks: ["What time does","Dad","do the dishes?"] },
      { sentence: "He does the dishes at eight o'clock.", chunks: ["He does","the dishes","at eight o'clock."] },
      { sentence: "Please don't bother me. I'm doing my homework.", chunks: ["Please don't","bother me. I'm","doing my homework."] },
      { sentence: "Every Saturday, we clean the house together.", chunks: ["Every Saturday,","we clean","the house together."] },
      { sentence: "It's my duty to feed the dog.", chunks: ["It's my duty","to feed","the dog."] },
      { sentence: "Do you make your bed every morning?", chunks: ["Do you make","your bed","every morning?"] },
      { sentence: "No, I don't. I make it on weekends.", chunks: ["No, I don't. I","make it","on weekends."] },
      { sentence: "Bring your dirty clothes to the washing machine.", chunks: ["Bring","your dirty clothes","to the washing machine."] },
      { sentence: "My sister cleans the bathroom at four fifteen.", chunks: ["My sister","cleans the bathroom","at four fifteen."] },
      { sentence: "Thank you for your help!", chunks: ["Thank you","for","your help!"] },
    ],
    reading: [
      {
        passage: "In Stardew Valley, my farmhouse was very small, so Robin built a bigger one for me. Now I have a kitchen with a sink and a cabinet. I put a shelf behind my bed for my books. Every morning, I collect eggs from the chickens and carry them to the kitchen. My house is tidy now, and my cat sleeps on the carpet.",
        questions: [
          { q: "Who built a bigger house for the farmer?", choices: ["Robin","Pierre","Gus","Lewis"], answer: "Robin" },
          { q: "Where is the shelf?", choices: ["Behind the bed","In the kitchen","Next to the sink","Under the bed"], answer: "Behind the bed" },
          { q: "What does the farmer collect every morning?", choices: ["Eggs","Books","Fish","Milk"], answer: "Eggs" },
          { q: "Where does the cat sleep?", choices: ["On the carpet","In the sink","On the shelf","In the chicken house"], answer: "On the carpet" },
        ]
      },
      {
        passage: "Our family has a chore chart. I get up at six thirty and make my bed. My brother takes out the garbage at seven fifteen. After dinner, at six forty-five, I clear the table. Dad does the dishes, and Mom puts our clothes in the washing machine. On Sundays, we clean the house together. Then we go to the park.",
        questions: [
          { q: "What time does the brother take out the garbage?", choices: ["At seven fifteen","At six thirty","At six forty-five","At eight o'clock"], answer: "At seven fifteen" },
          { q: "What does the writer do at six forty-five?", choices: ["Clears the table","Makes the bed","Does the dishes","Goes to the park"], answer: "Clears the table" },
          { q: "Who does the dishes?", choices: ["Dad","Mom","The brother","The writer"], answer: "Dad" },
          { q: "What does the family do on Sundays?", choices: ["They clean the house together","They go to school","They buy new furniture","They wash the car"], answer: "They clean the house together" },
        ]
      },
      {
        passage: "At our school, every class has a cleaning duty. This week, our class cleans the restroom on the second floor. We bring buckets of water and some soap. We clean the sinks and the toilets. Our teacher says, \"Don't forget to wash your hands when you finish!\" It's not fun, but everyone uses the restroom, so we all have to help.",
        questions: [
          { q: "What does the class clean this week?", choices: ["The restroom on the second floor","The classroom","The playground","The library"], answer: "The restroom on the second floor" },
          { q: "What do they bring?", choices: ["Buckets of water and some soap","Towels and combs","Books and pencils","Garbage bags"], answer: "Buckets of water and some soap" },
          { q: "What does the teacher tell them?", choices: ["Wash your hands when you finish","Go home early","Don't clean the toilets","Bring your own towel"], answer: "Wash your hands when you finish" },
          { q: "Why do they all have to help?", choices: ["Everyone uses the restroom","The teacher is angry","It's fun","They want a prize"], answer: "Everyone uses the restroom" },
        ]
      },
      {
        passage: "My grandma is eighty years old. Her back hurts, so she can't carry heavy things. Every Saturday, I visit her and help. I carry her shopping bags and take out the garbage. Grandma doesn't allow me to climb on chairs, so I don't clean the high shelves. She always says, \"Thank you, my little helper!\" and gives me a big hug.",
        questions: [
          { q: "Why can't Grandma carry heavy things?", choices: ["Her back hurts","She is busy","She is at work","She doesn't like bags"], answer: "Her back hurts" },
          { q: "When does the writer visit Grandma?", choices: ["Every Saturday","Every morning","On Mondays","After school every day"], answer: "Every Saturday" },
          { q: "Why doesn't the writer clean the high shelves?", choices: ["Grandma doesn't allow climbing on chairs","The shelves are clean","There is no time","Grandma cleans them"], answer: "Grandma doesn't allow climbing on chairs" },
          { q: "What does Grandma call the writer?", choices: ["My little helper","My early bird","My best friend","My little farmer"], answer: "My little helper" },
        ]
      },
      {
        passage: "In our town game, Lily's flower shop was a mess after market day. There was garbage on the floor, and there were empty boxes behind the door. Mia collected the garbage and put it in the trash can. Ben carried the boxes outside. Leo built a new shelf for the flower pots. In one hour, the shop was tidy again. To say thank you, Lily gave everyone a flower.",
        questions: [
          { q: "What was on the floor?", choices: ["Garbage","Flowers","Water","Books"], answer: "Garbage" },
          { q: "Who carried the boxes outside?", choices: ["Ben","Mia","Leo","Lily"], answer: "Ben" },
          { q: "What did Leo build?", choices: ["A new shelf for the flower pots","A new door","A trash can","A flower shop"], answer: "A new shelf for the flower pots" },
          { q: "What did Lily give everyone?", choices: ["A flower","Some tea","A box","Some money"], answer: "A flower" },
        ]
      },
    ]
  },
  "2026-11-4": {            // 11 月第4週 科技與3C · 學校還在 Unit 3：What would you like to…? / I'd like… / First, Next, Then, Lastly
    listenBlank: [
      { full: "The teacher writes the answers on the board.", display: "The teacher writes the answers on the ___.", answer: "board", exclude: ["screen"] },
      { full: "My little brother watches a cartoon every Saturday morning.", display: "My little brother watches a ___ every Saturday morning.", answer: "cartoon", exclude: ["film","channel","computer game","puzzle","photograph","screen"] },
      { full: "I can play a computer game after I finish my homework.", display: "I can play a ___ after I finish my homework.", answer: "computer game", exclude: ["puzzle","cassette","recorder","film","cartoon","record","broadcast"] },
      { full: "Please cut the paper into two pieces.", display: "Please ___ the paper into two pieces.", answer: "cut", exclude: ["paste","pull","push","record"] },
      { full: "There is a red dot on the map. We are here.", display: "There is a red ___ on the map. We are here.", answer: "dot", exclude: ["pin"] },
      { full: "My dad drives an electric car.", display: "My dad drives an ___ car.", answer: "electric" },
      { full: "Computers and TVs need electricity to work.", display: "Computers and TVs need ___ to work.", answer: "electricity", exclude: ["data","cable","mail"] },
      { full: "A car has an engine. It makes the car move.", display: "A car has an ___. It makes the car move.", answer: "engine", exclude: ["machine"] },
      { full: "We watch a film at the movie theater.", display: "We watch a ___ at the movie theater.", answer: "film", exclude: ["cartoon"] },
      { full: "Cut out the picture and paste it in your notebook.", display: "Cut out the picture and ___ it in your notebook.", answer: "paste", exclude: ["pin","push","record","pull"] },
      { full: "This is an old photograph of my grandparents.", display: "This is an old ___ of my grandparents.", answer: "photograph", exclude: ["film","cartoon","cassette","airmail","engine"] },
      { full: "Use a pin to put the paper on the board.", display: "Use a ___ to put the paper on the board.", answer: "pin" },
      { full: "Don't push the door. You have to pull it.", display: "Don't push the door. You have to ___ it.", answer: "pull", exclude: ["push","cut","paste","record","broadcast"] },
      { full: "You can push the button to start the machine.", display: "You can ___ the button to start the machine.", answer: "push", exclude: ["pull"] },
      { full: "I finished a big puzzle with my sister.", display: "I finished a big ___ with my sister.", answer: "puzzle", exclude: ["computer game","cartoon","film","photograph","board","robot","machine"] },
      { full: "The robot can clean the floor by itself.", display: "The ___ can clean the floor by itself.", answer: "robot", exclude: ["machine"] },
      { full: "Grandma lives in Canada, so I send her letters by airmail.", display: "Grandma lives in Canada, so I send her letters by ___.", answer: "airmail", exclude: ["mail"] },
      { full: "Connect the TV and the computer with a cable.", display: "Connect the TV and the computer with a ___.", answer: "cable", exclude: ["pin","board"] },
      { full: "My dad still has some old music on a cassette.", display: "My dad still has some old music on a ___.", answer: "cassette", exclude: ["recorder","film","computer game","screen","record"] },
      { full: "What channel is the cartoon on?", display: "What ___ is the cartoon on?", answer: "channel", exclude: ["screen"] },
      { full: "Where is my pencil? Things always disappear from my desk!", display: "Where is my pencil? Things always ___ from my desk!", answer: "disappear" },
      { full: "This machine makes ice cream.", display: "This ___ makes ice cream.", answer: "machine", exclude: ["robot"] },
      { full: "Is there any mail for me today?", display: "Is there any ___ for me today?", answer: "mail", exclude: ["airmail","data"] },
      { full: "Click the left button on the mouse.", display: "Click the left button on the ___.", answer: "mouse", exclude: ["screen","machine","robot","recorder","board"] },
      { full: "The photographer takes our class photo every year.", display: "The ___ takes our class photo every year.", answer: "photographer", exclude: ["robot","machine"] },
      { full: "Let's record our song and listen to it later.", display: "Let's ___ our song and listen to it later.", answer: "record", exclude: ["broadcast","film"] },
      { full: "We play the recorder in music class.", display: "We play the ___ in music class.", answer: "recorder", exclude: ["computer game","puzzle","cassette","film","cartoon","record","broadcast"] },
      { full: "Don't sit too close to the TV screen.", display: "Don't sit too close to the TV ___.", answer: "screen" },
      { full: "The radio station will broadcast the game tonight.", display: "The radio station will ___ the game tonight.", answer: "broadcast", exclude: ["record"] },
      { full: "The computer saves all the data from our science class.", display: "The computer saves all the ___ from our science class.", answer: "data", exclude: ["mail","film"] },
    ],
    reorder: [
      { sentence: "What would you like to watch?", chunks: ["What would","you like","to watch?"] },
      { sentence: "I'd like to watch a cartoon.", chunks: ["I'd like","to watch","a cartoon."] },
      { sentence: "Would you like to play a computer game?", chunks: ["Would you like","to play","a computer game?"] },
      { sentence: "No, thank you. I'd like to do a puzzle.", chunks: ["No, thank you. I'd","like to do","a puzzle."] },
      { sentence: "Push the button to turn on the machine.", chunks: ["Push the button","to turn on","the machine."] },
      { sentence: "The robot can clean the whole house.", chunks: ["The robot","can clean","the whole house."] },
      { sentence: "Cut the photo and paste it on the board.", chunks: ["Cut the photo","and paste it","on the board."] },
      { sentence: "My brother would like a new mouse.", chunks: ["My brother","would like","a new mouse."] },
      { sentence: "They'd like to watch the film together.", chunks: ["They'd like","to watch the film","together."] },
      { sentence: "What channel is the cartoon on?", chunks: ["What channel","is the cartoon","on?"] },
      { sentence: "The photographer takes photos of animals.", chunks: ["The photographer","takes photos","of animals."] },
      { sentence: "Don't sit too close to the screen.", chunks: ["Don't sit","too close","to the screen."] },
      { sentence: "My cat always disappears behind the couch.", chunks: ["My cat always","disappears","behind the couch."] },
      { sentence: "We record our English song in class.", chunks: ["We record","our English song","in class."] },
      { sentence: "The radio station broadcasts the news every morning.", chunks: ["The radio station","broadcasts the news","every morning."] },
      { sentence: "This electric car is very quiet.", chunks: ["This electric car","is","very quiet."] },
      { sentence: "I'd like to send this letter by airmail.", chunks: ["I'd like to","send this letter","by airmail."] },
      { sentence: "Would you like some help with your puzzle?", chunks: ["Would you like","some help","with your puzzle?"] },
      { sentence: "Computers need electricity to work.", chunks: ["Computers need","electricity","to work."] },
      { sentence: "Pull the cable out slowly.", chunks: ["Pull","the cable","out slowly."] },
    ],
    reading: [
      {
        passage: "In Stardew Valley, there is a TV in my farmhouse. Every morning, I push a button to change the channel. On one channel, a woman tells me tomorrow's weather. If she says it will rain tomorrow, I know I won't have to water my crops the next day. On Sundays, the Queen of Sauce is on another channel. She teaches me how to cook a new dish. I always watch TV before I go out to work.",
        questions: [
          { q: "What does the farmer push to change the channel?", choices: ["A button","The mouse","The door","A cable"], answer: "A button" },
          { q: "Who tells the farmer tomorrow's weather?", choices: ["A woman on one channel","The Queen of Sauce","Robin","The farmer's cat"], answer: "A woman on one channel" },
          { q: "When is the Queen of Sauce on TV?", choices: ["On Sundays","Every night","On Saturdays","Every morning"], answer: "On Sundays" },
          { q: "On a rainy day, what won't the farmer have to do?", choices: ["Water the crops","Watch TV","Cook a new dish","Go to bed"], answer: "Water the crops" },
        ]
      },
      {
        passage: "Last Saturday, my family went to a new restaurant. A robot was our waiter! We pushed the buttons on a screen at our table. Dad said, \"I'd like some steak.\" Mom said, \"I'd like some noodles.\" I wanted a pizza. A few minutes later, the robot came with our food. It said, \"Here you are. Enjoy your meal!\" The food was good, and the robot was cute.",
        questions: [
          { q: "Who brought the food to the table?", choices: ["A robot","Dad","The cook","Mom"], answer: "A robot" },
          { q: "How did the family order the food?", choices: ["They pushed buttons on a screen","They called the restaurant","They wrote on a piece of paper","They talked to the cook"], answer: "They pushed buttons on a screen" },
          { q: "What would Mom like to eat?", choices: ["Some noodles","Some steak","A pizza","Some soup"], answer: "Some noodles" },
          { q: "What did the robot say?", choices: ["Here you are.","Push the button.","I'm hungry.","I could eat a horse."], answer: "Here you are." },
        ]
      },
      {
        passage: "My grandpa has a box of old things. In the box, there are some cassettes and an old recorder. When Grandpa was young, he used the recorder to record songs from the radio. There are also some old photographs. Grandpa says, \"In my time, we used film in our cameras. We waited a week for the photographs.\" Now I take photos with my phone, and I can see them right away.",
        questions: [
          { q: "What did Grandpa record with the recorder?", choices: ["Songs from the radio","Cartoons on TV","His homework","Computer games"], answer: "Songs from the radio" },
          { q: "What did people use in their cameras in Grandpa's time?", choices: ["Film","Cassettes","Cables","Phones"], answer: "Film" },
          { q: "How long did they wait for the photographs?", choices: ["A week","A day","An hour","A year"], answer: "A week" },
          { q: "How does the writer take photos now?", choices: ["With a phone","With film","With a recorder","With a cassette"], answer: "With a phone" },
        ]
      },
      {
        passage: "Our class is making a weather chart. Every day, we look at the sky and record the weather. First, our teacher puts the data on the computer. Next, we cut out pictures of the sun, clouds, and rain. Then, we paste the pictures on a big piece of paper. Red dots are for sunny days, and blue dots are for rainy days. Lastly, we put the chart on the board with pins.",
        questions: [
          { q: "What does the class record every day?", choices: ["The weather","Their names","Their songs","The time"], answer: "The weather" },
          { q: "What do they paste on the paper?", choices: ["Pictures of the sun, clouds, and rain","Photos of the class","Red pins","A computer"], answer: "Pictures of the sun, clouds, and rain" },
          { q: "What are the blue dots for?", choices: ["Rainy days","Sunny days","Windy days","Hot days"], answer: "Rainy days" },
          { q: "How do they put the chart on the board?", choices: ["With pins","With a cable","With a mouse","With a robot"], answer: "With pins" },
        ]
      },
      {
        passage: "Tom is the town's mail carrier. This morning, he had some airmail for Mia. It was a letter from her friend in Canada. Mia was very happy. In the letter, there was a photograph of her friend's new robot. The robot can dance and sing! Mia wanted to show it to everyone, so she put the photo on the board in the library with a pin. Now many kids come to the library to see it.",
        questions: [
          { q: "Who brought the airmail?", choices: ["Tom","Leo","Ben","Lily"], answer: "Tom" },
          { q: "Where does Mia's friend live?", choices: ["In Canada","In the library","In Taiwan","In our town"], answer: "In Canada" },
          { q: "What was in the letter?", choices: ["A photograph of a robot","A cassette","A puzzle","A cable"], answer: "A photograph of a robot" },
          { q: "Where did Mia put the photo?", choices: ["On the board in the library","On her door","On the TV screen","In the letter"], answer: "On the board in the library" },
        ]
      },
    ]
  },
  "2026-11-5": {            // 11 月第5週 職業與夢想 · 學校這週開始 Unit 4：What time do you get up? / He gets up at… / 時間用英文字
    listenBlank: [
      { full: "When my parents go out at night, a baby sitter takes care of my little sister.", display: "When my parents go out at night, a ___ takes care of my little sister.", answer: "baby sitter", exclude: ["assistant","guide","secretary","hairdresser","barber","farmer","manager"] },
      { full: "The barber cuts my grandpa's hair every month.", display: "The ___ cuts my grandpa's hair every month.", answer: "barber", exclude: ["hairdresser","assistant","baby sitter"] },
      { full: "My mom's boss is very kind. He lets her go home early on Fridays.", display: "My mom's ___ is very kind. He lets her go home early on Fridays.", answer: "boss", exclude: ["manager","director","captain"] },
      { full: "This factory makes toys and robots.", display: "This ___ makes toys and robots.", answer: "factory", exclude: ["company","business","engineer"] },
      { full: "The farmer gets up at five o'clock to water the crops.", display: "The ___ gets up at five o'clock to water the crops.", answer: "farmer", exclude: ["assistant","guide","manager","boss"] },
      { full: "The fisherman goes out on his boat early in the morning.", display: "The ___ goes out on his boat early in the morning.", answer: "fisherman", exclude: ["captain","baby sitter","barber","boss","farmer","hairdresser","mailman","waiter","movie star","actor","assistant","cheerleader","engineer","guide","manager","reporter","secretary","director"] },
      { full: "My aunt is a hairdresser. She can cut and color hair.", display: "My aunt is a ___. She can cut and color hair.", answer: "hairdresser", exclude: ["barber","baby sitter","secretary","manager","movie star"] },
      { full: "The mailman brings letters to our house every day.", display: "The ___ brings letters to our house every day.", answer: "mailman", exclude: ["secretary","assistant","guide","manager","boss"] },
      { full: "The waiter gives us the menu and asks, \"What would you like to eat?\"", display: "The ___ gives us the menu and asks, \"What would you like to eat?\"", answer: "waiter", exclude: ["manager","boss","assistant","secretary","guide"] },
      { full: "I want to become a doctor in the future.", display: "I want to ___ a doctor in the future.", answer: "become" },
      { full: "Ben is very clever. He can finish the puzzle in two minutes.", display: "Ben is very ___. He can finish the puzzle in two minutes.", answer: "clever", exclude: ["famous"] },
      { full: "Everyone knows this singer. She is very famous.", display: "Everyone knows this singer. She is very ___.", answer: "famous", exclude: ["clever"] },
      { full: "What do you want to be when you grow up?", display: "What do you want to be when you ___?", answer: "grow up", exclude: ["become"] },
      { full: "The movie star has many fans, and everyone wants a photo with her.", display: "The ___ has many fans, and everyone wants a photo with her.", answer: "movie star", exclude: ["actress","actor","queen","cheerleader","reporter","director","hairdresser","guide","captain","manager","engineer"] },
      { full: "Thank you for giving me a chance to play in the game.", display: "Thank you for giving me a ___ to play in the game.", answer: "chance" },
      { full: "The queen lives in a big castle with the king.", display: "The ___ lives in a big castle with the king.", answer: "queen", exclude: ["secretary","assistant","captain","waiter","baby sitter","guide","manager"] },
      { full: "My uncle is an actor. He plays a police officer in a new movie.", display: "My uncle is an ___. He plays a police officer in a new movie.", answer: "actor", exclude: ["movie star","assistant","engineer"] },
      { full: "My sister wants to be an actress and play a princess on stage.", display: "My sister wants to be an ___ and play a princess on stage.", answer: "actress", exclude: ["actor","movie star","cheerleader","assistant","engineer"] },
      { full: "The teacher's assistant helps her check our homework.", display: "The teacher's ___ helps her check our homework.", answer: "assistant", exclude: ["secretary","boss","director","manager","baby sitter"] },
      { full: "My dad has a small business. He sells bread and cakes.", display: "My dad has a small ___. He sells bread and cakes.", answer: "business", exclude: ["company","factory"] },
      { full: "The captain of the ship tells everyone what to do.", display: "The ___ of the ship tells everyone what to do.", answer: "captain", exclude: ["boss","director","manager"] },
      { full: "The cheerleader shouts, \"Go, team, go!\"", display: "The ___ shouts, \"Go, team, go!\"", answer: "cheerleader", exclude: ["baby sitter","barber","boss","farmer","fisherman","hairdresser","mailman","waiter","movie star","queen","actor","actress","assistant","captain","engineer","guide","manager","reporter","secretary","director"] },
      { full: "My mom works for a big company in Taipei.", display: "My mom works for a big ___ in Taipei.", answer: "company", exclude: ["business","factory","boss","farmer","director","movie star","manager"] },
      { full: "The engineer builds bridges and roads.", display: "The ___ builds bridges and roads.", answer: "engineer", exclude: ["company","business"] },
      { full: "Our guide shows us around the old town.", display: "Our ___ shows us around the old town.", answer: "guide", exclude: ["assistant","manager","baby sitter","barber","boss","farmer","fisherman","hairdresser","mailman","waiter","movie star","queen","actor","actress","captain","cheerleader","engineer","reporter","secretary","director"] },
      { full: "In Stardew Valley, Morris is the manager of JojaMart.", display: "In Stardew Valley, Morris is the ___ of JojaMart.", answer: "manager", exclude: ["boss","director","captain"] },
      { full: "The reporter asks the players many questions after the game.", display: "The ___ asks the players many questions after the game.", answer: "reporter", exclude: ["baby sitter","barber","boss","farmer","fisherman","hairdresser","mailman","waiter","movie star","queen","actor","actress","assistant","captain","cheerleader","engineer","guide","manager","secretary","director"] },
      { full: "The secretary answers the phone and writes down messages.", display: "The ___ answers the phone and writes down messages.", answer: "secretary", exclude: ["assistant","baby sitter","barber","boss","farmer","fisherman","hairdresser","mailman","waiter","movie star","queen","actor","actress","captain","cheerleader","engineer","guide","manager","reporter","director"] },
      { full: "Teaching is a good career for people who love kids.", display: "Teaching is a good ___ for people who love kids.", answer: "career", exclude: ["chance","business"] },
      { full: "The director tells the actors where to stand.", display: "The ___ tells the actors where to stand.", answer: "director", exclude: ["captain","boss","manager","assistant","actor","actress","movie star","guide"] },
    ],
    reorder: [
      { sentence: "What would you like to be when you grow up?", chunks: ["What would you like","to be","when you grow up?"] },
      { sentence: "I'd like to be an engineer.", chunks: ["I'd like","to be","an engineer."] },
      { sentence: "What time do you get up?", chunks: ["What time","do you","get up?"] },
      { sentence: "I get up at six thirty.", chunks: ["I get up","at","six thirty."] },
      { sentence: "The farmer gets up at five thirty.", chunks: ["The farmer","gets up","at five thirty."] },
      { sentence: "Do you have breakfast at seven?", chunks: ["Do you","have breakfast","at seven?"] },
      { sentence: "No, I don't. I have breakfast at six forty-five.", chunks: ["No, I don't. I","have breakfast","at six forty-five."] },
      { sentence: "The fisherman goes home at four.", chunks: ["The fisherman","goes home","at four."] },
      { sentence: "The mailman has lunch at twelve.", chunks: ["The mailman","has lunch","at twelve."] },
      { sentence: "The waiter brings us some soup.", chunks: ["The waiter","brings us","some soup."] },
      { sentence: "Would you like to meet a famous actor?", chunks: ["Would you like","to meet","a famous actor?"] },
      { sentence: "My aunt is a hairdresser in Taipei.", chunks: ["My aunt","is a hairdresser","in Taipei."] },
      { sentence: "She wants to become a reporter.", chunks: ["She wants","to become","a reporter."] },
      { sentence: "This factory makes toy cars.", chunks: ["This factory","makes","toy cars."] },
      { sentence: "He works for a big company.", chunks: ["He works","for","a big company."] },
      { sentence: "Our guide shows us the old castle.", chunks: ["Our guide","shows us","the old castle."] },
      { sentence: "The movie star is very famous.", chunks: ["The movie star","is very","famous."] },
      { sentence: "Everyone needs a chance to try.", chunks: ["Everyone needs","a chance","to try."] },
      { sentence: "The baby sitter reads a story before bed.", chunks: ["The baby sitter","reads a story","before bed."] },
      { sentence: "The captain of our team is very clever.", chunks: ["The captain","of our team","is very clever."] },
    ],
    reading: [
      {
        passage: "In Stardew Valley, the people in Pelican Town have different jobs. Willy is a fisherman. He has a fish shop on the beach. Robin builds houses, and Clint makes your tools better. Pierre is the boss of the general store. He sells seeds to farmers. Harvey is the town doctor. And you? You are the new farmer! You grow crops and take care of animals.",
        questions: [
          { q: "Who is the fisherman?", choices: ["Willy","Robin","Pierre","Harvey"], answer: "Willy" },
          { q: "What does Pierre sell to farmers?", choices: ["Seeds","Fish","Houses","Tools"], answer: "Seeds" },
          { q: "Who builds houses?", choices: ["Robin","Clint","Willy","Harvey"], answer: "Robin" },
          { q: "What is your job in the game?", choices: ["A farmer","A doctor","A fisherman","A boss"], answer: "A farmer" },
        ]
      },
      {
        passage: "Every evening, many people in Pelican Town go to the Stardrop Saloon. Gus is the boss there. He cooks the food. Emily works at the saloon, too. She takes the food and drinks to the tables. Gus asks, \"What would you like to eat?\" Shane says, \"I'd like some pizza, please.\" Leah would like a salad. Everyone talks and laughs. Gus is happy because his saloon is full of friends.",
        questions: [
          { q: "Who is the boss of the Stardrop Saloon?", choices: ["Gus","Emily","Shane","Leah"], answer: "Gus" },
          { q: "What does Emily do at the saloon?", choices: ["She takes food and drinks to the tables","She cooks the food","She sells seeds","She cuts hair"], answer: "She takes food and drinks to the tables" },
          { q: "What would Shane like to eat?", choices: ["Some pizza","A salad","Some noodles","Some fish"], answer: "Some pizza" },
          { q: "When do many people go to the saloon?", choices: ["Every evening","Every morning","At noon on Sundays","Before breakfast"], answer: "Every evening" },
        ]
      },
      {
        passage: "Mr. Lin is a fisherman. He gets up at four thirty every day. He has breakfast at four forty-five. At five o'clock, he goes out to sea on his boat. He catches fish all morning. He goes home at one thirty and takes a nap. He has dinner at six and goes to bed at eight thirty. \"It's a hard job, but I love the sea,\" he says.",
        questions: [
          { q: "What time does Mr. Lin get up?", choices: ["At four thirty","At four forty-five","At five o'clock","At six thirty"], answer: "At four thirty" },
          { q: "What does he do after he goes home?", choices: ["He takes a nap","He catches fish","He has breakfast","He goes to school"], answer: "He takes a nap" },
          { q: "What time does he go to bed?", choices: ["At eight thirty","At six o'clock","At one thirty","At nine thirty"], answer: "At eight thirty" },
          { q: "Does Mr. Lin like his job?", choices: ["Yes, he loves the sea","No, it is too hard","No, he doesn't like fish","Yes, because he can sleep late"], answer: "Yes, he loves the sea" },
        ]
      },
      {
        passage: "Amy is in the sixth grade. When she grows up, she would like to become a reporter. She likes to ask questions and write stories. Every week, she writes a short news story for the school newspaper. Her brother Ken is very clever. He loves robots and machines, so he wants to be an engineer. He'd like to work for a big company. Their mom says, \"Work hard, and you will get your chance.\"",
        questions: [
          { q: "What would Amy like to become?", choices: ["A reporter","An engineer","A teacher","A movie star"], answer: "A reporter" },
          { q: "What does Amy write every week?", choices: ["A news story for the school newspaper","A letter to her mom","A story about robots","Her homework"], answer: "A news story for the school newspaper" },
          { q: "Why does Ken want to be an engineer?", choices: ["He loves robots and machines","He likes to ask questions","His mom is an engineer","He wants to be famous"], answer: "He loves robots and machines" },
          { q: "What does their mom say?", choices: ["Work hard, and you will get your chance.","Go to bed early.","Don't play computer games.","Be a good reporter."], answer: "Work hard, and you will get your chance." },
        ]
      },
      {
        passage: "Our class is putting on a play. Mr. Wang is the director. He tells us where to stand and what to say. Mia is the queen, and Leo is the ship's captain. I'm not an actor. I'm the director's assistant. I help him with the lights and the music. On the day of the show, some cheerleaders from the fifth grade dance before our play. Many parents come to watch.",
        questions: [
          { q: "Who is the director?", choices: ["Mr. Wang","Mia","Leo","The writer"], answer: "Mr. Wang" },
          { q: "Who plays the queen?", choices: ["Mia","Leo","Mr. Wang","A cheerleader"], answer: "Mia" },
          { q: "What does the writer do?", choices: ["Helps the director with the lights and the music","Plays the queen","Plays the captain","Dances before the play"], answer: "Helps the director with the lights and the music" },
          { q: "Who dances before the play?", choices: ["Some cheerleaders from the fifth grade","The parents","Mr. Wang","The queen and the captain"], answer: "Some cheerleaders from the fifth grade" },
        ]
      },
    ]
  },
  "2026-12-1": {            // 12 月第1週 金錢與零用錢 · 學校 Unit 4：第三人稱 gets / has / goes / does、Does he…? No, he doesn't.
    listenBlank: [
      { full: "I only have a few coins left.", display: "I only have ___ coins left.", answer: "a few", exclude: ["many","gold","golden","enough","extra","double","a lot of"] },
      { full: "My brother is always hungry. He eats a lot.", display: "My brother is always hungry. He eats ___.", answer: "a lot", exclude: ["expensive fruit","much","enough","a few","extra","double"] },
      { full: "There are a lot of people in the night market.", display: "There are ___ people in the night market.", answer: "a lot of", exclude: ["many","a few","enough","extra","golden","double"] },
      { full: "I don't have enough money to buy this game.", display: "I don't have ___ money to buy this game.", answer: "enough", exclude: ["much","a lot of","extra","a few","double"] },
      { full: "We have a lot of homework today.", display: "We have a ___ of homework today.", answer: "lot", exclude: ["number","amount","million","bill","deal"] },
      { full: "How many apples do you want?", display: "How ___ apples do you want?", answer: "many", exclude: ["much"] },
      { full: "How much is this pencil box?", display: "How ___ is this pencil box?", answer: "much", exclude: ["many"] },
      { full: "What is your phone number?", display: "What is your phone ___?", answer: "number", exclude: ["bill"] },
      { full: "Two plus three is five.", display: "Two ___ three is five.", answer: "plus" },
      { full: "We learn addition in math class.", display: "We learn ___ in math class.", answer: "addition" },
      { full: "Can you count the coins in the box?", display: "Can you ___ the coins in the box?", answer: "count", exclude: ["double","spend","lend","earn"] },
      { full: "Two pens for ten dollars? That's a good deal!", display: "Two pens for ten dollars? That's a good ___!", answer: "deal", exclude: ["shop","comment","cause","banker","number","amount","base"] },
      { full: "This big burger has double cheese.", display: "This big burger has ___ cheese.", answer: "double", exclude: ["extra","a lot of","enough","much","golden"] },
      { full: "Can I have some extra sauce, please?", display: "Can I have some ___ sauce, please?", answer: "extra", exclude: ["double","golden","basic"] },
      { full: "The king has a crown made of gold.", display: "The king has a crown made of ___.", answer: "gold", exclude: ["golden"] },
      { full: "The farmer has a golden pumpkin.", display: "The farmer has a ___ pumpkin.", answer: "golden", exclude: ["gold","extra","basic","double"] },
      { full: "The banker works at the bank and helps people with their money.", display: "The ___ works at the bank and helps people with their money.", answer: "banker" },
      { full: "After dinner, Dad pays the bill.", display: "After dinner, Dad pays the ___.", answer: "bill", exclude: ["banker","shop","debt","amount"] },
      { full: "I earn money by washing my dad's car.", display: "I ___ money by washing my dad's car.", answer: "earn", exclude: ["spend","count","lend"] },
      { full: "Starfruit is an expensive fruit in Stardew Valley.", display: "Starfruit is an ___ in Stardew Valley.", answer: "expensive fruit", exclude: ["addition","amount"] },
      { full: "Can you lend me your eraser?", display: "Can you ___ me your eraser?", answer: "lend" },
      { full: "The city has two million people.", display: "The city has two ___ people.", answer: "million", exclude: ["extra"] },
      { full: "Let's go to the shop and buy some milk.", display: "Let's go to the ___ and buy some milk.", answer: "shop", exclude: ["base"] },
      { full: "Don't spend all your money on candy.", display: "Don't ___ all your money on candy.", answer: "spend" },
      { full: "Our secret base is in the tree house.", display: "Our secret ___ is in the tree house.", answer: "base", exclude: ["shop"] },
      { full: "First, learn the basic rules of the game.", display: "First, learn the ___ rules of the game.", answer: "basic", exclude: ["extra","golden","many"] },
      { full: "Too much candy is the cause of his bad teeth.", display: "Too much candy is the ___ of his bad teeth.", answer: "cause", exclude: ["base","amount"] },
      { full: "Our teacher writes a nice comment on my homework.", display: "Our teacher writes a nice ___ on my homework.", answer: "comment", exclude: ["number"] },
      { full: "Please write the amount of money on the paper.", display: "Please write the ___ of money on the paper.", answer: "amount", exclude: ["number"] },
      { full: "He has a big debt. He needs to pay back the money.", display: "He has a big ___. He needs to pay back the money.", answer: "debt", exclude: ["bill"] },
    ],
    reorder: [
      { sentence: "What time does Pierre open his shop?", chunks: ["What time","does Pierre","open his shop?"] },
      { sentence: "He opens his shop at nine.", chunks: ["He opens","his shop","at nine."] },
      { sentence: "How much is this cake?", chunks: ["How much","is","this cake?"] },
      { sentence: "It's sixty dollars.", chunks: ["It's","sixty","dollars."] },
      { sentence: "How many coins do you have?", chunks: ["How many","coins","do you have?"] },
      { sentence: "I have a lot of coins.", chunks: ["I have","a lot of","coins."] },
      { sentence: "My brother gets up at six forty-five.", chunks: ["My brother","gets up","at six forty-five."] },
      { sentence: "Does he have breakfast at seven?", chunks: ["Does he","have breakfast","at seven?"] },
      { sentence: "No, he doesn't. He has breakfast at seven thirty.", chunks: ["No, he doesn't. He","has breakfast","at seven thirty."] },
      { sentence: "She does her homework at eight.", chunks: ["She does","her homework","at eight."] },
      { sentence: "Mom goes to the shop on Sundays.", chunks: ["Mom goes","to the shop","on Sundays."] },
      { sentence: "I don't have enough money.", chunks: ["I don't have","enough","money."] },
      { sentence: "Can you lend me ten dollars?", chunks: ["Can you","lend me","ten dollars?"] },
      { sentence: "I earn money by washing the dishes.", chunks: ["I earn money","by washing","the dishes."] },
      { sentence: "Don't spend all your money.", chunks: ["Don't spend","all","your money."] },
      { sentence: "Two plus five is seven.", chunks: ["Two","plus five","is seven."] },
      { sentence: "Would you like some extra sauce?", chunks: ["Would you like","some extra","sauce?"] },
      { sentence: "Starfruit is an expensive fruit.", chunks: ["Starfruit","is an","expensive fruit."] },
      { sentence: "The banker counts the money.", chunks: ["The banker","counts","the money."] },
      { sentence: "Dad pays the bill after dinner.", chunks: ["Dad pays","the bill","after dinner."] },
    ],
    reading: [
      {
        passage: "In Stardew Valley, you can earn gold on your farm. Every evening, you put your crops in the shipping bin. The next morning, you get the gold. Parsnips are cheap, but starfruit is an expensive fruit. One starfruit can get you a lot of gold! Pierre's shop opens at nine. You can spend your gold on seeds there. But don't spend all of it. You need some for new tools, too.",
        questions: [
          { q: "When do you put your crops in the shipping bin?", choices: ["Every evening","Every morning","At nine","On Sundays"], answer: "Every evening" },
          { q: "Which one is an expensive fruit?", choices: ["Starfruit","Parsnips","Seeds","Tools"], answer: "Starfruit" },
          { q: "What time does Pierre's shop open?", choices: ["At nine","At seven","In the evening","At noon"], answer: "At nine" },
          { q: "In the story, what can you spend your gold on at Pierre's shop?", choices: ["Seeds","Starfruit","Gold","A farm"], answer: "Seeds" },
        ]
      },
      {
        passage: "Ken is in the sixth grade. He gets fifty dollars every week from his mom. He doesn't spend it all. He puts twenty dollars in his piggy bank. He spends a few dollars on snacks. On Saturdays, he washes his dad's car and earns an extra thirty dollars. Now he has enough money for a new basketball. \"I can buy it myself!\" he says.",
        questions: [
          { q: "How much money does Ken get from his mom every week?", choices: ["Fifty dollars","Twenty dollars","Thirty dollars","A few dollars"], answer: "Fifty dollars" },
          { q: "How does Ken earn extra money?", choices: ["He washes his dad's car","He sells snacks","He helps at a shop","He plays basketball"], answer: "He washes his dad's car" },
          { q: "How much does he put in his piggy bank every week?", choices: ["Twenty dollars","Fifty dollars","Thirty dollars","Ten dollars"], answer: "Twenty dollars" },
          { q: "What does Ken have enough money for now?", choices: ["A new basketball","A piggy bank","A new car","A new game"], answer: "A new basketball" },
        ]
      },
      {
        passage: "Ms. Chen is a banker. She gets up at six fifteen and has breakfast at six forty-five. She goes to work at seven thirty. At the bank, she counts a lot of money and helps people. She has lunch at twelve thirty. She goes home at five and has dinner at six thirty. She goes to bed at ten. She is busy, but she likes her job.",
        questions: [
          { q: "What time does Ms. Chen get up?", choices: ["At six fifteen","At six forty-five","At seven thirty","At ten"], answer: "At six fifteen" },
          { q: "Does Ms. Chen have lunch at twelve?", choices: ["No, she doesn't. She has lunch at twelve thirty.","Yes, she does.","No, she doesn't. She has lunch at twelve.","Yes, she is."], answer: "No, she doesn't. She has lunch at twelve thirty." },
          { q: "What does she do at the bank?", choices: ["She counts money and helps people","She cooks lunch","She sells seeds","She teaches English"], answer: "She counts money and helps people" },
          { q: "What time does she go to bed?", choices: ["At ten","At five","At six thirty","At twelve thirty"], answer: "At ten" },
        ]
      },
      {
        passage: "Amy and her brother go to the night market. Amy would like some fried chicken. It's sixty dollars. Her brother would like some bubble tea. It's fifty dollars. \"Sixty plus fifty is one hundred and ten,\" Amy says. They only have one hundred dollars. It's not enough! Then they see a sign: \"Chicken and tea, only ninety dollars!\" \"What a good deal!\" they say.",
        questions: [
          { q: "How much is the fried chicken?", choices: ["Sixty dollars","Fifty dollars","Ninety dollars","One hundred dollars"], answer: "Sixty dollars" },
          { q: "What would Amy's brother like?", choices: ["Some bubble tea","Some fried chicken","Some noodles","Some juice"], answer: "Some bubble tea" },
          { q: "How much money do they have?", choices: ["One hundred dollars","One hundred and ten dollars","Ninety dollars","Sixty dollars"], answer: "One hundred dollars" },
          { q: "Why is it a good deal?", choices: ["Chicken and tea are only ninety dollars","The tea is free","They have a lot of money","The chicken is fifty dollars"], answer: "Chicken and tea are only ninety dollars" },
        ]
      },
      {
        passage: "Tom wants a new game. It costs one thousand dollars, but he only has six hundred. He asks his sister, \"Can you lend me four hundred dollars?\" His sister says, \"OK, but you have to pay me back.\" Now Tom has a debt. Every Sunday, he helps Grandma in her garden, and she gives him one hundred dollars. After four weeks, he pays back all the money. His sister says, \"Good job!\"",
        questions: [
          { q: "Who lends Tom the money?", choices: ["His sister","His grandma","His mom","His friend"], answer: "His sister" },
          { q: "How much money does Tom need from his sister?", choices: ["Four hundred dollars","Six hundred dollars","One thousand dollars","One hundred dollars"], answer: "Four hundred dollars" },
          { q: "What does Tom do every Sunday?", choices: ["He helps Grandma in her garden","He plays the new game","He goes to the shop","He washes the car"], answer: "He helps Grandma in her garden" },
          { q: "How many weeks does Tom need to pay back the money?", choices: ["Four weeks","One week","Six weeks","Ten weeks"], answer: "Four weeks" },
        ]
      },
    ]
  },
  "2026-12-2": {            // 12 月第2週 冬天與衣物 · 學校 Unit 4 收尾＋期末複習：第三人稱 wears / puts on / goes、Does she…? Yes, she does.、First / Next / Then / Lastly
    listenBlank: [
      { full: "I lost a button on my coat.", display: "I lost a ___ on my coat.", answer: "button", exclude: ["belt","hanger"] },
      { full: "I put on my pajamas before bed.", display: "I put on my ___ before bed.", answer: "pajamas", exclude: ["clothes","jeans","underwear","shoe","belt","clothing"] },
      { full: "I can't find my left shoe.", display: "I can't find my left ___.", answer: "shoe", exclude: ["button","belt","hanger"] },
      { full: "My winter coats are in the closet.", display: "My winter coats are in the ___.", answer: "closet", exclude: ["dresser","dryer"] },
      { full: "Mom cleans the table with a wet cloth.", display: "Mom cleans the table with a wet ___.", answer: "cloth", exclude: ["hanger","button","belt","cotton"] },
      { full: "This sofa is soft and comfortable.", display: "This sofa is soft and ___.", answer: "comfortable", exclude: ["beautiful","fashionable","good looking","nice looking","handsome","extra large"] },
      { full: "My socks are in the top drawer of the dresser.", display: "My socks are in the top drawer of the ___.", answer: "dresser", exclude: ["closet","dryer","heater"] },
      { full: "Put the wet clothes in the dryer.", display: "Put the wet clothes in the ___.", answer: "dryer", exclude: ["closet","dresser","heater"] },
      { full: "Hang your jacket on a hanger.", display: "Hang your jacket on a ___.", answer: "hanger", exclude: ["belt","branch","button","heater"] },
      { full: "It's cold. Please turn on the heater.", display: "It's cold. Please turn on the ___.", answer: "heater", exclude: ["dryer"] },
      { full: "Pack some clean underwear for the trip.", display: "Pack some clean ___ for the trip.", answer: "underwear", exclude: ["clothes","pajamas","jeans","clothing","cotton","cloth"] },
      { full: "The snow on the mountain is beautiful.", display: "The snow on the mountain is ___.", answer: "beautiful", exclude: ["comfortable","fashionable","handsome","good looking","nice looking"] },
      { full: "She sings beautifully.", display: "She sings ___.", answer: "beautifully", exclude: ["twice"] },
      { full: "The prince in the story is good looking.", display: "The prince in the story is ___.", answer: "good looking", exclude: ["handsome","beautiful","nice looking","fashionable","comfortable"] },
      { full: "That is a nice looking jacket.", display: "That is a ___ jacket.", answer: "nice looking", exclude: ["good looking","beautiful","comfortable","fashionable","handsome","extra large","cotton","cloth"] },
      { full: "My dad wears extra large T-shirts.", display: "My dad wears ___ T-shirts.", answer: "extra large", exclude: ["comfortable","fashionable","beautiful","nice looking","good looking","cotton","handsome"] },
      { full: "These jeans are too big. I need a belt.", display: "These jeans are too big. I need a ___.", answer: "belt", exclude: ["button","hanger"] },
      { full: "I wash my clothes on Sundays.", display: "I wash my ___ on Sundays.", answer: "clothes", exclude: ["clothing","jeans","pajamas","underwear","shoe","belt","cloth","hanger"] },
      { full: "This shop sells winter clothing.", display: "This shop sells winter ___.", answer: "clothing", exclude: ["clothes","jeans","pajamas","underwear","cotton","cloth"] },
      { full: "My T-shirt is made of cotton.", display: "My T-shirt is made of ___.", answer: "cotton", exclude: ["cloth"] },
      { full: "He wears blue jeans on weekends.", display: "He wears blue ___ on weekends.", answer: "jeans", exclude: ["clothes","pajamas","underwear","clothing","cotton","cloth"] },
      { full: "I like the style of your new jacket.", display: "I like the ___ of your new jacket.", answer: "style", exclude: ["button","belt","cloth","cotton"] },
      { full: "The new teacher is tall and handsome.", display: "The new teacher is tall and ___.", answer: "handsome", exclude: ["good looking","beautiful","nice looking","fashionable","comfortable"] },
      { full: "The food is good, and the service is fast.", display: "The food is good, and the ___ is fast.", answer: "service" },
      { full: "I brush my teeth twice a day.", display: "I brush my teeth ___ a day.", answer: "twice" },
      { full: "There is snow on the tree branch.", display: "There is snow on the tree ___.", answer: "branch", exclude: ["hanger"] },
      { full: "My cat sleeps beside the heater.", display: "My cat sleeps ___ the heater.", answer: "beside", exclude: ["besides"] },
      { full: "Besides a coat, you need a hat and gloves.", display: "___ a coat, you need a hat and gloves.", answer: "besides", exclude: ["beside"] },
      { full: "Taiwan has a warm climate.", display: "Taiwan has a warm ___.", answer: "climate", exclude: ["style"] },
      { full: "Her new boots are very fashionable.", display: "Her new boots are very ___.", answer: "fashionable", exclude: ["comfortable","beautiful","handsome","good looking","nice looking","extra large"] },
    ],
    reorder: [
      { sentence: "It's cold, so put on your coat.", chunks: ["It's cold,","so put on","your coat."] },
      { sentence: "My brother puts on his jacket.", chunks: ["My brother","puts on","his jacket."] },
      { sentence: "She wears her pajamas at night.", chunks: ["She wears","her pajamas","at night."] },
      { sentence: "Does he wear jeans on weekends?", chunks: ["Does he","wear jeans","on weekends?"] },
      { sentence: "No, he doesn't. He wears shorts.", chunks: ["No, he doesn't.","He wears","shorts."] },
      { sentence: "Mom washes the clothes on Sundays.", chunks: ["Mom washes","the clothes","on Sundays."] },
      { sentence: "Put the wet clothes in the dryer.", chunks: ["Put","the wet clothes","in the dryer."] },
      { sentence: "My coats are in the closet.", chunks: ["My coats","are in","the closet."] },
      { sentence: "Hang your jacket on the hanger.", chunks: ["Hang","your jacket","on the hanger."] },
      { sentence: "Please turn on the heater.", chunks: ["Please","turn on","the heater."] },
      { sentence: "These shoes are very comfortable.", chunks: ["These shoes","are very","comfortable."] },
      { sentence: "My T-shirt is made of cotton.", chunks: ["My T-shirt","is made of","cotton."] },
      { sentence: "I need a belt for my jeans.", chunks: ["I need","a belt","for my jeans."] },
      { sentence: "What time does she go to bed?", chunks: ["What time","does she","go to bed?"] },
      { sentence: "Does she go to bed at nine?", chunks: ["Does she","go to bed","at nine?"] },
      { sentence: "Yes, she does. She goes to bed at nine.", chunks: ["Yes, she does.","She goes to bed","at nine."] },
      { sentence: "Would you like some hot soup?", chunks: ["Would you like","some","hot soup?"] },
      { sentence: "We go swimming twice a week.", chunks: ["We go swimming","twice","a week."] },
      { sentence: "The dog sleeps beside the heater.", chunks: ["The dog sleeps","beside","the heater."] },
      { sentence: "Taiwan has a warm climate.", chunks: ["Taiwan has","a warm","climate."] },
    ],
    reading: [
      {
        passage: "It's winter in Stardew Valley. There is snow on every tree branch, and no crops grow outside. Every morning, the farmer gets up at six and puts on his warm coat. He feeds his chickens. Then he goes to the mines to find copper and iron. In the evening, he goes home and sits beside the fire. On the twenty-fifth day of winter, the town has a big party, and everyone gives a gift.",
        questions: [
          { q: "What time does the farmer get up?", choices: ["At six","At seven","In the evening","At twenty-five"], answer: "At six" },
          { q: "Where does the farmer go after he feeds his chickens?", choices: ["To the mines","To the beach","To bed","To school"], answer: "To the mines" },
          { q: "Where does he sit in the evening?", choices: ["Beside the fire","In the mines","On a tree branch","In the snow"], answer: "Beside the fire" },
          { q: "What does everyone do at the big party?", choices: ["Everyone gives a gift","Everyone plants crops","Everyone goes to the mines","Everyone feeds chickens"], answer: "Everyone gives a gift" },
        ]
      },
      {
        passage: "Lisa goes to a clothing shop with her mom. It's cold, so she needs a new coat. She likes a red coat. It's beautiful, but it's too small. The woman in the shop gives her a bigger one. \"This one is warm and comfortable,\" Lisa says. Her mom buys it. Lisa also gets a belt for her jeans. The service in the shop is very good, so they say \"Thank you\" and smile.",
        questions: [
          { q: "Why does Lisa need a new coat?", choices: ["Because it's cold","Because it's hot","Because her coat is red","Because she likes belts"], answer: "Because it's cold" },
          { q: "What's wrong with the red coat?", choices: ["It's too small","It's too big","It's too long","It's not beautiful"], answer: "It's too small" },
          { q: "What else does Lisa get?", choices: ["A belt for her jeans","A red hat","New shoes","Some pajamas"], answer: "A belt for her jeans" },
          { q: "How is the service in the shop?", choices: ["Very good","Very slow","Not good","Very cold"], answer: "Very good" },
        ]
      },
      {
        passage: "Ben's grandpa lives in Canada. The climate there is very cold in winter. Grandpa gets up at seven. He has hot tea and toast for breakfast. Before he goes out, he puts on a hat, gloves, and a thick coat. He walks his dog twice a day. At night, he turns on the heater and reads a book. He goes to bed at ten.",
        questions: [
          { q: "What is the climate like in Canada in winter?", choices: ["Very cold","Very hot","Warm","Rainy"], answer: "Very cold" },
          { q: "What does Grandpa have for breakfast?", choices: ["Hot tea and toast","Noodles and soup","Milk and a sandwich","Rice and eggs"], answer: "Hot tea and toast" },
          { q: "How many times a day does he walk his dog?", choices: ["Twice","Once","Three times","Ten times"], answer: "Twice" },
          { q: "Does Grandpa go to bed at nine?", choices: ["No, he doesn't. He goes to bed at ten.","Yes, he does.","No, he doesn't. He goes to bed at seven.","Yes, he is."], answer: "No, he doesn't. He goes to bed at ten." },
        ]
      },
      {
        passage: "On Sundays, Amy helps her mom with the clothes. First, they wash the clothes. Next, they put the wet clothes in the dryer. Then, Amy hangs the shirts on hangers and puts them in the closet. Lastly, she puts her socks and underwear in the dresser. Her pajamas are clean and soft now. \"I love clean clothes!\" she says.",
        questions: [
          { q: "When does Amy help her mom with the clothes?", choices: ["On Sundays","On Mondays","Every night","At seven"], answer: "On Sundays" },
          { q: "Where do they put the wet clothes?", choices: ["In the dryer","In the closet","In the dresser","On the bed"], answer: "In the dryer" },
          { q: "After the clothes are dry, where does Amy put the shirts?", choices: ["In the closet","In the dryer","In the dresser","In her bag"], answer: "In the closet" },
          { q: "What does Amy do last?", choices: ["She puts her socks and underwear in the dresser","She washes the clothes","She puts the clothes in the dryer","She goes to bed"], answer: "She puts her socks and underwear in the dresser" },
        ]
      },
      {
        passage: "Mia likes fashionable clothes. She often wears a nice looking jacket and blue jeans. Her brother Kevin doesn't care about style. He wears a comfortable gray sweater every day. \"Is that your only sweater?\" Mia asks. \"No, I have three gray sweaters. They all look the same!\" Kevin says. Their mom laughs. \"Kevin, you look handsome in any clothes.\"",
        questions: [
          { q: "Who likes fashionable clothes?", choices: ["Mia","Kevin","Mom","Dad"], answer: "Mia" },
          { q: "What does Kevin wear every day?", choices: ["A comfortable gray sweater","A nice looking jacket","Blue jeans","A new coat"], answer: "A comfortable gray sweater" },
          { q: "How many sweaters does Kevin have?", choices: ["Three","One","Two","Four"], answer: "Three" },
          { q: "What does Mom say?", choices: ["Kevin looks handsome in any clothes","Kevin needs a new sweater","Mia's jacket is too big","Kevin is fashionable"], answer: "Kevin looks handsome in any clothes" },
        ]
      },
    ]
  },
  "2026-12-3": {            // 12 月第3週 聖誕與禮物 · 學校 Unit 4 總複習：第三人稱 goes / gets / does、Does she…? No, she doesn't.、We / My brother and I 動詞不變、You're an early bird.
    listenBlank: [
      { full: "There is a little angel on top of the tree.", display: "There is a little ___ on top of the tree.", answer: "angel", exclude: ["bell","candle","chocolate","cream"] },
      { full: "Would you like some hot chocolate?", display: "Would you like some hot ___?", answer: "chocolate", exclude: ["cream"] },
      { full: "We put up a Christmas tree every December.", display: "We put up a ___ tree every December.", answer: "Christmas", exclude: ["christmas","christmas eve","Christmas Eve","thanksgiving","Thanksgiving","large","special"] },
      { full: "On Christmas Eve, we have a big dinner at Grandma's house.", display: "On ___, we have a big dinner at Grandma's house.", answer: "Christmas Eve", exclude: ["christmas","Christmas","christmas eve","thanksgiving","Thanksgiving"] },
      { full: "My aunt sings at church on Sundays.", display: "My aunt sings at ___ on Sundays.", answer: "church" },
      { full: "They pray for peace before dinner.", display: "They ___ for peace before dinner.", answer: "pray", exclude: ["hurry"] },
      { full: "Did you receive my card?", display: "Did you ___ my card?", answer: "receive", exclude: ["decorate","forgive"] },
      { full: "Today is a special day. It's my birthday!", display: "Today is a ___ day. It's my birthday!", answer: "special", exclude: ["peaceful","large","christmas","Christmas","thanksgiving","Thanksgiving"] },
      { full: "There are several gifts under the tree.", display: "There are ___ gifts under the tree.", answer: "several", exclude: ["large","special","whatever","generous","chocolate","christmas","Christmas","christmas eve","Christmas Eve","thanksgiving","Thanksgiving"] },
      { full: "Put some cream on the cake.", display: "Put some ___ on the cake.", answer: "cream", exclude: ["chocolate","candle","angel"] },
      { full: "The teacher gives each child a candy cane.", display: "The teacher gives ___ child a candy cane.", answer: "each", exclude: ["either"] },
      { full: "There are two cakes. You can have either one.", display: "There are two cakes. You can have ___ one.", answer: "either", exclude: ["each","whatever","large","special"] },
      { full: "What else do you want for Christmas?", display: "What ___ do you want for Christmas?", answer: "else", exclude: ["chocolate","cream","bell","candle","bench","angel"] },
      { full: "We have to hurry. The party starts at six.", display: "We have to ___. The party starts at six.", answer: "hurry", exclude: ["pray","decorate","forgive"] },
      { full: "Can I have a large hot chocolate, please?", display: "Can I have a ___ hot chocolate, please?", answer: "large", exclude: ["special","generous"] },
      { full: "The bathroom is on your left.", display: "The bathroom is on your ___.", answer: "left" },
      { full: "I can hear the church bell.", display: "I can hear the church ___.", answer: "bell" },
      { full: "My cousin goes to the movies with her boyfriend.", display: "My cousin goes to the movies with her ___.", answer: "boyfriend", exclude: ["girlfriend","church"] },
      { full: "Mom lights a candle on the table.", display: "Mom lights a ___ on the table.", answer: "candle" },
      { full: "Let's decorate the tree with lights and bells.", display: "Let's ___ the tree with lights and bells.", answer: "decorate" },
      { full: "I like all sweets, especially chocolate.", display: "I like all sweets, ___ chocolate.", answer: "especially" },
      { full: "My brother buys a gift for his girlfriend.", display: "My brother buys a gift for his ___.", answer: "girlfriend", exclude: ["boyfriend","church"] },
      { full: "The children shout with joy.", display: "The children shout with ___.", answer: "joy" },
      { full: "We wish for peace in the world.", display: "We wish for ___ in the world.", answer: "peace", exclude: ["joy"] },
      { full: "The snowy town is quiet and peaceful.", display: "The snowy town is quiet and ___.", answer: "peaceful", exclude: ["special","large"] },
      { full: "In America, people eat turkey on Thanksgiving.", display: "In America, people eat turkey on ___.", answer: "Thanksgiving", exclude: ["thanksgiving","christmas","Christmas","christmas eve","Christmas Eve"] },
      { full: "You can eat whatever you like.", display: "You can eat ___ you like.", answer: "whatever", exclude: ["chocolate","cream"] },
      { full: "Grandpa sits on a bench in the park.", display: "Grandpa sits on a ___ in the park.", answer: "bench" },
      { full: "I'm sorry. Please forgive me.", display: "I'm sorry. Please ___ me.", answer: "forgive" },
      { full: "Uncle Tom is generous. He gives gifts to everyone.", display: "Uncle Tom is ___. He gives gifts to everyone.", answer: "generous", exclude: ["special","peaceful","large"] },
    ],
    reorder: [
      { sentence: "We decorate the tree on Christmas Eve.", chunks: ["We decorate","the tree","on Christmas Eve."] },
      { sentence: "She lights a candle at night.", chunks: ["She lights","a candle","at night."] },
      { sentence: "He gives his sister some chocolate.", chunks: ["He gives","his sister","some chocolate."] },
      { sentence: "What else do you want?", chunks: ["What else","do you","want?"] },
      { sentence: "Does she go to church on Sundays?", chunks: ["Does she","go to church","on Sundays?"] },
      { sentence: "She goes to church at nine.", chunks: ["She goes","to church","at nine."] },
      { sentence: "The party starts at six.", chunks: ["The party","starts","at six."] },
      { sentence: "Each child gets a gift.", chunks: ["Each child","gets","a gift."] },
      { sentence: "I receive several cards every year.", chunks: ["I receive","several cards","every year."] },
      { sentence: "My brother and I have dinner at six.", chunks: ["My brother and I","have dinner","at six."] },
      { sentence: "Turn left at the church.", chunks: ["Turn left","at","the church."] },
      { sentence: "My dad sits on the bench.", chunks: ["My dad","sits on","the bench."] },
      { sentence: "Would you like some cream?", chunks: ["Would you like","some","cream?"] },
      { sentence: "What time does he get up?", chunks: ["What time","does he","get up?"] },
      { sentence: "Does he go to bed at ten? No, he doesn't.", chunks: ["Does he go to bed","at ten?","No, he doesn't."] },
      { sentence: "Grandma is very generous.", chunks: ["Grandma","is very","generous."] },
      { sentence: "The town is quiet and peaceful.", chunks: ["The town is","quiet and","peaceful."] },
      { sentence: "You can have either cake.", chunks: ["You can have","either","cake."] },
      { sentence: "I like sweets, especially chocolate.", chunks: ["I like sweets,","especially","chocolate."] },
      { sentence: "Please forgive me.", chunks: ["Please","forgive","me."] },
    ],
    reading: [
      {
        passage: "It's winter in Stardew Valley. The farmer wants to give a gift to each friend in town. He gets up early and goes to the mines. He finds several shiny stones. Then he goes home and bakes a chocolate cake for his old neighbor. In the evening, everyone meets in the town square. There are bells and candles everywhere. The farmer is very generous, so his friends are full of joy.",
        questions: [
          { q: "What does the farmer find in the mines?", choices: ["Several shiny stones","A chocolate cake","Bells and candles","His old neighbor"], answer: "Several shiny stones" },
          { q: "Who is the chocolate cake for?", choices: ["His old neighbor","His dog","His teacher","His chickens"], answer: "His old neighbor" },
          { q: "What is in the town square?", choices: ["Bells and candles","Chickens and cows","Shiny stones","Snow and crops"], answer: "Bells and candles" },
          { q: "Why are his friends full of joy?", choices: ["Because the farmer is very generous","Because it's very cold","Because the mines are open","Because they get up early"], answer: "Because the farmer is very generous" },
        ]
      },
      {
        passage: "On Christmas Eve, Amy doesn't go to bed at nine. She stays up late with her family. At six, they have a large dinner. After dinner, they decorate the tree with angels and bells. At eleven, they go to church and pray for peace. Amy goes to bed at twelve thirty. She is tired, but she is very happy.",
        questions: [
          { q: "Does Amy go to bed at nine on Christmas Eve?", choices: ["No, she doesn't. She goes to bed at twelve thirty.","Yes, she does.","No, she doesn't. She goes to bed at six.","Yes, she is."], answer: "No, she doesn't. She goes to bed at twelve thirty." },
          { q: "What time do they have dinner?", choices: ["At six","At nine","At eleven","At twelve thirty"], answer: "At six" },
          { q: "What do they decorate the tree with?", choices: ["Angels and bells","Candles and chocolate","Cards and cream","Lights and stars"], answer: "Angels and bells" },
          { q: "Where do they go at eleven?", choices: ["To church","To bed","To school","To the park"], answer: "To church" },
        ]
      },
      {
        passage: "Ben wants to buy gifts for his family. His sister likes sweets, especially chocolate, so he buys her a box of chocolate. His grandpa sits on a bench in the park every morning, so Ben buys him a warm scarf. \"What else do I need?\" Ben thinks. \"Oh! A card for Mom.\" He makes a card and draws a little angel on it. Mom receives the card and smiles.",
        questions: [
          { q: "What does Ben buy for his sister?", choices: ["A box of chocolate","A warm scarf","A card","A little angel"], answer: "A box of chocolate" },
          { q: "Where does Grandpa sit every morning?", choices: ["On a bench in the park","At church","In the kitchen","At school"], answer: "On a bench in the park" },
          { q: "What does Ben draw on the card?", choices: ["A little angel","A bell","A candle","A tree"], answer: "A little angel" },
          { q: "Who receives the card?", choices: ["Mom","Grandpa","His sister","Ben"], answer: "Mom" },
        ]
      },
      {
        passage: "There are two pieces of cake on the table: a chocolate one and a cream one. Tom and his little brother Sam both want the chocolate cake. \"It's mine!\" Tom shouts. Sam starts to cry. Then Tom feels bad. \"Sorry, Sam. Please forgive me. You can have whatever you like.\" Sam takes the chocolate cake, and Tom takes the cream cake. Now the house is peaceful again.",
        questions: [
          { q: "What cakes are on the table?", choices: ["A chocolate one and a cream one","Two chocolate ones","Two cream ones","A fruit one and a cream one"], answer: "A chocolate one and a cream one" },
          { q: "Why does Sam cry?", choices: ["Because Tom shouts at him","Because the cake is bad","Because he is sick","Because Mom is angry"], answer: "Because Tom shouts at him" },
          { q: "What does Tom say to Sam?", choices: ["Please forgive me.","It's my birthday.","Hurry up!","Good night."], answer: "Please forgive me." },
          { q: "Which cake does Tom take?", choices: ["The cream cake","The chocolate cake","Both cakes","No cake"], answer: "The cream cake" },
        ]
      },
      {
        passage: "Mia lives in New York. In November, her family has Thanksgiving dinner. They eat turkey and say thank you for all the good things. In December, they get ready for Christmas. Mia gets up at seven and goes to school. After school, she hurries home and decorates cookies with her mom. On Christmas morning, she gets up at six. She wants to open her gifts! Her mom laughs and says, \"You're an early bird today!\"",
        questions: [
          { q: "What do they eat for Thanksgiving dinner?", choices: ["Turkey","Dumplings","Pizza","Noodles"], answer: "Turkey" },
          { q: "What does Mia do after school in December?", choices: ["She decorates cookies with her mom","She goes to church","She goes to bed","She opens her gifts"], answer: "She decorates cookies with her mom" },
          { q: "What time does Mia get up on Christmas morning?", choices: ["At six","At seven","At eight","At nine"], answer: "At six" },
          { q: "Why does Mom say \"You're an early bird today\"?", choices: ["Because Mia gets up early","Because Mia likes birds","Because Mia eats turkey","Because Mia goes to bed early"], answer: "Because Mia gets up early" },
        ]
      },
    ]
  },
  "2026-12-4": {            // 12 月第4週 跨年與願望 · 學校模擬卷（一）：does / can 後面用原形、What would you like to eat?、go swimming once a week、build / break / end
    listenBlank: [
      { full: "What time does the party begin?", display: "What time does the party ___?", answer: "begin", exclude: ["end"] },
      { full: "It's the end of the year. Let's make a plan!", display: "It's the ___ of the year. Let's make a plan!", answer: "end", exclude: ["eve","event","flag","country","dream","desire"] },
      { full: "We watch the fireworks on New Year's Eve.", display: "We watch the fireworks on New Year's ___.", answer: "Eve", exclude: ["eve","flag","event","dream","wish"] },
      { full: "There is a flag in front of our school.", display: "There is a ___ in front of our school.", answer: "flag", exclude: ["brick","bar","jam"] },
      { full: "I can see a rainbow. It's my lucky day!", display: "I can see a rainbow. It's my ___ day!", answer: "lucky", exclude: ["dream"] },
      { full: "On New Year's Eve, we go to bed at midnight.", display: "On New Year's Eve, we go to bed at ___.", answer: "midnight", exclude: ["Kaohsiung"] },
      { full: "We don't go to school on New Year's Day.", display: "We don't go to school on ___.", answer: "New Year's Day", exclude: ["new year's day"] },
      { full: "Close your eyes and make a wish.", display: "Close your eyes and make a ___.", answer: "wish", exclude: ["promise","dream","flag","brick","bar","event"] },
      { full: "Happy New Year, everybody!", display: "Happy New Year, ___!", answer: "everybody", exclude: ["everyone","everything","everywhere","Kaohsiung","country","countryside"] },
      { full: "I want to say thank you to everyone.", display: "I want to say thank you to ___.", answer: "everyone", exclude: ["everybody","everything","him","Kaohsiung"] },
      { full: "Thank you for everything, Mom.", display: "Thank you for ___, Mom.", answer: "everything", exclude: ["him","everyone","everybody","jam","attention","ever"] },
      { full: "The bird flies high in the sky.", display: "The bird flies ___ in the sky.", answer: "high", exclude: ["everywhere","next"] },
      { full: "This is my brother. I play basketball with him.", display: "This is my brother. I play basketball with ___.", answer: "him", exclude: ["everyone","everybody","everything"] },
      { full: "The cat is in back of the sofa.", display: "The cat is ___ the sofa.", answer: "in back of" },
      { full: "I'd like some bread and jam, please.", display: "I'd like some bread and ___, please.", answer: "jam", exclude: ["everything"] },
      { full: "My grandma lives in Kaohsiung.", display: "My grandma lives in ___.", answer: "Kaohsiung", exclude: ["kaohsiung"] },
      { full: "Pay attention to the teacher, please.", display: "Pay ___ to the teacher, please.", answer: "attention", exclude: ["everything","everyone","everybody"] },
      { full: "You win! Congratulations!", display: "You win! ___!", answer: "Congratulations", exclude: ["congratulation","lucky","everybody","everyone","everything","everywhere"] },
      { full: "Japan is a beautiful country.", display: "Japan is a beautiful ___.", answer: "country", exclude: ["countryside","dream","flag","event","wish"] },
      { full: "There are many farms in the countryside.", display: "There are many farms in the ___.", answer: "countryside", exclude: ["country","dream","event","flag"] },
      { full: "My dream is to be a pilot.", display: "My ___ is to be a pilot.", answer: "dream", exclude: ["wish","desire","promise","everything"] },
      { full: "The New Year party is a big event at our school.", display: "The New Year party is a big ___ at our school.", answer: "event", exclude: ["dream","promise","wish","flag","brick","bar","country"] },
      { full: "Do you ever get up at five?", display: "Do you ___ get up at five?", answer: "ever" },
      { full: "There are people everywhere in the park.", display: "There are people ___ in the park.", answer: "everywhere", exclude: ["high","ever","next"] },
      { full: "See you next year!", display: "See you ___ year!", answer: "next", exclude: ["everybody","everyone"] },
      { full: "A good friend always keeps a promise.", display: "A good friend always keeps a ___.", answer: "promise", exclude: ["dream","flag","wish","bar","brick"] },
      { full: "Can I have a chocolate bar?", display: "Can I have a chocolate ___?", answer: "bar", exclude: ["brick","flag","event","dream","jam"] },
      { full: "The third little pig lives in a brick house.", display: "The third little pig lives in a ___ house.", answer: "brick", exclude: ["high","lucky","country","countryside","dream","next"] },
      { full: "Work hard, and you can achieve your goals.", display: "Work hard, and you can ___ your goals.", answer: "achieve", exclude: ["end","begin","wish","promise","desire","dream"] },
      { full: "She has a strong desire to win.", display: "She has a strong ___ to win.", answer: "desire", exclude: ["wish","dream","promise"] },
    ],
    reorder: [
      { sentence: "We make a wish at midnight.", chunks: ["We make","a wish","at midnight."] },
      { sentence: "The show begins at eight.", chunks: ["The show","begins","at eight."] },
      { sentence: "What time does it end?", chunks: ["What time","does it","end?"] },
      { sentence: "Everyone is happy on New Year's Day.", chunks: ["Everyone","is happy","on New Year's Day."] },
      { sentence: "He has some bread and jam.", chunks: ["He has","some bread","and jam."] },
      { sentence: "My uncle goes to Kaohsiung on weekends.", chunks: ["My uncle","goes to Kaohsiung","on weekends."] },
      { sentence: "Would you like a chocolate bar?", chunks: ["Would you like","a chocolate","bar?"] },
      { sentence: "What would you like to eat?", chunks: ["What would","you like","to eat?"] },
      { sentence: "He can go swimming once a week.", chunks: ["He can","go swimming","once a week."] },
      { sentence: "My brother and I get up at seven.", chunks: ["My brother and I","get up","at seven."] },
      { sentence: "Does your dad get up early?", chunks: ["Does your dad","get up","early?"] },
      { sentence: "Please pay attention to him.", chunks: ["Please","pay attention","to him."] },
      { sentence: "The flag is very high.", chunks: ["The flag","is very","high."] },
      { sentence: "I have everything I need.", chunks: ["I have","everything","I need."] },
      { sentence: "She can go to bed early.", chunks: ["She can","go to bed","early."] },
      { sentence: "I want to build good habits.", chunks: ["I want to","build","good habits."] },
      { sentence: "It's the end of the year.", chunks: ["It's","the end","of the year."] },
      { sentence: "My dream is to be a singer.", chunks: ["My dream","is to be","a singer."] },
      { sentence: "See you next year, everybody!", chunks: ["See you","next year,","everybody!"] },
      { sentence: "They live in the countryside.", chunks: ["They live","in","the countryside."] },
    ],
    reading: [
      {
        passage: "It's the last day of winter in Stardew Valley. The farmer has big dreams for next year. First, he wants to grow blueberries and pumpkins. Next, he wants to make ten gold bars. Then, he wants to build a barn for his cows. \"I can't do everything in one day,\" he says, \"but I can do one thing every day.\" He feeds his cat and goes to bed at midnight.",
        questions: [
          { q: "What does the farmer want to grow?", choices: ["Blueberries and pumpkins","Corn and tomatoes","Potatoes and rice","Apples and grapes"], answer: "Blueberries and pumpkins" },
          { q: "How many gold bars does he want to make?", choices: ["Ten","One","Two","Twelve"], answer: "Ten" },
          { q: "Who is the barn for?", choices: ["His cows","His cat","His chickens","His friends"], answer: "His cows" },
          { q: "What time does he go to bed?", choices: ["At midnight","At nine","At ten thirty","At noon"], answer: "At midnight" },
        ]
      },
      {
        passage: "On New Year's Eve, Kevin and his family go to Kaohsiung. The show begins at eight. There are people everywhere! Kevin's sister is little and can't see, so Dad holds her up high. Everyone counts down, \"Three, two, one! Happy New Year!\" At midnight, there are fireworks in the sky. The event ends at twelve thirty. Kevin is tired, but he is very happy.",
        questions: [
          { q: "What time does the show begin?", choices: ["At eight","At nine","At midnight","At twelve thirty"], answer: "At eight" },
          { q: "Does the event end at midnight?", choices: ["No, it doesn't. It ends at twelve thirty.","Yes, it does.","No, it doesn't. It ends at eight.","Yes, they do."], answer: "No, it doesn't. It ends at twelve thirty." },
          { q: "Why does Dad hold Kevin's sister up?", choices: ["Because she can't see","Because she is tired","Because she is hungry","Because she is sick"], answer: "Because she can't see" },
          { q: "What do people see at midnight?", choices: ["Fireworks","A flag","A rainbow","Snow"], answer: "Fireworks" },
        ]
      },
      {
        passage: "It's the end of the year. Amy watches TV every night and goes to bed at eleven thirty. She doesn't have enough sleep. \"I want to break this bad habit,\" she says. She has a goal: to go to bed at nine thirty every day. She makes a promise to her mom. Two weeks later, Amy gets up early and has breakfast every day. \"Congratulations!\" says Mom. \"You did it!\"",
        questions: [
          { q: "What is Amy's bad habit?", choices: ["She goes to bed late.","She gets up early.","She doesn't do her homework.","She eats too much candy."], answer: "She goes to bed late." },
          { q: "What is Amy's goal?", choices: ["To go to bed at nine thirty","To go to bed at eleven thirty","To watch TV every night","To get up at nine thirty"], answer: "To go to bed at nine thirty" },
          { q: "Who does Amy make a promise to?", choices: ["Her mom","Her dad","Her teacher","Her brother"], answer: "Her mom" },
          { q: "Does Amy have breakfast every day now?", choices: ["Yes, she does.","No, she doesn't.","Yes, she is.","No, they don't."], answer: "Yes, she does." },
        ]
      },
      {
        passage: "Ben's grandpa lives in a brick house in the countryside. On New Year's Day, Ben visits him. Grandpa is an early bird. He gets up at five every day! In back of the house, there is a big garden. Ben and Grandpa pick some strawberries and make jam. Then they have bread and jam for lunch. \"Do you ever get tired, Grandpa?\" asks Ben. \"Sometimes,\" says Grandpa, \"but I take a nap after lunch.\"",
        questions: [
          { q: "Where does Grandpa live?", choices: ["In the countryside","In Kaohsiung","In Japan","Near Ben's school"], answer: "In the countryside" },
          { q: "What time does Grandpa get up?", choices: ["At five","At six","At seven","At eight"], answer: "At five" },
          { q: "What do they make?", choices: ["Jam","Pizza","Soup","Dumplings"], answer: "Jam" },
          { q: "What does Grandpa do after lunch?", choices: ["He takes a nap.","He goes swimming.","He goes to bed at nine.","He picks strawberries."], answer: "He takes a nap." },
        ]
      },
      {
        passage: "\"Attention, please!\" says Ms. Lin. \"Our New Year party begins now!\" Everybody brings some food. Tom brings sandwiches, and Lily brings dumplings. \"What would you like to eat?\" asks Lily. \"I'd like some dumplings, please,\" says Tom. After they eat, each student writes a wish on a card. Tom wants to see lions in a faraway country. Lily wants to be a lucky girl and find a box of chocolate bars. Everyone laughs.",
        questions: [
          { q: "What does Lily bring to the party?", choices: ["Dumplings","Sandwiches","Noodles","Chocolate bars"], answer: "Dumplings" },
          { q: "What would Tom like to eat?", choices: ["Some dumplings","Some sandwiches","Some pizza","Some soup"], answer: "Some dumplings" },
          { q: "What do the students write on the cards?", choices: ["A wish","A story","A name","A number"], answer: "A wish" },
          { q: "What does Tom want to see?", choices: ["Lions","Fireworks","Flags","Farms"], answer: "Lions" },
        ]
      },
    ]
  },
};
// 每篇短文的「沒教過的生字」中文解釋（index 對應該週 reading[]）
const PASSAGE_GLOSSARY = {
  "2026-07-1": [
    [{ en: "Taitung", zh: "台東（地名）" }],
    [{ en: "temple", zh: "寺廟" }, { en: "grandparents", zh: "（外）祖父母" }],
    [{ en: "postcard", zh: "明信片" }],
    [{ en: "skiing", zh: "（雙板）滑雪" }, { en: "cocoa", zh: "熱可可" }, { en: "snowboarding", zh: "單板滑雪" }],
    [{ en: "pilot", zh: "飛行員、機長" }, { en: "coins", zh: "硬幣" }, { en: "continent", zh: "洲、大陸" }],
    [{ en: "science", zh: "科學" }, { en: "machines", zh: "機器" }, { en: "dinosaur", zh: "恐龍" }, { en: "farm", zh: "農場" }],
    [{ en: "lake", zh: "湖" }, { en: "tent", zh: "帳篷" }, { en: "peaceful", zh: "寧靜的" }, { en: "trails", zh: "步道、小徑" }]
  ],
  "2026-07-2": [
    [],
    [{"en":"wallet","zh":"皮夾"}],
    [{"en":"broken","zh":"壞掉的"}],
    [{"en":"line","zh":"排隊隊伍"}, {"en":"mail","zh":"寄（信）"}],
    [],
    [{"en":"fell","zh":"跌倒（fall 的過去式）"}, {"en":"park","zh":"公園"}],
    [{"en":"story","zh":"故事"}, {"en":"funny","zh":"好笑的"}, {"en":"laugh","zh":"大笑"}]
  ],
  "2026-07-3": [
    [{"en":"plant","zh":"植物"}],
    [{"en":"album","zh":"相簿"}, {"en":"act","zh":"表演"}],
    [{"en":"gym","zh":"體育館"}, {"en":"board","zh":"板子；看板"}],
    [{"en":"history","zh":"歷史"}],
    [{"en":"calendar","zh":"日曆；行事曆"}],
    [],
    []
  ],
  "2026-07-4": [
    [],
    [],
    [{"en":"part","zh":"部分；零件"}],
    [{"en":"picnic","zh":"野餐"}, {"en":"roof","zh":"屋頂"}],
    [{"en":"path","zh":"小路"}, {"en":"ant","zh":"螞蟻"}],
    [{"en":"garden","zh":"花園；菜園"}],
    [{"en":"yard","zh":"院子"}, {"en":"tomato","zh":"番茄"}, {"en":"street","zh":"街道"}]
  ],
  "2026-08-1": [
    [{"en":"cream","zh":"藥膏、乳霜"}],
    [{"en":"waves","zh":"海浪"}],
    [{"en":"caught","zh":"抓到（catch 的過去式）"}],
    [{"en":"waves","zh":"海浪"}],
    [{"en":"steeper","zh":"更陡的"}, {"en":"classmates","zh":"同班同學"}]
  ],
  "2026-08-2": [
    [],
    [],
    [{"en":"sugar","zh":"糖"}],
    [{"en":"leaking","zh":"漏水"}, {"en":"fixed","zh":"修好（fix 的過去式）"}],
    [{"en":"saltier","zh":"更鹹的"}, {"en":"expected","zh":"預期"}]
  ],
  "2026-08-3": [
    [{"en":"countries","zh":"國家（複數）"}],
    [{"en":"guide","zh":"導覽員"}, {"en":"expected","zh":"預期"}],
    [{"en":"convenient","zh":"方便的"}],
    [{"en":"acting","zh":"演戲"}, {"en":"second place","zh":"第二名"}],
    [{"en":"trails","zh":"步道"}]
  ],
  "2026-08-4": [
    [{"en":"awake","zh":"醒著的"}],
    [{"en":"expected","zh":"預期"}, {"en":"reminded","zh":"提醒"}],
    [{"en":"heated","zh":"加熱"}],
    [{"en":"dull","zh":"鈍的"}, {"en":"correctly","zh":"正確地"}, {"en":"vegetables","zh":"蔬菜"}],
    [{"en":"calmer","zh":"更平靜的"}, {"en":"rowed","zh":"划（船）"}, {"en":"caught","zh":"卡住（catch 的過去式）"}]
  ],
  "2026-09-1": [
    [],
    [{"en":"thought","zh":"心意；想法"}],
    [{"en":"front desk","zh":"服務台"}, {"en":"missing","zh":"不見的"}],
    [{"en":"machines","zh":"機器"}],
    []
  ],
  "2026-09-2": [
    [],
    [{"en":"honesty","zh":"誠實"}],
    [{"en":"expected","zh":"預期"}],
    [{"en":"guard","zh":"警衛"}, {"en":"floor","zh":"樓層"}],
    [{"en":"fewer","zh":"比較少的"}, {"en":"healthier","zh":"比較健康的"}]
  ],
  "2026-08-5": [
    [{"en":"nervous","zh":"緊張的"}],
    [{"en":"oldest","zh":"最年長的"}],
    [{"en":"marked","zh":"標記"}, {"en":"hangs","zh":"掛著"}],
    [{"en":"band","zh":"樂團"}, {"en":"talent","zh":"天分"}],
    [{"en":"voted","zh":"投票"}, {"en":"winner","zh":"獲勝者"}]
  ],
  "2026-09-3": [
    [{"en":"roof","zh":"屋頂"},{"en":"huge","zh":"巨大的"}],
    [{"en":"finished","zh":"完成的"},{"en":"inside","zh":"裡面"}],
    [{"en":"hundreds","zh":"數百"},{"en":"shoulders","zh":"肩膀"},{"en":"bright","zh":"明亮的"}],
    [{"en":"grills","zh":"烤爐"},{"en":"grilled","zh":"烤過的"},{"en":"corn","zh":"玉米"},{"en":"mushrooms","zh":"蘑菇"}],
    [{"en":"village","zh":"村莊"},{"en":"quieter","zh":"比較安靜的"}],
  ],
  "2026-09-4": [
    [{"en":"gone","zh":"消失了"},{"en":"loud","zh":"大聲的"}],
    [{"en":"hiking","zh":"健行"},{"en":"compass","zh":"指南針"}],
    [{"en":"Hehuan Mountain","zh":"合歡山"},{"en":"central","zh":"中部的"},{"en":"below zero","zh":"零度以下"},{"en":"hot chocolate","zh":"熱可可"}],
    [{"en":"astronaut","zh":"太空人"},{"en":"air","zh":"空氣"},{"en":"circle","zh":"圓圈"}],
    [{"en":"crops","zh":"作物"},{"en":"hits","zh":"擊中"},{"en":"quiet","zh":"安靜的"}],
  ],
  "2026-10-1": [
    [{"en":"librarian","zh":"圖書館員"},{"en":"shelf","zh":"架子"},{"en":"quietly","zh":"安靜地"},{"en":"borrowed","zh":"借了"}],
    [{"en":"garden","zh":"花園"},{"en":"autumn","zh":"秋天"},{"en":"write back","zh":"回信"},{"en":"stamps","zh":"郵票"}],
    [{"en":"report","zh":"報告"},{"en":"due","zh":"到期、該交"},{"en":"fix","zh":"修理"},{"en":"by hand","zh":"用手寫"}],
    [{"en":"young","zh":"年輕的"},{"en":"typing","zh":"打字"},{"en":"smiling","zh":"微笑"}],
    [{"en":"museum","zh":"博物館"},{"en":"collecting","zh":"收集"}],
  ],
  "2026-10-2": [
    [{"en":"soccer","zh":"足球"},{"en":"stronger","zh":"更深厚（此處形容友誼）"}],
    [{"en":"speech","zh":"演講"},{"en":"deep breath","zh":"深呼吸"},{"en":"front row","zh":"第一排"},{"en":"clapped","zh":"拍手"}],
    [{"en":"villager","zh":"村民"},{"en":"gifts","zh":"禮物"},{"en":"trash","zh":"垃圾"},{"en":"wrong","zh":"錯的"}],
    [{"en":"joined","zh":"加入"},{"en":"accent","zh":"口音"},{"en":"laughed at","zh":"嘲笑"}],
    [{"en":"thunder","zh":"雷"},{"en":"storm","zh":"暴風雨"},{"en":"sound","zh":"聲音"},{"en":"sofa","zh":"沙發"},{"en":"went crazy","zh":"變得很激動"},{"en":"fell asleep","zh":"睡著了"}],
  ],
  "2026-10-3": [
    [{"en":"Sports Day","zh":"運動會"},{"en":"relay race","zh":"接力賽跑"},{"en":"race","zh":"賽跑、比賽"}],
    [{"en":"shuttlecock","zh":"羽毛球（打的那顆球）"},{"en":"likes tennis better","zh":"更喜歡網球"},{"en":"heavier than","zh":"比……重"},{"en":"light","zh":"輕的"},{"en":"usually","zh":"通常"},{"en":"wins","zh":"贏"}],
    [{"en":"villager","zh":"村民"},{"en":"plaza","zh":"廣場"},{"en":"kicked","zh":"踢"},{"en":"until","zh":"直到"},{"en":"got dark","zh":"天黑了"}],
    [{"en":"couldn't","zh":"不能（can't 的過去式）"},{"en":"P.E.","zh":"體育（physical education 的簡稱）"},{"en":"took","zh":"帶（take 的過去式）"},{"en":"be good at","zh":"擅長"},{"en":"even on a rainy day","zh":"即使在下雨天也一樣"}],
    [{"en":"my first time skiing","zh":"我第一次滑雪"},{"en":"fell down","zh":"跌倒（fall down 的過去式）"},{"en":"hill","zh":"山坡"},{"en":"without falling","zh":"沒有跌倒"},{"en":"try","zh":"嘗試"}],
  ],
  "2026-10-4": [
    [{"en":"Stardew Valley","zh":"《星露谷物語》（遊戲名稱）"},{"en":"farmer","zh":"農夫"},{"en":"fought","zh":"打（fight 的過去式）"},{"en":"monsters","zh":"怪物"},{"en":"mine","zh":"礦坑"},{"en":"health went down to zero","zh":"生命值掉到零"},{"en":"passed out","zh":"昏倒了（pass out 的過去式）"},{"en":"woke up","zh":"醒來（wake up 的過去式）"},{"en":"clinic","zh":"診所"},{"en":"careful","zh":"小心的"},{"en":"bring","zh":"帶（東西）去"},{"en":"stayed up late","zh":"熬夜"},{"en":"skip breakfast","zh":"不吃早餐"}],
    [{"en":"What was wrong with …?","zh":"……當時怎麼了？"},{"en":"couldn't","zh":"當時沒辦法（could not 的縮寫）"},{"en":"took","zh":"帶（take 的過去式）"},{"en":"just a cold","zh":"只是感冒"},{"en":"serious","zh":"嚴重的"},{"en":"gave","zh":"給了（give 的過去式）"},{"en":"told me to …","zh":"告訴我要……（told 是 tell 的過去式）"},{"en":"lots of","zh":"很多"},{"en":"felt much better","zh":"覺得好多了（felt 是 feel 的過去式）"},{"en":"broken ankle","zh":"骨折的腳踝"}],
    [{"en":"candy","zh":"糖果"},{"en":"brushing his teeth","zh":"刷牙"},{"en":"terrible","zh":"嚴重的（這裡指牙痛很厲害）"},{"en":"took him to …","zh":"帶他去……（took 是 take 的過去式）"},{"en":"found","zh":"發現（find 的過去式）"},{"en":"hole","zh":"洞"},{"en":"How often …?","zh":"多久一次……？"},{"en":"twice a day","zh":"一天兩次"},{"en":"once a week","zh":"一週一次"},{"en":"once a month","zh":"一個月一次"}],
    [{"en":"during","zh":"在……期間"},{"en":"P.E.","zh":"體育課（physical education 的簡稱）"},{"en":"fell","zh":"跌倒（fall 的過去式）"},{"en":"hurt","zh":"弄傷（此處為過去式，原形也是 hurt）"},{"en":"couldn't walk","zh":"當時沒辦法走路"},{"en":"painful","zh":"很痛的"},{"en":"put","zh":"放（過去式也是 put）"},{"en":"ice","zh":"冰塊"},{"en":"took her to see a doctor","zh":"帶她去看醫生"},{"en":"a week later","zh":"一週後"}],
    [{"en":"villager","zh":"村民"},{"en":"go for a walk","zh":"去散步"},{"en":"keep … healthy","zh":"保持……健康"},{"en":"visits","zh":"探望"},{"en":"them","zh":"那位村民（指一個人，不分男女）"},{"en":"everybody","zh":"每個人"}],
  ],
  "2026-11-1": [
    [{"en":"Stardew Valley","zh":"《星露谷物語》（遊戲名稱）"},{"en":"farmer","zh":"農夫"},{"en":"grows","zh":"種植"},{"en":"keeps growing","zh":"繼續生長"},{"en":"spring","zh":"春天"},{"en":"summer","zh":"夏天"},{"en":"fall","zh":"秋天"},{"en":"winter","zh":"冬天"},{"en":"tired","zh":"累的"},{"en":"get his energy back","zh":"把體力補回來"},{"en":"sells","zh":"賣"},{"en":"most of","zh":"大部分的"},{"en":"vegetables","zh":"蔬菜"},{"en":"keeps","zh":"留著"},{"en":"snack","zh":"點心"},{"en":"cheap","zh":"便宜的"},{"en":"sour","zh":"酸的"}],
    [{"en":"writer","zh":"作者（寫這段文章的人）"},{"en":"sandwich","zh":"三明治"},{"en":"pancakes","zh":"美式鬆餅"},{"en":"soft","zh":"軟的"},{"en":"sweet","zh":"甜的"},{"en":"the best","zh":"最棒的"}],
    [{"en":"ate","zh":"吃了（eat 的過去式）"},{"en":"drank","zh":"喝了（drink 的過去式）"},{"en":"almost","zh":"幾乎"},{"en":"felt","zh":"覺得（feel 的過去式）"},{"en":"sleepy","zh":"想睡的"},{"en":"school nurse","zh":"學校護理師"},{"en":"tired","zh":"累的"},{"en":"told him to …","zh":"告訴他要……（told 是 tell 的過去式）"},{"en":"change","zh":"改變"},{"en":"vegetables","zh":"蔬菜"},{"en":"feels much better","zh":"覺得好多了"},{"en":"excited","zh":"興奮的"},{"en":"cook","zh":"廚師"}],
    [{"en":"restaurant","zh":"餐廳"},{"en":"ordered","zh":"點（餐）（order 的過去式）"},{"en":"beef","zh":"牛肉"},{"en":"didn't have any","zh":"沒有（炒飯）可以賣"},{"en":"had","zh":"吃了（have 的過去式）"},{"en":"dumplings","zh":"水餃"},{"en":"taste better","zh":"吃起來更好吃"},{"en":"full","zh":"飽的"},{"en":"night market","zh":"夜市"},{"en":"expensive","zh":"貴的"}],
    [{"en":"job","zh":"工作"},{"en":"baker","zh":"麵包師"},{"en":"fisherman","zh":"漁夫"},{"en":"bakes","zh":"烤（麵包、蛋糕）"},{"en":"loaves","zh":"一條條（麵包）（loaf 的複數）"},{"en":"fresh","zh":"新鮮的"},{"en":"warm","zh":"溫熱的"},{"en":"is building","zh":"正在蓋"},{"en":"restaurant","zh":"餐廳"},{"en":"healthy food","zh":"健康的食物"},{"en":"everyone","zh":"每個人"}],
  ],
  "2026-11-2": [
    [{"en":"Stardew Valley","zh":"《星露谷物語》（遊戲名稱）"},{"en":"farmer","zh":"農夫"},{"en":"hay","zh":"乾草"},{"en":"follows","zh":"跟著"},{"en":"mines","zh":"礦坑"},{"en":"dark","zh":"黑暗的地方"},{"en":"brings","zh":"帶著"},{"en":"sword","zh":"劍"},{"en":"cows","zh":"乳牛"},{"en":"chickens","zh":"雞"},{"en":"eggs","zh":"蛋"},{"en":"cut","zh":"割、切"},{"en":"catch fish","zh":"抓魚"},{"en":"every other day","zh":"每隔一天"},{"en":"beach","zh":"海灘"}],
    [{"en":"went","zh":"去了（go 的過去式）"},{"en":"zoo","zh":"動物園"},{"en":"saw","zh":"看到（see 的過去式）"},{"en":"stayed","zh":"待著（stay 的過去式）"},{"en":"most of the time","zh":"大部分時間"},{"en":"watched","zh":"看（watch 的過去式）"},{"en":"pouch","zh":"（袋鼠的）育兒袋"},{"en":"favorite","zh":"最喜歡的"},{"en":"stripes","zh":"條紋"},{"en":"beautiful","zh":"美麗的"},{"en":"again","zh":"再一次"},{"en":"writer","zh":"作者（寫這段文章的人）"},{"en":"museum","zh":"博物館"},{"en":"next to","zh":"在……旁邊"}],
    [{"en":"different","zh":"不一樣的"},{"en":"fish","zh":"魚類"},{"en":"have to","zh":"必須"},{"en":"come up","zh":"浮上來"},{"en":"breathe","zh":"呼吸"},{"en":"air","zh":"空氣"},{"en":"smart","zh":"聰明的"},{"en":"groups","zh":"群體（一群一群）"},{"en":"each other","zh":"彼此"},{"en":"clicks","zh":"喀喀聲"},{"en":"whistles","zh":"口哨聲"},{"en":"rivers","zh":"河流"},{"en":"forest","zh":"森林"},{"en":"All of them","zh":"全部都是"},{"en":"letters","zh":"信件"},{"en":"writing words","zh":"寫字"}],
    [{"en":"screamed","zh":"尖叫（scream 的過去式）"},{"en":"kitchen","zh":"廚房"},{"en":"caught","zh":"抓到（catch 的過去式）"},{"en":"paper cup","zh":"紙杯"},{"en":"outside","zh":"外面"},{"en":"corner","zh":"角落"},{"en":"kill","zh":"殺死"},{"en":"help","zh":"幫助"},{"en":"call","zh":"叫……（名字）"},{"en":"broke","zh":"打破（break 的過去式）"},{"en":"lost","zh":"弄丟（lose 的過去式）"},{"en":"web","zh":"蜘蛛網"},{"en":"saw","zh":"看到（see 的過去式）"},{"en":"writer","zh":"作者（寫這段文章的人）"},{"en":"said","zh":"說（say 的過去式）"}],
    [{"en":"harbor","zh":"港口、碼頭"},{"en":"this morning","zh":"今天早上"},{"en":"told everyone to …","zh":"叫大家要……（told 是 tell 的過去式）"},{"en":"stay out of the water","zh":"不要下水"},{"en":"saw","zh":"看到（see 的過去式）"},{"en":"said","zh":"說（say 的過去式）"},{"en":"wild animals","zh":"野生動物"},{"en":"feed","zh":"餵食"},{"en":"sharp teeth","zh":"尖利的牙齒"},{"en":"took a photo","zh":"拍了一張照片（took 是 take 的過去式）"},{"en":"beach","zh":"海灘"},{"en":"library","zh":"圖書館"},{"en":"wall","zh":"牆"},{"en":"stops to look at it","zh":"停下來看它"},{"en":"go fishing","zh":"去釣魚"},{"en":"boat","zh":"船"}],
  ],
  "2026-11-3": [
    [{"en":"Stardew Valley","zh":"《星露谷物語》（遊戲名稱）"},{"en":"farmhouse","zh":"農舍"},{"en":"was","zh":"是（is 的過去式）"},{"en":"Robin","zh":"Robin（遊戲裡的木匠）"},{"en":"built","zh":"蓋了（build 的過去式）"},{"en":"bigger","zh":"比較大的"},{"en":"kitchen","zh":"廚房"},{"en":"eggs","zh":"蛋"},{"en":"chickens","zh":"雞"},{"en":"chicken house","zh":"雞舍"},{"en":"Pierre","zh":"Pierre（遊戲裡的雜貨店老闆）"},{"en":"Gus","zh":"Gus（遊戲裡的酒館老闆）"},{"en":"Lewis","zh":"Lewis（遊戲裡的鎮長）"}],
    [{"en":"chore chart","zh":"家事分工表"},{"en":"make my bed","zh":"整理床鋪"},{"en":"takes out the garbage","zh":"倒垃圾"},{"en":"clear the table","zh":"收拾餐桌"},{"en":"does the dishes","zh":"洗碗"},{"en":"clothes","zh":"衣服"},{"en":"together","zh":"一起"},{"en":"park","zh":"公園"},{"en":"writer","zh":"作者（寫這段文章的人）"},{"en":"wash the car","zh":"洗車"}],
    [{"en":"cleaning duty","zh":"打掃工作（掃區）"},{"en":"second floor","zh":"二樓"},{"en":"buckets","zh":"水桶（複數）"},{"en":"toilets","zh":"馬桶（複數）"},{"en":"forget","zh":"忘記"},{"en":"finish","zh":"完成、做完"},{"en":"everyone","zh":"每個人"},{"en":"have to","zh":"必須"},{"en":"playground","zh":"操場"},{"en":"library","zh":"圖書館"},{"en":"angry","zh":"生氣的"},{"en":"prize","zh":"獎品"},{"en":"garbage bags","zh":"垃圾袋"}],
    [{"en":"eighty","zh":"八十"},{"en":"back","zh":"背、腰背"},{"en":"hurts","zh":"痛"},{"en":"heavy","zh":"重的"},{"en":"visit","zh":"拜訪、去看"},{"en":"shopping bags","zh":"購物袋"},{"en":"climb on","zh":"爬上"},{"en":"high","zh":"高的"},{"en":"helper","zh":"小幫手"},{"en":"hug","zh":"擁抱"},{"en":"shelves","zh":"架子（shelf 的複數）"},{"en":"busy","zh":"忙碌的"},{"en":"early bird","zh":"早起的人"}],
    [{"en":"flower shop","zh":"花店"},{"en":"mess","zh":"一團亂"},{"en":"market day","zh":"市集日"},{"en":"there was","zh":"有（there is 的過去式）"},{"en":"there were","zh":"有（there are 的過去式）"},{"en":"empty","zh":"空的"},{"en":"boxes","zh":"箱子（複數）"},{"en":"collected","zh":"收集了（collect 的過去式）"},{"en":"carried","zh":"搬了（carry 的過去式）"},{"en":"outside","zh":"外面"},{"en":"built","zh":"做了、蓋了（build 的過去式）"},{"en":"flower pots","zh":"花盆"},{"en":"In one hour","zh":"花了一個小時"},{"en":"gave","zh":"給了（give 的過去式）"}],
  ],
  "2026-11-4": [
    [{"en":"Stardew Valley","zh":"《星露谷物語》（遊戲名稱）"},{"en":"farmhouse","zh":"農舍"},{"en":"button","zh":"按鈕"},{"en":"change","zh":"換、改變"},{"en":"tomorrow's weather","zh":"明天的天氣"},{"en":"another channel","zh":"另一個頻道"},{"en":"says it will rain tomorrow","zh":"說明天會下雨"},{"en":"won't have to","zh":"將不用、不必"},{"en":"the next day","zh":"隔天"},{"en":"rainy day","zh":"下雨天"},{"en":"water my crops","zh":"幫我的農作物澆水"},{"en":"Queen of Sauce","zh":"《醬汁女王》（遊戲裡的烹飪節目）"},{"en":"teaches me how to cook","zh":"教我怎麼煮"},{"en":"dish","zh":"一道菜"},{"en":"go out to work","zh":"出門工作"},{"en":"Robin","zh":"Robin（遊戲裡的木匠）"}],
    [{"en":"Last Saturday","zh":"上個星期六"},{"en":"went","zh":"去了（go 的過去式）"},{"en":"restaurant","zh":"餐廳"},{"en":"was","zh":"是（is 的過去式）"},{"en":"waiter","zh":"服務生"},{"en":"pushed","zh":"按了（push 的過去式）"},{"en":"buttons","zh":"按鈕（複數）"},{"en":"said","zh":"說（say 的過去式）"},{"en":"wanted","zh":"想要（want 的過去式）"},{"en":"A few minutes later","zh":"過了幾分鐘"},{"en":"came with","zh":"帶著……過來（came 是 come 的過去式）"},{"en":"Enjoy your meal!","zh":"請慢用！"},{"en":"cute","zh":"可愛的"},{"en":"brought","zh":"帶來（bring 的過去式）"},{"en":"order","zh":"點餐"},{"en":"cook","zh":"廚師"}],
    [{"en":"box","zh":"盒子、箱子"},{"en":"old things","zh":"舊東西"},{"en":"was young","zh":"年輕的時候（was 是 is 的過去式）"},{"en":"used","zh":"用了（use 的過去式）"},{"en":"songs","zh":"歌曲"},{"en":"radio","zh":"收音機"},{"en":"In my time","zh":"在我那個年代"},{"en":"cameras","zh":"相機（複數）"},{"en":"waited","zh":"等了（wait 的過去式）"},{"en":"wait for","zh":"等待"},{"en":"How long","zh":"多久"},{"en":"a week","zh":"一個星期"},{"en":"take photos","zh":"拍照"},{"en":"right away","zh":"馬上"},{"en":"writer","zh":"作者（寫這段文章的人）"}],
    [{"en":"weather chart","zh":"天氣表"},{"en":"look at the sky","zh":"看天空"},{"en":"First","zh":"首先"},{"en":"Next","zh":"接著"},{"en":"cut out","zh":"剪下來"},{"en":"clouds","zh":"雲（複數）"},{"en":"rain","zh":"雨"},{"en":"Then","zh":"然後"},{"en":"a big piece of paper","zh":"一大張紙"},{"en":"sunny days","zh":"晴天"},{"en":"rainy days","zh":"雨天"},{"en":"Lastly","zh":"最後"},{"en":"chart","zh":"圖表"},{"en":"windy","zh":"風大的"},{"en":"names","zh":"名字"}],
    [{"en":"mail carrier","zh":"郵差"},{"en":"This morning","zh":"今天早上"},{"en":"had","zh":"有（have 的過去式）"},{"en":"letter","zh":"信"},{"en":"friend","zh":"朋友"},{"en":"Canada","zh":"加拿大"},{"en":"was","zh":"是（is 的過去式）"},{"en":"there was","zh":"有（there is 的過去式）"},{"en":"dance","zh":"跳舞"},{"en":"wanted","zh":"想要（want 的過去式）"},{"en":"show it to everyone","zh":"給大家看"},{"en":"put","zh":"放了（put 的過去式也是 put）"},{"en":"library","zh":"圖書館"},{"en":"brought","zh":"帶來（bring 的過去式）"},{"en":"live","zh":"住"}],
  ],
  "2026-11-5": [
    [{"en":"Stardew Valley","zh":"《星露谷物語》（遊戲名稱）"},{"en":"Pelican Town","zh":"鵜鶘鎮（遊戲裡的小鎮）"},{"en":"different","zh":"不同的"},{"en":"jobs","zh":"工作（複數）"},{"en":"fish shop","zh":"魚店"},{"en":"beach","zh":"海灘"},{"en":"builds","zh":"蓋、建造"},{"en":"tools","zh":"工具（複數）"},{"en":"better","zh":"更好"},{"en":"general store","zh":"雜貨店"},{"en":"seeds","zh":"種子（複數）"},{"en":"town doctor","zh":"鎮上的醫生"},{"en":"new","zh":"新來的"},{"en":"grow crops","zh":"種農作物"},{"en":"take care of","zh":"照顧"}],
    [{"en":"evening","zh":"傍晚、晚上"},{"en":"Stardrop Saloon","zh":"星之果實酒吧（遊戲裡的餐廳酒吧）"},{"en":"saloon","zh":"酒吧、餐館"},{"en":"cooks","zh":"煮"},{"en":"works","zh":"工作"},{"en":"drinks","zh":"飲料（複數）"},{"en":"tables","zh":"桌子（複數）"},{"en":"salad","zh":"沙拉"},{"en":"talks and laughs","zh":"聊天、大笑"},{"en":"because","zh":"因為"},{"en":"is full of","zh":"充滿了"},{"en":"noon","zh":"中午"}],
    [{"en":"gets up","zh":"起床"},{"en":"has breakfast","zh":"吃早餐"},{"en":"goes out to sea","zh":"出海"},{"en":"boat","zh":"船"},{"en":"catches","zh":"抓、捕"},{"en":"all morning","zh":"一整個早上"},{"en":"goes home","zh":"回家"},{"en":"takes a nap","zh":"睡午覺"},{"en":"has dinner","zh":"吃晚餐"},{"en":"goes to bed","zh":"上床睡覺"},{"en":"hard","zh":"辛苦的"},{"en":"sea","zh":"海"},{"en":"sleep late","zh":"睡到很晚"}],
    [{"en":"sixth grade","zh":"六年級"},{"en":"grows up","zh":"長大"},{"en":"would like to","zh":"想要"},{"en":"ask questions","zh":"問問題"},{"en":"write stories","zh":"寫故事"},{"en":"short","zh":"短的"},{"en":"news story","zh":"新聞報導"},{"en":"school newspaper","zh":"校刊、學校的報紙"},{"en":"so","zh":"所以"},{"en":"He'd like to","zh":"他想要……（He'd 是 He would 的縮寫）"},{"en":"work hard","zh":"努力"},{"en":"will get","zh":"會得到"}],
    [{"en":"is putting on a play","zh":"正在準備演一齣戲"},{"en":"play","zh":"戲劇、話劇"},{"en":"where to stand","zh":"站在哪裡"},{"en":"what to say","zh":"說什麼"},{"en":"ship's captain","zh":"船長"},{"en":"lights","zh":"燈光"},{"en":"music","zh":"音樂"},{"en":"help him with","zh":"幫他做……"},{"en":"On the day of the show","zh":"演出當天"},{"en":"fifth grade","zh":"五年級"},{"en":"dance","zh":"跳舞"},{"en":"parents","zh":"家長（複數）"},{"en":"watch","zh":"觀看"},{"en":"writer","zh":"作者（寫這段文章的人）"},{"en":"plays","zh":"扮演"}],
  ],
  "2026-12-1": [
    [{"en":"Stardew Valley","zh":"《星露谷物語》（遊戲名稱）"},{"en":"earn","zh":"賺"},{"en":"gold","zh":"金幣（遊戲裡的錢）"},{"en":"crops","zh":"農作物"},{"en":"shipping bin","zh":"出貨箱（遊戲裡賣東西的箱子）"},{"en":"The next morning","zh":"隔天早上"},{"en":"parsnips","zh":"防風草（遊戲裡便宜的蔬菜）"},{"en":"cheap","zh":"便宜的"},{"en":"starfruit","zh":"楊桃（遊戲裡很貴的水果）"},{"en":"can get you","zh":"可以讓你得到"},{"en":"Pierre","zh":"Pierre（遊戲裡雜貨店老闆）"},{"en":"seeds","zh":"種子"},{"en":"all of it","zh":"全部"},{"en":"tools","zh":"工具"}],
    [{"en":"sixth grade","zh":"六年級"},{"en":"dollars","zh":"元"},{"en":"every week","zh":"每個星期"},{"en":"doesn't spend it all","zh":"沒有全部花掉"},{"en":"piggy bank","zh":"小豬撲滿"},{"en":"snacks","zh":"零食"},{"en":"washes","zh":"洗"},{"en":"earns","zh":"賺"},{"en":"extra","zh":"額外的"},{"en":"enough","zh":"足夠的"},{"en":"basketball","zh":"籃球"},{"en":"myself","zh":"我自己"}],
    [{"en":"banker","zh":"銀行員"},{"en":"gets up","zh":"起床"},{"en":"has breakfast","zh":"吃早餐"},{"en":"goes to work","zh":"去上班"},{"en":"bank","zh":"銀行"},{"en":"counts","zh":"數、算"},{"en":"helps people","zh":"幫助別人"},{"en":"has lunch","zh":"吃午餐"},{"en":"goes home","zh":"回家"},{"en":"has dinner","zh":"吃晚餐"},{"en":"goes to bed","zh":"上床睡覺"},{"en":"busy","zh":"忙碌的"},{"en":"job","zh":"工作"}],
    [{"en":"night market","zh":"夜市"},{"en":"would like","zh":"想要"},{"en":"fried chicken","zh":"炸雞"},{"en":"bubble tea","zh":"珍珠奶茶"},{"en":"plus","zh":"加"},{"en":"one hundred and ten","zh":"一百一十"},{"en":"only","zh":"只有"},{"en":"enough","zh":"足夠的"},{"en":"sign","zh":"招牌、告示"},{"en":"ninety","zh":"九十"},{"en":"What a good deal!","zh":"真划算！"}],
    [{"en":"costs","zh":"價錢是"},{"en":"one thousand","zh":"一千"},{"en":"six hundred","zh":"六百"},{"en":"asks","zh":"問"},{"en":"lend","zh":"借（給別人）"},{"en":"four hundred","zh":"四百"},{"en":"have to","zh":"必須"},{"en":"pay me back","zh":"還我錢"},{"en":"debt","zh":"欠的錢、債"},{"en":"helps","zh":"幫忙"},{"en":"garden","zh":"花園"},{"en":"gives","zh":"給"},{"en":"After four weeks","zh":"四個星期以後"},{"en":"pays back","zh":"還錢"},{"en":"Good job!","zh":"做得好！"}],
  ],
  "2026-12-2": [
    [{"en":"Stardew Valley","zh":"《星露谷物語》（遊戲名稱）"},{"en":"snow","zh":"雪"},{"en":"crops","zh":"農作物"},{"en":"grow outside","zh":"在外面長"},{"en":"puts on","zh":"穿上"},{"en":"warm coat","zh":"保暖的外套"},{"en":"feeds","zh":"餵"},{"en":"chickens","zh":"雞"},{"en":"the mines","zh":"礦坑"},{"en":"copper","zh":"銅"},{"en":"iron","zh":"鐵"},{"en":"fire","zh":"爐火"},{"en":"twenty-fifth","zh":"第二十五"},{"en":"party","zh":"派對"},{"en":"everyone","zh":"每個人、大家"},{"en":"gift","zh":"禮物"}],
    [{"en":"clothing shop","zh":"服飾店"},{"en":"needs","zh":"需要"},{"en":"What's wrong with","zh":"……怎麼了、有什麼問題"},{"en":"else","zh":"其他"},{"en":"coat","zh":"外套、大衣"},{"en":"too small","zh":"太小"},{"en":"The woman in the shop","zh":"店裡的女店員"},{"en":"bigger","zh":"比較大的"},{"en":"warm","zh":"保暖的"},{"en":"buys","zh":"買"},{"en":"also","zh":"也"},{"en":"smile","zh":"微笑"}],
    [{"en":"grandpa","zh":"爺爺、外公"},{"en":"before","zh":"在……之前"},{"en":"How many times","zh":"幾次"},{"en":"lives in","zh":"住在"},{"en":"Canada","zh":"加拿大"},{"en":"toast","zh":"吐司"},{"en":"goes out","zh":"出門"},{"en":"gloves","zh":"手套"},{"en":"thick","zh":"厚的"},{"en":"walks his dog","zh":"遛狗"},{"en":"turns on","zh":"打開（電器）"},{"en":"reads a book","zh":"看書"}],
    [{"en":"helps … with","zh":"幫忙做……"},{"en":"wash","zh":"洗"},{"en":"wet","zh":"濕的"},{"en":"hangs","zh":"掛"},{"en":"shirts","zh":"襯衫"},{"en":"socks","zh":"襪子"},{"en":"clean","zh":"乾淨的"},{"en":"soft","zh":"柔軟的"}],
    [{"en":"jacket","zh":"夾克、外套"},{"en":"doesn't care about","zh":"不在乎"},{"en":"gray","zh":"灰色的"},{"en":"sweater","zh":"毛衣"},{"en":"only","zh":"唯一的"},{"en":"look the same","zh":"看起來一樣"},{"en":"laughs","zh":"笑"},{"en":"look handsome","zh":"看起來很帥"},{"en":"in any clothes","zh":"穿什麼衣服都"}],
  ],
  "2026-12-3": [
    [{"en":"Stardew Valley","zh":"《星露谷物語》（遊戲名稱）"},{"en":"farmer","zh":"農夫"},{"en":"gift","zh":"禮物"},{"en":"the mines","zh":"礦坑"},{"en":"shiny stones","zh":"閃亮的石頭"},{"en":"bakes","zh":"烤"},{"en":"neighbor","zh":"鄰居"},{"en":"town square","zh":"小鎮廣場"},{"en":"everywhere","zh":"到處"},{"en":"full of joy","zh":"充滿喜悅"}],
    [{"en":"stays up late","zh":"熬夜、很晚才睡"},{"en":"family","zh":"家人"},{"en":"tired","zh":"累的"},{"en":"happy","zh":"快樂的"}],
    [{"en":"sweets","zh":"甜食、糖果"},{"en":"a box of","zh":"一盒"},{"en":"scarf","zh":"圍巾"},{"en":"thinks","zh":"心想"},{"en":"card","zh":"卡片"},{"en":"draws","zh":"畫"},{"en":"smiles","zh":"微笑"}],
    [{"en":"pieces of cake","zh":"幾塊蛋糕"},{"en":"both","zh":"兩個都"},{"en":"It's mine!","zh":"是我的！"},{"en":"shouts","zh":"大叫"},{"en":"starts to cry","zh":"開始哭"},{"en":"feels bad","zh":"覺得難過、過意不去"},{"en":"takes","zh":"拿"},{"en":"again","zh":"再次"}],
    [{"en":"New York","zh":"紐約"},{"en":"November","zh":"十一月"},{"en":"turkey","zh":"火雞"},{"en":"all the good things","zh":"所有美好的事"},{"en":"get ready for","zh":"準備迎接"},{"en":"December","zh":"十二月"},{"en":"cookies","zh":"餅乾"},{"en":"open her gifts","zh":"拆禮物"},{"en":"laughs","zh":"笑"},{"en":"early bird","zh":"早起的人"}],
  ],
  "2026-12-4": [
    [{"en":"Stardew Valley","zh":"《星露谷物語》（遊戲名稱）"},{"en":"farmer","zh":"農夫"},{"en":"grow","zh":"種植"},{"en":"blueberries","zh":"藍莓"},{"en":"pumpkins","zh":"南瓜"},{"en":"gold bars","zh":"金條"},{"en":"build","zh":"建造"},{"en":"barn","zh":"穀倉、牛棚"},{"en":"feeds","zh":"餵"}],
    [{"en":"family","zh":"家人"},{"en":"show","zh":"表演"},{"en":"little","zh":"小的、年紀小的"},{"en":"holds her up high","zh":"把她高高抱起來"},{"en":"counts down","zh":"倒數"},{"en":"fireworks","zh":"煙火"},{"en":"sky","zh":"天空"},{"en":"tired","zh":"累的"}],
    [{"en":"watches TV","zh":"看電視"},{"en":"enough sleep","zh":"足夠的睡眠"},{"en":"break","zh":"改掉（壞習慣）"},{"en":"bad habit","zh":"壞習慣"},{"en":"goal","zh":"目標"},{"en":"Two weeks later","zh":"兩個星期後"},{"en":"You did it!","zh":"你做到了！"}],
    [{"en":"visits","zh":"拜訪"},{"en":"early bird","zh":"早起的人"},{"en":"garden","zh":"花園、菜園"},{"en":"pick","zh":"採、摘"},{"en":"strawberries","zh":"草莓"},{"en":"bread","zh":"麵包"},{"en":"tired","zh":"累的"},{"en":"take a nap","zh":"睡午覺"}],
    [{"en":"Attention, please!","zh":"請注意！"},{"en":"brings","zh":"帶來"},{"en":"each student","zh":"每個學生"},{"en":"card","zh":"卡片"},{"en":"lions","zh":"獅子"},{"en":"faraway","zh":"遙遠的"},{"en":"find","zh":"找到"},{"en":"a box of","zh":"一盒"},{"en":"laughs","zh":"笑"}],
  ],
};
function weekDrillFor(monthStr, weekN) { return WEEK_DRILLS[monthStr + "-" + weekN] || null; }
function passageGlossary(wid, idx) { return (PASSAGE_GLOSSARY[wid] && PASSAGE_GLOSSARY[wid][idx]) || []; }
if (typeof module !== "undefined" && module.exports) module.exports = { WEEK_DRILLS, weekDrillFor, PASSAGE_GLOSSARY, passageGlossary };

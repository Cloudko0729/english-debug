// 月度課程：文法「順延每月更新」(每月解鎖該月文法，未到月份的鎖住) ＋ 每週 30 新單字。
// 單字餵進每日單字測驗(vocab_quiz.html) + Day 21-27 每日測驗 + vocab_week.html 記憶表。
// 7 份國中文法教學頁分配到 7~10 月；當月(含)之後才解鎖讀取。經 Codex 複審。
// Audio: audio/words/<wordAudioKey(en)>.mp3
const CURRICULUM = [
  {
    month: "2026-07",
    label: "7 月",
    // 本月解鎖的文法（對應教學頁）
    grammar: [
      { topic: "過去式", eng: "Past Tense", file: "lessons/lesson_2026-07-02.html", icon: "⏪" },
      { topic: "未來式", eng: "Future",     file: "lessons/lesson_2026-07-03.html", icon: "🔮" }
    ],
    weeks: [
      {
        n: 1, start: "2026-07-01", end: "2026-07-07",
        theme: "旅行與時間", grammar: ["過去式", "未來式"],
        words: [
          { en: "trip", zh: "旅行、旅程", pos: "n" }, { en: "travel", zh: "旅行、旅遊", pos: "v" }, { en: "vacation", zh: "假期", pos: "n" },
          { en: "ticket", zh: "票", pos: "n" }, { en: "airport", zh: "機場", pos: "n" }, { en: "station", zh: "車站", pos: "n" },
          { en: "hotel", zh: "旅館", pos: "n" }, { en: "museum", zh: "博物館", pos: "n" }, { en: "beach", zh: "海灘", pos: "n" },
          { en: "mountain", zh: "山", pos: "n" }, { en: "map", zh: "地圖", pos: "n" }, { en: "luggage", zh: "行李", pos: "n" },
          { en: "passport", zh: "護照", pos: "n" }, { en: "tourist", zh: "觀光客", pos: "n" }, { en: "gift", zh: "禮物", pos: "n" },
          { en: "visit", zh: "拜訪、參觀", pos: "v" }, { en: "arrive", zh: "抵達", pos: "v" }, { en: "leave", zh: "離開", pos: "v" },
          { en: "return", zh: "返回", pos: "v" }, { en: "explore", zh: "探索", pos: "v" }, { en: "abroad", zh: "在國外、到國外", pos: "adv" },
          { en: "holiday", zh: "假日", pos: "n" }, { en: "weekend", zh: "週末", pos: "n" }, { en: "plan", zh: "計畫", pos: "n" },
          { en: "tonight", zh: "今晚", pos: "adv" }, { en: "yesterday", zh: "昨天", pos: "adv" }, { en: "tomorrow", zh: "明天", pos: "adv" },
          { en: "ago", zh: "…以前", pos: "adv" }, { en: "last", zh: "上一個的", pos: "adj" }, { en: "soon", zh: "很快、不久", pos: "adv" }
        ]
      },
      {
        // 自第 3 週起改為「週日開始、週六結束」；第 2 週提前於 07-11(六) 結束銜接（短週：每日 2 輪補題量）
        // 2026-07-06 重選：原「描述與經驗」多字超過 1200 字第 6 級，全部換成 5~6 級（Codex 選字、Claude 審核）
        n: 2, start: "2026-07-08", end: "2026-07-11",
        theme: "我的一天與社區", grammar: ["過去式", "未來式"],
        words: [
          { en: "apartment", zh: "公寓", pos: "n" }, { en: "bakery", zh: "麵包店", pos: "n" }, { en: "bathroom", zh: "浴室", pos: "n" },
          { en: "bedroom", zh: "臥室", pos: "n" }, { en: "garden", zh: "花園", pos: "n" }, { en: "gate", zh: "大門", pos: "n" },
          { en: "living room", zh: "客廳", pos: "n" }, { en: "post office", zh: "郵局", pos: "n" }, { en: "town", zh: "城鎮", pos: "n" },
          { en: "yard", zh: "院子", pos: "n" }, { en: "bake", zh: "烘烤", pos: "v" }, { en: "borrow", zh: "借入", pos: "v" },
          { en: "finish", zh: "完成", pos: "v" }, { en: "fix", zh: "修理", pos: "v" }, { en: "forget", zh: "忘記", pos: "v" },
          { en: "listen", zh: "聽", pos: "v" }, { en: "meet", zh: "見面、遇見", pos: "v" }, { en: "order", zh: "點餐、訂購", pos: "v" },
          { en: "prepare", zh: "準備", pos: "v" }, { en: "remember", zh: "記得", pos: "v" }, { en: "ride", zh: "騎、搭乘", pos: "v" },
          { en: "share", zh: "分享", pos: "v" }, { en: "tell", zh: "告訴", pos: "v" }, { en: "convenient", zh: "方便的", pos: "adj" },
          { en: "delicious", zh: "美味的", pos: "adj" }, { en: "favorite", zh: "最喜愛的", pos: "adj" }, { en: "helpful", zh: "有幫助的", pos: "adj" },
          { en: "important", zh: "重要的", pos: "adj" }, { en: "usually", zh: "通常", pos: "adv" }, { en: "test", zh: "測驗", pos: "n" }
        ]
      },
      {
        // 2026-07-06 重選：原「健康與規則」20 字超過第 6 級，換成 5~6 級（Codex 選字、Claude 審核）
        n: 3, start: "2026-07-12", end: "2026-07-18",
        theme: "校園社團與班級挑戰", grammar: ["過去式", "未來式"],
        words: [
          { en: "club", zh: "社團", pos: "n" }, { en: "drama", zh: "戲劇", pos: "n" }, { en: "camera", zh: "相機", pos: "n" },
          { en: "photo", zh: "照片", pos: "n" }, { en: "report", zh: "報告", pos: "n" }, { en: "diary", zh: "日記", pos: "n" },
          { en: "science", zh: "科學", pos: "n" }, { en: "subject", zh: "科目", pos: "n" }, { en: "lesson", zh: "課程", pos: "n" },
          { en: "quiz", zh: "小考", pos: "n" }, { en: "exam", zh: "考試", pos: "n" }, { en: "goal", zh: "目標", pos: "n" },
          { en: "score", zh: "分數", pos: "n" }, { en: "race", zh: "賽跑、比賽", pos: "n" }, { en: "message", zh: "訊息", pos: "n" },
          { en: "question", zh: "問題", pos: "n" }, { en: "answer", zh: "答案、回答", pos: "n" }, { en: "practice", zh: "練習", pos: "v" },
          { en: "decide", zh: "決定", pos: "v" }, { en: "choose", zh: "選擇", pos: "v" }, { en: "agree", zh: "同意", pos: "v" },
          { en: "believe", zh: "相信", pos: "v" }, { en: "hope", zh: "希望", pos: "v" }, { en: "enjoy", zh: "喜愛、享受", pos: "v" },
          { en: "follow", zh: "跟隨、遵照", pos: "v" }, { en: "repeat", zh: "重複", pos: "v" }, { en: "win", zh: "贏", pos: "v" },
          { en: "ready", zh: "準備好的", pos: "adj" }, { en: "careful", zh: "小心的", pos: "adj" }, { en: "quickly", zh: "快速地", pos: "adv" }
        ]
      },
      {
        // 第 4 週涵蓋到 08-01(六)；8 月課程自 08-02(日) 起接手
        // 2026-07-06 重選：原「嗜好與志向」20 字超過第 6 級，換成 5~6 級（Codex 選字、Claude 審核）
        n: 4, start: "2026-07-19", end: "2026-08-01",
        theme: "週末露營與家庭小任務", grammar: ["過去式", "未來式"],
        words: [
          { en: "add", zh: "加入", pos: "v" }, { en: "basket", zh: "籃子", pos: "n" }, { en: "blanket", zh: "毯子", pos: "n" },
          { en: "boil", zh: "煮沸", pos: "v" }, { en: "bottle", zh: "瓶子", pos: "n" }, { en: "brave", zh: "勇敢的", pos: "adj" },
          { en: "camp", zh: "露營、營地", pos: "v" }, { en: "carefully", zh: "小心地", pos: "adv" }, { en: "empty", zh: "空的", pos: "adj" },
          { en: "finally", zh: "最後、終於", pos: "adv" }, { en: "fire", zh: "火", pos: "n" }, { en: "flashlight", zh: "手電筒", pos: "n" },
          { en: "forest", zh: "森林", pos: "n" }, { en: "fry", zh: "油煎、炒", pos: "v" }, { en: "happen", zh: "發生", pos: "v" },
          { en: "heavy", zh: "重的", pos: "adj" }, { en: "loud", zh: "大聲的", pos: "adj" }, { en: "mix", zh: "混合", pos: "v" },
          { en: "problem", zh: "問題", pos: "n" }, { en: "quiet", zh: "安靜的", pos: "adj" }, { en: "repair", zh: "修理", pos: "v" },
          { en: "rope", zh: "繩子", pos: "n" }, { en: "safe", zh: "安全的", pos: "adj" }, { en: "stone", zh: "石頭", pos: "n" },
          { en: "tent", zh: "帳篷", pos: "n" }, { en: "tool", zh: "工具", pos: "n" }, { en: "worried", zh: "擔心的", pos: "adj" },
          { en: "fill", zh: "裝滿、填滿", pos: "v" }, { en: "wood", zh: "木頭", pos: "n" }, { en: "rest", zh: "休息", pos: "v" }
        ]
      }
    ]
  },
  // ── 之後的月份：文法先排好，當月才解鎖（weeks 之後再依進度補上）──
  {
    month: "2026-08", label: "8 月", grammar: [
      { topic: "比較級",     eng: "Comparatives",   file: "lessons/lesson_2026-07-04.html", icon: "⚖️" },
      { topic: "現在完成式", eng: "Present Perfect", file: "lessons/lesson_2026-07-05.html", icon: "✅" }
    ], weeks: [
      {
        n: 1, start: "2026-08-02", end: "2026-08-08",
        theme: "夏日戶外與安全", grammar: ["比較級","現在完成式"],
        words: [
          { en: "camping", zh: "露營", pos: "n" }, { en: "mountain-climbing", zh: "登山", pos: "n" }, { en: "hiking", zh: "步行", pos: "n" },
          { en: "hike", zh: "遠足", pos: "v" }, { en: "outside", zh: "在外面", pos: "adv" }, { en: "swimsuit", zh: "游泳衣", pos: "n" },
          { en: "pool", zh: "水池", pos: "n" }, { en: "surfing", zh: "衝浪", pos: "n" }, { en: "surf", zh: "海浪", pos: "v" },
          { en: "boat", zh: "船", pos: "n" }, { en: "fishing", zh: "釣魚", pos: "n" }, { en: "waterfall", zh: "瀑布", pos: "n" },
          { en: "pond", zh: "池塘", pos: "n" }, { en: "ocean", zh: "洋", pos: "n" }, { en: "woods", zh: "樹林", pos: "n" },
          { en: "fire station", zh: "消防站", pos: "n" }, { en: "police station", zh: "警察局", pos: "n" }, { en: "police officer", zh: "警官", pos: "n" },
          { en: "policeman", zh: "警察", pos: "n" }, { en: "scared", zh: "驚嚇的", pos: "adj" }, { en: "mosquito", zh: "蚊子", pos: "n" },
          { en: "sand", zh: "沙(複)沙灘", pos: "n" }, { en: "traveling", zh: "旅行的", pos: "n" }, { en: "deep", zh: "深的", pos: "adj" },
          { en: "watch", zh: "注意", pos: "v" }, { en: "rule", zh: "規則", pos: "n" }, { en: "danger", zh: "危險", pos: "n" },
          { en: "dangerous", zh: "危險的", pos: "adj" }, { en: "safety", zh: "安全", pos: "n" }, { en: "nature", zh: "大自然", pos: "n" },
        ],
      },
      {
        n: 2, start: "2026-08-09", end: "2026-08-15",
        theme: "廚房與料理", grammar: ["比較級","現在完成式"],
        words: [
          { en: "cooking", zh: "烹調(n)  烹調用", pos: "n" }, { en: "fork", zh: "叉子", pos: "n" }, { en: "knife", zh: "刀子", pos: "n" },
          { en: "spoon", zh: "湯匙", pos: "n" }, { en: "plate", zh: "盤子", pos: "n" }, { en: "pan", zh: "平底鍋", pos: "n" },
          { en: "pot", zh: "罐", pos: "n" }, { en: "oven", zh: "烤爐", pos: "n" }, { en: "microwave", zh: "微波", pos: "n" },
          { en: "microwave oven", zh: "微波爐", pos: "n" }, { en: "stove", zh: "爐", pos: "n" }, { en: "freezer", zh: "冷凍裝置", pos: "n" },
          { en: "table cloth", zh: "桌布", pos: "n" }, { en: "teapot", zh: "茶壺", pos: "n" }, { en: "napkin", zh: "餐巾", pos: "n" },
          { en: "soy-sauce", zh: "醬油", pos: "n" }, { en: "oil", zh: "油", pos: "n" }, { en: "pepper", zh: "胡椒粉", pos: "n" },
          { en: "ketchup", zh: "蕃茄醬", pos: "n" }, { en: "butter", zh: "奶油", pos: "n" }, { en: "glass", zh: "玻璃杯", pos: "n" },
          { en: "faucet", zh: "(容器或水管的)龍頭", pos: "n" }, { en: "mop", zh: "拖把(俗稱地拖)  ", pos: "n" }, { en: "sweep", zh: "(打)掃", pos: "v" },
          { en: "dessert", zh: "甜點", pos: "n" }, { en: "jar", zh: "甕", pos: "n" }, { en: "bowl", zh: "碗", pos: "n" },
          { en: "refrigerator", zh: "冰箱", pos: "n" }, { en: "saucer", zh: "碟子", pos: "n" }, { en: "tableware", zh: "餐具", pos: "n" },
        ],
      },
      {
        n: 3, start: "2026-08-16", end: "2026-08-22",
        theme: "7 月總複習", grammar: ["比較級","現在完成式"],
        words: [
          { en: "explore", zh: "探索", pos: "v" }, { en: "abroad", zh: "在國外、到國外", pos: "adv" }, { en: "luggage", zh: "行李", pos: "n" },
          { en: "tourist", zh: "觀光客", pos: "n" }, { en: "airport", zh: "機場", pos: "n" }, { en: "museum", zh: "博物館", pos: "n" },
          { en: "beach", zh: "海灘", pos: "n" }, { en: "map", zh: "地圖", pos: "n" }, { en: "apartment", zh: "公寓", pos: "n" },
          { en: "bakery", zh: "麵包店", pos: "n" }, { en: "bathroom", zh: "浴室", pos: "n" }, { en: "bedroom", zh: "臥室", pos: "n" },
          { en: "gate", zh: "大門", pos: "n" }, { en: "living room", zh: "客廳", pos: "n" }, { en: "post office", zh: "郵局", pos: "n" },
          { en: "borrow", zh: "借入", pos: "v" }, { en: "club", zh: "社團", pos: "n" }, { en: "drama", zh: "戲劇", pos: "n" },
          { en: "camera", zh: "相機", pos: "n" }, { en: "report", zh: "報告", pos: "n" }, { en: "science", zh: "科學", pos: "n" },
          { en: "subject", zh: "科目", pos: "n" }, { en: "goal", zh: "目標", pos: "n" }, { en: "blanket", zh: "毯子", pos: "n" },
          { en: "boil", zh: "煮沸", pos: "v" }, { en: "bottle", zh: "瓶子", pos: "n" }, { en: "brave", zh: "勇敢的", pos: "adj" },
          { en: "camp", zh: "露營、營地", pos: "v" }, { en: "carefully", zh: "小心地", pos: "adv" }, { en: "finally", zh: "最後、終於", pos: "adv" },
        ],
      },
      {
        n: 4, start: "2026-08-23", end: "2026-08-29",
        theme: "8 月上半總複習", grammar: ["比較級","現在完成式"],
        words: [
          { en: "danger", zh: "危險", pos: "n" }, { en: "dangerous", zh: "危險的", pos: "adj" }, { en: "safety", zh: "安全", pos: "n" },
          { en: "nature", zh: "大自然", pos: "n" }, { en: "camping", zh: "露營", pos: "n" }, { en: "mountain-climbing", zh: "登山", pos: "n" },
          { en: "hiking", zh: "步行", pos: "n" }, { en: "hike", zh: "遠足", pos: "v" }, { en: "swimsuit", zh: "游泳衣", pos: "n" },
          { en: "boat", zh: "船", pos: "n" }, { en: "waterfall", zh: "瀑布", pos: "n" }, { en: "pond", zh: "池塘", pos: "n" },
          { en: "ocean", zh: "洋", pos: "n" }, { en: "woods", zh: "樹林", pos: "n" }, { en: "mosquito", zh: "蚊子", pos: "n" },
          { en: "bowl", zh: "碗", pos: "n" }, { en: "refrigerator", zh: "冰箱", pos: "n" }, { en: "saucer", zh: "碟子", pos: "n" },
          { en: "tableware", zh: "餐具", pos: "n" }, { en: "cooking", zh: "烹調(n)  烹調用", pos: "n" }, { en: "knife", zh: "刀子", pos: "n" },
          { en: "plate", zh: "盤子", pos: "n" }, { en: "oven", zh: "烤爐", pos: "n" }, { en: "microwave", zh: "微波", pos: "n" },
          { en: "microwave oven", zh: "微波爐", pos: "n" }, { en: "stove", zh: "爐", pos: "n" }, { en: "freezer", zh: "冷凍裝置", pos: "n" },
          { en: "table cloth", zh: "桌布", pos: "n" }, { en: "teapot", zh: "茶壺", pos: "n" }, { en: "napkin", zh: "餐巾", pos: "n" },
        ],
      },
      {
        n: 5, start: "2026-08-30", end: "2026-09-05",
        theme: "新學期與課表", grammar: ["比較級","現在完成式"],
        words: [
          { en: "class", zh: "班級", pos: "n" }, { en: "class leader", zh: "班長", pos: "n" }, { en: "elementary school", zh: "小學", pos: "n" },
          { en: "primary school", zh: "小學", pos: "n" }, { en: "senior high school", zh: "高中", pos: "n" }, { en: "first grade", zh: "一年級", pos: "n" },
          { en: "second grade", zh: "二年級", pos: "n" }, { en: "kindergarten", zh: "幼稚園", pos: "n" }, { en: "schoolmate", zh: "校友", pos: "n" },
          { en: "math", zh: "數學", pos: "n" }, { en: "mathematics", zh: "數學", pos: "n" }, { en: "calendar", zh: "月曆", pos: "n" },
          { en: "weekday", zh: "周一到周五的通稱", pos: "n" }, { en: "teach", zh: "教", pos: "v" }, { en: "teacher's day", zh: "教師節", pos: "n" },
          { en: "quarter", zh: "四分之一", pos: "n" }, { en: "level", zh: "水平", pos: "n" }, { en: "beginner", zh: "初學者", pos: "n" },
          { en: "beginning", zh: "開始", pos: "n" }, { en: "daily", zh: "每日的(adj)  ", pos: "adj" }, { en: "meeting", zh: "會議", pos: "n" },
          { en: "pop music", zh: "流行音樂", pos: "n" }, { en: "piano", zh: "鋼琴", pos: "n" }, { en: "trumpet", zh: "喇叭", pos: "n" },
          { en: "artist", zh: "藝術家", pos: "n" }, { en: "painting", zh: "繪畫", pos: "n" }, { en: "campus", zh: "校園", pos: "n" },
          { en: "course", zh: "課程", pos: "n" }, { en: "semester", zh: "學期", pos: "n" }, { en: "period", zh: "(一段)時間", pos: "n" },
        ],
      },
    ]
  },
  {
    month: "2026-09", label: "9 月", grammar: [
      { topic: "情態動詞", eng: "Modals",       file: "lessons/lesson_2026-07-06.html", icon: "⚠️" },
      { topic: "連接詞",   eng: "Conjunctions", file: "lessons/lesson_2026-07-07.html", icon: "🔗" }
    ], weeks: [
      {
        n: 1, start: "2026-09-06", end: "2026-09-12",
        theme: "商店與購物", grammar: ["情態動詞","連接詞"],
        words: [
          { en: "shopping", zh: "購物", pos: "n" }, { en: "convenience store", zh: "便利商店", pos: "n" }, { en: "department store", zh: "百貨公司", pos: "n" },
          { en: "drugstore", zh: "藥局", pos: "n" }, { en: "flower shop", zh: "花店", pos: "n" }, { en: "stationery store", zh: "文具店", pos: "n" },
          { en: "clerk", zh: "店員", pos: "n" }, { en: "shopkeeper", zh: "店主", pos: "n" }, { en: "sale", zh: "特價", pos: "n" },
          { en: "sell", zh: "賣", pos: "v" }, { en: "cost", zh: "花費", pos: "v" }, { en: "coin", zh: "硬幣", pos: "n" },
          { en: "purse", zh: "錢包", pos: "n" }, { en: "wallet", zh: "錢包", pos: "n" }, { en: "mall", zh: "散步式商店街", pos: "n" },
          { en: "postcard", zh: "明信片", pos: "n" }, { en: "stationery", zh: "文具", pos: "n" }, { en: "cd player", zh: "雷射唱片播放器", pos: "n" },
          { en: "tape recorder", zh: "錄音機", pos: "n" }, { en: "vcr", zh: "錄影機", pos: "n" }, { en: "video", zh: "影片", pos: "n" },
          { en: "radio", zh: "收音機", pos: "n" }, { en: "blouse", zh: "女式襯衫", pos: "n" }, { en: "glove", zh: "手套", pos: "n" },
          { en: "sneakers", zh: "膠底運動鞋", pos: "n" }, { en: "suitcase", zh: "衣箱", pos: "n" }, { en: "cash", zh: "現金", pos: "n" },
          { en: "credit card", zh: "信用卡", pos: "n" }, { en: "customer", zh: "顧客", pos: "n" }, { en: "salesman", zh: "銷售員", pos: "n" },
        ],
      },
      {
        n: 2, start: "2026-09-13", end: "2026-09-19",
        theme: "城市與交通", grammar: ["情態動詞","連接詞"],
        words: [
          { en: "airplane", zh: "飛機", pos: "n" }, { en: "taxi", zh: "計程車", pos: "n" }, { en: "subway", zh: "地鐵", pos: "n" },
          { en: "mrt", zh: "大眾捷運系統 Mas", pos: "n" }, { en: "motorcycle", zh: "機車", pos: "n" }, { en: "bicycle riding", zh: "騎腳踏車", pos: "n" },
          { en: "driver", zh: "司機", pos: "n" }, { en: "gas station", zh: "加油站", pos: "n" }, { en: "parking lot", zh: "停車場", pos: "n" },
          { en: "train station", zh: "火車站", pos: "n" }, { en: "traffic jam", zh: "交通阻塞", pos: "n" }, { en: "traffic light", zh: "交通燈號誌", pos: "n" },
          { en: "traffic lights", zh: "紅綠燈", pos: "n" }, { en: "traffic sign", zh: "交通號誌", pos: "n" }, { en: "downtown", zh: "往市中心", pos: "adv" },
          { en: "building", zh: "建築物", pos: "n" }, { en: "corner", zh: "角", pos: "n" }, { en: "sign", zh: "標記", pos: "n" },
          { en: "entrance", zh: "入口", pos: "n" }, { en: "exit", zh: "出口", pos: "n" }, { en: "get on", zh: "上車", pos: "phr" },
          { en: "get off", zh: "下車", pos: "phr" }, { en: "get in", zh: "進入", pos: "phr" }, { en: "garage", zh: "車庫", pos: "n" },
          { en: "flat tire", zh: "洩了氣的輪胎", pos: "n" }, { en: "wheel", zh: "輪", pos: "n" }, { en: "traffic", zh: "交通", pos: "n" },
          { en: "sidewalk", zh: "人行道", pos: "n" }, { en: "highway", zh: "公路", pos: "n" }, { en: "passenger", zh: "乘客", pos: "n" },
        ],
      },
      {
        n: 3, start: "2026-09-20", end: "2026-09-26",
        theme: "中秋與家人", grammar: ["情態動詞","連接詞"],
        words: [
          { en: "mid-autumn festival", zh: "中秋節", pos: "n" }, { en: "moon cake", zh: "月餅", pos: "n" }, { en: "lantern festival", zh: "元宵節", pos: "n" },
          { en: "dragon-boat festival", zh: "端午節", pos: "n" }, { en: "family name", zh: "姓", pos: "n" }, { en: "parent", zh: "父母", pos: "n" },
          { en: "granddaughter", zh: "孫女", pos: "n" }, { en: "grandson", zh: "孫子", pos: "n" }, { en: "housewife", zh: "家庭婦女", pos: "n" },
          { en: "housework", zh: "家務勞動", pos: "n" }, { en: "mother's day", zh: "母親節", pos: "n" }, { en: "daughter", zh: "女兒", pos: "n" },
          { en: "husband", zh: "丈夫", pos: "n" }, { en: "wife", zh: "妻子", pos: "n" }, { en: "mom", zh: "媽媽", pos: "n" },
          { en: "mommy", zh: "媽咪", pos: "n" }, { en: "visitor", zh: "參觀者", pos: "n" }, { en: "guest", zh: "客人", pos: "n" },
          { en: "party", zh: "聚會", pos: "n" }, { en: "supper", zh: "晚餐", pos: "n" }, { en: "present", zh: "禮物", pos: "n" },
          { en: "temple", zh: "神殿", pos: "n" }, { en: "altogether", zh: "總共", pos: "adv" }, { en: "barbecue", zh: "吃烤燒肉的野餐", pos: "n" },
          { en: "lantern", zh: "燈籠", pos: "n" }, { en: "homesick", zh: "想家的", pos: "adj" }, { en: "meal", zh: "餐", pos: "n" },
          { en: "couple", zh: "夫妻", pos: "n" }, { en: "nephew", zh: "侄子", pos: "n" }, { en: "niece", zh: "侄女", pos: "n" },
        ],
      },
      {
        n: 4, start: "2026-09-27", end: "2026-10-03",
        theme: "天氣與季節", grammar: ["情態動詞","連接詞"],
        words: [
          { en: "raincoat", zh: "雨衣", pos: "n" }, { en: "shower", zh: "陣雨", pos: "n" }, { en: "snowman", zh: "雪人", pos: "n" },
          { en: "snowy", zh: "下雪的", pos: "adj" }, { en: "storm", zh: "暴風雨", pos: "n" }, { en: "stormy", zh: "暴風雨的", pos: "adj" },
          { en: "thunder", zh: "雷(n)  打雷", pos: "n" }, { en: "temperature", zh: "溫度", pos: "n" }, { en: "fog", zh: "霧(n)  霧", pos: "n" },
          { en: "foggy", zh: "多霧的", pos: "adj" }, { en: "freezing", zh: "結冰的", pos: "adj" }, { en: "shine", zh: "照耀", pos: "v" },
          { en: "sweater", zh: "毛衣", pos: "n" }, { en: "scarf", zh: "圍巾", pos: "n" }, { en: "gloves", zh: "手套", pos: "n" },
          { en: "north", zh: "北方", pos: "n" }, { en: "south", zh: "南方", pos: "n" }, { en: "east", zh: "東方", pos: "n" },
          { en: "west", zh: "西方", pos: "n" }, { en: "outer space", zh: "外太空", pos: "n" }, { en: "earth", zh: "地球", pos: "n" },
          { en: "space", zh: "太空", pos: "n" }, { en: "typhoon", zh: "颱風", pos: "n" }, { en: "rainbow", zh: "彩虹", pos: "n" },
          { en: "lightning", zh: "閃電", pos: "n" }, { en: "humid", zh: "有濕氣的", pos: "adj" }, { en: "northern", zh: "北方的", pos: "adj" },
          { en: "southern", zh: "南方的", pos: "adj" }, { en: "eastern", zh: "東方的", pos: "adj" }, { en: "western", zh: "西的", pos: "adj" },
        ],
      },
    ]
  },
  {
    month: "2026-10", label: "10 月", grammar: [
      { topic: "動名詞 / 不定詞", eng: "Gerund & Infinitive", file: "lessons/lesson_2026-07-08.html", icon: "🎯" }
    ], weeks: [
      {
        n: 1, start: "2026-10-04", end: "2026-10-10",
        theme: "圖書館與閱讀", grammar: ["動名詞 / 不定詞"],
        words: [
          { en: "bookcase", zh: "書櫥", pos: "n" }, { en: "dictionary", zh: "字典", pos: "n" }, { en: "magazine", zh: "雜誌", pos: "n" },
          { en: "story", zh: "故事", pos: "n" }, { en: "textbook", zh: "教科書", pos: "n" }, { en: "workbook", zh: "習作", pos: "n" },
          { en: "reading test", zh: "閱讀測驗", pos: "n" }, { en: "print", zh: "印刷", pos: "v" }, { en: "printer", zh: "印表機", pos: "n" },
          { en: "sheet", zh: "(一)張", pos: "n" }, { en: "note", zh: "便條", pos: "n" }, { en: "ink", zh: "墨水", pos: "n" },
          { en: "rubber", zh: "橡皮", pos: "n" }, { en: "envelope", zh: "信封", pos: "n" }, { en: "e-mail", zh: "電子郵件", pos: "n" },
          { en: "email", zh: "電子郵件", pos: "n" }, { en: "review", zh: "評論", pos: "v" }, { en: "history", zh: "歷史", pos: "n" },
          { en: "leaf", zh: "葉子；（書的）一張", pos: "n" }, { en: "marker", zh: "麥克筆、記號筆", pos: "n" }, { en: "aloud", zh: "出聲地", pos: "adv" },
          { en: "album", zh: "相簿", pos: "n" }, { en: "article", zh: "文章", pos: "n" }, { en: "chapter", zh: "(書籍)章", pos: "n" },
          { en: "comic", zh: "漫畫", pos: "n" }, { en: "letter", zh: "信", pos: "n" }, { en: "typewriter", zh: "打字機", pos: "n" },
          { en: "title", zh: "標題", pos: "n" }, { en: "vocabulary", zh: "字彙", pos: "n" }, { en: "poem", zh: "詩", pos: "n" },
        ],
      },
      {
        n: 2, start: "2026-10-11", end: "2026-10-17",
        theme: "朋友與情緒", grammar: ["動名詞 / 不定詞"],
        words: [
          { en: "afraid", zh: "害怕的", pos: "adj" }, { en: "angry", zh: "生氣的", pos: "adj" }, { en: "alone", zh: "單獨的", pos: "adj" },
          { en: "feeling", zh: "感覺", pos: "n" }, { en: "fight", zh: "打架、吵架", pos: "v" }, { en: "smile", zh: "微笑", pos: "v" },
          { en: "sorry", zh: "抱歉的", pos: "adj" }, { en: "unhappy", zh: "不快樂的", pos: "adj" }, { en: "unfriendly", zh: "不友善的", pos: "adj" },
          { en: "care", zh: "關心", pos: "v" }, { en: "careless", zh: "粗心的", pos: "adj" }, { en: "shout", zh: "呼喊", pos: "v" },
          { en: "voice", zh: "聲音", pos: "n" }, { en: "glad", zh: "高興的", pos: "adj" }, { en: "calm", zh: "平靜的", pos: "adj" },
          { en: "crazy", zh: "瘋狂的", pos: "adj" }, { en: "lovely", zh: "可愛的", pos: "adj" }, { en: "impolite", zh: "無禮的", pos: "adj" },
          { en: "rude", zh: "無禮的", pos: "adj" }, { en: "joke", zh: "笑話", pos: "n" }, { en: "welcome", zh: "歡迎", pos: "v" },
          { en: "pardon", zh: "原諒；（Pardon?）請再說一次", pos: "v" }, { en: "argue", zh: "爭論", pos: "v" }, { en: "bored", zh: "（人）感到無聊的", pos: "adj" },
          { en: "boring", zh: "（事物）令人無聊的", pos: "adj" }, { en: "excited", zh: "興奮的", pos: "adj" }, { en: "fear", zh: "害怕", pos: "n" },
          { en: "friendship", zh: "友誼", pos: "n" }, { en: "laugh", zh: "笑", pos: "v" }, { en: "nervous", zh: "神經緊張的", pos: "adj" },
        ],
      },
      {
        n: 3, start: "2026-10-18", end: "2026-10-24",
        theme: "運動與比賽", grammar: ["動名詞 / 不定詞"],
        words: [
          { en: "baseball", zh: "棒球", pos: "n" }, { en: "football", zh: "足球", pos: "n" }, { en: "softball", zh: "壘球", pos: "n" },
          { en: "volleyball", zh: "排球", pos: "n" }, { en: "tennis", zh: "網球", pos: "n" }, { en: "table tennis", zh: "乒乓球", pos: "n" },
          { en: "pingpong", zh: "乒乓球", pos: "n" }, { en: "dodge ball", zh: "躲避球", pos: "n" }, { en: "dodgeball", zh: "躲避球", pos: "n" },
          { en: "frisbee", zh: "飛盤", pos: "n" }, { en: "golf", zh: "高爾夫", pos: "n" }, { en: "gym", zh: "體育館", pos: "n" },
          { en: "jogging", zh: "慢跑", pos: "n" }, { en: "running", zh: "跑步", pos: "n" }, { en: "roller skate", zh: "溜冰鞋", pos: "n" },
          { en: "roller skating", zh: "輪式溜冰", pos: "n" }, { en: "skate", zh: "溜冰", pos: "v" }, { en: "skating", zh: "滑冰", pos: "n" },
          { en: "ski", zh: "滑雪", pos: "v" }, { en: "skiing", zh: "滑雪（運動）", pos: "n" }, { en: "catch", zh: "接住", pos: "v" },
          { en: "winner", zh: "贏家", pos: "n" }, { en: "badminton", zh: "羽毛球", pos: "n" }, { en: "bowling", zh: "保齡球", pos: "n" },
          { en: "exercise", zh: "運動", pos: "n" }, { en: "physical education", zh: "體育", pos: "n" }, { en: "playground", zh: "操場", pos: "n" },
          { en: "team", zh: "隊伍", pos: "n" }, { en: "throw", zh: "扔", pos: "v" }, { en: "victory", zh: "勝利", pos: "n" },
        ],
      },
      {
        n: 4, start: "2026-10-25", end: "2026-10-31",
        theme: "身體與健康", grammar: ["動名詞 / 不定詞"],
        words: [
          { en: "asleep", zh: "睡著的", pos: "adj" }, { en: "beard", zh: "鬍鬚", pos: "n" }, { en: "cough", zh: "咳嗽", pos: "v" },
          { en: "doctor", zh: "醫生", pos: "n" }, { en: "eyebrow", zh: "眉毛", pos: "n" }, { en: "fever", zh: "發燒", pos: "n" },
          { en: "headache", zh: "頭痛", pos: "n" }, { en: "health", zh: "健康", pos: "n" }, { en: "heart", zh: "心臟", pos: "n" },
          { en: "ill", zh: "生病的", pos: "adj" }, { en: "nurse", zh: "護理師", pos: "n" }, { en: "pain", zh: "疼痛", pos: "n" },
          { en: "runny nose", zh: "流鼻水", pos: "n" }, { en: "sick", zh: "生病的", pos: "adj" }, { en: "skin", zh: "皮膚", pos: "n" },
          { en: "sleepy", zh: "想睡的", pos: "adj" }, { en: "sore throat", zh: "喉嚨痛", pos: "n" }, { en: "stomachache", zh: "肚子痛", pos: "n" },
          { en: "throat", zh: "喉嚨", pos: "n" }, { en: "tooth", zh: "牙齒", pos: "n" }, { en: "toothache", zh: "牙痛", pos: "n" },
          { en: "toothbrush", zh: "牙刷", pos: "n" }, { en: "ambulance", zh: "救護車", pos: "n" }, { en: "ankle", zh: "腳踝", pos: "n" },
          { en: "blood", zh: "血液", pos: "n" }, { en: "brain", zh: "大腦", pos: "n" }, { en: "dentist", zh: "牙醫", pos: "n" },
          { en: "healthy", zh: "健康的", pos: "adj" }, { en: "illness", zh: "疾病", pos: "n" }, { en: "medicine", zh: "藥", pos: "n" },
        ],
      },
    ]
  },
  {
    month: "2026-11", label: "11 月", grammar: [
    ], weeks: [
      {
        n: 1, start: "2026-11-01", end: "2026-11-07",
        theme: "食物與營養", grammar: [],
        words: [
          { en: "bean", zh: "豆子", pos: "n" }, { en: "cabbage", zh: "甘藍菜", pos: "n" }, { en: "carrot", zh: "胡蘿蔔", pos: "n" },
          { en: "cereal", zh: "穀片、麥片", pos: "n" }, { en: "cheese", zh: "起司", pos: "n" }, { en: "corn", zh: "玉米", pos: "n" },
          { en: "fast food", zh: "速食", pos: "n" }, { en: "fried chicken", zh: "炸雞", pos: "n" }, { en: "fried rice", zh: "炒飯", pos: "n" },
          { en: "grapefruit", zh: "葡萄柚", pos: "n" }, { en: "guava", zh: "芭樂", pos: "n" }, { en: "hamburger", zh: "漢堡", pos: "n" },
          { en: "instant noodles", zh: "泡麵", pos: "n" }, { en: "lettuce", zh: "萵苣", pos: "n" }, { en: "lunch box", zh: "便當盒", pos: "n" },
          { en: "mango", zh: "芒果", pos: "n" }, { en: "milk shake", zh: "奶昔", pos: "n" }, { en: "noodles", zh: "麵條", pos: "n" },
          { en: "onion", zh: "洋蔥", pos: "n" }, { en: "potato", zh: "馬鈴薯", pos: "n" }, { en: "tofu", zh: "豆腐", pos: "n" },
          { en: "tomato", zh: "番茄", pos: "n" }, { en: "diet", zh: "飲食", pos: "n" }, { en: "flour", zh: "麵粉", pos: "n" },
          { en: "honey", zh: "蜂蜜", pos: "n" }, { en: "loaf", zh: "一條（麵包）", pos: "n" }, { en: "meat", zh: "肉", pos: "n" },
          { en: "menu", zh: "菜單", pos: "n" }, { en: "vinegar", zh: "醋", pos: "n" }, { en: "hunger", zh: "飢餓", pos: "n" },
        ],
      },
      {
        n: 2, start: "2026-11-08", end: "2026-11-14",
        theme: "動物與棲地", grammar: [],
        words: [
          { en: "bark", zh: "(狗等)吠", pos: "v" }, { en: "crab", zh: "蟹", pos: "n" }, { en: "deer", zh: "鹿", pos: "n" },
          { en: "dinosaur", zh: "恐龍", pos: "n" }, { en: "dolphin", zh: "海豚", pos: "n" }, { en: "donkey", zh: "驢子", pos: "n" },
          { en: "eagle", zh: "鷹", pos: "n" }, { en: "farm", zh: "農場", pos: "n" }, { en: "goat", zh: "山羊", pos: "n" },
          { en: "goose", zh: "鵝", pos: "n" }, { en: "hippopotamus", zh: "河馬", pos: "n" }, { en: "insect", zh: "昆蟲", pos: "n" },
          { en: "kangaroo", zh: "袋鼠", pos: "n" }, { en: "nest", zh: "巢", pos: "n" }, { en: "parrot", zh: "鸚鵡", pos: "n" },
          { en: "pigeon", zh: "鴿子", pos: "n" }, { en: "puppy", zh: "小狗", pos: "n" }, { en: "shark", zh: "鯊魚", pos: "n" },
          { en: "spider", zh: "蜘蛛", pos: "n" }, { en: "tail", zh: "尾巴", pos: "n" }, { en: "whale", zh: "鯨魚", pos: "n" },
          { en: "wolf", zh: "狼", pos: "n" }, { en: "bat", zh: "蝙蝠", pos: "n" }, { en: "bug", zh: "蟲", pos: "n" },
          { en: "cage", zh: "籠", pos: "n" }, { en: "cockroach", zh: "蟑螂", pos: "n" }, { en: "feather", zh: "羽毛", pos: "n" },
          { en: "field", zh: "田地", pos: "n" }, { en: "wild", zh: "野生的", pos: "adj" }, { en: "zebra", zh: "斑馬", pos: "n" },
        ],
      },
      {
        n: 3, start: "2026-11-15", end: "2026-11-21",
        theme: "家事與幫忙", grammar: [],
        words: [
          { en: "bath", zh: "洗澡、泡澡；浴缸", pos: "n" }, { en: "carpet", zh: "地毯", pos: "n" }, { en: "comb", zh: "梳子；梳（頭髮）", pos: "n" },
          { en: "couch", zh: "沙發", pos: "n" }, { en: "curtain", zh: "窗簾", pos: "n" }, { en: "floor", zh: "地板", pos: "n" },
          { en: "furniture", zh: "傢俱", pos: "n" }, { en: "garbage", zh: "垃圾", pos: "n" }, { en: "restroom", zh: "洗手間、廁所", pos: "n" },
          { en: "shelf", zh: "架子", pos: "n" }, { en: "sink", zh: "水槽、洗手台", pos: "n" }, { en: "soap", zh: "肥皂", pos: "n" },
          { en: "tidy", zh: "整齊的；整理", pos: "adj" }, { en: "toilet", zh: "馬桶", pos: "n" }, { en: "trash can", zh: "垃圾桶", pos: "n" },
          { en: "washing machine", zh: "洗衣機", pos: "n" }, { en: "bucket", zh: "水桶", pos: "n" }, { en: "cabinet", zh: "櫃子", pos: "n" },
          { en: "bother", zh: "打擾", pos: "v" }, { en: "build", zh: "建造、蓋", pos: "v" }, { en: "towel", zh: "毛巾", pos: "n" },
          { en: "carry", zh: "搬運", pos: "v" }, { en: "clear", zh: "清理、收拾", pos: "v" }, { en: "collect", zh: "收集", pos: "v" },
          { en: "bring", zh: "帶來", pos: "v" }, { en: "allow", zh: "允許", pos: "v" }, { en: "avoid", zh: "避免", pos: "v" },
          { en: "behind", zh: "在後面", pos: "prep" }, { en: "aid", zh: "幫助、救助（first aid 急救）", pos: "v" }, { en: "duty", zh: "責任、該做的事", pos: "n" },
        ],
      },
      {
        n: 4, start: "2026-11-22", end: "2026-11-28",
        theme: "科技與3C", grammar: [],
        words: [
          { en: "board", zh: "板子；黑板、布告欄", pos: "n" }, { en: "cartoon", zh: "卡通、動畫片", pos: "n" }, { en: "computer game", zh: "電腦遊戲", pos: "n" },
          { en: "cut", zh: "剪、切", pos: "v" }, { en: "dot", zh: "點、圓點", pos: "n" }, { en: "electric", zh: "電的、用電的", pos: "adj" },
          { en: "electricity", zh: "電、電力", pos: "n" }, { en: "engine", zh: "引擎", pos: "n" }, { en: "film", zh: "電影；底片", pos: "n" },
          { en: "paste", zh: "貼上、黏貼", pos: "v" }, { en: "photograph", zh: "照片", pos: "n" }, { en: "pin", zh: "大頭針", pos: "n" },
          { en: "pull", zh: "拉", pos: "v" }, { en: "push", zh: "推；按", pos: "v" }, { en: "puzzle", zh: "拼圖、謎題", pos: "n" },
          { en: "robot", zh: "機器人", pos: "n" }, { en: "airmail", zh: "航空郵件", pos: "n" }, { en: "cable", zh: "電線、傳輸線", pos: "n" },
          { en: "cassette", zh: "錄音帶", pos: "n" }, { en: "channel", zh: "頻道", pos: "n" }, { en: "disappear", zh: "消失", pos: "v" },
          { en: "machine", zh: "機器", pos: "n" }, { en: "mail", zh: "郵件", pos: "n" }, { en: "mouse", zh: "滑鼠；老鼠", pos: "n" },
          { en: "photographer", zh: "攝影師", pos: "n" }, { en: "record", zh: "錄（音、影）；記錄", pos: "v" }, { en: "recorder", zh: "錄音機；直笛", pos: "n" },
          { en: "screen", zh: "螢幕", pos: "n" }, { en: "broadcast", zh: "廣播、播出", pos: "v" }, { en: "data", zh: "資料、數據", pos: "n" },
        ],
      },
      {
        n: 5, start: "2026-11-29", end: "2026-12-05",
        theme: "職業與夢想", grammar: [],
        words: [
          { en: "baby sitter", zh: "保母（照顧小孩的人）", pos: "n" }, { en: "barber", zh: "理髮師", pos: "n" }, { en: "boss", zh: "老闆、上司", pos: "n" },
          { en: "factory", zh: "工廠", pos: "n" }, { en: "farmer", zh: "農夫", pos: "n" }, { en: "fisherman", zh: "漁夫", pos: "n" },
          { en: "hairdresser", zh: "美髮師", pos: "n" }, { en: "mailman", zh: "郵差", pos: "n" }, { en: "waiter", zh: "服務生", pos: "n" },
          { en: "become", zh: "成為", pos: "v" }, { en: "clever", zh: "聰明的", pos: "adj" }, { en: "famous", zh: "有名的", pos: "adj" },
          { en: "grow up", zh: "長大", pos: "phr" }, { en: "movie star", zh: "電影明星", pos: "n" }, { en: "chance", zh: "機會", pos: "n" },
          { en: "queen", zh: "女王；王后", pos: "n" }, { en: "actor", zh: "演員（常指男演員）", pos: "n" }, { en: "actress", zh: "女演員", pos: "n" },
          { en: "assistant", zh: "助手、助理", pos: "n" }, { en: "business", zh: "生意；商店、公司", pos: "n" }, { en: "captain", zh: "隊長；船長、機長", pos: "n" },
          { en: "cheerleader", zh: "啦啦隊員", pos: "n" }, { en: "company", zh: "公司", pos: "n" }, { en: "engineer", zh: "工程師", pos: "n" },
          { en: "guide", zh: "導遊、嚮導", pos: "n" }, { en: "manager", zh: "經理", pos: "n" }, { en: "reporter", zh: "記者", pos: "n" },
          { en: "secretary", zh: "秘書", pos: "n" }, { en: "career", zh: "職業、事業", pos: "n" }, { en: "director", zh: "導演；主任", pos: "n" },
        ],
      },
    ]
  },
  {
    month: "2026-12", label: "12 月", grammar: [
    ], weeks: [
      {
        n: 1, start: "2026-12-06", end: "2026-12-12",
        theme: "金錢與零用錢", grammar: [],
        words: [
          { en: "a few", zh: "幾個、一些", pos: "phr" }, { en: "a lot", zh: "很多", pos: "phr" }, { en: "a lot of", zh: "許多", pos: "phr" },
          { en: "enough", zh: "足夠", pos: "adj" }, { en: "lot", zh: "用在 a lot、a lot of，表示很多", pos: "n" }, { en: "many", zh: "許多（可數）", pos: "adj" },
          { en: "much", zh: "許多（不可數）；How much…? 多少（問價錢＝多少錢）", pos: "adj" }, { en: "number", zh: "數字", pos: "n" }, { en: "plus", zh: "加", pos: "prep" },
          { en: "addition", zh: "加", pos: "n" }, { en: "count", zh: "計算", pos: "v" }, { en: "deal", zh: "交易；a good deal 划算的買賣", pos: "n" },
          { en: "double", zh: "兩倍的", pos: "adj" }, { en: "extra", zh: "額外的", pos: "adj" }, { en: "gold", zh: "金", pos: "n" },
          { en: "golden", zh: "金(黃)色的", pos: "adj" }, { en: "banker", zh: "銀行家", pos: "n" }, { en: "bill", zh: "帳單；鈔票", pos: "n" },
          { en: "earn", zh: "賺得", pos: "v" }, { en: "expensive fruit", zh: "很貴的水果", pos: "n" }, { en: "lend", zh: "借出", pos: "v" },
          { en: "million", zh: "百萬", pos: "n" }, { en: "shop", zh: "商店", pos: "n" }, { en: "spend", zh: "花費", pos: "v" },
          { en: "base", zh: "基地", pos: "n" }, { en: "basic", zh: "基本的", pos: "adj" }, { en: "cause", zh: "原因", pos: "n" },
          { en: "comment", zh: "意見、評語", pos: "n" }, { en: "amount", zh: "數量、金額", pos: "n" }, { en: "debt", zh: "債務", pos: "n" },
        ],
      },
      {
        n: 2, start: "2026-12-13", end: "2026-12-19",
        theme: "冬天與衣物", grammar: [],
        words: [
          { en: "button", zh: "鈕扣", pos: "n" }, { en: "pajamas", zh: "睡衣", pos: "n" }, { en: "shoe", zh: "鞋子", pos: "n" },
          { en: "closet", zh: "壁櫥", pos: "n" }, { en: "cloth", zh: "布", pos: "n" }, { en: "comfortable", zh: "舒服的", pos: "adj" },
          { en: "dresser", zh: "五斗櫃、梳妝台", pos: "n" }, { en: "dryer", zh: "烘乾機", pos: "n" }, { en: "hanger", zh: "衣架", pos: "n" },
          { en: "heater", zh: "暖氣機、電暖器", pos: "n" }, { en: "underwear", zh: "內衣褲", pos: "n" }, { en: "beautiful", zh: "美麗的", pos: "adj" },
          { en: "beautifully", zh: "美麗地", pos: "adv" }, { en: "good looking", zh: "好看的", pos: "adj" }, { en: "nice looking", zh: "好看的", pos: "adj" },
          { en: "extra large", zh: "特大號的", pos: "adj" }, { en: "belt", zh: "皮帶", pos: "n" }, { en: "clothes", zh: "衣服", pos: "n" },
          { en: "clothing", zh: "衣物（總稱）", pos: "n" }, { en: "cotton", zh: "棉花；棉布", pos: "n" }, { en: "jeans", zh: "牛仔褲", pos: "n" },
          { en: "style", zh: "風格、款式", pos: "n" }, { en: "handsome", zh: "英俊的", pos: "adj" }, { en: "service", zh: "服務", pos: "n" },
          { en: "twice", zh: "兩次", pos: "adv" }, { en: "branch", zh: "樹枝", pos: "n" }, { en: "beside", zh: "在…旁邊", pos: "prep" },
          { en: "besides", zh: "除了…之外（還有）", pos: "prep" }, { en: "climate", zh: "氣候", pos: "n" }, { en: "fashionable", zh: "流行的", pos: "adj" },
        ],
      },
      {
        n: 3, start: "2026-12-20", end: "2026-12-26",
        theme: "聖誕與禮物", grammar: [],
        words: [
          { en: "angel", zh: "天使", pos: "n" }, { en: "chocolate", zh: "巧克力", pos: "n" }, { en: "christmas", zh: "聖誕節", pos: "n" },
          { en: "christmas eve", zh: "聖誕夜", pos: "n" }, { en: "church", zh: "教堂", pos: "n" }, { en: "pray", zh: "祈禱", pos: "v" },
          { en: "receive", zh: "收到", pos: "v" }, { en: "special", zh: "特別的", pos: "adj" }, { en: "several", zh: "幾個", pos: "adj" },
          { en: "cream", zh: "鮮奶油", pos: "n" }, { en: "each", zh: "每一個", pos: "adj" }, { en: "either", zh: "（兩個中）任一個", pos: "adj" },
          { en: "else", zh: "其他的、別的", pos: "adv" }, { en: "hurry", zh: "趕快", pos: "v" }, { en: "large", zh: "大的", pos: "adj" },
          { en: "left", zh: "左邊（的）", pos: "adj" }, { en: "bell", zh: "鈴鐺", pos: "n" }, { en: "boyfriend", zh: "男朋友", pos: "n" },
          { en: "candle", zh: "蠟燭", pos: "n" }, { en: "decorate", zh: "裝飾", pos: "v" }, { en: "especially", zh: "尤其、特別是", pos: "adv" },
          { en: "girlfriend", zh: "女朋友", pos: "n" }, { en: "joy", zh: "喜悅", pos: "n" }, { en: "peace", zh: "和平", pos: "n" },
          { en: "peaceful", zh: "寧靜的、和平的", pos: "adj" }, { en: "thanksgiving", zh: "感恩節", pos: "n" }, { en: "whatever", zh: "無論什麼", pos: "phr" },
          { en: "bench", zh: "長凳", pos: "n" }, { en: "forgive", zh: "原諒", pos: "v" }, { en: "generous", zh: "慷慨的", pos: "adj" },
        ],
      },
      {
        n: 4, start: "2026-12-27", end: "2027-01-02",
        theme: "跨年與願望", grammar: [],
        words: [
          { en: "begin", zh: "開始", pos: "v" }, { en: "end", zh: "結束（v.）；結尾、底（the end of the year 年底）", pos: "v" }, { en: "eve", zh: "前夕", pos: "n" },
          { en: "flag", zh: "旗子", pos: "n" }, { en: "lucky", zh: "幸運的", pos: "adj" }, { en: "midnight", zh: "午夜、半夜十二點", pos: "n" },
          { en: "new year's day", zh: "元旦（一月一日）", pos: "n" }, { en: "wish", zh: "願望", pos: "n" }, { en: "everybody", zh: "每個人", pos: "n" },
          { en: "everyone", zh: "每個人", pos: "n" }, { en: "everything", zh: "每件事、所有東西", pos: "n" }, { en: "high", zh: "高的；高高地", pos: "adj" },
          { en: "him", zh: "他（放在動詞、with 後面）", pos: "n" }, { en: "in back of", zh: "在……後面", pos: "prep" }, { en: "jam", zh: "果醬", pos: "n" },
          { en: "kaohsiung", zh: "高雄", pos: "n" }, { en: "attention", zh: "注意", pos: "n" }, { en: "congratulation", zh: "恭喜（常說 Congratulations!）", pos: "n" },
          { en: "country", zh: "國家", pos: "n" }, { en: "countryside", zh: "鄉下", pos: "n" }, { en: "dream", zh: "夢想", pos: "n" },
          { en: "event", zh: "活動、大事", pos: "n" }, { en: "ever", zh: "曾經；（Do you ever…?）有時候會……嗎", pos: "adv" }, { en: "everywhere", zh: "到處", pos: "adv" },
          { en: "next", zh: "下一個", pos: "adj" }, { en: "promise", zh: "承諾、約定", pos: "n" }, { en: "bar", zh: "條、塊（a chocolate bar）", pos: "n" },
          { en: "brick", zh: "磚頭", pos: "n" }, { en: "achieve", zh: "達成（目標）", pos: "v" }, { en: "desire", zh: "渴望", pos: "n" },
        ],
      },
    ]
  },
  {
    month: "2027-01", label: "1 月", grammar: [
    ], weeks: [
      {
        n: 1, start: "2027-01-03", end: "2027-01-09",
        theme: "新年目標與習慣", grammar: [],
        words: [
          { en: "always", zh: "總是", pos: "adv" }, { en: "habit", zh: "習慣", pos: "n" }, { en: "often", zh: "常常", pos: "adv" },
          { en: "once", zh: "一次", pos: "adv" }, { en: "seldom", zh: "很少", pos: "adv" }, { en: "sometimes", zh: "有時候", pos: "adv" },
          { en: "more", zh: "更多", pos: "adv" }, { en: "only", zh: "只", pos: "adv" }, { en: "quick", zh: "快的", pos: "adj" },
          { en: "right", zh: "正確的", pos: "adj" }, { en: "active", zh: "活躍的", pos: "adj" }, { en: "activity", zh: "活動", pos: "n" },
          { en: "choice", zh: "選擇", pos: "n" }, { en: "complete", zh: "完全的", pos: "v" }, { en: "continue", zh: "繼續", pos: "v" },
          { en: "decision", zh: "決定", pos: "n" }, { en: "hard-working", zh: "努力的", pos: "adj" }, { en: "hardly", zh: "簡直不", pos: "adv" },
          { en: "regular", zh: "有規律的", pos: "adj" }, { en: "balcony", zh: "陽臺", pos: "n" }, { en: "band", zh: "樂團", pos: "n" },
          { en: "blackboard", zh: "黑板", pos: "n" }, { en: "block", zh: "街區", pos: "n" }, { en: "born", zh: "出生", pos: "adj" },
          { en: "confident", zh: "自信的", pos: "adj" }, { en: "determine", zh: "決定", pos: "v" }, { en: "develop", zh: "發展", pos: "v" },
          { en: "effort", zh: "努力", pos: "n" }, { en: "focus", zh: "(使)聚焦", pos: "v" }, { en: "improve", zh: "改善", pos: "v" },
        ],
      },
      {
        n: 2, start: "2027-01-10", end: "2027-01-16",
        theme: "時間與計畫", grammar: [],
        words: [
          { en: "alarm", zh: "警報", pos: "n" }, { en: "alarm clock", zh: "鬧鐘", pos: "n" }, { en: "before", zh: "在以前", pos: "prep" },
          { en: "during", zh: "在期間", pos: "prep" }, { en: "double tenth day", zh: "雙十節", pos: "n" }, { en: "eighteenth", zh: "第十八", pos: "adj" },
          { en: "eleventh", zh: "第十一(num)", pos: "adj" }, { en: "fifteenth", zh: "第十五", pos: "adj" }, { en: "fourteenth", zh: "第十四", pos: "adj" },
          { en: "nineteenth", zh: "第十九", pos: "adj" }, { en: "seventeenth", zh: "第十七", pos: "adj" }, { en: "sixteenth", zh: "第十六", pos: "adj" },
          { en: "thirteenth", zh: "第十三", pos: "adj" }, { en: "twelfth", zh: "第十二(num)", pos: "adj" }, { en: "twentieth", zh: "第二十(num)", pos: "adj" },
          { en: "valentine's day", zh: "西洋情人節", pos: "n" }, { en: "arrange", zh: "安排", pos: "v" }, { en: "depend", zh: "依靠", pos: "v" },
          { en: "future", zh: "未來", pos: "n" }, { en: "later", zh: "稍後", pos: "adv" }, { en: "nearly", zh: "幾乎", pos: "adv" },
          { en: "time", zh: "時間", pos: "n" }, { en: "adult", zh: "成人", pos: "n" }, { en: "ahead", zh: "在前", pos: "adv" },
          { en: "alike", zh: "同樣的", pos: "adj" }, { en: "alive", zh: "活著的", pos: "adj" }, { en: "almost", zh: "幾乎", pos: "adv" },
          { en: "among", zh: "在…之中", pos: "prep" }, { en: "as soon as", zh: "儘快", pos: "phr" }, { en: "delay", zh: "推遲", pos: "v" },
        ],
      },
      {
        n: 3, start: "2027-01-17", end: "2027-01-23",
        theme: "年度回顧複習週", grammar: [],
        words: [
          { en: "again", zh: "再一次", pos: "adv" }, { en: "already", zh: "已經", pos: "adv" }, { en: "past", zh: "過去", pos: "n" },
          { en: "error", zh: "錯誤", pos: "n" }, { en: "example", zh: "例子", pos: "n" }, { en: "fact", zh: "事實", pos: "n" },
          { en: "another", zh: "另一個", pos: "adj" }, { en: "anywhere", zh: "任何地方", pos: "adv" }, { en: "blank", zh: "空的", pos: "adj" },
          { en: "bottom", zh: "底部", pos: "n" }, { en: "different", zh: "不同的", pos: "adj" }, { en: "false", zh: "假的", pos: "adj" },
          { en: "few", zh: "少數", pos: "adj" }, { en: "front", zh: "前面", pos: "n" }, { en: "middle", zh: "中間", pos: "n" },
          { en: "other", zh: "其他的", pos: "adj" }, { en: "list", zh: "清單", pos: "n" }, { en: "memory", zh: "記憶", pos: "n" },
          { en: "discussion", zh: "討論", pos: "n" }, { en: "experience", zh: "經驗", pos: "n" }, { en: "course", zh: "課程", pos: "n" },
          { en: "semester", zh: "學期", pos: "n" }, { en: "period", zh: "(一段)時間", pos: "n" }, { en: "article", zh: "文章", pos: "n" },
          { en: "chapter", zh: "(書籍)章", pos: "n" }, { en: "title", zh: "標題", pos: "n" }, { en: "vocabulary", zh: "字彙", pos: "n" },
          { en: "poem", zh: "詩", pos: "n" }, { en: "comic", zh: "漫畫", pos: "n" }, { en: "letter", zh: "信", pos: "n" },
        ],
      },
      {
        n: 4, start: "2027-01-24", end: "2027-01-30",
        theme: "旅行進階", grammar: [],
        words: [
          { en: "address", zh: "地址", pos: "n" }, { en: "asia", zh: "亞洲", pos: "n" }, { en: "australia", zh: "澳大利亞", pos: "n" },
          { en: "canada", zh: "加拿大", pos: "n" }, { en: "france", zh: "法國", pos: "n" }, { en: "japan", zh: "日本", pos: "n" },
          { en: "japanese", zh: "日本(人)的", pos: "adj" }, { en: "place", zh: "地方", pos: "n" }, { en: "near", zh: "接近", pos: "prep" },
          { en: "out of", zh: "出於…", pos: "prep" }, { en: "across", zh: "橫過", pos: "prep" }, { en: "adventure", zh: "冒險", pos: "n" },
          { en: "airline", zh: "航線", pos: "n" }, { en: "area", zh: "地區", pos: "n" }, { en: "asian", zh: "亞洲(人)的(adj", pos: "adj" },
          { en: "australian", zh: "澳大利亞(人)的(a", pos: "adj" }, { en: "britain", zh: "英國", pos: "n" }, { en: "british", zh: "不列顛(人)的", pos: "adj" },
          { en: "coast", zh: "海岸", pos: "n" }, { en: "desert", zh: "沙漠", pos: "n" }, { en: "direction", zh: "方向", pos: "n" },
          { en: "distance", zh: "距離", pos: "n" }, { en: "island", zh: "島嶼", pos: "n" }, { en: "tour", zh: "旅行", pos: "n" },
          { en: "advance", zh: "前進", pos: "v" }, { en: "aircraft", zh: "飛行器", pos: "n" }, { en: "culture", zh: "文化", pos: "n" },
          { en: "custom", zh: "風俗習慣", pos: "n" }, { en: "international", zh: "國際的", pos: "adj" }, { en: "overseas", zh: "(在)海外的;(在)", pos: "adv" },
        ],
      },
      {
        n: 5, start: "2027-01-31", end: "2027-02-06",
        theme: "農曆新年與家族", grammar: [],
        words: [
          { en: "dumpling", zh: "餃子", pos: "n" }, { en: "tangerine", zh: "椪柑", pos: "n" }, { en: "bun", zh: "小圓麵包", pos: "n" },
          { en: "dragon", zh: "龍", pos: "n" }, { en: "ox", zh: "公牛", pos: "n" }, { en: "mandarin", zh: "標準中國話", pos: "n" },
          { en: "taiwanese", zh: "台灣的", pos: "adj" }, { en: "marry", zh: "結婚(vi)  娶", pos: "v" }, { en: "first name", zh: "名", pos: "n" },
          { en: "last name", zh: "姓", pos: "n" }, { en: "chopsticks", zh: "筷子", pos: "n" }, { en: "buffet", zh: "自助餐廳(n)  打", pos: "n" },
          { en: "gather", zh: "聚集", pos: "v" }, { en: "greet", zh: "問候", pos: "v" }, { en: "invitation", zh: "邀請", pos: "n" },
          { en: "wedding", zh: "婚禮", pos: "n" }, { en: "elder", zh: "年齡大的", pos: "adj" }, { en: "member", zh: "成員", pos: "n" },
          { en: "whole", zh: "全部的", pos: "adj" }, { en: "both xxx and", zh: "兩個都…", pos: "conj" }, { en: "treat", zh: "對待", pos: "v" },
          { en: "single", zh: "單一的", pos: "adj" }, { en: "teenager", zh: "青少年", pos: "n" }, { en: "republic of china", zh: "中華民國", pos: "n" },
          { en: "generation", zh: "代", pos: "n" }, { en: "marriage", zh: "結婚", pos: "n" }, { en: "host", zh: "(款待客人的)主人", pos: "n" },
          { en: "grand", zh: "盛大的", pos: "adj" }, { en: "nation", zh: "國家", pos: "n" }, { en: "nationality", zh: "國民性", pos: "n" },
        ],
      },
    ]
  },
  {
    month: "2027-02", label: "2 月", grammar: [
    ], weeks: [
      {
        n: 1, start: "2027-02-07", end: "2027-02-13",
        theme: "個性與描述人", grammar: [],
        words: [
          { en: "age", zh: "年齡", pos: "n" }, { en: "chubby", zh: "胖嘟嘟的", pos: "adj" }, { en: "lazy", zh: "懶惰的", pos: "adj" },
          { en: "silly", zh: "傻的", pos: "adj" }, { en: "ugly", zh: "醜陋的", pos: "adj" }, { en: "thin", zh: "瘦的", pos: "adj" },
          { en: "weak", zh: "虛弱的", pos: "adj" }, { en: "person", zh: "人", pos: "n" }, { en: "people", zh: "人們", pos: "n" },
          { en: "lady", zh: "淑女", pos: "n" }, { en: "character", zh: "性格", pos: "n" }, { en: "behave", zh: "行為", pos: "v" },
          { en: "describe", zh: "形容", pos: "v" }, { en: "diligent", zh: "勤奮的", pos: "adj" }, { en: "fair", zh: "公平的", pos: "adj" },
          { en: "foolish", zh: "愚蠢的", pos: "adj" }, { en: "gentle", zh: "和藹的", pos: "adj" }, { en: "greedy", zh: "貪食的", pos: "adj" },
          { en: "human", zh: "人的", pos: "adj" }, { en: "manner", zh: "禮貌", pos: "n" }, { en: "naughty", zh: "調皮的", pos: "adj" },
          { en: "patient", zh: "忍耐的", pos: "adj" }, { en: "selfish", zh: "自私的", pos: "adj" }, { en: "talkative", zh: "多嘴的", pos: "adj" },
          { en: "appearance", zh: "出現", pos: "n" }, { en: "childish", zh: "孩子氣的", pos: "adj" }, { en: "cruel", zh: "殘酷的", pos: "adj" },
          { en: "creative", zh: "有創意的", pos: "adj" }, { en: "curious", zh: "好奇的", pos: "adj" }, { en: "intelligent", zh: "有智力的", pos: "adj" },
        ],
      },
      {
        n: 2, start: "2027-02-14", end: "2027-02-20",
        theme: "居家與安全", grammar: [],
        words: [
          { en: "downstairs", zh: "樓下(的)", pos: "adv" }, { en: "upstairs", zh: "在樓上", pos: "adv" }, { en: "pillow", zh: "枕頭", pos: "n" },
          { en: "slippers", zh: "拖鞋", pos: "n" }, { en: "mirror", zh: "鏡子", pos: "n" }, { en: "match", zh: "火柴", pos: "n" },
          { en: "armchair", zh: "扶手椅", pos: "n" }, { en: "drawer", zh: "付款人", pos: "n" }, { en: "lock", zh: "鎖(n)  鎖(被)", pos: "n" },
          { en: "roof", zh: "屋頂", pos: "n" }, { en: "air conditioner", zh: "空調機", pos: "n" }, { en: "basement", zh: "地下室", pos: "n" },
          { en: "ceiling", zh: "天花板", pos: "n" }, { en: "fence", zh: "柵欄", pos: "n" }, { en: "guard", zh: "看守", pos: "n" },
          { en: "hammer", zh: "槌", pos: "n" }, { en: "handle", zh: "柄", pos: "n" }, { en: "key", zh: "鑰匙", pos: "n" },
          { en: "lamp", zh: "燈", pos: "n" }, { en: "lid", zh: "蓋子", pos: "n" }, { en: "needle", zh: "針", pos: "n" },
          { en: "pipe", zh: "管子", pos: "n" }, { en: "protect", zh: "保護", pos: "v" }, { en: "sharp", zh: "鋒利的", pos: "adj" },
          { en: "damage", zh: "毀壞", pos: "v" }, { en: "poison", zh: "毒", pos: "n" }, { en: "trap", zh: "陷阱", pos: "n" },
          { en: "wound", zh: "創傷", pos: "n" }, { en: "aware", zh: "意識到", pos: "adj" }, { en: "private", zh: "私人的", pos: "adj" },
        ],
      },
      {
        n: 3, start: "2027-02-21", end: "2027-02-27",
        theme: "傳統與文化", grammar: [],
        words: [
          { en: "china", zh: "中國", pos: "n" }, { en: "easter", zh: "(基督)復活節", pos: "n" }, { en: "drum", zh: "鼓", pos: "n" },
          { en: "guitar", zh: "吉他", pos: "n" }, { en: "ktv", zh: "卡拉OK電視節目", pos: "n" }, { en: "stamp collecting", zh: "集郵", pos: "n" },
          { en: "painter", zh: "畫家", pos: "n" }, { en: "earrings", zh: "耳環", pos: "n" }, { en: "necktie", zh: "領帶", pos: "n" },
          { en: "french", zh: "法國的", pos: "adj" }, { en: "castle", zh: "城堡", pos: "n" }, { en: "collection", zh: "收藏", pos: "n" },
          { en: "german", zh: "德國(人)的", pos: "adj" }, { en: "germany", zh: "德國", pos: "n" }, { en: "god", zh: "神(God)上帝", pos: "n" },
          { en: "halloween", zh: "萬聖節前夕(月日)", pos: "n" }, { en: "instrument", zh: "器械", pos: "n" }, { en: "italy", zh: "義大利", pos: "n" },
          { en: "rome", zh: "羅馬", pos: "n" }, { en: "russia", zh: "俄羅斯", pos: "n" }, { en: "russian", zh: "俄羅斯(人)的", pos: "adj" },
          { en: "korea", zh: "韓國", pos: "n" }, { en: "korean", zh: "韓國(人", pos: "adj" }, { en: "thanksgiving day", zh: "感恩節", pos: "n" },
          { en: "ancient", zh: "已往的", pos: "adj" }, { en: "classic", zh: "傑作", pos: "n" }, { en: "classical", zh: "古典的", pos: "adj" },
          { en: "culture center", zh: "文化中心", pos: "n" }, { en: "symbol", zh: "象徵", pos: "n" }, { en: "tradition", zh: "傳統", pos: "n" },
        ],
      },
      {
        n: 4, start: "2027-02-28", end: "2027-03-06",
        theme: "娛樂與休閒", grammar: [],
        words: [
          { en: "movie theater", zh: "電影院", pos: "n" }, { en: "popcorn", zh: "爆米花", pos: "n" }, { en: "pizza", zh: "披薩", pos: "n" },
          { en: "soda", zh: "汽水", pos: "n" }, { en: "soft drink", zh: "碳酸飲料", pos: "n" }, { en: "doughnut", zh: "甜甜圈", pos: "n" },
          { en: "burger", zh: "(口)漢堡", pos: "n" }, { en: "hobby", zh: "嗜好", pos: "n" }, { en: "fun", zh: "樂趣", pos: "n" },
          { en: "relax", zh: "放鬆", pos: "v" }, { en: "chess", zh: "西洋棋", pos: "n" }, { en: "flute", zh: "笛", pos: "n" },
          { en: "jazz", zh: "爵士樂", pos: "n" }, { en: "magician", zh: "魔法師", pos: "n" }, { en: "musician", zh: "音樂家", pos: "n" },
          { en: "stage", zh: "階段", pos: "n" }, { en: "show", zh: "表演", pos: "n" }, { en: "swing", zh: "搖擺", pos: "n" },
          { en: "violin", zh: "小提琴", pos: "n" }, { en: "seesaw", zh: "蹺蹺板", pos: "n" }, { en: "popular", zh: "受歡迎的", pos: "adj" },
          { en: "exciting", zh: "令人興奮的", pos: "adj" }, { en: "fantastic", zh: "幻想的", pos: "adj" }, { en: "prize", zh: "獎(賞)  獎品", pos: "n" },
          { en: "audience", zh: "聽眾", pos: "n" }, { en: "advertisement", zh: "廣告", pos: "n" }, { en: "fancy", zh: "奇特的", pos: "adj" },
          { en: "pleasure", zh: "高興", pos: "n" }, { en: "role", zh: "角色", pos: "n" }, { en: "scene", zh: "(戲劇等的)一場", pos: "n" },
        ],
      },
    ]
  },
  {
    month: "2027-03", label: "3 月", grammar: [
    ], weeks: [
      {
        n: 1, start: "2027-03-07", end: "2027-03-13",
        theme: "收心與學習方法", grammar: [],
        words: [
          { en: "know", zh: "知道", pos: "v" }, { en: "idea", zh: "主意", pos: "n" }, { en: "useful", zh: "有用的", pos: "adj" },
          { en: "because", zh: "因為", pos: "conj" }, { en: "centimeter", zh: "釐米", pos: "n" }, { en: "kilometer", zh: "公里", pos: "n" },
          { en: "meter", zh: "米", pos: "n" }, { en: "minus", zh: "減", pos: "prep" }, { en: "rectangle", zh: "長方形", pos: "n" },
          { en: "triangle", zh: "三角板", pos: "n" }, { en: "adjective", zh: "形容詞的", pos: "n" }, { en: "adverb", zh: "副詞", pos: "n" },
          { en: "advice", zh: "勸告", pos: "n" }, { en: "advise", zh: "勸告", pos: "v" }, { en: "compare", zh: "比較", pos: "v" },
          { en: "discuss", zh: "討論", pos: "v" }, { en: "divide", zh: "分", pos: "v" }, { en: "division", zh: "分開", pos: "n" },
          { en: "equal", zh: "相等的", pos: "adj" }, { en: "explain", zh: "解釋", pos: "v" }, { en: "imagine", zh: "料想", pos: "v" },
          { en: "introduce", zh: "介紹", pos: "v" }, { en: "meaning", zh: "意義", pos: "n" }, { en: "opinion", zh: "意見", pos: "n" },
          { en: "ability", zh: "能力", pos: "n" }, { en: "apply", zh: "申請(vi)  應用", pos: "v" }, { en: "basis", zh: "基礎", pos: "n" },
          { en: "education", zh: "教育", pos: "n" }, { en: "method", zh: "方法", pos: "n" }, { en: "skill", zh: "技能", pos: "n" },
        ],
      },
      {
        n: 2, start: "2027-03-14", end: "2027-03-20",
        theme: "環境與地球", grammar: [],
        words: [
          { en: "trash", zh: "垃圾", pos: "n" }, { en: "plastic", zh: "塑膠的", pos: "adj" }, { en: "wooden", zh: "木製的", pos: "adj" },
          { en: "straw", zh: "稻草", pos: "n" }, { en: "hole", zh: "洞", pos: "n" }, { en: "village", zh: "村莊", pos: "n" },
          { en: "wave", zh: "揮動", pos: "n" }, { en: "wing", zh: "翅膀", pos: "n" }, { en: "swan", zh: "天鵝", pos: "n" },
          { en: "koala", zh: "無尾熊", pos: "n" }, { en: "natural", zh: "自然的", pos: "adj" }, { en: "recycle", zh: "使再迴圈", pos: "v" },
          { en: "waste", zh: "浪費", pos: "v" }, { en: "world", zh: "世界", pos: "n" }, { en: "mud", zh: "泥", pos: "n" },
          { en: "lake", zh: "湖", pos: "n" }, { en: "plain", zh: "平原(n)  樸素的", pos: "n" }, { en: "rare", zh: "稀有的", pos: "adj" },
          { en: "sail", zh: "帆", pos: "v" }, { en: "power", zh: "權力", pos: "n" }, { en: "river", zh: "河流", pos: "n" },
          { en: "rock", zh: "岩石", pos: "n" }, { en: "land", zh: "土地", pos: "n" }, { en: "stream", zh: "小河", pos: "n" },
          { en: "environment", zh: "環境", pos: "n" }, { en: "pollute", zh: "弄髒", pos: "v" }, { en: "pollution", zh: "污染", pos: "n" },
          { en: "population", zh: "人口", pos: "n" }, { en: "industry", zh: "工業", pos: "n" }, { en: "energy", zh: "精力", pos: "n" },
        ],
      },
      {
        n: 3, start: "2027-03-21", end: "2027-03-27",
        theme: "植物與昆蟲", grammar: [],
        words: [
          { en: "plant", zh: "植物", pos: "n" }, { en: "seed", zh: "種子", pos: "n" }, { en: "lychee", zh: "荔枝", pos: "n" },
          { en: "melon", zh: "(各種的)瓜", pos: "n" }, { en: "pineapple", zh: "鳳梨", pos: "n" }, { en: "pumpkin", zh: "南瓜", pos: "n" },
          { en: "papaya", zh: "木瓜樹", pos: "n" }, { en: "peach", zh: "桃子", pos: "n" }, { en: "pear", zh: "梨", pos: "n" },
          { en: "grape", zh: "葡萄", pos: "n" }, { en: "grass", zh: "草", pos: "n" }, { en: "grow", zh: "生長", pos: "v" },
          { en: "root", zh: "根(部)", pos: "n" }, { en: "shoot", zh: "嫩枝", pos: "n" }, { en: "bite", zh: "咬", pos: "v" },
          { en: "life", zh: "生命", pos: "n" }, { en: "pattern", zh: "型", pos: "n" }, { en: "pile", zh: "一堆", pos: "n" },
          { en: "raise", zh: "舉起", pos: "v" }, { en: "search", zh: "搜", pos: "v" }, { en: "select", zh: "挑選", pos: "v" },
          { en: "pale", zh: "蒼白的", pos: "adj" }, { en: "narrow", zh: "狹窄的", pos: "adj" }, { en: "slender", zh: "細長的", pos: "adj" },
          { en: "biology", zh: "生物學", pos: "n" }, { en: "cell", zh: "單元", pos: "n" }, { en: "contain", zh: "包含", pos: "v" },
          { en: "liquid", zh: "液體的", pos: "n" }, { en: "produce", zh: "生產", pos: "v" }, { en: "surface", zh: "表面", pos: "n" },
        ],
      },
      {
        n: 4, start: "2027-03-28", end: "2027-04-03",
        theme: "科學與實驗", grammar: [],
        words: [
          { en: "model", zh: "模型", pos: "n" }, { en: "shape", zh: "形狀", pos: "n" }, { en: "speed", zh: "速度", pos: "n" },
          { en: "weight", zh: "重量", pos: "n" }, { en: "round", zh: "圓的", pos: "adj" }, { en: "thick", zh: "厚的", pos: "adj" },
          { en: "wide", zh: "寬闊的", pos: "adj" }, { en: "low", zh: "低的", pos: "adj" }, { en: "rubber band", zh: "橡皮筋", pos: "n" },
          { en: "rub", zh: "摩擦", pos: "v" }, { en: "chart", zh: "海圖", pos: "n" }, { en: "control", zh: "控制", pos: "v" },
          { en: "create", zh: "創造", pos: "v" }, { en: "design", zh: "設計(v)  設計", pos: "v" }, { en: "discover", zh: "發現", pos: "v" },
          { en: "gram", zh: "公克", pos: "n" }, { en: "height", zh: "高", pos: "n" }, { en: "inch", zh: "英寸", pos: "n" },
          { en: "kilogram", zh: "公斤", pos: "n" }, { en: "length", zh: "長度", pos: "n" }, { en: "movement", zh: "運動", pos: "n" },
          { en: "pound", zh: "磅", pos: "n" }, { en: "result", zh: "結果", pos: "n" }, { en: "scientist", zh: "科學家", pos: "n" },
          { en: "chemical", zh: "化學的", pos: "adj" }, { en: "degree", zh: "程度", pos: "n" }, { en: "detect", zh: "發覺", pos: "v" },
          { en: "examine", zh: "檢查", pos: "v" }, { en: "exact", zh: "精確的", pos: "adj" }, { en: "measure", zh: "量", pos: "v" },
        ],
      },
    ]
  },
  {
    month: "2027-04", label: "4 月", grammar: [
    ], weeks: [
      {
        n: 1, start: "2027-04-04", end: "2027-04-10",
        theme: "清明家族與戶外", grammar: [],
        words: [
          { en: "climb", zh: "爬", pos: "v" }, { en: "climbing", zh: "攀登", pos: "n" }, { en: "bone", zh: "骨", pos: "n" },
          { en: "dead", zh: "死的", pos: "adj" }, { en: "tear", zh: "眼淚(n)  撕裂", pos: "n" }, { en: "rose", zh: "玫瑰", pos: "n" },
          { en: "childhood", zh: "孩童時期", pos: "n" }, { en: "death", zh: "死", pos: "n" }, { en: "hold", zh: "握住", pos: "v" },
          { en: "lay", zh: "放", pos: "v" }, { en: "nod", zh: "點頭", pos: "v" }, { en: "path", zh: "小路", pos: "n" },
          { en: "pause", zh: "暫停", pos: "v" }, { en: "pleasant", zh: "令人愉快的", pos: "adj" }, { en: "shore", zh: "岸", pos: "n" },
          { en: "sight", zh: "視力", pos: "n" }, { en: "silence", zh: "寂靜", pos: "n" }, { en: "silent", zh: "寂靜的", pos: "adj" },
          { en: "somewhere", zh: "某處", pos: "adv" }, { en: "valley", zh: "山谷", pos: "n" }, { en: "belief", zh: "信任", pos: "n" },
          { en: "century", zh: "世紀", pos: "n" }, { en: "local", zh: "本地的", pos: "adj" }, { en: "relative", zh: "相對的(adj)  ", pos: "n" },
          { en: "respect", zh: "尊敬", pos: "v" }, { en: "soul", zh: "靈魂", pos: "n" }, { en: "spirit", zh: "精神", pos: "n" },
          { en: "traditional", zh: "傳統的", pos: "adj" }, { en: "valuable", zh: "貴重的", pos: "adj" }, { en: "within", zh: "在…內", pos: "prep" },
        ],
      },
      {
        n: 2, start: "2027-04-11", end: "2027-04-17",
        theme: "城市與方向", grammar: [],
        words: [
          { en: "taichung", zh: "台中", pos: "n" }, { en: "tainan", zh: "台南", pos: "n" }, { en: "taipei", zh: "台北", pos: "n" },
          { en: "hong kong", zh: "香港", pos: "n" }, { en: "london", zh: "倫敦", pos: "n" }, { en: "los angeles", zh: "洛杉磯", pos: "n" },
          { en: "new york", zh: "紐約", pos: "n" }, { en: "paris", zh: "巴黎", pos: "n" }, { en: "tokyo", zh: "東京", pos: "n" },
          { en: "tower", zh: "塔(樓)", pos: "n" }, { en: "alley", zh: "弄", pos: "n" }, { en: "around", zh: "在周圍", pos: "prep" },
          { en: "backward", zh: "向後地(的)  相反", pos: "adv" }, { en: "center", zh: "中心", pos: "n" }, { en: "forward", zh: "向前的", pos: "adv" },
          { en: "lane", zh: "小路", pos: "n" }, { en: "overpass", zh: "陸橋", pos: "n" }, { en: "railroad", zh: "鐵路", pos: "n" },
          { en: "railway", zh: "鐵路", pos: "n" }, { en: "reach", zh: "到達", pos: "v" }, { en: "toward", zh: "(表示方向)朝", pos: "prep" },
          { en: "tunnel", zh: "隧道", pos: "n" }, { en: "underpass", zh: "地道", pos: "n" }, { en: "way", zh: "道路", pos: "n" },
          { en: "beyond", zh: "在…那邊", pos: "prep" }, { en: "central", zh: "中央的", pos: "adj" }, { en: "direct", zh: "直接的(adj)  ", pos: "adj" },
          { en: "geographical", zh: "地理(學)的", pos: "adj" }, { en: "location", zh: "場所", pos: "n" }, { en: "position", zh: "位置", pos: "n" },
        ],
      },
      {
        n: 3, start: "2027-04-18", end: "2027-04-24",
        theme: "春季複習週", grammar: [],
        words: [
          { en: "understand", zh: "了解", pos: "v" }, { en: "reply", zh: "回答", pos: "v" }, { en: "usual", zh: "通常的", pos: "adj" },
          { en: "maybe", zh: "也許", pos: "adv" }, { en: "must", zh: "必須", pos: "v" }, { en: "will", zh: "將會", pos: "v" },
          { en: "would", zh: "會", pos: "v" }, { en: "well", zh: "好地", pos: "adv" }, { en: "thing", zh: "事情", pos: "n" },
          { en: "set", zh: "(一)套", pos: "n" }, { en: "revise", zh: "修訂", pos: "v" }, { en: "final", zh: "最後的", pos: "adj" },
          { en: "mistake", zh: "錯誤", pos: "n" }, { en: "fail", zh: "失敗", pos: "v" }, { en: "check", zh: "檢查", pos: "v" },
          { en: "done", zh: "完成的", pos: "adj" }, { en: "term", zh: "學期", pos: "n" }, { en: "unit", zh: "個體(計量)單位(軍", pos: "n" },
          { en: "topic", zh: "題目", pos: "n" }, { en: "possible", zh: "可能的", pos: "adj" }, { en: "impossible", zh: "不可能的", pos: "adj" },
          { en: "perfect", zh: "完美的", pos: "adj" }, { en: "primary", zh: "第一的", pos: "adj" }, { en: "principal", zh: "校長", pos: "n" },
          { en: "difficulty", zh: "困難", pos: "n" }, { en: "effective", zh: "有效的", pos: "adj" }, { en: "encourage", zh: "鼓勵", pos: "v" },
          { en: "information", zh: "消息", pos: "n" }, { en: "necessary", zh: "必要的", pos: "adj" }, { en: "standard", zh: "標準", pos: "n" },
        ],
      },
      {
        n: 4, start: "2027-04-25", end: "2027-05-01",
        theme: "溝通與表達", grammar: [],
        words: [
          { en: "hear", zh: "聽見", pos: "v" }, { en: "act", zh: "行動", pos: "v" }, { en: "clap", zh: "拍手", pos: "v" },
          { en: "secret", zh: "秘密的", pos: "n" }, { en: "speaker", zh: "說話者", pos: "n" }, { en: "tongue", zh: "舌頭", pos: "n" },
          { en: "conversation", zh: "談話", pos: "n" }, { en: "apologize", zh: "道歉", pos: "v" }, { en: "excuse", zh: "原諒；藉口", pos: "v" },
          { en: "guess", zh: "猜", pos: "v" }, { en: "matter", zh: "事情；要緊", pos: "n" }, { en: "mean", zh: "意思是", pos: "v" },
          { en: "praise", zh: "稱讚", pos: "v" }, { en: "remind", zh: "提醒", pos: "v" }, { en: "trust", zh: "信任", pos: "v" },
          { en: "truth", zh: "真相", pos: "n" }, { en: "think", zh: "思考；認為", pos: "v" }, { en: "certainly", zh: "當然", pos: "adv" },
          { en: "anyway", zh: "無論如何", pos: "adv" }, { en: "action", zh: "動作", pos: "n" }, { en: "express", zh: "表示", pos: "v" },
          { en: "speech", zh: "說話", pos: "n" }, { en: "gesture", zh: "(表達情意的)姿勢", pos: "n" }, { en: "interrupt", zh: "打斷", pos: "v" },
          { en: "appreciate", zh: "瞭解", pos: "v" }, { en: "command", zh: "命令", pos: "v" }, { en: "complain", zh: "抱怨", pos: "v" },
          { en: "confirm", zh: "證實", pos: "v" }, { en: "confuse", zh: "使混亂", pos: "v" }, { en: "emphasize", zh: "強調", pos: "v" },
        ],
      },
    ]
  },
  {
    month: "2027-05", label: "5 月", grammar: [
    ], weeks: [
      {
        n: 1, start: "2027-05-02", end: "2027-05-08",
        theme: "媒體與訊息", grammar: [],
        words: [
          { en: "stamp", zh: "郵票", pos: "n" }, { en: "mail carrier", zh: "郵差", pos: "n" }, { en: "walkman", zh: "隨身聽", pos: "n" },
          { en: "mtv", zh: "音樂電視 Music", pos: "n" }, { en: "michael jackson", zh: "麥可傑克森(人名)", pos: "n" }, { en: "to", zh: "到；給", pos: "prep" },
          { en: "deliver", zh: "投遞", pos: "v" }, { en: "dial", zh: "(電話的)撥號盤", pos: "v" }, { en: "post", zh: "張貼", pos: "v" },
          { en: "link", zh: "(鏈)環", pos: "n" }, { en: "accident", zh: "意外的事", pos: "n" }, { en: "attack", zh: "攻擊", pos: "v" },
          { en: "crowd", zh: "群", pos: "n" }, { en: "department", zh: "部門", pos: "n" }, { en: "flight", zh: "飛翔", pos: "n" },
          { en: "helicopter", zh: "直升飛機", pos: "n" }, { en: "shot", zh: "(shoot的過去式", pos: "n" }, { en: "terrible", zh: "可怕的", pos: "adj" },
          { en: "trouble", zh: "麻煩", pos: "n" }, { en: "sudden", zh: "突然的", pos: "adj" }, { en: "journalist", zh: "新聞工作者", pos: "n" },
          { en: "document", zh: "公文", pos: "n" }, { en: "press", zh: "壓", pos: "n" }, { en: "claim", zh: "聲稱", pos: "v" },
          { en: "current", zh: "水流", pos: "adj" }, { en: "recent", zh: "新近的", pos: "adj" }, { en: "recently", zh: "最近", pos: "adv" },
          { en: "official", zh: "官方的", pos: "adj" }, { en: "section", zh: "切斷", pos: "n" }, { en: "provide", zh: "供給", pos: "v" },
        ],
      },
      {
        n: 2, start: "2027-05-09", end: "2027-05-15",
        theme: "比較與選擇", grammar: [],
        words: [
          { en: "both", zh: "兩者都", pos: "adj" }, { en: "pick", zh: "挑選", pos: "v" }, { en: "between", zh: "在…之間", pos: "prep" },
          { en: "most", zh: "最多；大多數", pos: "adj" }, { en: "worse", zh: "更糟的", pos: "adj" }, { en: "bit", zh: "一點", pos: "n" },
          { en: "difference", zh: "差別", pos: "n" }, { en: "prefer", zh: "更喜歡", pos: "v" }, { en: "rather", zh: "相當", pos: "adv" },
          { en: "than", zh: "比", pos: "conj" }, { en: "neither", zh: "也不(conj", pos: "conj" }, { en: "none", zh: "沒有一人(或物)", pos: "phr" },
          { en: "sort", zh: "種類", pos: "n" }, { en: "type", zh: "類型", pos: "n" }, { en: "sample", zh: "樣品", pos: "n" },
          { en: "simple", zh: "簡單的", pos: "adj" }, { en: "total", zh: "總計", pos: "n" }, { en: "over-weight", zh: "超重", pos: "adj" },
          { en: "under-weight", zh: "重量不足", pos: "adj" }, { en: "top", zh: "頂(端)  上部(n", pos: "n" }, { en: "advantage", zh: "優勢", pos: "n" },
          { en: "available", zh: "可利用的", pos: "adj" }, { en: "certain", zh: "確定的", pos: "adj" }, { en: "similar", zh: "相似的", pos: "adj" },
          { en: "positive", zh: "確信的", pos: "adj" }, { en: "negative", zh: "負的", pos: "adj" }, { en: "major", zh: "較大的", pos: "adj" },
          { en: "minor", zh: "較小的", pos: "adj" }, { en: "maximum", zh: "最大限度", pos: "n" }, { en: "worth", zh: "值得的", pos: "adj" },
        ],
      },
      {
        n: 3, start: "2027-05-16", end: "2027-05-22",
        theme: "世界與國家", grammar: [],
        words: [
          { en: "taiwan", zh: "台灣", pos: "n" }, { en: "plane", zh: "飛機", pos: "n" }, { en: "far", zh: "遠", pos: "adj" },
          { en: "jeep", zh: "吉普車", pos: "n" }, { en: "our", zh: "我們的", pos: "phr" }, { en: "us", zh: "我們", pos: "phr" },
          { en: "canadian", zh: "加拿大人", pos: "n" }, { en: "england", zh: "英格蘭", pos: "n" }, { en: "englishman", zh: "英格蘭人", pos: "n" },
          { en: "europe", zh: "歐洲", pos: "n" }, { en: "european", zh: "歐洲的(adj)", pos: "adj" }, { en: "philippines", zh: "菲律賓", pos: "n" },
          { en: "singapore", zh: "新加坡", pos: "n" }, { en: "san francisco", zh: "舊金山", pos: "n" }, { en: "state", zh: "狀態", pos: "n" },
          { en: "soldier", zh: "士兵", pos: "n" }, { en: "war", zh: "戰爭", pos: "n" }, { en: "enemy", zh: "敵人", pos: "n" },
          { en: "army", zh: "軍隊", pos: "n" }, { en: "sailor", zh: "水手", pos: "n" }, { en: "citizen", zh: "公民", pos: "n" },
          { en: "county", zh: "縣", pos: "n" }, { en: "government", zh: "政府", pos: "n" }, { en: "democracy", zh: "民主政治", pos: "n" },
          { en: "democratic", zh: "民主的", pos: "adj" }, { en: "diplomat", zh: "外交官", pos: "n" }, { en: "kingdom", zh: "王國", pos: "n" },
          { en: "law", zh: "法律", pos: "n" }, { en: "president", zh: "總統", pos: "n" }, { en: "voter", zh: "投票者", pos: "n" },
        ],
      },
      {
        n: 4, start: "2027-05-23", end: "2027-05-29",
        theme: "國中教室英語", grammar: [],
        words: [
          { en: "enter", zh: "進入", pos: "v" }, { en: "locker", zh: "(有鎖的)小櫥櫃", pos: "n" }, { en: "hall", zh: "大廳", pos: "n" },
          { en: "stairs", zh: "樓梯", pos: "n" }, { en: "put", zh: "放", pos: "v" }, { en: "your", zh: "你的；你們的", pos: "phr" },
          { en: "absent", zh: "缺席的", pos: "adj" }, { en: "accept", zh: "接受", pos: "v" }, { en: "cheat", zh: "作弊", pos: "v" },
          { en: "cafeteria", zh: "自助餐廳", pos: "n" }, { en: "junior high school", zh: "國中", pos: "n" }, { en: "seat", zh: "座位", pos: "n" },
          { en: "project", zh: "專案", pos: "n" }, { en: "solve", zh: "解釋", pos: "v" }, { en: "verb", zh: "動詞", pos: "n" },
          { en: "should", zh: "應該", pos: "v" }, { en: "could", zh: "可以；能夠", pos: "v" }, { en: "can", zh: "能；可以", pos: "v" },
          { en: "until", zh: "直到", pos: "conj" }, { en: "keep", zh: "保持；保留", pos: "v" }, { en: "auxiliary", zh: "輔助的", pos: "n" },
          { en: "preposition", zh: "介系詞", pos: "n" }, { en: "pronoun", zh: "代名詞", pos: "n" }, { en: "connective", zh: "連結的", pos: "n" },
          { en: "determiner", zh: "(文法的)限定詞", pos: "n" }, { en: "possessive", zh: "擁有的", pos: "adj" }, { en: "reflexive", zh: "反身代名詞", pos: "adj" },
          { en: "require", zh: "需要", pos: "v" }, { en: "omit", zh: "省略", pos: "v" }, { en: "object", zh: "物體", pos: "n" },
        ],
      },
      {
        n: 5, start: "2027-05-30", end: "2027-06-05",
        theme: "考試與作業英語", grammar: [],
        words: [
          { en: "did", zh: "做了", pos: "v" }, { en: "get", zh: "得到", pos: "v" }, { en: "pass", zh: "通過", pos: "v" },
          { en: "used", zh: "用過的", pos: "adj" }, { en: "was", zh: "是（過去式）", pos: "v" }, { en: "were", zh: "是（過去式）", pos: "v" },
          { en: "cancel", zh: "取消", pos: "v" }, { en: "dozen", zh: "一打", pos: "n" }, { en: "drop", zh: "落下；降低", pos: "v" },
          { en: "lose", zh: "失去；輸掉", pos: "v" }, { en: "quit", zh: "停止", pos: "v" }, { en: "full", zh: "滿的", pos: "adj" },
          { en: "just", zh: "剛才；只是", pos: "adv" }, { en: "moment", zh: "片刻", pos: "n" }, { en: "main", zh: "主要的", pos: "adj" },
          { en: "terrific", zh: "令人恐怖的", pos: "adj" }, { en: "task", zh: "任務", pos: "n" }, { en: "failure", zh: "失敗", pos: "n" },
          { en: "progress", zh: "前進", pos: "n" }, { en: "prove", zh: "證明", pos: "v" }, { en: "support", zh: "支援", pos: "v" },
          { en: "suggest", zh: "建議", pos: "v" }, { en: "purpose", zh: "目的", pos: "n" }, { en: "satisfy", zh: "使…滿足", pos: "v" },
          { en: "responsible", zh: "有責任的", pos: "adj" }, { en: "revise", zh: "修訂", pos: "v" }, { en: "final", zh: "最後的", pos: "adj" },
          { en: "mistake", zh: "錯誤", pos: "n" }, { en: "fail", zh: "失敗", pos: "v" }, { en: "examine", zh: "檢查", pos: "v" },
        ],
      },
    ]
  },
  {
    month: "2027-06", label: "6 月", grammar: [
    ], weeks: [
      {
        n: 1, start: "2027-06-06", end: "2027-06-12",
        theme: "意見與理由", grammar: [],
        words: [
          { en: "hate", zh: "討厭", pos: "v" }, { en: "wonder", zh: "感到驚訝", pos: "v" }, { en: "seem", zh: "好像", pos: "v" },
          { en: "anything", zh: "任何事物", pos: "phr" }, { en: "anyone", zh: "任何人", pos: "phr" }, { en: "all", zh: "全部", pos: "phr" },
          { en: "against", zh: "違反", pos: "prep" }, { en: "although", zh: "雖然", pos: "conj" }, { en: "anger", zh: "憤怒(n)  使發怒", pos: "n" },
          { en: "favor", zh: "好感", pos: "n" }, { en: "interest", zh: "興趣", pos: "n" }, { en: "interested", zh: "感興趣的", pos: "adj" },
          { en: "interesting", zh: "有趣的", pos: "adj" }, { en: "pleased", zh: "滿意的", pos: "adj" }, { en: "reason", zh: "理由", pos: "n" },
          { en: "sense", zh: "感言", pos: "n" }, { en: "strange", zh: "奇怪的", pos: "adj" }, { en: "stupid", zh: "笨的", pos: "adj" },
          { en: "such", zh: "這樣的", pos: "adj" }, { en: "though", zh: "雖然", pos: "conj" }, { en: "debate", zh: "辯論", pos: "n" },
          { en: "doubt", zh: "懷疑", pos: "v" }, { en: "concern", zh: "關心", pos: "n" }, { en: "consider", zh: "認為", pos: "v" },
          { en: "deny", zh: "否認", pos: "v" }, { en: "regard", zh: "看待", pos: "v" }, { en: "reject", zh: "拒絕", pos: "v" },
          { en: "refuse", zh: "拒絕", pos: "v" }, { en: "insist", zh: "(on", pos: "v" }, { en: "therefore", zh: "因此", pos: "adv" },
        ],
      },
      {
        n: 2, start: "2027-06-13", end: "2027-06-19",
        theme: "畢業與轉銜複習", grammar: [],
        words: [
          { en: "back", zh: "回來；向後", pos: "adv" }, { en: "away", zh: "離開", pos: "adv" }, { en: "also", zh: "也", pos: "adv" },
          { en: "little", zh: "小的；少量", pos: "adj" }, { en: "step", zh: "步", pos: "n" }, { en: "till", zh: "直到", pos: "prep" },
          { en: "college", zh: "大學", pos: "n" }, { en: "leader", zh: "領導者", pos: "n" }, { en: "partner", zh: "搭檔", pos: "n" },
          { en: "modern", zh: "現代的", pos: "adj" }, { en: "rise", zh: "起立", pos: "v" }, { en: "serve", zh: "為…服務/盡責", pos: "v" },
          { en: "succeed", zh: "成功", pos: "v" }, { en: "success", zh: "成就", pos: "n" }, { en: "university", zh: "大學", pos: "n" },
          { en: "youth", zh: "青春", pos: "n" }, { en: "youth day", zh: "青年節", pos: "n" }, { en: "employ", zh: "雇用", pos: "v" },
          { en: "occupation", zh: "職業", pos: "n" }, { en: "independent", zh: "獨立的", pos: "adj" }, { en: "campus", zh: "校園", pos: "n" },
          { en: "course", zh: "課程", pos: "n" }, { en: "semester", zh: "學期", pos: "n" }, { en: "future", zh: "未來", pos: "n" },
          { en: "complete", zh: "完全的", pos: "adj" }, { en: "continue", zh: "繼續", pos: "v" }, { en: "primary", zh: "第一的", pos: "adj" },
          { en: "principal", zh: "校長", pos: "n" }, { en: "education", zh: "教育", pos: "n" }, { en: "skill", zh: "技能", pos: "n" },
        ],
      },
      {
        n: 3, start: "2027-06-20", end: "2027-06-26",
        theme: "國一先修(上)", grammar: [],
        words: [
          { en: "hers", zh: "她的", pos: "phr" }, { en: "ours", zh: "我們的", pos: "phr" }, { en: "theirs", zh: "他們的", pos: "phr" },
          { en: "yours", zh: "你的；你們的", pos: "phr" }, { en: "yourself", zh: "你自己", pos: "phr" }, { en: "myself", zh: "我自己", pos: "phr" },
          { en: "nobody", zh: "沒有人", pos: "phr" }, { en: "nothing", zh: "沒有東西", pos: "phr" }, { en: "somebody", zh: "某人", pos: "phr" },
          { en: "someone", zh: "某人", pos: "phr" }, { en: "being", zh: "存在；正在是", pos: "v" }, { en: "oneself", zh: "自己", pos: "phr" },
          { en: "whom", zh: "誰（受格）", pos: "phr" }, { en: "nor", zh: "也不", pos: "conj" }, { en: "either xxx or", zh: "不是…就是…", pos: "conj" },
          { en: "neither xxx nor", zh: "既不…也不…", pos: "conj" }, { en: "not only xxx but also", zh: "不但…而且…", pos: "conj" }, { en: "even if", zh: "即使", pos: "conj" },
          { en: "as if", zh: "好像", pos: "conj" }, { en: "as well as", zh: "也；以及", pos: "conj" }, { en: "adjective", zh: "形容詞的", pos: "n" },
          { en: "adverb", zh: "副詞", pos: "n" }, { en: "advice", zh: "勸告", pos: "n" }, { en: "advise", zh: "勸告", pos: "v" },
          { en: "compare", zh: "比較", pos: "v" }, { en: "discuss", zh: "討論", pos: "v" }, { en: "explain", zh: "解釋", pos: "v" },
          { en: "introduce", zh: "介紹", pos: "v" }, { en: "meaning", zh: "意義", pos: "n" }, { en: "method", zh: "方法", pos: "n" },
        ],
      },
      {
        n: 4, start: "2027-06-27", end: "2027-07-03",
        theme: "國一先修(下)", grammar: [],
        words: [
          { en: "been", zh: "be 的過去分詞", pos: "v" }, { en: "might", zh: "可能", pos: "v" }, { en: "since", zh: "自從；既然", pos: "conj" },
          { en: "through", zh: "穿過", pos: "prep" }, { en: "while", zh: "當…時", pos: "conj" }, { en: "without", zh: "沒有", pos: "prep" },
          { en: "yet", zh: "尚未；然而", pos: "adv" }, { en: "itself", zh: "它自己", pos: "phr" }, { en: "something", zh: "某事；某物", pos: "phr" },
          { en: "simply", zh: "簡單地", pos: "adv" }, { en: "include", zh: "包括", pos: "v" }, { en: "increase", zh: "(使…)增加", pos: "v" },
          { en: "influence", zh: "影響", pos: "n" }, { en: "function", zh: "官能", pos: "n" }, { en: "element", zh: "要素", pos: "n" },
          { en: "form", zh: "形式", pos: "n" }, { en: "material", zh: "材料", pos: "n" }, { en: "operation", zh: "運轉", pos: "n" },
          { en: "organize", zh: "組織", pos: "v" }, { en: "separate", zh: "分離的", pos: "adj" }, { en: "divide", zh: "分", pos: "v" },
          { en: "division", zh: "分開", pos: "n" }, { en: "equal", zh: "相等的", pos: "adj" }, { en: "ability", zh: "能力", pos: "n" },
          { en: "apply", zh: "申請(vi)  應用", pos: "v" }, { en: "basis", zh: "基礎", pos: "n" }, { en: "chart", zh: "海圖", pos: "n" },
          { en: "result", zh: "結果", pos: "n" }, { en: "measure", zh: "量", pos: "v" }, { en: "exact", zh: "精確的", pos: "adj" },
        ],
      },
    ]
  },
  {
    month: "2027-07", label: "7 月", grammar: [
    ], weeks: [
      {
        n: 1, start: "2027-07-04", end: "2027-07-10",
        theme: "難字總複習A", grammar: [],
        words: [
          { en: "aim", zh: "把…瞄準", pos: "v" }, { en: "beat", zh: "打", pos: "v" }, { en: "bow", zh: "弓(形物)  蝴蝶結", pos: "n" },
          { en: "dumb", zh: "啞的", pos: "adj" }, { en: "flat", zh: "平的", pos: "adj" }, { en: "frighten", zh: "使…驚恐", pos: "v" },
          { en: "huge", zh: "巨大的", pos: "adj" }, { en: "iron", zh: "鐵", pos: "n" }, { en: "metal", zh: "金屬的", pos: "n" },
          { en: "pump", zh: "抽水機", pos: "n" }, { en: "affect", zh: "影響", pos: "v" }, { en: "arrest", zh: "逮捕", pos: "v" },
          { en: "assume", zh: "假定", pos: "v" }, { en: "blame", zh: "責備", pos: "v" }, { en: "broad", zh: "寬的", pos: "adj" },
          { en: "burst", zh: "爆裂(v)  爆炸", pos: "v" }, { en: "cancer", zh: "癌", pos: "n" }, { en: "charge", zh: "索價", pos: "v" },
          { en: "chief", zh: "首領", pos: "n" }, { en: "conflict", zh: "衝突(vi)  爭論", pos: "n" }, { en: "environment", zh: "環境", pos: "n" },
          { en: "pollute", zh: "弄髒", pos: "v" }, { en: "pollution", zh: "污染", pos: "n" }, { en: "population", zh: "人口", pos: "n" },
          { en: "industry", zh: "工業", pos: "n" }, { en: "energy", zh: "精力", pos: "n" }, { en: "biology", zh: "生物學", pos: "n" },
          { en: "chemical", zh: "化學的", pos: "adj" }, { en: "degree", zh: "程度", pos: "n" }, { en: "detect", zh: "發覺", pos: "v" },
        ],
      },
      {
        n: 2, start: "2027-07-11", end: "2027-07-17",
        theme: "難字總複習B", grammar: [],
        words: [
          { en: "coach", zh: "長途公共汽車", pos: "n" }, { en: "contact lens", zh: "隱形眼鏡", pos: "n" }, { en: "ghost", zh: "鬼", pos: "n" },
          { en: "horrible", zh: "恐怖的", pos: "adj" }, { en: "hunter", zh: "獵人", pos: "n" }, { en: "mechanic", zh: "機械工", pos: "n" },
          { en: "mile", zh: "英里", pos: "n" }, { en: "painful", zh: "疼痛的", pos: "adj" }, { en: "rent", zh: "租金(n)  租用(", pos: "n" },
          { en: "stingy", zh: "吝嗇的", pos: "adj" }, { en: "contract", zh: "合同", pos: "n" }, { en: "courage", zh: "勇氣", pos: "n" },
          { en: "court", zh: "庭院", pos: "n" }, { en: "crime", zh: "犯罪", pos: "n" }, { en: "crisis", zh: "危機", pos: "n" },
          { en: "cure", zh: "治癒", pos: "v" }, { en: "dawn", zh: "黎明", pos: "n" }, { en: "edge", zh: "邊", pos: "n" },
          { en: "effect", zh: "結果", pos: "n" }, { en: "force", zh: "強迫", pos: "v" }, { en: "control", zh: "控制", pos: "v" },
          { en: "create", zh: "創造", pos: "v" }, { en: "design", zh: "設計(v)  設計", pos: "v" }, { en: "discover", zh: "發現", pos: "v" },
          { en: "movement", zh: "運動", pos: "n" }, { en: "scientist", zh: "科學家", pos: "n" }, { en: "difficulty", zh: "困難", pos: "n" },
          { en: "effective", zh: "有效的", pos: "adj" }, { en: "necessary", zh: "必要的", pos: "adj" }, { en: "standard", zh: "標準", pos: "n" },
        ],
      },
    ]
  },
];

function _ym(dateStr) { return (dateStr || "").slice(0, 7); }
// 月份是否已開放（今天的月份 >= 該月）→ 文法教學頁的解鎖判斷
function isMonthOpen(monthStr, todayStr) { return _ym(todayStr) >= monthStr; }
// 取得某日期所屬月份課程（找不到→該日之前最近的月；再不行→第一個月）
function curriculumForDate(dateStr) {
  const m = _ym(dateStr);
  return CURRICULUM.find(c => c.month === m)
      || CURRICULUM.filter(c => c.month <= m).slice(-1)[0]
      || CURRICULUM[0];
}
// 把所有月份的週攤平
function allWeeks() {
  const out = [];
  CURRICULUM.forEach(c => (c.weeks || []).forEach(w => out.push({ ...w, month: c })));
  return out;
}
// 取得某日期所屬的「本週」單字組（沒對應→取最近、或第1週）
function vocabWeekForDate(dateStr) {
  const weeks = allWeeks();
  const d = dateStr || "";
  let wk = weeks.find(w => d >= w.start && d <= w.end);
  if (!wk) wk = (d < weeks[0].start) ? weeks[0] : weeks[weeks.length - 1];
  return { month: wk.month, week: wk };
}
// 找某教學頁檔案屬於哪個月（給解鎖判斷用）
function monthOfLessonFile(file) {
  for (const c of CURRICULUM) for (const g of c.grammar) if (file.indexOf(g.file) >= 0 || g.file.indexOf(file) >= 0) return c.month;
  return null;
}

// 文法題庫（每日測驗用，依當月文法出題）。key = grammar topic。
const GRAMMAR_BANK = {
  "過去式": [
    { q: "We ___ to the museum yesterday.", choices: ["went", "go", "going"], answer: "went" },
    { q: "She ___ a new bag last week.", choices: ["bought", "buy", "buys"], answer: "bought" },
    { q: "They ___ a movie last night.", choices: ["saw", "see", "seen"], answer: "saw" },
    { q: "I ___ noodles for lunch.", choices: ["ate", "eat", "eaten"], answer: "ate" },
    { q: "He ___ very tired yesterday.", choices: ["was", "were", "is"], answer: "was" },
    { q: "We ___ at home last weekend.", choices: ["were", "was", "are"], answer: "were" },
    { q: "I ___ go to school yesterday.", choices: ["didn't", "don't", "wasn't"], answer: "didn't" },
    { q: "___ you visit your grandma last Sunday?", choices: ["Did", "Do", "Was"], answer: "Did" },
    { q: "She ___ English last night.", choices: ["studied", "study", "studies"], answer: "studied" },
    { q: "The bus ___ here ten minutes ago.", choices: ["stopped", "stop", "stops"], answer: "stopped" }
  ],
  "未來式": [
    { q: "I ___ going to visit my uncle.", choices: ["am", "will", "is"], answer: "am" },
    { q: "It ___ rain tomorrow.", choices: ["will", "am", "are"], answer: "will" },
    { q: "She is going to ___ a new phone.", choices: ["buy", "buys", "buying"], answer: "buy" },
    { q: "We ___ have a test next Monday.", choices: ["are going to", "went to", "going"], answer: "are going to" },
    { q: "They ___ come to the party tonight.", choices: ["will", "did", "was"], answer: "will" },
    { q: "Take an umbrella. It ___ rain.", choices: ["is going to", "was", "did"], answer: "is going to" },
    { q: "I think it ___ be sunny tomorrow.", choices: ["will", "was", "did"], answer: "will" },
    { q: "What ___ you going to do this weekend?", choices: ["are", "did", "was"], answer: "are" },
    { q: "I ___ help you with your homework.", choices: ["will", "was", "did"], answer: "will" },
    { q: "He is going to ___ to Japan next month.", choices: ["travel", "traveled", "travels"], answer: "travel" }
  ]
};

if (typeof module !== "undefined" && module.exports)
  module.exports = { CURRICULUM, GRAMMAR_BANK, curriculumForDate, vocabWeekForDate, isMonthOpen, monthOfLessonFile, allWeeks };

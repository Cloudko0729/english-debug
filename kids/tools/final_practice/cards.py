"""期末考範圍隨身單字卡：A4 單面印，沿虛線剪成長條，沿中線對摺（可黏）→ 正面中文＋提示、背面英文＋課本例句。

用法：python kids/tools/final_practice/cards.py [輸出資料夾]
輸出資料夾預設 D:\\國小\\國小六上-期末考\\單字卡（不進 repo）。
左上、右上的小圓圈是打洞位置：對摺後兩個圓圈會疊在一起，打洞後可以用鐵環串起來。
例句照課本 Unit 3、Unit 4、Review 2 與習作（範圍清單.md），盡量不自己造句。
"""
import html, os, re, sys
from playwright.sync_api import sync_playwright

E = html.escape
OUT = sys.argv[1] if len(sys.argv) > 1 else r"D:\國小\國小六上-期末考\單字卡"

SEC = {  # 代號: (標籤, 顏色)
    "food": ("Unit 3 食物", "#e67e22"),
    "u3": ("Unit 3", "#d35400"),
    "pz": ("Unit 3 披薩", "#c0392b"),
    "rt": ("Unit 4 作息", "#2e86c1"),
    "u4": ("Unit 4", "#1f618d"),
    "tm": ("時間", "#7d3c98"),
    "st": ("句型", "#117a65"),
    "ph": ("發音", "#2f7d4f"),
    "pr": ("易混字", "#7f8c8d"),
}

# (區, emoji, 正面中文, 英文, 例句, 例句中文, 提醒)  英文裡 [..] 是發音重點（上色）
C = [
    # ── Unit 3 食物
    ("food", "🍕", "披薩", "pizza", "I'd like some pizza, please.", "我想要一些披薩。", "a pizza 一整個；some pizza 一片或多片"),
    ("food", "🍚", "米飯", "rice", "Then I'd like some rice and soup.", "那我要飯和湯。", ""),
    ("food", "🍲", "湯", "soup", "I have a cold. I'd like some hot chicken soup, please.", "我感冒了，我想要熱雞湯。", ""),
    ("food", "🥩", "牛排", "steak", "The steak looks yummy.", "牛排看起來好好吃。", ""),
    ("food", "🥟", "水餃（複數）", "dumplings", "I'd like some French fries and dumplings, please.", "我想要薯條和水餃。", "⚠ dumpling＋s，不加 e"),
    ("food", "🍜", "麵（複數）", "noodles", "I'd like two bowls of noodles, please.", "我要兩碗麵。", ""),
    ("food", "🥪", "三明治（複數）", "sandwiches", "I can make some sandwiches.", "我可以做一些三明治。", "sandwich＋es"),
    ("food", "🍟", "薯條", "French fries", "Would you like some French fries?", "你想要一些薯條嗎？", "⚠ French：e 不是 a，F 大寫"),
    ("food", "🥔", "馬鈴薯", "potato", "I like potatoes. I can make some French fries.", "我喜歡馬鈴薯，我可以做薯條。", "很多個：potatoes"),
    ("food", "🌽", "玉米", "corn", "The corn is fresh.", "玉米很新鮮。", "coin 是硬幣"),
    ("food", "🥛", "牛奶", "milk", "I usually have a sandwich and some milk.", "我通常吃一個三明治、喝一些牛奶。", "跟 some 用時不加 s"),
    ("food", "🍵", "茶", "tea", "I'm not hungry. I'd like some tea, please.", "我不餓，我想要一些茶。", "跟 some 用時不加 s"),
    # ── Unit 3 故事
    ("u3", "🚜", "帶（某人去）", "take", "Amy's dad takes the kids to the farm.", "Amy 的爸爸帶孩子們去農場。", ""),
    ("u3", "✨", "新鮮的", "fresh", "The corn is fresh.", "玉米很新鮮。", ""),
    ("u3", "👃", "聞起來", "smell", "I'm done. It smells so good.", "我做好了，聞起來好香。", "⚠ 原形 smell；It smells 才加 s"),
    ("u3", "🍽️", "盤子", "plate", "No, thank you. My plate is full.", "不用了，謝謝。我的盤子滿了。", ""),
    ("u3", "🈵", "滿的；吃飽的", "full", "No, thank you. I'm full.", "不用了，謝謝。我吃飽了。", ""),
    ("u3", "😋", "餓的", "hungry", "I'm so hungry.", "我好餓。", "⚠ hun-gry，n 不要掉"),
    ("u3", "🐴", "我好餓（我餓到可以吃下一匹馬）", "I could eat a horse.", "I'm so hungry. I could eat a horse.", "我好餓，餓到可以吃下一匹馬。", "考試有英翻中"),
    ("u3", "✅", "我做好了。", "I'm done.", "I'm done. It smells so good.", "我做好了，聞起來好香。", ""),
    ("u3", "🙌", "拿去吧。（給東西時說）", "Here you are.", "I'd like a sandwich, please. Sure! Here you are.", "我想要一個三明治。好的！拿去吧。", ""),
    ("u3", "🧋", "臺灣", "Taiwan", "How is your life in Taiwan?", "你在臺灣的生活怎麼樣？", "⚠ Tai＋wan，w 不是 m"),
    ("u3", "🗾", "日本", "Japan", "Haru is my best friend. She's from Japan.", "Haru 是我最好的朋友，她來自日本。", "國名第一個字母大寫"),
    # ── 披薩
    ("pz", "🍅", "番茄（很多個）", "tomatoes", "Look at the tomatoes. They're red now.", "看那些番茄，現在變紅了。", "⚠ tomato＋es"),
    ("pz", "🧀", "起司", "cheese", "Then, add cheese, tomato slices, and basil on top.", "然後，在上面加起司、番茄片和羅勒。", "⚠ ch-ee-se，兩個 e"),
    ("pz", "🌿", "羅勒", "basil", "What We Need: basil, cheese, dough, tomatoes", "需要的東西：羅勒、起司、麵團、番茄", ""),
    ("pz", "", "麵團", "dough", "Next, spread some tomato sauce on the dough.", "接著，在麵團上抹一些番茄醬。", "gh 不發音"),
    ("pz", "🥫", "番茄醬", "tomato sauce", "Next, spread some tomato sauce on the dough.", "接著，在麵團上抹一些番茄醬。", ""),
    ("pz", "🍅", "摘、採", "pick", "Let's pick some and make a pizza.", "我們來摘一些做披薩吧。", ""),
    ("pz", "🔪", "切片", "slice", "First, slice the tomatoes.", "首先，把番茄切片。", ""),
    ("pz", "🧈", "抹、塗", "spread", "Next, spread some tomato sauce on the dough.", "接著，在麵團上抹一些番茄醬。", ""),
    ("pz", "➕", "加上", "add", "Then, add cheese, tomato slices, and basil on top.", "然後，在上面加起司、番茄片和羅勒。", ""),
    ("pz", "🔥", "（用烤箱）烤", "bake", "Lastly, bake the pizza in the oven.", "最後，把披薩放進烤箱烤。", "⚠ 課本用 bake"),
    ("pz", "", "烤箱", "oven", "Lastly, bake the pizza in the oven.", "最後，把披薩放進烤箱烤。", ""),
    ("pz", "1️⃣", "首先……，接著……", "First, … Next, …", "First, slice the tomatoes. Next, spread some tomato sauce on the dough.", "", "逗號後面馬上接動詞"),
    ("pz", "3️⃣", "然後……，最後……", "Then, … Lastly, …", "Then, add cheese, tomato slices, and basil on top. Lastly, bake the pizza in the oven.", "然後加料，最後放進烤箱烤。", ""),
    # ── Unit 4 作息
    ("rt", "⏰", "起床", "get up", "I get up at six thirty.", "我六點半起床。", "他：He gets up…"),
    ("rt", "🍳", "吃早餐", "have breakfast", "I have breakfast at seven.", "我七點吃早餐。", "他：He has breakfast…"),
    ("rt", "🏫", "上學", "go to school", "I go to school at seven thirty.", "我七點半上學。", "他：He goes to school…"),
    ("rt", "🍱", "吃午餐", "have lunch", "I have lunch at twelve.", "我十二點吃午餐。", "他：He has lunch…"),
    ("rt", "🏠", "回家", "go home", "I go home at four.", "我四點回家。", "他：He goes home…"),
    ("rt", "🍛", "吃晚餐", "have dinner", "I have dinner at six thirty.", "我六點半吃晚餐。", "他：He has dinner…"),
    ("rt", "📝", "寫（我的）功課", "do my homework", "I do my homework at eight.", "我八點寫功課。", "他：He does his homework…"),
    ("rt", "🛏️", "上床睡覺", "go to bed", "I go to bed at nine thirty.", "我九點半上床睡覺。", "他：He goes to bed…"),
    ("rt", "😴", "午睡", "take a nap", "After lunch, we take a nap at twelve forty.", "午餐後，我們十二點四十分午睡。", "他：He takes a nap…"),
    # ── Unit 4 其他字
    ("u4", "🐦", "早起的人", "early bird", "You're an early bird.", "你是個早起的人。", "考試有英翻中"),
    ("u4", "📅", "平日（週一～五）", "weekday", "I get up at six thirty on weekdays.", "我平日六點半起床。", "on weekdays"),
    ("u4", "🎉", "週末", "weekend", "On weekends, I get up at eight.", "週末我八點起床。", "on weekends"),
    ("u4", "🏀", "籃球", "basketball", "We can play basketball.", "我們可以打籃球。", ""),
    ("u4", "👍", "投得好！", "Nice shot!", "Nice shot, Boka!", "Boka，投得好！", ""),
    ("u4", "🗓️", "時間表", "schedule", "This is Lily's schedule.", "這是 Lily 的時間表。", ""),
    ("u4", "🔁", "每天的作息", "daily routine", "What's your daily routine?", "你每天的作息是什麼？", ""),
    ("u4", "🧱", "建立；蓋", "build", "Building Good Habits", "養成好習慣", ""),
    ("u4", "📋", "習慣", "habit", "I want to break my bad habits.", "我想要改掉我的壞習慣。", "break 在這裡是「改掉」"),
    ("u4", "🔚", "結束、末尾", "end", "It's the end of the year.", "現在是年底了。", ""),
    ("u4", "🎯", "目標", "goal", "Then, I set my goals and make a plan.", "然後，我訂目標、做計畫。", "set 訂定"),
    ("u4", "🤔", "因為", "because", "Sometimes, I don't have breakfast because I get up late.", "有時候我沒吃早餐，因為我太晚起床。", ""),
    ("u4", "🏃", "運動", "exercise", "I don't exercise.", "我沒有運動。", ""),
    ("u4", "1️⃣", "一次", "once", "Go swimming once a week.", "一週去游泳一次。", "once a week 一週一次"),
    ("u4", "💤", "睡眠；睡覺", "sleep", "I only have 7 hours of sleep. It's not enough.", "我只睡七個小時，不夠。", ""),
    ("u4", "❓", "問題", "problem", "Problem: Kevin doesn't exercise.", "問題：Kevin 沒有運動。", ""),
    ("u4", "💡", "解決方法", "solution", "Solution: He can go swimming once a week.", "解決方法：他可以一週游泳一次。", ""),
    # ── 時間（正面是數字）
    ("tm", "", "6:00", "six o'clock", "I get up at six o'clock every day.", "我每天六點起床。", "整點：o'clock 可加可不加"),
    ("tm", "", "6:15", "six fifteen", "Mom gets up at six fifteen.", "媽媽六點十五分起床。", "fifteen 十五"),
    ("tm", "", "4:20", "four twenty", "Owen goes home at four twenty.", "Owen 四點二十分回家。", "twenty 二十"),
    ("tm", "", "6:30", "six thirty", "It's six thirty on Saturday morning.", "現在是星期六早上六點半。", "thirty 三十"),
    ("tm", "", "12:40", "twelve forty", "After lunch, we take a nap at twelve forty.", "午餐後，我們十二點四十分午睡。", "⚠ forty 沒有 u"),
    ("tm", "", "6:45", "six forty-five", "I go to school at seven thirty, so I get up at six forty-five.", "我七點半上學，所以六點四十五分起床。", "forty-five 中間有 -"),
    ("tm", "", "7:50", "seven fifty", "School starts at seven fifty.", "學校七點五十分開始上課。", "fifty 五十；fifty-five 五十五"),
    ("tm", "", "11:30", "eleven thirty", "Do you have lunch at eleven thirty?", "你十一點半吃午餐嗎？", "eleven 十一"),
    ("tm", "", "12:00", "twelve", "Do you have lunch at twelve?", "你十二點吃午餐嗎？", "twelve 十二"),
    # ── 句型（正面是中文句）
    ("st", "🍽️", "你想吃什麼？", "What would you like to eat?", "I'd like some pizza, please.", "我想要一些披薩。", "I'd = I would"),
    ("st", "👦", "Tim 想吃什麼？", "What would Tim like to eat?", "He'd like some dumplings.", "他想要一些水餃。", "He'd／She'd／We'd／They'd"),
    ("st", "🍚", "我們想要一些飯。", "We'd like some rice.", "They'd like some French fries.", "他們想要一些薯條。", "We'd = We would；They'd = They would"),
    ("st", "🥪", "一個三明治／一些三明治", "a sandwich / some sandwiches", "some pizza, rice, soup, milk, tea, coffee, ice cream", "這些跟 some 用時不加 s", "可以數的加 s／es"),
    ("st", "✍️", "看答句寫問句：He does his homework at eight fifty.", "What time does he do his homework?", "He does his homework at eight fifty.", "他八點五十分寫功課。", "does 後面用原形 do"),
    ("st", "🙂", "很高興你在那裡適應得很好。", "I'm glad you fit in there.", "fit in 適應、融入", "", ""),
    ("st", "🤩", "那很有趣。", "That's interesting.", "Guess what? After lunch, we take a nap at twelve forty.", "你猜怎麼著？午餐後我們十二點四十分午睡。", ""),
    ("st", "🥪", "你想要一些三明治嗎？", "Would you like some sandwiches?", "Yes, please. / No, thank you.", "好，麻煩你。／不用了，謝謝。", ""),
    ("st", "⏰", "你幾點起床？", "What time do you get up?", "I get up at six thirty.", "我六點半起床。", "時間要用英文字寫"),
    ("st", "👧", "Amy 幾點起床？", "What time does Amy get up?", "She gets up at six.", "她六點起床。", "does 後面用原形 get"),
    ("st", "🍱", "你十二點吃午餐嗎？", "Do you have lunch at twelve?", "Yes, I do. / No, I don't. I have lunch at twelve thirty.", "是的。／不是，我十二點半吃。", ""),
    ("st", "🍳", "Josh 七點吃早餐嗎？", "Does Josh have breakfast at seven?", "No, he doesn't. He has breakfast at six thirty.", "不是，他六點半吃早餐。", "Yes, he does.／No, he doesn't."),
    ("st", "🔤", "He／She 後面（肯定句）的動詞", "gets  has  goes  does", "get → gets　have → has　go → goes　do → does", "He／She 後面動詞要變", ""),
    ("st", "📝", "我的／他的／她的／他們的功課", "my / his / her / their homework", "She does her homework. They do their homework.", "她寫她的功課。他們寫他們的功課。", "看主詞選 my／his／her／their"),
    ("st", "📍", "___ six／___ Saturdays", "at six / on Saturdays", "See you at the park at seven thirty.", "七點半公園見。", "at 幾點、at the park、Look at；on 星期幾、on weekends"),
    ("st", "😩", "我必須很早起床。", "I have to get up very early.", "School starts at seven fifty.", "學校七點五十分開始上課。", "have to 必須"),
    ("st", "🙏", "抱歉把你吵醒。", "Sorry for waking you up.", "It's OK. See you at the park at seven thirty.", "沒關係，七點半公園見。", "考試有英翻中"),
    ("st", "☎️", "是誰打來的？", "Who's calling?", "Morning, Amy. Let's go to the park.", "早安，Amy。我們去公園吧。", ""),
    ("st", "🌅", "早睡早起。", "Early to bed and early to rise.", "Do you go to bed early, too? Yes, I go to bed at nine thirty.", "你也早睡嗎？是的，我九點半睡。", ""),
    ("st", "🥛", "我通常吃三明治、喝牛奶。", "I usually have a sandwich and some milk.", "What do you have for breakfast?", "你早餐吃什麼？", "usually 通常"),
    # ── 發音
    ("ph", "🔊", "噪音", "n[oi]se", "What's that noise?", "那是什麼聲音？", "oi 還是 oy？"),
    ("ph", "♨️", "煮沸", "b[oi]l", "Boil the water.", "把水煮滾。", "oi 還是 oy？"),
    ("ph", "🧸", "玩具", "t[oy]", "The boy is playing with a toy.", "男孩在玩玩具。", "oi 還是 oy？"),
    ("ph", "😊", "喜悅", "j[oy]", "He sees a golden coin. What a great joy!", "他看到一枚金幣，好開心！", "oi 還是 oy？"),
    ("ph", "🏡", "房子", "h[ou]se", "There is a mouse in the house.", "房子裡有一隻老鼠。", "ou 還是 ow？"),
    ("ph", "🐭", "老鼠", "m[ou]se", "There is a mouse in the house.", "房子裡有一隻老鼠。", "ou 還是 ow？"),
    ("ph", "📣", "大叫", "sh[ou]t", "The clown shouts aloud.", "小丑大聲喊。", "ou 還是 ow？"),
    ("ph", "🚿", "淋浴", "sh[ow]er", "I take a shower at night.", "我晚上淋浴。", "ou 還是 ow？"),
    # ── 易混字（正面兩個中文）
    ("pr", "🪙🌽", "硬幣／玉米", "coin / corn", "coin 硬幣　corn 玉米", "There is a coin in the soil. The corn is fresh.", "oi／or"),
    ("pr", "🌱⛵", "泥土／航行", "soil / sail", "soil 泥土　sail 航行；帆", "", "oi／ai"),
    ("pr", "☝️🎨", "指向／油漆", "point / paint", "point 指；點　paint 油漆；畫", "", "oi／ai"),
    ("pr", "👦🏖️", "男孩／海灣", "boy / bay", "boy 男孩　bay 海灣", "", "oy／ay"),
    ("pr", "🛋️📣", "沙發／教練", "couch / coach", "couch 沙發　coach 教練", "", "ou／oa"),
    ("pr", "🦉🛢️", "貓頭鷹／油／鰻魚", "owl / oil / eel", "owl 貓頭鷹　oil 油　eel 鰻魚", "", "ow／oi／ee"),
    ("pr", "🏘️🎵", "城鎮／音調", "town / tone", "town 城鎮　tone 音調", "", "ow／o_e"),
    ("pr", "📢📦", "大聲的／裝載", "loud / load", "loud 大聲的　load 裝載；一車貨", "", "ou／oa"),
    ("pr", "📣📏", "大叫／短的／射", "shout / short / shoot", "shout 大叫　short 短的　shoot 射；投籃", "", "ou／or／oo"),
    ("pr", "💧", "濕潤的／必須", "moist / must", "moist 濕潤的　must 必須", "", "oi／u"),
    ("pr", "👦🙇", "男孩／鞠躬／出生", "boy / bow / born", "boy 男孩　bow 鞠躬　born 出生", "", "oy／ow／or"),
    ("pr", "🍋", "酸的／痛的／黃豆", "sour / sore / soy", "sour 酸的　sore 痛的　soy 黃豆（soy milk 豆漿）", "", "ou／ore／oy"),
    ("pr", "🤡☁️", "小丑／雲", "clown / cloud", "clown 小丑　cloud 雲", "", "ow／ou"),
]


def hint(en):
    """第一個字母＋底線：French fries → F_____ f____"""
    if "/" in en or "[" in en:
        return ""
    return re.sub(r"[A-Za-z]+", lambda m: m.group(0)[0] + " _" * (len(m.group(0)) - 1), en).replace(" ", " ")


def hl(en):
    return re.sub(r"\[(.+?)\]", r'<em>\1</em>', E(en))


def card(c):
    sec, em, zh, en, ex, exzh, tip = c
    tag, col = SEC[sec]
    h = "" if sec in ("st", "pr", "tm") else hint(en)
    front_tip = tip if sec == "ph" else ""
    back_tip = "" if sec == "ph" else tip
    size = "big" if sec == "tm" else ("long" if len(zh) > 12 else "")
    fl = len(en)
    ensz = "s3" if fl > 26 else "s2" if fl > 16 else ""
    return f'''<div class="card" style="--c:{col}">
  <div class="half front"><i class="hole"></i><span class="tag">{tag}</span>
    <div class="em">{em}</div><div class="zhq {size}">{E(zh)}</div>
    {f'<div class="hint">{E(h)}</div>' if h else ""}{f'<div class="ftip">{E(front_tip)}</div>' if front_tip else ""}</div>
  <div class="half back"><i class="hole"></i>
    <div class="en {ensz}">{hl(en)}</div>
    {f'<div class="ex{" sm" if len(ex) > 60 else ""}">{E(ex)}</div>' if ex else ""}{f'<div class="exzh">{E(exzh)}</div>' if exzh else ""}
    {f'<div class="tip">{E(back_tip)}</div>' if back_tip else ""}</div>
</div>'''


CSS = """
@page { size: A4; margin: 0 }
body { margin: 0; font-family: "Microsoft JhengHei", sans-serif; color: #222; -webkit-print-color-adjust: exact; print-color-adjust: exact }
.sheet { width: 210mm; height: 297mm; box-sizing: border-box; padding: 9mm 10mm 0; page-break-after: always; position: relative }
.sheet:last-child { page-break-after: auto }
.top { font-size: 8pt; color: #888; height: 5mm; display: flex; justify-content: space-between }
.grid { display: grid; grid-template-columns: 95mm 95mm; grid-auto-rows: 38mm }
.card { display: flex; border: .3mm dashed #999; margin: -.15mm; position: relative }
.half { width: 50%; box-sizing: border-box; padding: 2.2mm 3mm 1.8mm; position: relative; overflow: hidden; display: flex; flex-direction: column }
.front { border-right: .3mm dotted #ccc; align-items: center; justify-content: center; text-align: center; border-left: 2.2mm solid var(--c) }
.back { border-right: 2.2mm solid var(--c) }
.hole { position: absolute; top: 2mm; width: 3.2mm; height: 3.2mm; border: .25mm solid #bbb; border-radius: 50% }
.front .hole { left: 1.5mm } .back .hole { right: 1.5mm }
.tag { position: absolute; top: 1.5mm; right: 2mm; font-size: 6.5pt; color: var(--c); font-weight: 700 }
.em { font-family: "Segoe UI Emoji", sans-serif; font-size: 17pt; line-height: 1.1 }
.zhq { font-size: 12.5pt; font-weight: 700; margin-top: 1mm; line-height: 1.2 }
.zhq.long { font-size: 10pt } .zhq.big { font-size: 20pt; font-family: "Andika", sans-serif }
.hint, .en, .ex { font-family: "Andika", "Comic Sans MS", sans-serif }
.hint { font-size: 10pt; color: #666; margin-top: 1mm; line-height: 1.25 }
.ftip { font-size: 7.5pt; color: #888; margin-top: .8mm }
.en { font-size: 15pt; line-height: 1.15; margin: 2.5mm 0 1mm 0; padding-right: 3mm } .en.s2 { font-size: 11.5pt } .en.s3 { font-size: 10pt }
.en em { font-style: normal; color: #c0392b; text-decoration: underline }
.ex { font-size: 8.6pt; line-height: 1.25; color: #222 } .ex.sm { font-size: 7.8pt }
.exzh { font-size: 8pt; color: #666; margin-top: .5mm; line-height: 1.2 }
.tip { font-size: 7.8pt; color: var(--c); margin-top: auto; font-weight: 700; line-height: 1.2 }
.cover .grid { grid-auto-rows: auto }
"""

PER = 14


def main():
    os.makedirs(OUT, exist_ok=True)
    sheets = []
    n = (len(C) + PER - 1) // PER
    for i in range(n):
        cards = "".join(card(c) for c in C[i * PER:(i + 1) * PER])
        sheets.append(f'''<div class="sheet"><div class="top"><span>六上期末考 隨身單字卡　沿虛線剪下 → 沿中間點線對摺（可黏）→ 正面中文、背面英文；左上圓圈打洞串起來</span><span>{i + 1}/{n}</span></div>
<div class="grid">{cards}</div></div>''')
    doc = f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Andika&display=block" rel="stylesheet">
<style>{CSS}</style></head><body>{"".join(sheets)}</body></html>'''
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        pg = b.new_page()
        pg.set_content(doc, wait_until="networkidle")
        pg.evaluate("document.fonts.ready")
        over = pg.evaluate("""[...document.querySelectorAll('.half')].map((e, i) => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1 ? Math.floor(i / 2) + 1 + (i % 2 ? '背' : '正') : '').filter(Boolean)""")
        if over:
            sys.exit("內容超出卡片：" + ", ".join(over))
        if not pg.evaluate("document.fonts.check('16px Andika')"):
            print("⚠ Andika 字型沒載到")
        out = os.path.join(OUT, "期末考範圍_隨身單字卡.pdf")
        pg.pdf(path=out, format="A4", print_background=True, prefer_css_page_size=True)
        if os.environ.get("SHOT"):
            os.makedirs(os.environ["SHOT"], exist_ok=True)
            pg.set_viewport_size({"width": 794, "height": 1123})
            for i in range(n):
                pg.locator(".sheet").nth(i).screenshot(path=os.path.join(os.environ["SHOT"], f"p{i + 1}.png"))
        b.close()
    print(f"{len(C)} 張卡，{n} 頁 → {out}")


if __name__ == "__main__":
    main()

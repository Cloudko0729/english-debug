"""六上 Unit 3、Unit 4（＋Review 2）講解 PDF：一頁一個重點。
每頁：一句話規則 → 例句（唸出聲）→ 常寫錯（來自期末練習卷第 1–5 週的真實錯字）→ 試試看（答案倒著印在頁尾）。
python guide_u3u4.py [輸出資料夾]；預設 D:\\國小\\國小六上-期末考\\講解"""
import html, os, sys
from playwright.sync_api import sync_playwright

E = html.escape
OUT = sys.argv[1] if len(sys.argv) > 1 else r"D:\國小\國小六上-期末考\講解"


def rule(t): return f'<div class="rule"><span>一句話</span>{t}</div>'
def h(t): return f'<h3>{t}</h3>'
def note(t): return f'<p class="nt">{t}</p>'


def ex(rows):
    return '<div class="ex">' + "".join(
        f'<div class="r"><span class="en">{en}</span><span class="zh">{zh}</span></div>' for en, zh in rows) + "</div>"


def table(head, rows, cls=""):
    th = "".join(f"<th>{c}</th>" for c in head)
    tr = "".join("<tr>" + "".join(f'<td>{c}</td>' for c in r) + "</tr>" for r in rows)
    return f'<table class="{cls}"><tr>{th}</tr>{tr}</table>'


def bugs(rows):
    return '<div class="bugs"><div class="bt">🐞 常寫錯</div>' + "".join(
        f'<div class="b"><span class="no">✗ {w}</span><span class="ok">✓ {r}</span><span class="why">{y}</span></div>' for w, r, y in rows) + "</div>"


def say(lines):
    return '<div class="say"><span>🗣️ 唸三遍</span>' + "".join(f'<div class="en">{l}</div>' for l in lines) + "</div>"


def tryit(qs, ans):
    q = "".join(f'<div class="q"><b>{i + 1}</b> {t}</div>' for i, t in enumerate(qs))
    a = "　".join(f"{i + 1}. {t}" for i, t in enumerate(ans))
    return f'<div class="try"><div class="tt">✏️ 試試看（寫在空白處，再看頁尾答案）</div>{q}</div><div class="ansl"><span>答案</span> {a}</div>'


def two(a, b): return f'<div class="two"><div>{a}</div><div>{b}</div></div>'


PAGES = []

# ── 封面＋地圖
PAGES.append(("Unit 3 & Unit 4 講解", "期末考 1/12（二）、1/13（三）・課本 p.47–78", f'''
<div class="map">
 <div class="u u3"><div class="ut">Unit 3　From Farm to Table</div>
  <ol><li>點餐：What would you like to eat? …………p.2</li><li>a 和 some、複數 s / es …………p.3</li><li>披薩步驟 First, Next, Then, Lastly、oi / oy …………p.4</li></ol></div>
 <div class="u u4"><div class="ut">Unit 4　A Call in the Morning</div>
  <ol start="4"><li>作息片語、時間寫英文字 …………p.5</li><li>他、她做什麼：動詞要變 ★ …………p.6</li><li>Does 問句、his / her、寫問句和重組 ★ …………p.7</li><li>好習慣、Review 2、ou / ow …………p.8</li></ol></div>
</div>
{h("怎麼用這份講解")}
<ol class="how"><li>先看綠色框的「一句話」規則。</li><li>例句<b>唸出聲</b>，英文看著唸三遍。光看不唸，寫的時候還是會忘。</li>
<li>看紅色框「常寫錯」：這些都是你們練習卷上真的寫錯過的。</li><li>做「試試看」，寫完再把頁尾答案轉過來對。</li></ol>
{h("四份他校考卷最常考的")}
{table(["考什麼", "長怎樣", "在哪頁"], [
    ["他、她的動詞要變（配分最重）", "Kevin <span class='en'>gets</span> up at six.", "p.6"],
    ["Does 問句的簡答", "<span class='en'>No, he doesn't.</span>", "p.7"],
    ["時間寫英文字", "7:50 → <span class='en'>seven fifty</span>", "p.5"],
    ["看答句寫問句、句子重組", "<span class='en'>What time does he …?</span>", "p.7"],
    ["找錯", "<span class='en'>Does Kevin <s>has</s> have lunch?</span>", "p.6–7"],
    ["a / some、複數", "<span class='en'>some sandwiches</span>", "p.3"],
    ["易混字、發音", "couch / coach、owl / oil", "p.4、p.8"]], "wide")}
{h("考前最後檢查（寫完每一句都看一下）")}
<ol class="how"><li>主角是 he、she 或<b>一個人、一樣東西</b>（不是 I、不是 you）嗎？是 → 動詞有沒有變（gets、has、goes、does）？</li>
<li>前面有 does、doesn't、can 嗎？有 → 後面的動詞用<b>原來的字</b>（have、go、like）。</li>
<li>句首大寫、句尾有句點或問號？時間寫英文字？</li></ol>
'''))

# ── Unit 3 ① 點餐
PAGES.append(("① 點餐：想吃什麼？要不要？", "Unit 3 Sentence A、B（p.52–53）、Story（p.47–49）", f'''
{rule("問別人想吃<b>什麼</b>：<span class='en'>What would you like to eat?</span>　回答：<span class='en'>I'd like some ____, please.</span>")}
{ex([("What would you like to eat?", "你想吃什麼？"), ("I'd like some pizza, please.", "我想要一些披薩。"),
     ("I'd like a sandwich, please.", "我想要一個三明治。"), ("I'd = I would", "I'd 是 I would 的縮寫")])}
{h("問「要不要」：Would you like some ____?")}
{ex([("Would you like some French fries?", "你要不要一些薯條？"), ("Yes, please.", "好，麻煩了。"),
     ("No, thank you. My plate is full.", "不用了，謝謝。我的盤子滿了。")])}
{table(["問句", "在問什麼", "怎麼回答"], [
    ["<span class='en'>What would you like to eat?</span>", "想吃<b>什麼</b>", "<span class='en'>I'd like some noodles, please.</span>"],
    ["<span class='en'>Would you like some soup?</span>", "<b>要不要</b>這個", "<span class='en'>Yes, please.</span> / <span class='en'>No, thank you.</span>"]], "wide")}
{h("故事裡的特別說法")}
{ex([("I'm so hungry. I could eat a horse.", "我好餓。（誇張說法，意思是「餓扁了」，不是真的要吃馬）"),
     ("I'm done. It smells so good.", "我做好了。聞起來好香。"), ("Sure! Here you are.", "好啊！給你。")])}
{bugs([("What would you like eat?", "What would you like <u>to</u> eat?", "would like 後面接動作，要加 to"),
       ("No, thank.", "No, thank <u>you</u>.", "不能只寫 thank（No, thanks. 也可以）"),
       ("What would you like French fries?", "<u>Would you like some</u> French fries?", "問「要不要」用 Would you like some …?"),
       ("I could eat a horse. →「餓到可以吃下一匹馬」", "→「我好餓。」", "誇張說法，英翻中寫真正的意思")])}
{say(["What would you like to eat? — I'd like some dumplings, please.", "Would you like some soup? — No, thank you. I'm full."])}
{tryit(["A: ____________________?（問對方想吃什麼，用 eat）　B: I'd like some noodles, please.",
        "A: Would you like some milk?　B: ____________________（不要）",
        "I'm so hungry. I could eat a horse. 的意思是：____________"],
       ["What would you like to eat", "No, thank you.（No, thanks. 也對）", "我好餓。／我餓扁了。"])}
'''))

# ── Unit 3 ② a / some
PAGES.append(("② a 和 some、複數 s / es", "Unit 3 Learn with Boka（p.54）、Vocabulary（p.50）", f'''
{rule("<b>a</b> ＋ 一個（單數）；<b>some</b> ＋ 好幾個（字尾加 s / es）或 不能一個一個數的東西")}
{two(table(["一個", "好幾個"], [["a sandwich 三明治", "some sandwich<u>es</u>"], ["a dumpling 水餃", "some dumpling<u>s</u>"],
                              ["a hamburger 漢堡", "some hamburger<u>s</u>"], ["a tomato 番茄", "some tomato<u>es</u>"], ["a potato 馬鈴薯", "some potato<u>es</u>"]], "en"),
     table(["本課當「不能數」用（不加 s）"], [["some pizza 披薩"], ["some rice 飯"], ["some soup 湯"], ["some steak 牛排"], ["some milk / tea / coffee / ice cream"]], "en"))}
{note("noodles、French fries 平常就用複數：some noodles、some French fries。")}
{h("同一個字，意思不一樣")}
{ex([("I'd like a pizza.", "我要一整個披薩。"), ("I'd like some pizza.", "我要一些披薩（一片或幾片）。")])}
{h("複數怎麼加")}
{table(["字尾", "加什麼", "例子"], [["一般的字", "+ s", "<span class='en'>dumplings、hamburgers、noodles</span>"],
                                  ["ch", "+ es", "<span class='en'>sandwich → sandwiches</span>"],
                                  ["o（這兩個）", "+ es", "<span class='en'>tomato → tomatoes、potato → potatoes</span>"]], "wide")}
{bugs([("sandwichs", "sandwich<u>es</u>", "ch 結尾加 es，e 不能漏"), ("some sandwich", "some sandwich<u>es</u>", "some ＋ 可以數的，要用複數"),
       ("dumplinges", "dumplings", "一般的字只加 s"), ("番茄（很多個）tomato", "tomato<u>es</u>", "很多個要加 es"),
       ("Franch fries", "Fr<u>e</u>nch fries", "French 是「法國的」，F 大寫")])}
{say(["I'd like some sandwiches and some soup, please.", "We'd like some dumplings and some rice."])}
{tryit(["I'd like ( a / some ) rice.", "We'd like some ( sandwich / sandwiches ).", "寫複數：tomato → ________　potato → ________"],
       ["some", "sandwiches", "tomatoes、potatoes"])}
'''))

# ── Unit 3 ③ 披薩、oi oy
PAGES.append(("③ 披薩步驟、oi / oy", "Unit 3 Reading Let's Make a Pizza!（p.55–57）、Phonics（p.58–59）", f'''
{rule("步驟詞 ＋ <b>逗號</b> ＋ 動詞開頭：<span class='en'>First, slice the tomatoes.</span>")}
{ex([("First, slice the tomatoes.", "首先，把番茄切片。"), ("Next, spread some tomato sauce on the dough.", "接著，在麵團上抹一些番茄醬。"),
     ("Then, add cheese, tomato slices, and basil on top.", "然後，在上面放起司、番茄片和九層塔。"),
     ("Lastly, bake the pizza in the oven.", "最後，把披薩放進烤箱烤。")])}
{note("「最後」課本用 <span class='en'>Lastly</span>。Finally 意思一樣，這份講解照課本練 Lastly。順序：First → Next → Then → Lastly。")}
{table(["字", "意思", "拼字提醒"], [["<span class='en'>dough</span>", "麵團", "d + <b>ou</b> + gh"], ["<span class='en'>cheese</span>", "起司", "ch + <b>ee</b> + se"],
                                  ["<span class='en'>slice</span>", "切片", "sl + i + ce"], ["<span class='en'>spread</span>", "抹、塗", "sp + read"],
                                  ["<span class='en'>basil</span>", "九層塔", ""], ["<span class='en'>oven</span>", "烤箱", ""]], "wide")}
{h("oi / oy：在這幾個字都唸 /ɔɪ/（像「ㄛㄧ」連在一起）")}
{two(table(["oi（常在字首或中間：oil、coin）"], [["coin 硬幣"], ["noise 噪音"], ["soil 土壤"]], "en"),
     table(["oy（常在字最後）"], [["boy 男孩"], ["joy 快樂"], ["toy 玩具"]], "en"))}
{note("易混字：<span class='en'>paint / point、coin / corn、sail / soil、bay / boy</span>，唸出來聽差別。")}
{bugs([("First slice the tomatoes.", "First<u>,</u> slice the tomatoes.", "照課本，步驟詞後面加逗號"), ("Nxet / Neat", "Next", "N-e-x-t"),
       ("cleese、daugh", "cheese、dough", "照上面的拼字提醒")])}
{say(["There is a coin in the soil.", "The boy is playing with a toy."])}
{tryit(["________, bake the pizza in the oven.（最後，用課本的字）", "c___n 硬幣　t___ 玩具（填 oi 或 oy）"],
       ["Lastly", "oi、oy（coin、toy）"])}
'''))

# ── Unit 4 ① 作息、時間
PAGES.append(("④ 作息片語、時間寫英文字", "Unit 4 Vocabulary（p.64–65）、Sentence A、B（p.66–67）", f'''
{rule("吃三餐用 <b>have</b>；時間先說「幾點」再說「幾分」：<span class='en'>6:30 → six thirty</span>")}
{table(["⏰", "片語", "意思", "⏰", "片語", "意思"], [
    ["6:30", "<span class='en'>get up</span>", "起床", "4:00", "<span class='en'>go home</span>", "回家"],
    ["7:00", "<span class='en'>have breakfast</span>", "吃早餐", "6:30", "<span class='en'>have dinner</span>", "吃晚餐"],
    ["7:30", "<span class='en'>go to school</span>", "上學", "8:00", "<span class='en'>do my homework</span>", "寫功課"],
    ["12:00", "<span class='en'>have lunch</span>", "吃午餐", "9:30", "<span class='en'>go to bed</span>", "上床睡覺"]], "wide")}
{note("go to school、go to bed 中間<b>沒有 the</b>；回家是 go home，<b>沒有 to</b>。時間前面要加 <b>at</b>：at six thirty。<span class='en'>eat breakfast</span> 英文也對，但課本片語用 have，寫 he / she 時變 has。")}
{h("時間怎麼寫")}
{table(["時間", "英文", "時間", "英文"], [["6:00", "<span class='en'>six o'clock</span>", "7:15", "<span class='en'>seven fifteen</span>"],
                                       ["7:20", "<span class='en'>seven twenty</span>", "12:40", "<span class='en'>twelve forty</span>"],
                                       ["6:45", "<span class='en'>six forty-five</span>", "7:50", "<span class='en'>seven fifty</span>"]], "wide")}
{note("數字拼法：<span class='en'>twenty（20）、thirty（30）、forty（40）、fifty（50）、fifteen（15）</span>。4 是 four，40 是 <b>forty（沒有 u）</b>。45 寫成 forty-five，中間有連字號 -；o'clock 有一撇。")}
{h("問「你」、答「我」（I、you：動詞不變，問句用 do）")}
{ex([("What time do you get up?", "你幾點起床？"), ("I get up at six thirty.", "我六點半起床。"),
     ("Do you have lunch at twelve?", "你十二點吃午餐嗎？"), ("No, I don't. I have lunch at twelve thirty.", "不是。我十二點半吃午餐。")])}
{bugs([("fourty、fore fifty", "forty、four fifty", "40 沒有 u；4 是 four"),
       ("six four-five", "six forty-five", "45 是 forty-five"), ("tenty", "t<u>w</u>enty", "w 不能漏"),
       ("go to home、go house", "go home", "回家就是 go home；house 是房子")])}
{say(["I get up at six thirty. I go to school at seven twenty.", "I do my homework at eight. I go to bed at nine thirty."])}
{tryit(["4:45 → ________________（先說幾點再說幾分）", "What time do you go to bed?（9:30）→ ________________________"],
       ["four forty-five", "I go to bed at nine thirty."])}
'''))

# ── Unit 4 ② 第三人稱
PAGES.append(("⑤ 他、她做什麼：動詞要變 ★", "Unit 4 Learn with Boka（p.68）・考卷配分最重", f'''
{rule("主角是 he、she、it 或<b>一個人、一樣東西</b>（Kevin、Mom、school），動詞要變。I 和 you 不變")}
{table(["主角", "起床", "吃早餐", "去上學", "寫功課"], [
    ["I、you、we、they、Tom and Ben", "get up", "have breakfast", "go to school", "do my / your / our / their homework"],
    ["<b>he、she、Kevin、Mom</b>", "get<u>s</u> up", "<u>has</u> breakfast", "go<u>es</u> to school", "do<u>es</u> his / her homework"]], "wide en")}
{two(table(["原來", "變成", "怎麼變"], [["get", "gets", "+ s"], ["go", "goes", "+ es"], ["do", "does", "+ es"], ["have", "has", "特別！不是 haves"]], "en"),
     '<div class="chk"><div class="ct">寫完三步檢查</div><ol><li>圈出主角</li><li>是 he、she 或一個人、一樣東西嗎？（I、you 不算）</li><li>是 → 動詞有沒有變？</li></ol>'
     '<p>兩個人（<span class="en">Haru and I</span>、<span class="en">Tom and Ben</span>）<b>不變</b>；前面有 does、doesn\'t、can 也不變。</p></div>')}
{ex([("Kevin gets up at six thirty.", "Kevin 六點半起床。"), ("He has breakfast at seven.", "他七點吃早餐。"),
     ("She goes to school at seven thirty.", "她七點半上學。"), ("Amy does her homework at eight.", "Amy 八點寫功課。")])}
{note("課本 p.68：<span class='en'>Haru and I have a video call before bed. I go to bed at nine. Haru goes to bed at nine, too.</span>")}
{bugs([("Kevin get up at six.", "Kevin get<u>s</u> up at six.", "Kevin 是一個人"), ("He have breakfast.", "He <u>has</u> breakfast.", "have 變 has"),
       ("He go to school.", "He go<u>es</u> to school.", "go 加 es"), ("Haru and I has a video call.", "Haru and I <u>have</u> a video call.", "兩個人不變")])}
{note("你們圈選題都會，自己寫句子時最容易忘。所以每寫完一句，就做一次上面的三步檢查。")}
{say(["I get up at six. → He gets up at six. → She gets up at six.", "I have lunch at twelve. → Kevin has lunch at twelve."])}
{tryit(["My dad ________ (go) home at five.", "Amy and I ________ (have) lunch at twelve.", "Kevin ________ (do) his homework at eight."],
       ["goes", "have", "does"])}
'''))

# ── Unit 4 ③ Does 問句、his/her、寫問句、重組
PAGES.append(("⑥ Does 問句、his / her、寫問句和重組 ★", "Unit 4 Learn with Boka（p.68）、Sentence B（p.67）・考卷題型", f'''
{rule("問 he、she 或一個人用 <b>Does</b>；does 已經變過了，後面的動詞用<b>原來的字</b>")}
{ex([("Does Kevin get up at six?", "Kevin 六點起床嗎？"), ("Yes, he does.", "是的。"),
     ("No, he doesn't. He gets up at six thirty.", "不是。他六點半起床。"),
     ("What time does Amy go to bed?", "Amy 幾點睡覺？"), ("She goes to bed at nine.", "她九點睡覺。")])}
{note("簡答要把人名換成 <b>he 或 she</b>（男生 he、女生 she），不能省略。<span class='en'>doesn't = does not</span>，he 後面不加 's。")}
{bugs([("Does Kevin has lunch?", "Does Kevin <u>have</u> lunch?", "does 後面用原來的字"), ("What does she likes?", "What does she <u>like</u>?", "同上"),
       ("No, doesn't.", "No, <u>he</u> doesn't.", "要有 he / she"), ("No, he's doesn't.", "No, he doesn't.", "不加 's")])}
{h("his / her / their：做自己的功課")}
{ex([("I do my homework.", "我做我的功課。"), ("Tom does his homework.", "Tom 做他的功課。"),
     ("Rose does her homework.", "Rose 做她的功課。"), ("Mary and Pete do their homework.", "他們做他們的功課。（you → your、we → our）")])}
{h("看答句寫問句：四步")}
<div class="steps en">B: He does his homework at eight fifty.<br>
<span class="zh">① 要問「幾點」→ What time 開頭（答句的 at eight fifty 不抄進去）　② 主角 he → 用 does　③ 動詞變回原來的 do　④ 句尾加問號</span><br>
A: What time does he do his homework?</div>
{h("句子重組：照順序排")}
{table(["句子", "順序"], [["問幾點", "<span class='en'>What time ＋ do / does ＋ 誰 ＋ 做什麼 ＋ ?</span>"],
                          ["問是不是", "<span class='en'>Do / Does ＋ 誰 ＋ 做什麼 ＋ at 時間 ＋ ?</span>"],
                          ["說句子", "<span class='en'>誰 ＋ 做什麼 ＋ at 時間 ＋ .</span>（時間放最後）"]], "wide")}
{tryit(["Does Amy go to school at seven?（7:20）→ ________________ She ____________ at ____________.",
        "重組：at nine / he / Does / go to bed / ? → ________________________"],
       ["No, she doesn't. She goes to school at seven twenty.", "Does he go to bed at nine?"])}
'''))

# ── Unit 4 ④ Reading、Review 2、ou/ow
PAGES.append(("⑦ 好習慣、Review 2、ou / ow", "Unit 4 Reading（p.69–71）、Phonics（p.72–73）、Review 2（p.75–78）", f'''
{rule("<span class='en'>doesn't</span> 後面也用原來的字：<span class='en'>Kevin doesn't exercise.</span>")}
{table(["字", "意思", "字", "意思"], [["<span class='en'>habit</span>", "習慣", "<span class='en'>goal</span>", "目標"],
                                   ["<span class='en'>exercise</span>", "運動", "<span class='en'>because</span>", "因為"]], "wide")}
{h("問題和解決方法（p.71）")}
{table(["問題（Problem）", "解決方法（Solution）"], [
    ["Kevin doesn't have enough sleep.", "He can <u>go to bed</u> at 10:30."],
    ["Sometimes, Kevin doesn't have breakfast.", "He can go to bed early and <u>get up</u> early."],
    ["Kevin doesn't exercise.", "He can <u>go swimming</u> once a week."]], "wide en")}
{note("<span class='en'>can</span> 後面也用原來的字：He can go…（不是 goes）。")}
{h("Review 2 對話裡要會的句子")}
{ex([("School starts at seven fifty.", "學校七點五十分開始上課。（School 是一個東西，start 加 s）"),
     ("We take a nap at twelve forty.", "我們十二點四十分午睡。"), ("I have to get up very early.", "我必須很早起床。"),
     ("I usually have a sandwich and some milk.", "我通常吃一個三明治、喝一些牛奶。"), ("Early to bed and early to rise.", "早睡早起。")])}
{h("ou / ow：在這幾個字都唸 /aʊ/（像「ㄠ」），唸 Chant 記")}
{two(table(["ou"], [["house 房子"], ["mouse 老鼠"], ["shout 大叫"]], "en"), table(["ow"], [["clown 小丑"], ["owl 貓頭鷹"], ["shower 淋浴"]], "en"))}
{say(["There is a mouse in the house.", "The clown has an owl."])}
{note("易混字：<span class='en'>couch 沙發 / coach 教練、owl 貓頭鷹 / oil 油、tone / town 城鎮、load / loud 大聲的</span>")}
{bugs([("howse、mowse", "h<u>ou</u>se、m<u>ou</u>se", "mouse 和 house 押韻，同一組 ou"), ("cloun", "cl<u>ow</u>n", "clown 和 owl 同一組 ow"),
       ("go to bad", "go to b<u>e</u>d", "bed 床；bad 壞的")])}
{tryit(["h___se 房子　cl___n 小丑（填 ou 或 ow）", "School ________ (start) at seven fifty.（學校開始上課）"], ["ou、ow（house、clown）", "starts"])}
'''))

CSS = """
@page { size: A4; margin: 0 }
* { box-sizing: border-box }
body { margin: 0; font-family: "Microsoft JhengHei", sans-serif; color: #222; -webkit-print-color-adjust: exact; print-color-adjust: exact }
.page { width: 210mm; height: 297mm; padding: 10mm 12mm 8mm; page-break-after: always; overflow: hidden; position: relative }
.inner { height: 100%; display: flex; flex-direction: column; gap: 1.6mm }
header { border-bottom: 1.2mm solid #2f7d4f; padding-bottom: 1.5mm; display: flex; justify-content: space-between; align-items: flex-end }
header .t { font-size: 17pt; font-weight: 700 } header .s { font-size: 9.5pt; color: #555 } header .pn { font-size: 10pt; color: #888 }
.en, .en td, td.en, table.en td { font-family: "Andika", "Comic Sans MS", sans-serif }
.rule { background: #e8f5ec; border: .5mm solid #2f7d4f; border-radius: 2.5mm; padding: 1.3mm 3mm; font-size: 12pt; line-height: 1.45 }
.rule span:first-child { background: #2f7d4f; color: #fff; border-radius: 1.5mm; padding: 0 2mm; margin-right: 2mm; font-size: 10pt }
h3 { font-size: 11.5pt; margin: .5mm 0 0; color: #2f7d4f }
.nt { font-size: 10pt; color: #444; margin: 0; line-height: 1.5 }
.ex .r { display: flex; gap: 4mm; align-items: baseline; padding: .3mm 0; border-bottom: .2mm dotted #ccc }
.ex .en { font-size: 12pt; flex: 0 0 auto } .ex .zh { font-size: 10pt; color: #555 }
table { border-collapse: collapse; font-size: 11pt } table.wide { width: 100% }
th { background: #2f7d4f; color: #fff; font-weight: 400; padding: .5mm 2mm; font-size: 10pt; font-family: "Microsoft JhengHei" }
td { border: .25mm solid #bbb; padding: .5mm 2mm; vertical-align: middle }
table.en td { font-size: 11pt }
u { text-decoration: none; color: #c0392b; font-weight: 700 }
.two { display: flex; gap: 5mm; align-items: flex-start } .two > div { flex: 1 } .two table { width: 100% }
.bugs { border: .5mm solid #c0392b; border-radius: 2.5mm; padding: 1.5mm 3mm; background: #fdf1f0 }
.bt { color: #c0392b; font-weight: 700; font-size: 10.5pt }
.b { display: grid; grid-template-columns: 1fr 1fr .9fr; gap: 2mm; font-size: 10.5pt; padding: .2mm 0; align-items: baseline }
.b .no { color: #888; text-decoration: line-through; font-family: "Andika", sans-serif } .b .ok { font-family: "Andika", sans-serif }
.b .why { font-size: 9pt; color: #666 }
.say { border: .4mm dashed #2e86c1; border-radius: 2.5mm; padding: 1.5mm 3mm; background: #eef6fc }
.say span { color: #2e86c1; font-weight: 700; font-size: 10.5pt } .say .en { font-size: 12pt }
.chk { border: .5mm solid #f39c12; border-radius: 2.5mm; padding: 1.5mm 3mm; background: #fff8ec; font-size: 11pt }
.chk .ct { font-weight: 700; color: #d68910 } .chk ol { margin: 1mm 0; padding-left: 6mm; line-height: 1.6 } .chk p { margin: 0; font-size: 9.5pt }
.steps { border-left: 1.2mm solid #2f7d4f; padding: 1mm 3mm; font-size: 12.5pt; line-height: 1.7; background: #f6f6f6 }
.steps .zh { font-size: 9.5pt; color: #555; font-family: "Microsoft JhengHei" }
.try { border: .4mm solid #999; border-radius: 2.5mm; padding: 1.5mm 3mm; margin-top: auto }
.tt { font-weight: 700; font-size: 10.5pt; color: #555 } .q { font-size: 11.5pt; line-height: 1.9; font-family: "Andika", "Microsoft JhengHei", sans-serif }
.q b { display: inline-block; width: 5mm; color: #2f7d4f }
.ansl { transform: rotate(180deg); font-size: 9pt; color: #888; text-align: center; font-family: "Andika", "Microsoft JhengHei", sans-serif }
.ansl span { border: .2mm solid #aaa; border-radius: 1mm; padding: 0 1mm }
.map { display: flex; gap: 4mm } .u { flex: 1; border-radius: 3mm; padding: 2mm 3mm; font-size: 11pt }
.u3 { background: #fff4e5; border: .5mm solid #e67e22 } .u4 { background: #e8f1fb; border: .5mm solid #2e86c1 }
.ut { font-weight: 700; font-size: 12.5pt; font-family: "Andika", sans-serif } .u ol { margin: 1mm 0; padding-left: 6mm; line-height: 1.8 }
.how { font-size: 11.5pt; line-height: 1.7; margin: 0; padding-left: 7mm }
"""


def main():
    os.makedirs(OUT, exist_ok=True)
    pages = ""
    for i, (t, s, body) in enumerate(PAGES):
        pages += f'''<div class="page"><div class="inner"><header><div><div class="t">{t}</div><div class="s">{s}</div></div>
          <div class="pn">六上英文期末複習　{i + 1} / {len(PAGES)}</div></header>{body}</div></div>'''
    doc = f'''<!doctype html><html><head><meta charset="utf-8">
      <link href="https://fonts.googleapis.com/css2?family=Andika&display=block" rel="stylesheet">
      <style>{CSS}</style></head><body>{pages}</body></html>'''
    out = os.path.join(OUT, "六上英文_Unit3-4_講解.pdf")
    open(os.path.join(OUT, "六上英文_Unit3-4_講解.html"), "w", encoding="utf-8").write(doc)
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        pg = b.new_page()
        pg.set_content(doc, wait_until="networkidle")
        pg.evaluate("document.fonts.ready")
        over = pg.evaluate("""[...document.querySelectorAll('.inner')].map((e, i) => e.scrollHeight > e.clientHeight + 1 ? (i + 1) + ':' + (e.scrollHeight - e.clientHeight) + 'px' : '').filter(Boolean)""")
        pg.pdf(path=out, format="A4", print_background=True, prefer_css_page_size=True)
        b.close()
    print(out, "OVERFLOW " + ",".join(over) if over else "fits")


main()

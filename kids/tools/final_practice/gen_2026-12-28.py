"""第 8 週（12/28–12/31，1/1 元旦放假只出 4 天）：模擬卷（一）拆成四天，每天 25 分，合計 100 分。
版型照他校考卷（明義、普仁）：Day 1 單字、作息片語、時間、發音；Day 2 作息表克漏字＋問答；
Day 3 Unit 3 選答、披薩步驟、Review 2、找錯；Day 4 重組、短文問答、寫問句、英翻中。
第 7 週六日卷還不穩的放進去：does / can 後面用原形、兩個人用 Do、build / break / end（Jonathan）、
build / solution / take a nap（Albert）、What would you like to eat? 漏 you（Albert）、First, slice the tomatoes.（Jonathan）。
訂正欄兩人連三週沒寫 → 拿掉，改成 Day 1 抄寫、Day 4 再只看中文考一次。
→ weeks/2026-12-28_<kid>.json"""
import json
W = r'D:\english\kids\tools\final_practice\weeks'
FOOT = "今天得分 ＿＿＿ ／ 25（加分題、複習不算）　錯的字圈起來。"


def recall(title, items, cols=3, **kw):
    return {"type": "recall", "title": title, "cols": cols, "items": [{"zh": z, "en": e} for z, e in items], **kw}


def sent(zh, en, note):
    return {"type": "lines", "title": "加分題：看中文寫整句", "review": True, "note": note, "items": [{"text": zh + "　{{" + en + "}}"}]}


SPELL = {
    "jonathan": [{"em": "🧱", "zh": "建立（好習慣）", "en": "build", "tip": "b + ui + ld（u 不發音）"},
                 {"em": "✂️", "zh": "改掉（壞習慣）", "en": "break", "tip": "br + ea + k"},
                 {"em": "🔚", "zh": "結尾、底（年底）", "en": "end", "tip": "e + n + d"}],
    "albert": [{"em": "🧱", "zh": "建立（好習慣）", "en": "build", "tip": "b + ui + ld（u 不發音）"},
               {"em": "💡", "zh": "解決方法", "en": "solution", "tip": "so + lu + tion"},
               {"em": "😴", "zh": "午睡", "en": "take a nap", "tip": "三個字"}],
}
DAY2 = {
    "jonathan": sent("首先，把番茄切片。（課本披薩第 1 步）", "First, slice the tomatoes.", "步驟詞後面加逗號，句尾加句點。"),
    "albert": sent("你想要吃什麼？（用 would like）", "What would you like to eat?", "寫完唸一次，看看有沒有漏掉「你」。"),
}
DAY3 = {
    "jonathan": sent("他可以十點睡覺。", "He can go to bed at ten.", "先想 can 後面的動詞要不要變。"),
    "albert": sent("他可以一週去游泳一次。", "He can go swimming once a week.", "先想 can 後面的動詞要不要變。"),
}
DAY4 = {
    "jonathan": [("建立（好習慣）", "build"), ("改掉（壞習慣）", "break"), ("年底（the ___ of the year）", "end"),
                 ("貓頭鷹", "owl"), ("習慣", "habit"), ("切片", "slice")],
    "albert": [("建立（好習慣）", "build"), ("解決方法", "solution"), ("午睡（三個字）", "take a nap"),
               ("因為", "because"), ("運動", "exercise"), ("習慣", "habit")],
}


def week(kid):
    days = [
        {"date": "2026-12-28", "label": "星期一", "footer": FOOT, "sections": [
            recall("食物單字（8 分）", [("餃子（很多個）", "dumplings"), ("三明治（很多個）", "sandwiches"), ("麵", "noodles"),
                                   ("牛排", "steak"), ("薯條", "French fries"), ("湯", "soup"), ("飯", "rice"), ("披薩", "pizza")]),
            recall("作息片語（6 分）", [("起床", "get up"), ("吃早餐", "have breakfast"), ("上學", "go to school"),
                                   ("回家", "go home"), ("寫功課（我的）", "do my homework"), ("上床睡覺", "go to bed")], cols=2),
            recall("時間寫英文字（6 分）", [("7:15", "seven fifteen"), ("8:40", "eight forty"), ("9:50", "nine fifty"),
                                      ("5:20", "five twenty"), ("11:30", "eleven thirty"), ("12:45", "twelve forty-five")], note="照課本：先寫幾點，再寫幾分。"),
            {"type": "circle", "title": "圈出母音發音一樣的字（5 分）", "cols": 2, "note": "先把前面的字唸出來，再唸括號裡的字。",
             "items": [{"text": "boy → ( coin / corn / cow )", "ans": "coin"}, {"text": "house → ( coach / clown / toy )", "ans": "clown"},
                       {"text": "soil → ( sail / joy / owl )", "ans": "joy"}, {"text": "shower → ( mouse / show / oil )", "ans": "mouse"},
                       {"text": "load → ( loud / town / coach )", "ans": "coach"}]},
            {"type": "spell", "title": "錯字複習", "review": True, "note": "看一次、蓋起來、寫兩次。星期四會再考一次。", "items": SPELL[kid]}]},
        {"date": "2026-12-29", "label": "星期二", "footer": FOOT, "sections": [
            {"type": "lines", "title": "看 Mark 的作息表填空（10 分）",
             "note": "表是 Mark 寫自己的；下面是別人在說 Mark，動詞和 my 都要變。",
             "head": "Mark：6:40 get up｜7:10 have breakfast｜7:30 go to school｜4:15 go home｜8:20 do my homework｜10:00 go to bed",
             "items": [{"text": "Mark {{gets up}} at 6:40."},
                       {"text": "He {{has breakfast}} at 7:10."},
                       {"text": "Then, he {{goes to school}} at 7:30."},
                       {"text": "After school, he {{goes home}} at 4:15."},
                       {"text": "In the evening, he {{does his homework}} at 8:20."}]},
            {"type": "lines", "title": "看上面的表回答（10 分）",
             "note": "What time 寫完整句，時間寫英文字；No 的話，下一行寫真正的時間。最後一題寫你自己的。第 3、4 題各 1 分，其他每句 2 分。",
             "items": [{"text": "What time does Mark go to bed?　{{He goes to bed at ten.}}"},
                       {"text": "What time does Mark have breakfast?　{{He has breakfast at seven ten.}}"},
                       {"text": "Does Mark get up at six forty?　{{Yes, he does.}}"},
                       {"text": "Does Mark go home at four fifty?　{{No, he doesn't.}}"},
                       {"text": "　　　{{He goes home at four fifteen.}}"},
                       {"text": "What time do you go to school?　{{I go to school at seven thirty.}}"}]},
            {"type": "circle", "title": "圈出正確的（5 分）", "cols": 2, "note": "先找 do、does、can，再看主角是一個人還是兩個人。",
             "items": [{"text": "( Do / Does ) Tom and Amy go home at four?", "ans": "Do"},
                       {"text": "( Do / Does ) your dad get up at six?", "ans": "Does"},
                       {"text": "What time does she ( eat / eats ) dinner?", "ans": "eat"},
                       {"text": "Lily can ( make / makes ) a pizza.", "ans": "make"},
                       {"text": "My sister and I ( play / plays ) basketball at four.", "ans": "play"}]},
            DAY2[kid]]},
        {"date": "2026-12-30", "label": "星期三", "footer": FOOT, "sections": [
            {"type": "circle", "title": "圈出正確的（6 分）", "cols": 1,
             "items": [{"text": "A: What would Amy like to eat?　B: ( She'd like some noodles. / Yes, please. )", "ans": "She'd like some noodles."},
                       {"text": "A: Would you like some rice?　B: ( No, I don't. / No, thank you. )", "ans": "No, thank you."},
                       {"text": "I'd like ( a / some ) French fries, please.", "ans": "some"},
                       {"text": "We'd like some ( dumpling / dumplings ).", "ans": "dumplings"},
                       {"text": "Look ( at / on ) the tomatoes. They're red now.", "ans": "at"},
                       {"text": "Do you play basketball ( at / on ) Saturdays?", "ans": "on"}]},
            {"type": "lines", "title": "Let's Make a Pizza!（課本 p.55–57，8 分）",
             "note": "照課本順序。第一格寫步驟詞（自己想）和逗號，第二格從框裡選動詞。",
             "box": ["add", "bake", "slice", "spread"],
             "items": [{"text": "1. {{First,}} {{slice}} the tomatoes."},
                       {"text": "2. {{Next,}} {{spread}} some tomato sauce on the dough."},
                       {"text": "3. {{Then,}} {{add}} cheese, tomato slices, and basil on top."},
                       {"text": "4. {{Lastly,}} {{bake}} the pizza in the oven."}]},
            {"type": "lines", "title": "Review 2 對話（課本 p.76–77，5 分）", "note": "照課本原句寫，括號裡告訴你要寫幾個字。",
             "items": [{"text": "I {{have to}} get up very early.（必須，2 個字）"},
                       {"text": "School {{starts}} at seven fifty.（開始，1 個字）"},
                       {"text": "Early to bed and early to {{rise}}.（早睡早起，1 個字）"},
                       {"text": "I {{usually}} have a sandwich and some milk.（通常，1 個字）"},
                       {"text": "It's six thirty now. {{Time for}} dinner.（該吃……了，2 個字）"}]},
            {"type": "lines", "title": "找錯（6 分）", "note": "每句有一個字寫錯了。在箭頭後面寫正確的字。",
             "items": [{"text": "What time does Ben goes home? → {{go}}"},
                       {"text": "My mom and dad has dinner at six. → {{have}}"},
                       {"text": "Amy can gets up at five. → {{get}}"},
                       {"text": "Does Amy have lunch at twelve? No, she don't. → {{doesn't}}"},
                       {"text": "What does she likes to eat? → {{like}}"},
                       {"text": "I'd like some sandwichs, please. → {{sandwiches}}"}]},
            DAY3[kid]]},
        {"date": "2026-12-31", "label": "星期四", "footer": FOOT, "sections": [
            {"type": "reorder", "title": "句子重組（6 分）", "note": "句首大寫，句尾標點要寫。第 2 題用 I 開頭。",
             "items": [{"chunks": ["go home", "What time", "your mom", "does", "?"], "ans": "What time does your mom go home?"},
                       {"chunks": ["my homework", "at eight", "do", "I", "."], "ans": "I do my homework at eight."},
                       {"chunks": ["and noodles,", "We'd like", "please.", "some dumplings"], "ans": "We'd like some dumplings and noodles, please."}]},
            {"type": "lines", "title": "Leo's Day：讀短文回答（9 分）", "note": "第 1 題簡答（1 分），其他寫完整句（各 2 分）；時間寫英文字。",
             "head": "Leo is an early bird. He gets up at 6:10 every day. On weekdays, he has some rice and soup for breakfast, and then he goes to school. On Saturdays, he doesn't go to school. He makes a pizza with his dad. They have lunch at 12:15. After dinner, he does his homework.",
             "items": [{"text": "Does Leo go to school on Saturdays?　{{No, he doesn't.}}"},
                       {"text": "What time does he get up?　{{He gets up at six ten.}}"},
                       {"text": "What does he have for breakfast on weekdays?　{{He has some rice and soup.}}"},
                       {"text": "What time do they have lunch on Saturdays?　{{They have lunch at twelve fifteen.}}"},
                       {"text": "What does he do after dinner?　{{He does his homework.}}"}]},
            {"type": "lines", "title": "看答句寫問句（4 分）",
             "items": [{"text": "A: {{Would you like some milk?}}（牛奶，用 Would you like）　B: Yes, please."},
                       {"text": "A: {{Do you go to bed at nine?}}（你九點睡覺嗎？）　B: No, I don't."}]},
            {"type": "lines", "title": "寫出這句真正的意思（6 分）",
             "items": [{"text": "I'm so hungry. I could eat a horse. → {{我好餓，餓到可以吃很多東西。}}"},
                       {"text": "No, thank you. My plate is full. → {{不用了，謝謝。我的盤子已經滿了。}}"},
                       {"text": "Sorry for waking you up. → {{抱歉把你吵醒了。}}"}]},
            recall("加分題：單字複習，只看中文", DAY4[kid], review=True)]},
    ]
    return {"week": "2026-12-28", "file": f"{kid}-2026-12-28_期末考練習_第8週_模擬卷", "title": "期末考練習・第 8 週",
            "focus": "模擬卷（一）：四天合計 100 分", "days": days}


for kid in ("jonathan", "albert"):
    open(W + f"\\2026-12-28_{kid}.json", "w", encoding="utf-8").write(json.dumps(week(kid), ensure_ascii=False, indent=1) + "\n")
print("ok")

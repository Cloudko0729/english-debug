"""第 4 週（11/30–12/4）練習卷：學校這週才開始教 Unit 4。
前兩天以 Unit 3 錯字（連接詞、No, thank you.、寫問句、複數字尾）為主，同時先打 -ty 數字和時間的底；
後三天帶進 Unit 4 作息片語（have breakfast / dinner 不用 eat）和 Sentence A。
共用題目＋每人自己的錯字複習欄 → weeks/2026-11-30_<kid>.json"""
import json
W = r'D:\english\kids\tools\final_practice\weeks'


def spell(title, items, note="先看一次拼法，再自己寫兩次。", review=False):
    s = {"type": "spell", "title": title, "note": note, "items": items}
    if review: s["review"] = True
    return s


def recall(title, items, cols=None, review=False, first=False, note=None):
    s = {"type": "recall", "title": title, "items": [dict(zh=z, en=e, **({"first": True} if first else {})) for z, e in items]}
    if cols: s["cols"] = cols
    if review: s["review"] = True
    if note: s["note"] = note
    return s


# ── 每人的錯字複習欄（第 3 週＋週末錯字紀錄）
REVIEW = {
    "jonathan": [
        spell("錯字複習：字母寫清楚", [
            {"em": "🍟", "zh": "薯條", "en": "French fries", "tip": "n 是一個拱門，r 只有半個"},
            {"em": "🍅", "zh": "抹、塗", "en": "spread", "tip": "s-p-r-e-a-d，p 後面有 r"},
            {"em": "🍜", "zh": "麵（複數）", "en": "noodles", "tip": "oo 是兩個封口的圓圈"}],
            note="上週寫錯的字。看一次、蓋起來、寫兩次。", review=True),
        {"type": "lines", "title": "錯字複習：Would 還是 What would？", "review": True,
         "note": "問「要不要某樣東西」：Would you like some …?　問「想吃什麼」：What would you like to eat?",
         "items": [{"em": "🍟 問要不要薯條", "text": "A: {{Would you like some French fries?}}"},
                   {"em": "❓ 問想吃什麼", "text": "A: {{What would you like to eat?}}"}]},
        recall("錯字複習（只看中文）", [("抹、塗", "spread"), ("薯條", "French fries"), ("麵（複數）", "noodles"), ("水餃（複數）", "dumplings")], cols=2, review=True),
        recall("錯字複習（看中文和第一個字母）", [("切片", "slice"), ("抹、塗", "spread"), ("麵（複數）", "noodles"), ("薯條", "French fries")],
               cols=2, first=True, review=True),
    ],
    "albert": [
        spell("錯字複習：很多個要加 s 或 es", [
            {"em": "🍅", "zh": "番茄（很多個）", "en": "tomatoes", "tip": "tomato + es"},
            {"em": "🥟", "zh": "水餃（複數）", "en": "dumplings", "tip": "dumpling + s"},
            {"em": "🥪", "zh": "三明治（複數）", "en": "sandwiches", "tip": "sandwich + es"}],
            note="上週寫錯的字。看一次、蓋起來、寫兩次。", review=True),
        {"type": "circle", "title": "錯字複習：a 還是 some？", "review": True, "note": "一整個、一個用 a；一兩片、很多個、不可數用 some。", "cols": 2,
         "items": [{"text": "一整個：I'd like ( a / some ) pizza.", "ans": "a"},
                   {"text": "一個：I'd like ( a / some ) sandwich.", "ans": "a"},
                   {"text": "一兩片：I'd like ( a / some ) pizza.", "ans": "some"},
                   {"text": "Would you like ( a / some ) noodles?", "ans": "some"}]},
        recall("錯字複習（只看中文）", [("番茄（很多個）", "tomatoes"), ("水餃（複數）", "dumplings"), ("披薩", "pizza"), ("麵團", "dough")], cols=2, review=True),
        recall("錯字複習（看中文和第一個字母）", [("頭痛", "headache"), ("起司", "cheese"), ("番茄（很多個）", "tomatoes"), ("三明治（複數）", "sandwiches")],
               cols=2, first=True, review=True),
    ],
}
QUIZ_REVIEW = {
    "jonathan": [("抹、塗", "spread"), ("薯條", "French fries"), ("麵（複數）", "noodles"), ("切片", "slice"), ("首先", "first"), ("最後", "lastly")],
    "albert": [("抹、塗", "spread"), ("起司", "cheese"), ("番茄（很多個）", "tomatoes"), ("水餃（複數）", "dumplings"), ("麵團", "dough"), ("切片", "slice")],
}


def week(kid):
    R = REVIEW[kid]
    days = [
        {"date": "2026-11-30", "label": "星期一", "sections": [
            spell("英文數字（Unit 4 說時間會用到）", [
                {"em": "", "zh": "20", "en": "twenty", "tip": "twen + ty"},
                {"em": "", "zh": "30", "en": "thirty", "tip": "thir + ty，是 ir"},
                {"em": "", "zh": "40", "en": "forty", "tip": "four 去掉 u，再加 ty"},
                {"em": "", "zh": "50", "en": "fifty", "tip": "fif + ty"}]),
            {"type": "lines", "title": "披薩步驟：連接詞和動詞分開寫", "note": "照課本順序。第一格寫連接詞，自己加逗號；第二格寫動詞。",
             "items": [{"text": "①首先 {{First,}}　②切片 {{slice}} the tomatoes."},
                       {"text": "①接著 {{Next,}}　②抹 {{spread}} some tomato sauce on the dough."},
                       {"text": "①然後 {{Then,}}　②加上 {{add}} cheese, tomato slices, and basil on top."},
                       {"text": "①最後 {{Lastly,}}　②烤 {{bake}} the pizza in the oven."}]},
            {"type": "lines", "title": "完整句和英翻中", "note": "No, thank you. 三個字都要寫；英翻中寫出「很餓」的意思。",
             "items": [{"em": "🥛 不要", "text": "A: Would you like some milk?　B: {{No, thank you.}}"},
                       {"text": "I'm so hungry. I could eat a horse. → {{我好餓（餓到可以吃下一匹馬）。}}"}]},
            R[0]]},
        {"date": "2026-12-01", "label": "星期二", "sections": [
            spell("英文數字（二）", [
                {"em": "", "zh": "12", "en": "twelve", "tip": "twel + ve"},
                {"em": "", "zh": "15", "en": "fifteen", "tip": "fif + teen"},
                {"em": "", "zh": "45", "en": "forty-five", "tip": "forty - five，中間有一條橫線"}]),
            {"type": "lines", "title": "時間用英文字寫（考試要拼出來）", "note": "先說幾點，再說幾分。整點加 o'clock。",
             "items": [{"text": "6:00 → {{six o'clock}}　　　6:30 → {{six thirty}}"},
                       {"text": "7:15 → {{seven fifteen}}　　　6:45 → {{six forty-five}}"},
                       {"text": "12:00 → {{twelve o'clock}}　　　4:50 → {{four fifty}}"}]},
            {"type": "lines", "title": "看回答，寫問句", "note": "問想吃什麼：What would you like to eat?（like 和 to 都不能漏）",
             "items": [{"text": "A: {{What would you like to eat?}}"}, {"text": "B: I'd like some dumplings, please."}]},
            R[1]]},
        {"date": "2026-12-02", "label": "星期三", "sections": [
            spell("Unit 4 作息片語（一）", [
                {"em": "⏰", "zh": "起床", "en": "get up", "tip": "get + up"},
                {"em": "🍳", "zh": "吃早餐", "en": "have breakfast", "tip": "課本用 have"},
                {"em": "🏫", "zh": "上學", "en": "go to school", "tip": "go to + school"},
                {"em": "🍱", "zh": "吃午餐", "en": "have lunch", "tip": "課本用 have"}],
                note="課本 p.64。課本吃三餐都寫 have。看一次、蓋起來、寫兩次。"),
            {"type": "lines", "title": "看時間寫句子", "note": "時間前面用 at，時間要寫英文字。",
             "items": [{"em": "⏰ 6:30", "text": "I {{get up}} at {{six thirty}}."},
                       {"em": "🍳 6:45", "text": "I {{have breakfast}} at {{six forty-five}}."},
                       {"em": "🏫 7:15", "text": "I {{go to school}} at {{seven fifteen}}."}]},
            {"type": "copy", "title": "抄寫句子（課本 Sentence A）", "items": ["What time do you get up? I get up at six thirty."]},
            R[2]]},
        {"date": "2026-12-03", "label": "星期四", "sections": [
            spell("Unit 4 作息片語（二）", [
                {"em": "🏠", "zh": "回家", "en": "go home", "tip": "go home 中間沒有 to"},
                {"em": "🍽️", "zh": "吃晚餐", "en": "have dinner", "tip": "課本用 have"},
                {"em": "📝", "zh": "寫功課", "en": "do my homework", "tip": "do + my + homework"},
                {"em": "🛏️", "zh": "上床睡覺", "en": "go to bed", "tip": "go to + bed，不用 on"}],
                note="課本 p.64。看一次、蓋起來、寫兩次。"),
            recall("昨天的片語（只看中文）", [("起床", "get up"), ("吃早餐", "have breakfast"), ("上學", "go to school"), ("吃午餐", "have lunch")], cols=2),
            {"type": "lines", "title": "回答問題（寫完整句）", "note": "用 I … at … 回答，時間寫英文字，句尾加句點。",
             "items": [{"em": "🍽️ 6:30", "text": "What time do you have dinner?　{{I have dinner at six thirty.}}"},
                       {"em": "🛏️ 9:30", "text": "What time do you go to bed?　{{I go to bed at nine thirty.}}"}]},
            R[3]]},
        {"date": "2026-12-04", "label": "星期五", "test": True, "footer": "對完答案，把錯的字寫在 D 欄。", "sections": [
            recall("本週小考：看中文寫英文", [("20", "twenty"), ("40", "forty"), ("50", "fifty"), ("起床", "get up"), ("吃早餐", "have breakfast"),
                                         ("上學", "go to school"), ("回家", "go home"), ("吃晚餐", "have dinner"), ("上床睡覺", "go to bed")], cols=3),
            {"type": "lines", "title": "時間和句子", "note": "時間寫英文字；問句要有問號，回答句尾要有句點。",
             "items": [{"text": "6:45 → {{six forty-five}}　　　7:15 → {{seven fifteen}}"},
                       {"em": "⏰ 6:30", "text": "What time do you get up?　{{I get up at six thirty.}}"},
                       {"em": "🍲 不要", "text": "A: Would you like some soup?　B: {{No, thank you.}}"},
                       {"em": "❓ 問想吃什麼", "text": "A: {{What would you like to eat?}}　B: I'd like some rice, please."}]},
            recall("錯字複習（只看中文）", QUIZ_REVIEW[kid], cols=3, review=True),
            {"type": "retry", "title": "對完答案：挑最多 3 個錯字，各蓋住重寫一次", "note": "先照解答一個字母一個字母對好，再寫。", "rows": 3}]},
    ]
    return {"week": "2026-11-30", "file": f"{kid}-2026-11-30_期末考練習_第4週", "title": "期末考練習・第 4 週",
            "focus": "Unit 3 錯字；Unit 4 數字、時間、作息片語", "days": days}


for kid in ("jonathan", "albert"):
    open(W + f"\\2026-11-30_{kid}.json", "w", encoding="utf-8").write(json.dumps(week(kid), ensure_ascii=False, indent=1) + "\n")
print("ok")

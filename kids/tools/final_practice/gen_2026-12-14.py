"""第 6 週（12/14–12/18）練習卷：週計畫是 Unit 3 總複習＋累積錯字。
第 5 週兩人自己寫句子時第三人稱還是寫原形，而第三人稱四份他校考卷都考、配分最重，
所以每天留一小欄「每天一句：他、她」（自己寫整句或簡答＋詳答），Unit 4 不中斷。
Day 1 點餐＋a / some；Day 2 披薩步驟＋oi / oy；Day 3 第三人稱寫句子＋找錯＋重組；
Day 4 Review 2＋看答句寫問句＋ou / ow；Day 5 小考。配合「六上英文_Unit3-4_講解.pdf」頁碼。
共用題目＋每人自己的錯字複習欄 → weeks/2026-12-14_<kid>.json"""
import json
W = r'D:\english\kids\tools\final_practice\weeks'


def recall(title, items, cols=None, review=False, first=False, note=None):
    s = {"type": "recall", "title": title, "items": [dict(zh=z, en=e, **({"first": True} if first else {})) for z, e in items]}
    if cols: s["cols"] = cols
    if review: s["review"] = True
    if note: s["note"] = note
    return s


# ── 每人的錯字複習欄（第 5 週平日卷錯字紀錄）
REVIEW = {
    "jonathan": [
        recall("錯字複習（只看中文）", [("房子", "house"), ("回家", "go home"), ("小丑", "clown"), ("功課", "homework")], cols=2, review=True,
               note="「房子」是一個字；「回家」兩個字，中間沒有 to。"),
        recall("錯字複習（只看中文）", [("接著（課本）", "Next"), ("最後（課本）", "Lastly"), ("運動", "exercise"), ("習慣", "habit")], cols=2, review=True),
        recall("錯字複習（看中文和第一個字母）", [("老鼠", "mouse"), ("大叫", "shout"), ("貓頭鷹", "owl"), ("淋浴", "shower")], cols=2, first=True, review=True),
        {"type": "lines", "title": "錯字複習：簡答和英翻中", "review": True, "note": "簡答要有 he 或 she；第 2 題寫這句真正的意思。",
         "items": [{"em": "🛏️ Kevin 9:30", "text": "Does Kevin go to bed at nine?　{{No, he doesn't.}}"},
                   {"text": "I'm so hungry. I could eat a horse. → {{我好餓。}}"}]},
    ],
    "albert": [
        recall("錯字複習（只看中文）", [("三明治（複數）", "sandwiches"), ("番茄（很多個）", "tomatoes"), ("抹、塗", "spread"), ("上床睡覺", "go to bed")],
               cols=2, review=True),
        recall("錯字複習（只看中文）", [("習慣", "habit"), ("運動", "exercise"), ("目標", "goal"), ("因為", "because")], cols=2, review=True),
        recall("錯字複習（只看中文）", [("貓頭鷹", "owl"), ("小丑", "clown"), ("大叫", "shout"), ("淋浴", "shower")], cols=2, review=True),
        recall("錯字複習（看中文和第一個字母）", [("三明治（複數）", "sandwiches"), ("抹、塗", "spread"), ("習慣", "habit"), ("運動", "exercise")],
               cols=2, first=True, review=True),
    ],
}
QUIZ_REVIEW = {
    "jonathan": [("最後（課本）", "Lastly"), ("回家", "go home"), ("小丑", "clown"), ("功課", "homework"), ("接著（課本）", "Next"), ("運動", "exercise")],
    "albert": [("三明治（複數）", "sandwiches"), ("番茄（很多個）", "tomatoes"), ("抹、塗", "spread"), ("上床睡覺", "go to bed"), ("目標", "goal"), ("貓頭鷹", "owl")],
}


def daily(em, text, note):
    return {"type": "lines", "title": "每天一句：他、她（講解 p.6–7）", "note": note, "items": [{"em": em, "text": text}]}


def week(kid):
    R = REVIEW[kid]
    days = [
        {"date": "2026-12-14", "label": "星期一", "sections": [
            recall("Unit 3 食物（只看中文）", [("薯條", "French fries"), ("麵", "noodles"), ("牛排", "steak"),
                                         ("湯", "soup"), ("飯", "rice"), ("水餃（很多個）", "dumplings")], cols=3,
                   note="不會的先空著，寫完對講解 p.3。"),
            {"type": "circle", "title": "a 還是 some？單數還是複數？（講解 p.3）", "cols": 2,
             "note": "a ＋ 一個；some ＋ 好幾個（加 s / es）或不能數的（rice、soup）。",
             "items": [{"text": "I'd like ( a / some ) rice, please.", "ans": "some"},
                       {"text": "I'd like ( a / some ) sandwich, please.", "ans": "a"},
                       {"text": "We'd like some ( dumpling / dumplings ).", "ans": "dumplings"},
                       {"text": "Look at the ( tomatos / tomatoes ).", "ans": "tomatoes"}]},
            {"type": "lines", "title": "點餐對話（講解 p.2）", "note": "問「想吃什麼」記得 to eat；拒絕要寫完整，三個字。",
             "items": [{"text": "A: {{What would you like to eat?}}　B: I'd like some noodles, please."},
                       {"em": "🍟 不要", "text": "A: Would you like some French fries?　B: {{No, thank you.}} My plate is full."},
                       {"em": "🍕", "text": "A: What would you like to eat?　B: {{I'd like some pizza, please.}}"}]},
            daily("🍳 吃早餐 Amy 7:10", "{{Amy has breakfast at seven ten.}}", "整句自己寫：主角是 Amy，動詞要變；時間寫英文字。"),
            R[0]]},
        {"date": "2026-12-15", "label": "星期二", "sections": [
            {"type": "lines", "title": "披薩步驟（課本 p.56，講解 p.4）",
             "note": "第一格照順序寫步驟詞（首先 → 接著 → 然後 → 最後）加逗號，第二格寫動詞（括號是中文）。",
             "items": [{"text": "{{First,}} {{slice}} the tomatoes.（切片）"},
                       {"text": "{{Next,}} {{spread}} some tomato sauce on the dough.（抹）"},
                       {"text": "{{Then,}} {{add}} cheese, tomato slices, and basil on top.（加）"},
                       {"text": "{{Lastly,}} {{bake}} the pizza in the oven.（烤）"}]},
            {"type": "vowel", "title": "填 oi 或 oy（課本 p.58）", "opts": ["oi", "oy"],
             "items": [{"em": "🪙", "zh": "硬幣", "pre": "c", "ans": "oi", "post": "n"},
                       {"em": "👦", "zh": "男孩", "pre": "b", "ans": "oy", "post": ""},
                       {"em": "🌱", "zh": "土壤", "pre": "s", "ans": "oi", "post": "l"},
                       {"em": "🧸", "zh": "玩具", "pre": "t", "ans": "oy", "post": ""},
                       {"em": "🔊", "zh": "噪音", "pre": "n", "ans": "oi", "post": "se"},
                       {"em": "😄", "zh": "快樂", "pre": "j", "ans": "oy", "post": ""}]},
            {"type": "circle", "title": "圈出正確的字（易混字）", "cols": 2,
             "items": [{"text": "硬幣：( coin / corn )", "ans": "coin"}, {"text": "土壤：( sail / soil )", "ans": "soil"},
                       {"text": "男孩：( bay / boy )", "ans": "boy"}, {"text": "指：( paint / point )", "ans": "point"}]},
            {"type": "lines", "title": "每天一句：他、她（講解 p.7）", "note": "簡答要有 he 或 she；No 的話，下一行寫真正的時間。",
             "items": [{"em": "🏫 7:20", "text": "Does Ben go to school at seven?　{{No, he doesn't.}}"},
                       {"text": "　　　He {{goes to school}} at {{seven twenty}}."},
                       {"em": "🛏️ 9:00", "text": "Does Amy go to bed at nine?　{{Yes, she does.}}"}]},
            R[1]]},
        {"date": "2026-12-16", "label": "星期三", "sections": [
            {"type": "lines", "title": "看時間寫句子（整句自己寫，講解 p.6）", "note": "主角是一個人，動詞要變；時間寫英文字；句尾加句點。",
             "items": [{"em": "🛏️ 睡覺 Mom 10:30", "text": "{{Mom goes to bed at ten thirty.}}"},
                       {"em": "📝 功課 Ben 7:40", "text": "{{Ben does his homework at seven forty.}}"},
                       {"em": "🏠 回家 Amy 4:15", "text": "{{Amy goes home at four fifteen.}}"}]},
            {"type": "lines", "title": "找錯（考卷題型）", "note": "每句的動詞（或 don't）寫錯了。把錯的字圈起來，在箭頭後面寫正確的字。",
             "items": [{"text": "My sister have lunch at twelve. → {{has}}"},
                       {"text": "Does Tom gets up at six? → {{get}}"},
                       {"text": "Ben and Kevin goes to school at seven. → {{go}}"},
                       {"text": "No, she don't. → {{doesn't}}"}]},
            {"type": "reorder", "title": "把句子排好（講解 p.7 順序表）", "note": "句首大寫，問號、句點都要寫。第 2 題用 My mom 開頭。",
             "items": [{"chunks": ["go home", "What time", "does", "your dad", "?"], "ans": "What time does your dad go home?"},
                       {"chunks": ["has", "My mom", "at six thirty", "dinner", "."], "ans": "My mom has dinner at six thirty."}]},
            R[2]]},
        {"date": "2026-12-17", "label": "星期四", "sections": [
            {"type": "lines", "title": "Review 2 對話（課本 p.76–77，講解 p.8）", "note": "照課本原句填，括號是中文意思。",
             "items": [{"text": "School {{starts}} at seven fifty.（開始）"},
                       {"text": "I {{have to}} get up very early.（必須）"},
                       {"text": "I {{usually}} have a sandwich and some milk.（通常）"},
                       {"text": "Early to bed and early to {{rise}}.（早睡早起）"}]},
            {"type": "lines", "title": "看答句寫問句（講解 p.7 四步）", "note": "第 1 題問幾點，用 What time does 開頭；第 2 題問想吃什麼。",
             "items": [{"text": "A: {{What time does she go to bed?}}"}, {"text": "B: She goes to bed at nine thirty."},
                       {"text": "A: {{What would you like to eat?}}"}, {"text": "B: I'd like some dumplings, please."}]},
            {"type": "vowel", "title": "填 ou 或 ow（課本 p.72）", "opts": ["ou", "ow"],
             "items": [{"em": "🏠", "zh": "房子", "pre": "h", "ans": "ou", "post": "se"},
                       {"em": "🦉", "zh": "貓頭鷹", "pre": "", "ans": "ow", "post": "l"},
                       {"em": "📢", "zh": "大叫", "pre": "sh", "ans": "ou", "post": "t"},
                       {"em": "🤡", "zh": "小丑", "pre": "cl", "ans": "ow", "post": "n"},
                       {"em": "🐭", "zh": "老鼠", "pre": "m", "ans": "ou", "post": "se"},
                       {"em": "🚿", "zh": "淋浴", "pre": "sh", "ans": "ow", "post": "er"}]},
            R[3]]},
        {"date": "2026-12-18", "label": "星期五", "test": True, "footer": "對完答案，把錯的字寫在 E 欄。", "sections": [
            recall("本週小考：看中文寫英文", [("起司", "cheese"), ("麵團", "dough"), ("硬幣", "coin"),
                                         ("玩具", "toy"), ("習慣", "habit"), ("房子", "house")], cols=3),
            {"type": "lines", "title": "Amy 的一天（考卷題型）", "note": "主角是 Amy，動詞要變；回答寫完整句，時間寫英文字。",
             "items": [{"text": "Amy {{gets}} up at 6:40. She {{has}} breakfast at 7:00. She {{goes}} to school at 7:20."},
                       {"text": "She {{does}} her homework at 7:30. She goes to bed at 9:30."},
                       {"text": "What time does Amy go to school?　{{She goes to school at seven twenty.}}"},
                       {"text": "Does Amy go to bed at ten?　{{No, she doesn't.}}"}]},
            {"type": "circle", "title": "圈出正確的", "cols": 2,
             "items": [{"text": "I'd like ( a / some ) noodles.", "ans": "some"},
                       {"text": "Would you like some ( dumpling / dumplings )?", "ans": "dumplings"}]},
            recall("錯字複習（只看中文）", QUIZ_REVIEW[kid], cols=3, review=True),
            {"type": "retry", "title": "對完答案：挑最多 2 個錯字，各蓋住重寫一次", "note": "先照解答一個字母一個字母對好，再寫。", "rows": 2}]},
    ]
    return {"week": "2026-12-14", "file": f"{kid}-2026-12-14_期末考練習_第6週", "title": "期末考練習・第 6 週",
            "focus": "Unit 3 總複習（點餐、a / some、披薩步驟、oi / oy）＋每天一句第三人稱", "days": days}


for kid in ("jonathan", "albert"):
    open(W + f"\\2026-12-14_{kid}.json", "w", encoding="utf-8").write(json.dumps(week(kid), ensure_ascii=False, indent=1) + "\n")
print("ok")

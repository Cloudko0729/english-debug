"""第 5 週（12/7–12/11）練習卷：學校在教 Unit 4。
四份他校考卷都把第三人稱當大題（範圍清單.md「給 W5–W9 出題的調整」），所以這週主線是
gets / has / goes / does、Does he …? Yes, he does. / No, he doesn't.、his / her / their homework；
另外帶進考卷新題型：句子重組、找錯、簡答 vs 詳答；課本 Reading（Building Good Habits）、Phonics ou / ow、Review 2。
共用題目＋每人自己的錯字複習欄 → weeks/2026-12-07_<kid>.json"""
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


# ── 每人的錯字複習欄（第 4 週平日＋週日錯字紀錄；週日兩人全對，所以這週改成只看中文回想）
REVIEW = {
    "jonathan": [
        recall("錯字複習（只看中文）", [("接著", "Next"), ("最後（課本披薩步驟）", "Lastly"), ("早餐", "breakfast"), ("20", "twenty")], cols=2, review=True),
        {"type": "lines", "title": "錯字複習：連接詞後面的逗號", "review": True,
         "note": "披薩步驟的 First, Next, Lastly 後面照課本加逗號。第 3 題寫這句真正的意思。",
         "items": [{"text": "首先 {{First,}} slice the tomatoes.　　最後 {{Lastly,}} bake the pizza."},
                   {"text": "接著 {{Next,}} spread some tomato sauce on the dough."},
                   {"text": "I'm so hungry. I could eat a horse. → {{我好餓。}}"}]},
        recall("錯字複習（只看中文）", [("寫功課", "do my homework"), ("薯條", "French fries"), ("上學", "go to school"), ("吃早餐", "have breakfast")],
               cols=2, review=True),
        recall("錯字複習（看中文和第一個字母）", [("40", "forty"), ("50", "fifty"), ("回家", "go home"), ("最後（課本披薩步驟）", "Lastly")], cols=2, first=True, review=True),
    ],
    "albert": [
        recall("錯字複習（只看中文）", [("披薩", "pizza"), ("麵團", "dough"), ("三明治（複數）", "sandwiches"), ("水餃（複數）", "dumplings")],
               cols=2, review=True),
        recall("錯字複習（只看中文）", [("切片", "slice"), ("抹、塗", "spread"), ("頭痛", "headache"), ("上床睡覺", "go to bed")], cols=2, review=True),
        {"type": "lines", "title": "錯字複習：問句和回答", "review": True,
         "note": "問想吃什麼：What would you like to eat?（like 和 to 都不能漏）；不要：No, thank you.",
         "items": [{"text": "A: {{What would you like to eat?}}　B: I'd like some noodles."},
                   {"em": "🥛 不要", "text": "A: Would you like some milk?　B: {{No, thank you.}}"}]},
        recall("錯字複習（看中文和第一個字母）", [("番茄（很多個）", "tomatoes"), ("起司", "cheese"), ("吃晚餐", "have dinner"), ("40", "forty")],
               cols=2, first=True, review=True),
    ],
}
QUIZ_REVIEW = {
    "jonathan": [("接著", "Next"), ("最後（課本）", "Lastly"), ("早餐", "breakfast"), ("20", "twenty"), ("寫功課", "do my homework"), ("薯條", "French fries")],
    "albert": [("披薩", "pizza"), ("麵團", "dough"), ("三明治（複數）", "sandwiches"), ("切片", "slice"), ("抹、塗", "spread"), ("頭痛", "headache")],
}


def week(kid):
    R = REVIEW[kid]
    days = [
        {"date": "2026-12-07", "label": "星期一", "sections": [
            spell("他、她做什麼：動詞要變（課本 p.68）", [
                {"em": "⏰", "zh": "起床（他）", "en": "gets up", "tip": "get + s"},
                {"em": "🍳", "zh": "吃早餐（他）", "en": "has breakfast", "tip": "have 變 has，不是 haves"},
                {"em": "🏫", "zh": "去（他）", "en": "goes", "tip": "go + es"},
                {"em": "📝", "zh": "做（他）", "en": "does", "tip": "do + es"}],
                note="主角是 he、she、Tom、Mom 這種「一個別人」時，動詞要變。看一次、蓋起來、寫兩次。"),
            {"type": "circle", "title": "圈出正確的（課本 p.68）", "note": "I、you、we、they、兩個人以上用原來的字；he、she、一個人的名字要變。", "cols": 2,
             "items": [{"text": "I ( get / gets ) up at six.", "ans": "get"},
                       {"text": "Haru ( have / has ) breakfast at seven.", "ans": "has"},
                       {"text": "Haru ( do / does ) her homework.", "ans": "does"},
                       {"text": "Haru and I ( has / have ) a video call.", "ans": "have"},
                       {"text": "I ( goes / go ) to bed at nine.", "ans": "go"},
                       {"text": "Mom ( get / gets ) up at six fifteen.", "ans": "gets"}]},
            {"type": "lines", "title": "看時間寫句子（主角是別人）", "note": "照課本的片語，動詞要變；時間寫英文字。",
             "items": [{"em": "⏰ Tom 6:30", "text": "Tom {{gets up}} at {{six thirty}}."},
                       {"em": "🍳 Amy 7:15", "text": "Amy {{has breakfast}} at {{seven fifteen}}."},
                       {"em": "🏠 Ben 4:20", "text": "Ben {{goes home}} at {{four twenty}}."}]},
            R[0]]},
        {"date": "2026-12-08", "label": "星期二", "sections": [
            {"type": "lines", "title": "Does 問句：簡答和詳答", "note": "簡答：Yes, he / she does. 或 No, he / she doesn't.；No 的話，後面再寫一句真正的時間（詳答）。",
             "items": [{"em": "🍳 6:30", "text": "Does Josh have breakfast at seven?　{{No, he doesn't.}}"},
                       {"text": "　　　He {{has breakfast}} at {{six thirty}}."},
                       {"em": "🛏️ 9:00", "text": "Does Amy go to bed at nine?　{{Yes, she does.}}"},
                       {"em": "🏫 7:20", "text": "Does Ben go to school at seven?　{{No, he doesn't.}}"},
                       {"text": "　　　He {{goes to school}} at {{seven twenty}}."}]},
            {"type": "circle", "title": "圈出正確的", "note": "每個人都在做自己的功課。his 他的、her 她的、their 他們的；主詞是 he、she 或一個人的名字用 does。", "cols": 2,
             "items": [{"text": "Rose does ( his / her ) homework.", "ans": "her"},
                       {"text": "Tom does ( his / her ) homework.", "ans": "his"},
                       {"text": "Mary and Pete do ( their / her ) homework.", "ans": "their"},
                       {"text": "What time ( do / does ) your dad go home?", "ans": "does"}]},
            {"type": "reorder", "title": "把句子排好，寫在格子裡（考卷題型）", "note": "句首大寫，問號、句點都要寫。第 2 題用 I 開頭。",
             "items": [{"chunks": ["breakfast", "What time", "have", "she", "does", "?"], "ans": "What time does she have breakfast?"},
                       {"chunks": ["at five", "do", "I", "my homework", "."], "ans": "I do my homework at five."}]},
            R[1]]},
        {"date": "2026-12-09", "label": "星期三", "sections": [
            spell("課本 Reading：Building Good Habits（p.69–71）", [
                {"em": "🔁", "zh": "習慣", "en": "habit", "tip": "h + a + bit"},
                {"em": "🎯", "zh": "目標", "en": "goal", "tip": "g + oa + l"},
                {"em": "🏃", "zh": "運動", "en": "exercise", "tip": "ex + er + cise"},
                {"em": "❓", "zh": "因為", "en": "because", "tip": "be + cause"}]),
            {"type": "lines", "title": "問題和解決方法（課本 p.71）", "note": "照課本的計畫填片語。",
             "items": [{"text": "Kevin doesn't have enough sleep. → He can {{go to bed}} at 10:30."},
                       {"text": "Sometimes, Kevin doesn't have breakfast. → He can go to bed early and {{get up}} early."},
                       {"text": "Kevin doesn't exercise. → He can {{go swimming}} once a week."}]},
            {"type": "lines", "title": "找錯（考卷題型）", "note": "每句都有一個字錯了。把錯的字圈起來，在箭頭後面寫正確的字。",
             "items": [{"text": "Amy get up at seven. → {{gets}}"},
                       {"text": "He go to school at seven thirty. → {{goes}}"},
                       {"text": "What does she likes to eat? → {{like}}"},
                       {"text": "Does Kevin has lunch at twelve? → {{have}}"}]},
            R[2]]},
        {"date": "2026-12-10", "label": "星期四", "sections": [
            {"type": "vowel", "title": "填 ou 或 ow（課本 Phonics p.72）", "opts": ["ou", "ow"],
             "items": [{"em": "🏠", "zh": "房子", "pre": "h", "ans": "ou", "post": "se"},
                       {"em": "🐭", "zh": "老鼠", "pre": "m", "ans": "ou", "post": "se"},
                       {"em": "📢", "zh": "大叫", "pre": "sh", "ans": "ou", "post": "t"},
                       {"em": "🤡", "zh": "小丑", "pre": "cl", "ans": "ow", "post": "n"},
                       {"em": "🦉", "zh": "貓頭鷹", "pre": "", "ans": "ow", "post": "l"},
                       {"em": "🚿", "zh": "淋浴", "pre": "sh", "ans": "ow", "post": "er"}]},
            {"type": "circle", "title": "圈出正確的字（易混字）", "cols": 2,
             "items": [{"text": "沙發：( couch / coach )", "ans": "couch"},
                       {"text": "貓頭鷹：( owl / oil )", "ans": "owl"},
                       {"text": "城鎮：( tone / town )", "ans": "town"},
                       {"text": "大聲的：( load / loud )", "ans": "loud"}]},
            {"type": "lines", "title": "Review 2 和看答句寫問句", "note": "照課本原句填。第 3 題問「幾點」，用 What time does 開頭。",
             "items": [{"text": "School {{starts}} at seven fifty.（學校七點五十分開始上課）"},
                       {"text": "We {{take a nap}} at twelve forty.（我們十二點四十分午睡）"},
                       {"text": "A: {{What time does he do his homework?}}"},
                       {"text": "B: He does his homework at eight fifty."}]},
            R[3]]},
        {"date": "2026-12-11", "label": "星期五", "test": True, "footer": "對完答案，把錯的字寫在 E 欄。", "sections": [
            recall("本週小考：看中文寫英文", [("習慣", "habit"), ("運動", "exercise"), ("目標", "goal"),
                                         ("房子", "house"), ("貓頭鷹", "owl"), ("小丑", "clown")], cols=3),
            {"type": "lines", "title": "Kevin 的一天（考卷題型）", "note": "主角是 Kevin，動詞要變；回答寫完整句，時間寫英文字。",
             "items": [{"text": "Kevin {{gets}} up at 6:30. He {{has}} breakfast at 7:00. He {{goes}} to school at 7:30."},
                       {"text": "He {{does}} his homework at 8:00. He goes to bed at 9:30."},
                       {"text": "What time does Kevin go to school?　{{He goes to school at seven thirty.}}"},
                       {"text": "Does Kevin get up at seven?　{{No, he doesn't.}}"}]},
            {"type": "reorder", "title": "把句子排好", "note": "句首大寫，問號要寫。",
             "items": [{"chunks": ["at nine", "he", "Does", "go to bed", "?"], "ans": "Does he go to bed at nine?"}]},
            recall("錯字複習（只看中文）", QUIZ_REVIEW[kid], cols=3, review=True),
            {"type": "retry", "title": "對完答案：挑最多 2 個錯字，各蓋住重寫一次", "note": "先照解答一個字母一個字母對好，再寫。", "rows": 2}]},
    ]
    return {"week": "2026-12-07", "file": f"{kid}-2026-12-07_期末考練習_第5週", "title": "期末考練習・第 5 週",
            "focus": "Unit 4 第三人稱、Does 問句、句子重組、找錯、ou / ow", "days": days}


for kid in ("jonathan", "albert"):
    open(W + f"\\2026-12-07_{kid}.json", "w", encoding="utf-8").write(json.dumps(week(kid), ensure_ascii=False, indent=1) + "\n")
print("ok")

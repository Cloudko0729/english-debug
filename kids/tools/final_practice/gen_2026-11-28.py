"""第 3 週週末複習（11/28–29）：兩頁約 20 分鐘，針對第 3 週錯字紀錄。
學校還沒教 Unit 4，所以只複習 Unit 3：披薩步驟連接詞（連續三週錯）、寫問句、a / some、I could eat a horse 英翻中、
完整句（No, thank you. 不加 please）＋每人自己的錯字 → weeks/2026-11-28_<kid>.json"""
import json
W = r'D:\english\kids\tools\final_practice\weeks'


def recall(title, items, cols=None, review=False, first=False, note=None):
    s = {"type": "recall", "title": title, "items": [dict(zh=z, en=e, **({"first": True} if first else {})) for z, e in items]}
    if cols: s["cols"] = cols
    if review: s["review"] = True
    if note: s["note"] = note
    return s


SPELL = {
    "jonathan": {"type": "spell", "title": "錯字複習：字母寫清楚", "review": True,
                 "note": "拼法都對，但字母要寫清楚：k 不要像 R，oo 不要像 ee。看一次、蓋起來、寫兩次。",
                 "items": [{"em": "🥩", "zh": "牛排", "en": "steak", "tip": "最後是 k"},
                           {"em": "🍜", "zh": "麵（複數）", "en": "noodles", "tip": "兩個圓圓的 o"},
                           {"em": "🥟", "zh": "水餃（複數）", "en": "dumplings", "tip": "很多個要加 s"}]},
    "albert": {"type": "spell", "title": "錯字複習", "review": True,
               "note": "這週需要複習的字。看一次、蓋起來、寫兩次。",
               "items": [{"em": "🧀", "zh": "起司", "en": "cheese", "tip": "ch + ee + se，是 h 不是 l"},
                         {"em": "🤕", "zh": "頭痛", "en": "headache", "tip": "head（頭）+ ache（痛）"},
                         {"em": "", "zh": "麵團", "en": "dough", "tip": "d-o-u-g-h，gh 在最後"}]},
}
RV = {
    "jonathan": [("我做好了。I'm ___.", "done"), ("水餃（複數）", "dumplings"), ("牛排", "steak"), ("麵（複數）", "noodles")],
    "albert": [("起司", "cheese"), ("頭痛", "headache"), ("番茄（很多個）", "tomatoes"), ("新鮮的", "fresh"),
               ("麵團", "dough"), ("水餃（複數）", "dumplings")],
}


def weekend(kid):
    days = [
        {"date": "2026-11-28", "label": "星期六", "tag": "複習 1", "sections": [
            {"type": "spell", "title": "披薩步驟的四個開頭字", "note": "這三週每次都卡在這裡。看一次、蓋起來、寫兩次。後面都要加逗號。",
             "items": [{"em": "1️⃣", "zh": "首先", "en": "First,", "tip": "F 大寫"},
                       {"em": "2️⃣", "zh": "接著", "en": "Next,", "tip": "N 大寫"},
                       {"em": "3️⃣", "zh": "然後", "en": "Then,", "tip": "Th + en"},
                       {"em": "4️⃣", "zh": "最後", "en": "Lastly,", "tip": "last + ly"}]},
            {"type": "lines", "title": "做披薩的步驟（只看中文填）", "note": "照課本四個步驟，每句開頭寫連接詞，逗號後面馬上接動詞。",
             "items": [{"em": "首先・切片", "text": "{{First}}, {{slice}} the tomatoes."},
                       {"em": "接著・抹", "text": "{{Next}}, {{spread}} some tomato sauce on the dough."},
                       {"em": "然後・加上", "text": "{{Then}}, {{add}} cheese, tomato slices, and basil on top."},
                       {"em": "最後・烤", "text": "{{Lastly}}, {{bake}} the pizza in the oven."}]},
            {"type": "lines", "title": "這句是什麼意思？（考試有英翻中）", "note": "寫這句真正的意思，不要一個字一個字翻。",
             "items": [{"text": "I could eat a horse. → {{我好餓。（我餓到可以吃下一匹馬）}}"},
                       {"text": "I'm done.（做好菜時說）→ {{我做好了。}}"}]},
            SPELL[kid]]},
        {"date": "2026-11-29", "label": "星期日", "tag": "複習 2", "test": True, "sections": [
            {"type": "circle", "title": "圈出正確的", "note": "一整個、一個用 a；一兩片、不可數用 some。", "cols": 1,
             "items": [{"text": "一整個：I'd like ( a / some ) pizza.", "ans": "a"},
                       {"text": "一個：Would you like ( a / some ) sandwich?", "ans": "a"},
                       {"text": "I'd like some ( milk / milks ).", "ans": "milk"}]},
            {"type": "lines", "title": "看回答，寫問句", "note": "第 1 題用 What would 開頭，問對方想吃什麼；第 2 題用 Would you like some 開頭。問句句尾要有問號。",
             "items": [{"text": "A: {{What would you like to eat?}}"}, {"text": "B: I'd like some rice, please."},
                       {"em": "🍟 問要不要薯條", "text": "A: {{Would you like some French fries?}}"}, {"text": "B: Yes, please."}]},
            {"type": "lines", "title": "寫完整的回答", "note": "照題目回答，句尾加句點，不用自己加 please。",
             "items": [{"em": "🥛 不要", "text": "A: Would you like some milk?　B: {{No, thank you.}}"},
                       {"em": "🍜", "text": "A: What would Amy like to eat?　B: {{She'd like some noodles.}}"}]},
            recall("錯字複習（看中文和第一個字母）", RV[kid], cols=2, review=True, first=True),
            {"type": "retry", "title": "對完答案：最多挑 3 個錯字，各蓋住重寫一次", "note": "先照解答一個字母一個字母對好，再寫。", "rows": 3}]},
    ]
    return {"week": "2026-11-28", "file": f"{kid}-2026-11-28_期末考練習_第3週_週末複習", "title": "期末考・第 3 週週末複習",
            "focus": "披薩步驟連接詞、寫問句、a / some、完整句", "days": days}


for kid in ("jonathan", "albert"):
    open(W + f"\\2026-11-28_{kid}.json", "w", encoding="utf-8").write(json.dumps(weekend(kid), ensure_ascii=False, indent=1) + "\n")
print("ok")

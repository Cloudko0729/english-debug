"""第 6 週六日複習（週六、週日各一頁，一天約 15 分鐘）：針對第 6 週平日卷錯字。
兩人共同：Review 2 對話原句（starts / have to / usually / rise）寫不出或寫成 get up；
does / can 後面動詞要用原來的字（Albert：What time does she gets up?、Kevin can goes to bed）；
簡答 No 要配 doesn't（Albert：No, she does.）；自己寫整句漏句點、Ben does his homework 寫不出。
Jonathan：I could eat a horse 連四週直翻；clown / shout / slice、First / Then 拼字、步驟詞漏逗號。
Albert：What would you like to eat? 漏 would；tomatoes、because、exercise、house 回想不穩。
→ weeks/2026-12-19_<kid>.json"""
import json
W = r'D:\english\kids\tools\final_practice\weeks'

SPELL = {
    "jonathan": {"type": "spell", "title": "錯字複習", "review": True, "note": "這週寫錯的字。看一次、蓋起來、寫兩次。",
                 "items": [{"em": "🤡", "zh": "小丑", "en": "clown", "tip": "cl + ow + n"},
                           {"em": "📢", "zh": "大叫", "en": "shout", "tip": "sh + ou + t"},
                           {"em": "🍕", "zh": "切片", "en": "slice", "tip": "sl + i + ce"}]},
    "albert": {"type": "spell", "title": "錯字複習", "review": True, "note": "這週寫錯的字。看一次、蓋起來、寫兩次。",
               "items": [{"em": "🍅", "zh": "番茄（很多個）", "en": "tomatoes", "tip": "tomato + es"},
                         {"em": "❓", "zh": "因為", "en": "because", "tip": "be + cause"},
                         {"em": "🏃", "zh": "運動", "en": "exercise", "tip": "ex + er + cise"}]},
}
RV = {
    "jonathan": [("小丑", "clown"), ("大叫", "shout"), ("切片", "slice"), ("首先（披薩第 1 步）", "First"),
                 ("然後（披薩第 3 步）", "Then"), ("習慣", "habit")],
    "albert": [("番茄（很多個）", "tomatoes"), ("因為", "because"), ("運動", "exercise"),
               ("房子", "house"), ("習慣", "habit"), ("抹、塗", "spread")],
}


def weekend(kid):
    days = [
        {"date": "2026-12-19", "label": "星期六", "tag": "週六", "sections": [
            {"type": "circle", "title": "圈出正確的", "cols": 2,
             "note": "先看動詞前面有沒有 does 或 can，再看主角是誰（忘了就看講解 p.6–7）。",
             "items": [{"text": "What time does she ( get / gets ) up?", "ans": "get"},
                       {"text": "Kevin can ( go / goes ) swimming.", "ans": "go"},
                       {"text": "Mom ( go / goes ) to bed at ten.", "ans": "goes"},
                       {"text": "Tom and Amy do ( his / their ) homework.（做自己的功課）", "ans": "their"},
                       {"text": "My brother and I ( have / has ) dinner at six.", "ans": "have"},
                       {"text": "Does Amy go to bed at ten? No, she ( does / doesn't ).", "ans": "doesn't"}]},
            {"type": "lines", "title": "看時間寫句子（整句自己寫，講解 p.6）",
             "note": "主角開頭，動詞要變，時間寫英文字。寫完檢查：句尾有沒有句點？",
             "items": [{"em": "📝 功課 Ben 7:40", "text": "{{Ben does his homework at seven forty.}}"},
                       {"em": "⏰ 起床 Mom 6:20", "text": "{{Mom gets up at six twenty.}}"},
                       {"em": "🏠 回家 Amy 4:45", "text": "{{Amy goes home at four forty-five.}}"}]},
            {"type": "lines", "title": "Does 問句：簡答和詳答（講解 p.7）",
             "note": "簡答要有 he 或 she；No 的話，下一行寫真正的時間。",
             "items": [{"em": "🛏️ 9:30", "text": "Does Kevin go to bed at nine?　{{No, he doesn't.}}"},
                       {"text": "　　　He {{goes to bed}} at {{nine thirty}}."},
                       {"em": "🍳 7:00", "text": "Does Amy have breakfast at seven?　{{Yes, she does.}}"}]},
            SPELL[kid]]},
        {"date": "2026-12-20", "label": "星期日", "tag": "週日", "test": True,
         "footer": "對完答案，錯的字寫在最後一欄。", "sections": [
            {"type": "lines", "title": "Review 2 對話（課本 p.76–77，講解 p.8）",
             "note": "照課本原句，從框裡選，每個只用一次，有一個用不到。",
             "box": ["usually", "starts", "rise", "have to", "get up"],
             "items": [{"text": "School {{starts}} at seven fifty.（開始）"},
                       {"text": "I {{have to}} get up very early.（必須）"},
                       {"text": "I {{usually}} have a sandwich and some milk.（通常）"},
                       {"text": "Early to bed and early to {{rise}}.（早睡早起）"}]},
            {"type": "lines", "title": "找錯（考卷題型）",
             "note": "每句有一個動詞寫錯了。在箭頭後面寫正確的字。",
             "items": [{"text": "Kevin can goes swimming. → {{go}}"},
                       {"text": "Does she gets up at six? → {{get}}"},
                       {"text": "Ben do his homework at seven. → {{does}}"}]},
            {"type": "lines", "title": "看答句寫問句", "note": "第 1 題問想吃什麼（用 eat）；第 2 題問幾點。問號要寫。",
             "items": [{"text": "1. A: {{What would you like to eat?}}"},
                       {"text": "　　B: I'd like some noodles, please."},
                       {"text": "2. A: {{What time does he get up?}}"},
                       {"text": "　　B: He gets up at six."}]},
            {"type": "lines", "title": "這句真正的意思（Unit 3 對話）", "note": "寫出這句真正想說的意思。",
             "items": [{"text": "I could eat a horse. → {{我好餓（餓扁了）。}}"},
                       {"text": "My plate is full. → {{我的盤子滿了（裝不下了）。}}"}]},
            {"type": "recall", "title": "錯字複習（只看中文）", "review": True, "cols": 3,
             "items": [{"zh": z, "en": e} for z, e in RV[kid]]},
            {"type": "retry", "title": "對完答案：最多挑 2 個錯字，各蓋住重寫一次", "note": "先照解答一個字母一個字母對好，再寫。", "rows": 2}]},
    ]
    return {"week": "2026-12-19", "file": f"{kid}-2026-12-19_期末考練習_第6週_六日複習", "title": "期末考・第 6 週六日複習",
            "focus": "does / can 句型、整句加句點、Review 2 原句、看答句寫問句", "days": days}


for kid in ("jonathan", "albert"):
    open(W + f"\\2026-12-19_{kid}.json", "w", encoding="utf-8").write(json.dumps(weekend(kid), ensure_ascii=False, indent=1) + "\n")
print("ok")

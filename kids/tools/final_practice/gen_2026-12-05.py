"""第 4 週週末複習（只出週日 12/6 一頁，約 15 分鐘）：針對第 4 週平日卷錯字。
兩人共同：four / forty 分不清（fore fifty、four-five）、時間寫英文字、完整句回答作息時間、披薩最後一步課本用 Lastly。
每人自己的錯字：看一次寫兩次＋看中文和第一個字母 → weeks/2026-12-05_<kid>.json"""
import json
W = r'D:\english\kids\tools\final_practice\weeks'

SPELL = {
    "jonathan": {"type": "spell", "title": "錯字複習", "review": True, "note": "這週寫錯的字。看一次、蓋起來、寫兩次。",
                 "items": [{"em": "4️⃣", "zh": "最後", "en": "Lastly", "tip": "last + ly，課本披薩步驟用 Lastly"},
                           {"em": "", "zh": "20", "en": "twenty", "tip": "tw + en + ty，w 不能漏"},
                           {"em": "🍳", "zh": "早餐", "en": "breakfast", "tip": "break + fast"}]},
    "albert": {"type": "spell", "title": "錯字複習", "review": True, "note": "這週寫錯的字。看一次、蓋起來、寫兩次。",
               "items": [{"em": "🍕", "zh": "披薩", "en": "pizza", "tip": "兩個 z，最後是 a"},
                         {"em": "", "zh": "麵團", "en": "dough", "tip": "d + ou + gh，中間是 ou，不是 au"},
                         {"em": "🥪", "zh": "三明治（複數）", "en": "sandwiches", "tip": "sandwich + es，e 不能漏"}]},
}
RV = {
    "jonathan": [("最後", "Lastly"), ("20", "twenty"), ("吃早餐", "have breakfast"), ("接著", "Next"),
                 ("上學", "go to school"), ("薯條", "French fries")],
    "albert": [("切片", "slice"), ("抹、塗", "spread"), ("頭痛", "headache"), ("上床睡覺", "go to bed"),
               ("水餃（複數）", "dumplings"), ("吃晚餐", "have dinner")],
}


FIRST_Q = {
    "jonathan": {"em": "🍳 6:45", "text": "What time do you have breakfast?　{{I have breakfast at six forty-five.}}"},
    "albert": {"em": "🍽️ 6:45", "text": "What time do you have dinner?　{{I have dinner at six forty-five.}}"},
}


def weekend(kid):
    days = [
        {"date": "2026-12-06", "label": "星期日", "tag": "週日", "test": True,
         "footer": "對完答案，錯的字寫在最後一欄。", "sections": [
            {"type": "circle", "title": "four 還是 forty？", "note": "4 是 four；40 是 forty（four 去掉 u 再加 ty）。", "cols": 2,
             "items": [{"text": "4:50 → ( four / fore ) fifty", "ans": "four"},
                       {"text": "40 → ( fourty / forty )", "ans": "forty"},
                       {"text": "6:45 → six ( four-five / forty-five )", "ans": "forty-five"},
                       {"text": "4:40 → ( four / forty ) forty", "ans": "four"}]},
            {"type": "lines", "title": "時間用英文字寫", "note": "先說幾點，再說幾分。",
             "items": [{"text": "7:20 → {{seven twenty}}　　　8:50 → {{eight fifty}}"},
                       {"text": "5:40 → {{five forty}}　　　9:15 → {{nine fifteen}}"}]},
            {"type": "lines", "title": "回答問題（寫完整句）", "note": "用 I … at … 回答，時間寫英文字，句尾加句點。",
             "items": [FIRST_Q[kid],
                       {"em": "🏫 7:20", "text": "What time do you go to school?　{{I go to school at seven twenty.}}"}]},
            SPELL[kid],
            {"type": "recall", "title": "錯字複習（看中文和第一個字母）", "review": True, "cols": 3,
             "items": [{"zh": z, "en": e, "first": True} for z, e in RV[kid]]},
            {"type": "retry", "title": "對完答案：最多挑 2 個錯字，各蓋住重寫一次", "note": "先照解答一個字母一個字母對好，再寫。", "rows": 2}]},
    ]
    return {"week": "2026-12-05", "file": f"{kid}-2026-12-06_期末考練習_第4週_週末複習", "title": "期末考・第 4 週週末複習",
            "focus": "four / forty、時間英文字、作息完整句", "days": days}


for kid in ("jonathan", "albert"):
    open(W + f"\\2026-12-05_{kid}.json", "w", encoding="utf-8").write(json.dumps(weekend(kid), ensure_ascii=False, indent=1) + "\n")
print("ok")

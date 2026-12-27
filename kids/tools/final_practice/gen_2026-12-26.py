"""第 7 週六日複習（週六、週日各一頁，一天約 15 分鐘）：針對第 7 週平日卷錯字。
兩人共同：Reading 生字（habit / build / break / solution / goal / end）和小考字（weekday / early bird / take a nap / rise）
回想不出來；Does 拼成 Dose；No 開頭的簡答要用 doesn't；Review 2 的 rise / have to / Time for。
Jonathan：看作息表回答時答成別的項目（問睡覺答起床）；First 拼 Tast、habit 拼 eidat；rise 三次寫成 get up；clown / shower 的 ow。
Albert：fifteen / fifty 混（10:15 寫 ten fifty）；can 後面加 es（can goes to bed）；because / exercise 拼不完整；
What would you like to eat? 漏 you；My plate is full 意思第二次錯；go to school 漏 go to。
→ weeks/2026-12-26_<kid>.json"""
import json
W = r'D:\english\kids\tools\final_practice\weeks'

SPELL = {
    "jonathan": {"type": "spell", "title": "錯字複習", "review": True, "note": "這週寫錯的字。看一次、蓋起來、寫兩次。",
                 "items": [{"em": "🍕", "zh": "首先（披薩第 1 步）", "en": "First", "tip": "F + ir + st"},
                           {"em": "🚿", "zh": "淋浴", "en": "shower", "tip": "sh + ow + er"},
                           {"em": "🤡", "zh": "小丑", "en": "clown", "tip": "cl + ow + n"}]},
    "albert": {"type": "spell", "title": "錯字複習", "review": True, "note": "這週寫錯的字。看一次、蓋起來、寫兩次。",
               "items": [{"em": "❓", "zh": "因為", "en": "because", "tip": "be + cause"},
                         {"em": "🏃", "zh": "運動", "en": "exercise", "tip": "ex + er + cise"},
                         {"em": "🍽️", "zh": "would like 的 would（整組＝想要）", "en": "would", "tip": "w + ou + ld"}]},
}
# 週日：看中文寫整句（個人）
SENT = {
    "jonathan": {"type": "lines", "title": "看中文寫句子（整句自己寫）", "review": True,
                 "note": "句首大寫，句尾要有句點或問號。步驟詞後面要加逗號。",
                 "items": [{"text": "他幾點睡覺？　{{What time does he go to bed?}}"},
                           {"text": "首先，把番茄切片。（課本披薩第 1 步原句）　{{First, slice the tomatoes.}}"}]},
    "albert": {"type": "lines", "title": "看中文寫句子（整句自己寫）", "review": True,
               "note": "句首大寫，句尾要有句點或問號。can 後面用原來的字。",
               "items": [{"text": "你想要吃什麼？（用 would like）　{{What would you like to eat?}}"},
                         {"text": "他可以一週去游泳一次。　{{He can go swimming once a week.}}"}]},
}
RV = {
    "jonathan": [("淋浴", "shower"), ("首先（披薩第 1 步）", "First"), ("寫功課（我的）", "do my homework"),
                 ("小丑", "clown"), ("早餐", "breakfast"), ("切片", "slice")],
    "albert": [("因為", "because"), ("運動", "exercise"), ("十五", "fifteen"),
               ("五十", "fifty"), ("上學", "go to school"), ("番茄（很多個）", "tomatoes")],
}


def weekend(kid):
    days = [
        {"date": "2026-12-26", "label": "星期六", "tag": "週六", "sections": [
            {"type": "lines", "title": "看作息表回答（考卷題型）",
             "note": "先圈出問句問的是哪個動作，再到表上找那一格。時間寫英文字；No 的話，下一行寫真正的時間。",
             "head": "Amy：6:50 get up｜7:15 have breakfast｜7:40 go to school｜4:20 go home｜10:15 go to bed",
             "items": [{"text": "What time does Amy go to school?　{{She goes to school at seven forty.}}"},
                       {"text": "What time does Amy go to bed?　{{She goes to bed at ten fifteen.}}"},
                       {"text": "Does Amy get up at seven?　{{No, she doesn't.}}"},
                       {"text": "　　　She {{gets up}} at {{six fifty}}."},
                       {"text": "Does Amy go home at four twenty?　{{Yes, she does.}}"}]},
            {"type": "circle", "title": "圈出正確的", "cols": 2,
             "note": "先看前面有沒有 does、can，再看主角是誰。",
             "items": [{"text": "( Do / Does ) Amy and Ben have lunch at twelve?", "ans": "Do"},
                       {"text": "He can ( go / goes ) to bed at ten.", "ans": "go"},
                       {"text": "What time does Ben ( get / gets ) up?", "ans": "get"},
                       {"text": "Early to bed and early to ( get up / rise ).（課本諺語原句）", "ans": "rise"},
                       {"text": "Mom ( have / has ) breakfast at seven.", "ans": "has"},
                       {"text": "Kevin and I ( go / goes ) to school at seven.", "ans": "go"}]},
            {"type": "spell", "title": "Reading 生字（課本 p.71）", "note": "看一次、蓋起來、寫兩次。",
             "items": [{"em": "🔁", "zh": "習慣", "en": "habit", "tip": "h + a + b + i + t"},
                       {"em": "💡", "zh": "解決方法", "en": "solution", "tip": "so + lu + tion"},
                       {"em": "📅", "zh": "平日（一天）", "en": "weekday", "tip": "week + day"}]},
            SPELL[kid]]},
        {"date": "2026-12-27", "label": "星期日", "tag": "週日", "test": True,
         "footer": "對完答案，錯的字寫在最後一欄。", "sections": [
            {"type": "recall", "title": "本週生字（只看中文）", "cols": 3,
             "items": [{"zh": z, "en": e} for z, e in [("習慣", "habit"), ("建立（好習慣）", "build"), ("改掉（壞習慣）", "break"),
                                                    ("解決方法", "solution"), ("目標", "goal"), ("年底（the ___ of the year）", "end"),
                                                    ("平日（一天）", "weekday"), ("貓頭鷹", "owl"), ("午睡", "take a nap")]]},
            {"type": "lines", "title": "Review 2 對話（課本 p.76–77）",
             "note": "照課本原句，從框裡選，每個只用一次，有一個用不到。",
             "box": ["Time for", "rise", "get up", "usually", "have to"],
             "items": [{"text": "I {{have to}} get up very early.（必須）"},
                       {"text": "Early to bed and early to {{rise}}.（早睡早起）"},
                       {"text": "I {{usually}} have a sandwich and some milk.（通常）"},
                       {"text": "Oh! It's six thirty now. {{Time for}} dinner.（該……了）"}]},
            {"type": "lines", "title": "找錯（考卷題型）",
             "note": "每句有一個字寫錯了。在箭頭後面寫正確的字。",
             "items": [{"text": "Kevin can goes to bed at ten. → {{go}}"},
                       {"text": "Dose Ben get up at seven? → {{Does}}"},
                       {"text": "Amy and I has lunch at twelve. → {{have}}"}]},
            SENT[kid],
            {"type": "recall", "title": "錯字複習（只看中文）", "review": True, "cols": 3,
             "items": [{"zh": z, "en": e} for z, e in RV[kid]]},
            {"type": "retry", "title": "對完答案：最多挑 2 個錯字，各蓋住重寫一次", "note": "先照解答一個字母一個字母對好，再寫。", "rows": 2}]},
    ]
    return {"week": "2026-12-26", "file": f"{kid}-2026-12-26_期末考練習_第7週_六日複習", "title": "期末考・第 7 週六日複習",
            "focus": "看作息表回答、Reading 生字、動詞變化、Review 2 原句", "days": days}


for kid in ("jonathan", "albert"):
    open(W + f"\\2026-12-26_{kid}.json", "w", encoding="utf-8").write(json.dumps(weekend(kid), ensure_ascii=False, indent=1) + "\n")
print("ok")

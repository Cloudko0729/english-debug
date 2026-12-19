"""第 7 週（12/21–12/25）練習卷：週計畫是 Unit 4 總複習＋累積錯字。
第 6 週平日和六日卷看下來，第三人稱填空、Does 簡答、找錯已經穩了；還不穩的是：
主角是「我和別人」（My brother and I）還用 has、can 後面加 es、What time 問句語序
（Jonathan：Does he get up time?）、Review 2 的 rise / have to、時間 forty（Albert 寫 farty）。
Day 1 Story＋作息片語＋時間＋at / on；Day 2 Learn with Boka（主角分兩邊）＋Sentence A / B＋寫問句；
Day 3 Building Good Habits（Kevin 作息表、Problem and Solution、because）；
Day 4 Review 2 對話＋時間軸（她做什麼）＋ou / ow 易混字；Day 5 小考＋作息表克漏字＋找錯。
配合「六上英文_Unit3-4_講解.pdf」頁碼。共用題目＋每人自己的錯字複習欄 → weeks/2026-12-21_<kid>.json"""
import json
W = r'D:\english\kids\tools\final_practice\weeks'


def recall(title, items, cols=None, review=False, first=False, note=None):
    s = {"type": "recall", "title": title, "items": [dict(zh=z, en=e, **({"first": True} if first else {})) for z, e in items]}
    if cols: s["cols"] = cols
    if review: s["review"] = True
    if note: s["note"] = note
    return s


# ── 每人的錯字複習欄（第 6 週平日卷＋六日卷錯字紀錄）
REVIEW = {
    "jonathan": [
        recall("錯字複習（只看中文）", [("切片", "slice"), ("然後（披薩第 3 步）", "Then"), ("首先（披薩第 1 步）", "First"), ("習慣", "habit")],
               cols=2, review=True),
        recall("錯字複習（只看中文）", [("大叫", "shout"), ("小丑", "clown"), ("早起（Early to bed and early to ___.）", "rise"), ("開始（School ___ at 7:50.）", "starts")],
               cols=2, review=True),
        recall("錯字複習（看中文和第一個字母）", [("首先（披薩第 1 步）", "First"), ("然後（披薩第 3 步）", "Then"), ("切片", "slice"), ("必須（課本 Review 2）", "have to")],
               cols=2, first=True, review=True),
        recall("錯字複習（只看中文）", [("切片", "slice"), ("習慣", "habit"), ("首先（披薩第 1 步）", "First"), ("大叫", "shout")], cols=2, review=True),
    ],
    "albert": [
        recall("錯字複習（只看中文）", [("四十", "forty"), ("五十", "fifty"), ("十五", "fifteen"), ("房子", "house")], cols=2, review=True),
        {"type": "lines", "title": "錯字複習：句子", "review": True, "note": "第 2 題寫整句的意思。",
         "items": [{"text": "問人家想吃什麼（用 would like）：{{What would you like to eat?}}"},
                   {"text": "No, thank you. My plate is full. → {{不用了，謝謝。我的盤子已經滿了。}}"},
                   {"text": "Kevin can ( go / goes ) swimming. → {{go}}"}]},
        recall("錯字複習（只看中文）", [("房子", "house"), ("早起（Early to bed and early to ___.）", "rise"), ("抹、塗", "spread"), ("番茄（很多個）", "tomatoes")],
               cols=2, review=True),
        recall("錯字複習（看中文和第一個字母）", [("運動", "exercise"), ("房子", "house"), ("因為", "because"), ("三明治（很多個）", "sandwiches")],
               cols=2, first=True, review=True),
    ],
}
QUIZ_REVIEW = {
    "jonathan": [("切片", "slice"), ("然後（披薩第 3 步）", "Then"), ("習慣", "habit"), ("首先（披薩第 1 步）", "First"), ("大叫", "shout"), ("必須（Review 2）", "have to")],
    "albert": [("四十", "forty"), ("房子", "house"), ("因為", "because"), ("番茄（很多個）", "tomatoes"), ("運動", "exercise"), ("抹、塗", "spread")],
}


def week(kid):
    R = REVIEW[kid]
    days = [
        {"date": "2026-12-21", "label": "星期一", "sections": [
            recall("作息片語（只看中文，課本 p.64–65）", [("起床", "get up"), ("吃早餐", "have breakfast"), ("上學", "go to school"),
                                                  ("吃午餐", "have lunch"), ("回家", "go home"), ("吃晚餐", "have dinner"),
                                                  ("寫功課（我的）", "do my homework"), ("上床睡覺", "go to bed")], cols=2,
                   note="照課本 p.64–65 的片語寫；寫完對講解 p.5。"),
            recall("時間寫英文字（講解 p.5）", [("6:40", "six forty"), ("7:15", "seven fifteen"), ("4:45", "four forty-five"),
                                         ("12:50", "twelve fifty"), ("9:30", "nine thirty"), ("11:40", "eleven forty")], cols=3,
                   note="先寫幾點，再寫幾分；注意數字的拼法和連字號。"),
            {"type": "lines", "title": "課文句的意思（Story p.61–63）", "note": "寫出這句真正想說的意思。",
             "items": [{"text": "You're an early bird. → {{你是早起的人。}}"},
                       {"text": "Oops! Sorry for waking you up. → {{抱歉把你吵醒了。}}"},
                       {"text": "Who's calling? → {{是誰打來的？}}"}]},
            {"type": "circle", "title": "at 還是 on？", "cols": 2, "note": "幾點、在某個地方用 at；星期幾、平日、週末用 on。",
             "items": [{"text": "We play basketball ( at / on ) Sundays.", "ans": "on"},
                       {"text": "Do you swim ( at / on ) Saturdays?", "ans": "on"},
                       {"text": "See you ( at / on ) the park.", "ans": "at"},
                       {"text": "School starts ( at / on ) 7:50.", "ans": "at"}]},
            R[0]]},
        {"date": "2026-12-22", "label": "星期二", "sections": [
            {"type": "circle", "title": "Read and Circle（課本 p.68，講解 p.6）", "cols": 1,
             "note": "先找主角：I、Haru、還是 Haru and I？只有一個他、她，動詞才要變。",
             "items": [{"text": "I ( get / gets ) up at six. It's seven in Japan.", "ans": "get"},
                       {"text": "Haru ( have / has ) breakfast at seven.", "ans": "has"},
                       {"text": "At four, I go home, and Haru ( do / does ) her homework.", "ans": "does"},
                       {"text": "Haru and I ( has / have ) a video call before bed.", "ans": "have"},
                       {"text": "I ( goes / go ) to bed at nine.", "ans": "go"},
                       {"text": "Haru ( go / goes ) to bed at nine, too.", "ans": "goes"}]},
            {"type": "sort", "title": "主角分兩邊（講解 p.6）", "cols": ["get / have / go / do", "gets / has / goes / does"],
             "note": "把每個主角寫到對的那一排。",
             "words": [["I", "我", "get / have / go / do"], ["Kevin", "", "gets / has / goes / does"],
                       ["My brother and I", "我和哥哥", "get / have / go / do"], ["My mom", "我媽媽", "gets / has / goes / does"],
                       ["They", "他們", "get / have / go / do"], ["She", "她", "gets / has / goes / does"]]},
            {"type": "lines", "title": "你、他：簡答和詳答（課本 p.67，講解 p.7）", "note": "問「你」用 I 回答；問 Kevin 用 he 回答。No 的話，下一行寫真正的時間。",
             "items": [{"em": "🍱 我 12:30", "text": "Do you have lunch at twelve?　{{No, I don't.}}"},
                       {"text": "　　　{{I have lunch at twelve thirty.}}"},
                       {"em": "🍱 Kevin 12:30", "text": "Does Kevin have lunch at twelve?　{{No, he doesn't.}}"},
                       {"text": "　　　{{He has lunch at twelve thirty.}}"}]},
            {"type": "lines", "title": "看答句寫問句（講解 p.7 四步）", "note": "看答句，想想要問什麼；問號要寫。",
             "items": [{"text": "A: {{What time does she go home?}}（問「她幾點回家？」）"}, {"text": "B: She goes home at four."},
                       {"text": "A: {{Do you get up at six?}}（問「你六點起床嗎？」）"}, {"text": "B: Yes, I do."}]},
            R[1]]},
        {"date": "2026-12-23", "label": "星期三", "sections": [
            {"type": "lines", "title": "Kevin 的作息表（課本 p.70，講解 p.8）", "note": "回答寫完整句，時間寫英文字。第 3 題把 Kevin 說的話改成用 he 回答。",
             "head": "Kevin：6:30 get up｜6:45 have breakfast｜7:00 go to school｜8:30 do my homework｜11:30 go to bed",
             "items": [{"text": "What time does Kevin go to bed?　{{He goes to bed at eleven thirty.}}"},
                       {"text": "Does Kevin do his homework at eight thirty?　{{Yes, he does.}}"},
                       {"text": "Kevin: \"Sometimes, I don't have breakfast because I get up late.\" Why?　{{Because he gets up late.}}"}]},
            {"type": "lines", "title": "問題和解決方法（課本 p.71）", "note": "照課本 Kevin 的計畫填；can 後面用原來的字，不加 s。",
             "items": [{"text": "Kevin doesn't have enough sleep. → He can {{go to bed}} at 10:30."},
                       {"text": "Sometimes, Kevin doesn't have breakfast. → He can go to bed early and {{get up}} early."},
                       {"text": "Kevin doesn't exercise. → He can {{go swimming}} once a week."}]},
            recall("Reading 生字（只看中文）", [("習慣", "habit"), ("目標", "goal"), ("建立（好習慣）", "build"),
                                         ("改掉（壞習慣）", "break"), ("解決方法", "solution"), ("年底（the ___ of the year）", "end")], cols=2),
            {"type": "reorder", "title": "把句子排好（講解 p.7 順序表）", "note": "句首大寫，問號、句點都要寫。第 1 題用 Kevin 開頭。",
             "items": [{"chunks": ["his homework", "does", "Kevin", "at eight thirty", "."], "ans": "Kevin does his homework at eight thirty."},
                       {"chunks": ["does", "What time", "Kevin", "have dinner", "?"], "ans": "What time does Kevin have dinner?"}]},
            R[2]]},
        {"date": "2026-12-24", "label": "星期四", "sections": [
            {"type": "lines", "title": "Review 2 對話（課本 p.76–77，講解 p.8）",
             "note": "照課本原句，從框裡選，每個只用一次，有一個用不到。",
             "box": ["take a nap", "rise", "starts", "get up", "Time for", "have to", "usually"],
             "items": [{"text": "It's good! But I {{have to}} get up very early."},
                       {"text": "School {{starts}} at seven fifty."},
                       {"text": "Great! Early to bed and early to {{rise}}."},
                       {"text": "I {{usually}} have a sandwich and some milk."},
                       {"text": "After lunch, we {{take a nap}} at twelve forty."},
                       {"text": "Oh! It's six thirty now. {{Time for}} dinner."}]},
            {"type": "lines", "title": "她的一天（Review 2 時間軸，p.77）", "note": "主角是她，動詞要變；時間寫英文字。",
             "items": [{"em": "⏰ 6:45", "text": "She {{gets up}} at {{six forty-five}}."},
                       {"em": "🏫 7:30", "text": "She {{goes to school}} at {{seven thirty}}."},
                       {"em": "🛏️ 9:30", "text": "She {{goes to bed}} at {{nine thirty}}."}]},
            {"type": "vowel", "title": "填 ou 或 ow（課本 p.72）", "opts": ["ou", "ow"],
             "items": [{"em": "🐭", "zh": "老鼠", "pre": "m", "ans": "ou", "post": "se"},
                       {"em": "🤡", "zh": "小丑", "pre": "cl", "ans": "ow", "post": "n"},
                       {"em": "🚿", "zh": "淋浴", "pre": "sh", "ans": "ow", "post": "er"}]},
            {"type": "circle", "title": "圈出正確的字（易混字，課本 p.73）", "cols": 2,
             "items": [{"text": "沙發：( couch / coach )", "ans": "couch"}, {"text": "油：( owl / oil )", "ans": "oil"},
                       {"text": "城鎮：( tone / town )", "ans": "town"}, {"text": "大聲的：( load / loud )", "ans": "loud"}]},
            R[3]]},
        {"date": "2026-12-25", "label": "星期五", "test": True, "footer": "對完答案，把錯的字寫在最後一欄。", "sections": [
            recall("本週小考：看中文寫英文", [("平日（一天）", "weekday"), ("早起的人", "early bird"), ("早起（early to ___）", "rise"),
                                         ("貓頭鷹", "owl"), ("目標", "goal"), ("午睡", "take a nap")], cols=3),
            {"type": "lines", "title": "Ben 的一天（考卷題型）", "note": "括號是原來的字，主角是 Ben，要變；回答寫完整句，時間寫英文字。",
             "items": [{"text": "Ben {{gets}} (get) up at 6:50. He {{has}} (have) breakfast at 7:10."},
                       {"text": "He {{goes}} (go) to school at 7:30. After school, he {{does}} (do) his homework."},
                       {"text": "He {{goes}} (go) to bed at 10:15."},
                       {"text": "What time does Ben go to bed?　{{He goes to bed at ten fifteen.}}"},
                       {"text": "Does Ben get up at seven?　{{No, he doesn't.}}"}]},
            {"type": "lines", "title": "找錯（考卷題型）", "note": "每句有一個字寫錯了。在箭頭後面寫正確的字。",
             "items": [{"text": "Amy get up at seven. → {{gets}}"},
                       {"text": "My brother and I has dinner at six. → {{have}}"},
                       {"text": "Do Kevin have lunch at twelve? → {{Does}}"}]},
            recall("錯字複習（只看中文）", QUIZ_REVIEW[kid], cols=3, review=True),
            {"type": "retry", "title": "對完答案：挑最多 2 個錯字，各蓋住重寫一次", "note": "先照解答一個字母一個字母對好，再寫。", "rows": 2}]},
    ]
    return {"week": "2026-12-21", "file": f"{kid}-2026-12-21_期末考練習_第7週", "title": "期末考練習・第 7 週",
            "focus": "Unit 4 總複習（作息、時間、他她動詞、Does 問句、好習慣、Review 2、ou / ow）", "days": days}


for kid in ("jonathan", "albert"):
    open(W + f"\\2026-12-21_{kid}.json", "w", encoding="utf-8").write(json.dumps(week(kid), ensure_ascii=False, indent=1) + "\n")
print("ok")

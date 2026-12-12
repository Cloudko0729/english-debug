"""第 5 週六日複習（週六、週日各一頁，一天約 15 分鐘）：針對第 5 週平日卷錯字。
兩人共同：自己寫句子時第三人稱動詞忘了變（Day 2、Day 5 都寫成 get / go / have 再藍筆補 s / es）；
簡答漏 he / she（No, doesn't. / No, he's doesn't.）；his / her 圈反；What time does … 問句和句子重組；
Reading 的計畫片語（go to bed / get up / go swimming）兩人都空白；ou / ow。
每人自己的錯字：看一次寫兩次＋只看中文回想 → weeks/2026-12-12_<kid>.json"""
import json
W = r'D:\english\kids\tools\final_practice\weeks'

SPELL = {
    "jonathan": {"type": "spell", "title": "錯字複習", "review": True, "note": "這週寫錯的字。看一次、蓋起來、寫兩次。",
                 "items": [{"em": "🏠", "zh": "房子", "en": "house", "tip": "h + ou + se；回家是 go home"},
                           {"em": "🤡", "zh": "小丑", "en": "clown", "tip": "cl + ow + n"},
                           {"em": "📝", "zh": "功課", "en": "homework", "tip": "home + work"}]},
    "albert": {"type": "spell", "title": "錯字複習", "review": True, "note": "這週寫錯的字。看一次、蓋起來、寫兩次。",
               "items": [{"em": "🥪", "zh": "三明治（複數）", "en": "sandwiches", "tip": "sandwich + es，e 不能漏"},
                         {"em": "🧈", "zh": "抹、塗", "en": "spread", "tip": "sp + read"},
                         {"em": "🛏️", "zh": "上床睡覺", "en": "go to bed", "tip": "bed 是床；bad 是壞"}]},
}
RV = {
    "jonathan": [("房子", "house"), ("回家", "go home"), ("小丑", "clown"), ("功課", "homework"),
                 ("接著", "Next"), ("運動", "exercise")],
    "albert": [("三明治（複數）", "sandwiches"), ("番茄（很多個）", "tomatoes"), ("抹、塗", "spread"),
               ("上床睡覺", "go to bed"), ("習慣", "habit"), ("運動", "exercise")],
}


def weekend(kid):
    days = [
        {"date": "2026-12-12", "label": "星期六", "tag": "週六", "sections": [
            {"type": "circle", "title": "圈出正確的", "cols": 2,
             "note": "主角是 he、she 或一個人的名字，動詞要變；兩個人以上用原來的字；does 後面的動詞用原來的字。",
             "items": [{"text": "Kevin ( go / goes ) to school at seven.", "ans": "goes"},
                       {"text": "My sister ( have / has ) lunch at twelve.", "ans": "has"},
                       {"text": "Tom and Ben ( get / gets ) up at six.", "ans": "get"},
                       {"text": "( Do / Does ) Amy go to bed at nine?", "ans": "Does"},
                       {"text": "Amy does ( his / her ) homework.（做自己的功課）", "ans": "her"},
                       {"text": "No, he ( don't / doesn't ).", "ans": "doesn't"}]},
            {"type": "lines", "title": "看時間寫句子（主角是別人）",
             "note": "動詞要變，時間寫英文字。第 3 題整句自己寫，句尾加句點。",
             "items": [{"em": "🛏️ 睡覺 Ben 9:30", "text": "Ben {{goes to bed}} at {{nine thirty}}."},
                       {"em": "📝 功課 Amy 7:50", "text": "Amy {{does her homework}} at {{seven fifty}}."},
                       {"em": "🍽️ 晚餐 Kevin 6:15", "text": "{{Kevin has dinner at six fifteen.}}"}]},
            {"type": "lines", "title": "Does 問句：簡答和詳答",
             "note": "Yes / No 後面一定要寫 he 或 she（看問句裡是男生還是女生）；No 的話，下一行寫真正的時間。",
             "items": [{"em": "🏫 7:10", "text": "Does Amy go to school at seven?　{{No, she doesn't.}}"},
                       {"text": "　　　She {{goes to school}} at {{seven ten}}."},
                       {"em": "🍳 6:30", "text": "Does Kevin have breakfast at six thirty?　{{Yes, he does.}}"}]},
            SPELL[kid]]},
        {"date": "2026-12-13", "label": "星期日", "tag": "週日", "test": True,
         "footer": "對完答案，錯的字寫在最後一欄。", "sections": [
            {"type": "vowel", "title": "填 ou 或 ow（課本 p.72）", "opts": ["ou", "ow"], "note": "先小聲唸出來，再填。",
             "items": [{"em": "🐭", "zh": "老鼠", "pre": "m", "ans": "ou", "post": "se"},
                       {"em": "🤡", "zh": "小丑", "pre": "cl", "ans": "ow", "post": "n"},
                       {"em": "🏠", "zh": "房子", "pre": "h", "ans": "ou", "post": "se"},
                       {"em": "🚿", "zh": "淋浴", "pre": "sh", "ans": "ow", "post": "er"},
                       {"em": "📢", "zh": "大叫", "pre": "sh", "ans": "ou", "post": "t"},
                       {"em": "🦉", "zh": "貓頭鷹", "pre": "", "ans": "ow", "post": "l"}]},
            {"type": "reorder", "title": "把句子排好", "note": "句首大寫，問號、句點都要寫。第 2 題用 She 開頭。",
             "items": [{"chunks": ["go home", "What time", "he", "does", "?"], "ans": "What time does he go home?"},
                       {"chunks": ["her homework", "She", "at seven", "does", "."], "ans": "She does her homework at seven."}]},
            {"type": "lines", "title": "Kevin 的好習慣計畫（課本 p.71）", "note": "照課本填片語，括號裡是中文意思。",
             "items": [{"text": "Kevin can {{go to bed}} at 10:30.（上床睡覺）"},
                       {"text": "He can go to bed early and {{get up}} early.（起床）"},
                       {"text": "He can {{go swimming}} once a week.（去游泳）"}]},
            {"type": "lines", "title": "看答句寫問句", "note": "問「幾點」，用 What time does 開頭；does 後面的動詞用原來的字。",
             "items": [{"text": "A: {{What time does she get up?}}"},
                       {"text": "B: She gets up at six thirty."}]},
            {"type": "recall", "title": "錯字複習（只看中文）", "review": True, "cols": 3,
             "items": [{"zh": z, "en": e} for z, e in RV[kid]]},
            {"type": "retry", "title": "對完答案：最多挑 2 個錯字，各蓋住重寫一次", "note": "先照解答一個字母一個字母對好，再寫。", "rows": 2}]},
    ]
    return {"week": "2026-12-12", "file": f"{kid}-2026-12-12_期末考練習_第5週_週末複習", "title": "期末考・第 5 週六日複習",
            "focus": "第三人稱自己寫句子、Does 簡答、句子重組、ou / ow", "days": days}


for kid in ("jonathan", "albert"):
    open(W + f"\\2026-12-12_{kid}.json", "w", encoding="utf-8").write(json.dumps(weekend(kid), ensure_ascii=False, indent=1) + "\n")
print("ok")

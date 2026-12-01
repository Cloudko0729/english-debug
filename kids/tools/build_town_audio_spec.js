// 四季小鎮：產生村民卡片與故事的 Kokoro 配音規格。
// 用法:
//   node kids/tools/build_town_audio_spec.js
//   python kids/tools/generate_audio.py kids/tools/audio_town.json
// 檔名規則要跟 kids/town/index.html 的 townAudio() 一致：
//   <cardId>.mp3            卡片英文
//   <cardId>_<choiceId>.mp3 對話的每個回答
//   <storyId>.mp3           故事全文
//   <storyId>_say.mp3       孩子要自己念的最後一句
//   villager_<名字>(_motto)、arrive_<名字>  村民自我介紹、口頭禪、搬來的信
//   task_<任務id>.mp3       廣場任務
//   craft_<id>(_say).mp3    跟村民一起做家具
//   <聊天題id>(_<選項>).mp3  每週聊天題
//   cook_<料理id>.mp3       加工機食譜的做法
const fs = require("fs");
const path = require("path");
const C = require("../town/town_content.js");

const items = {};
Object.values(C.WEEKS).forEach(w => {
  w.cards.forEach(c => {
    items[c.id] = c.en;
    (c.choices || []).forEach(o => { items[c.id + "_" + o.id] = o.en; });
  });
  items[w.story.id] = w.story.lines.map(l => l.en).join(" ");
  items[w.story.id + "_say"] = w.story.speak;
});
// 每週聊天題：村民那句、每個回答
Object.values(C.CHATS).forEach(w => w.items.forEach(q => {
  items[q.id] = q.en;
  q.choices.forEach(o => { items[q.id + "_" + o.id] = o.en; });
}));
Object.keys(C.VILLAGERS).forEach(v => {
  items["villager_" + v] = C.VILLAGERS[v].intro;
  items["villager_" + v + "_motto"] = C.VILLAGERS[v].motto;
  if (C.VILLAGERS[v].welcome) items["arrive_" + v] = C.VILLAGERS[v].welcome;
});
Object.values(C.LANDMARKS).forEach(L => L.stages.forEach(sg => sg.tasks.forEach(t => { items["task_" + t.id] = t.en; })));
// 野外：釣到／挖到的那句話、魚跑掉、送禮道謝
Object.keys(C.FISH).forEach(k => { items["catch_" + k] = C.FISH[k].say; });
Object.keys(C.MINERALS).forEach(k => { items["catch_" + k] = C.MINERALS[k].say; });
items.catch_stone = C.MINE_STONE_SAY;
items.line_miss = C.LINES.miss;
items.line_thanks = C.LINES.thanks;
// 好感任務：對話整段、孩子要念的那句
C.QUESTS.forEach(q => { items["quest_" + q.id] = q.lines.map(l => l.en).join(" "); items["quest_" + q.id + "_say"] = q.say; });
// 跟村民一起做家具：村民那段話、孩子要念的那句
C.CRAFTS.forEach(q => { items["craft_" + q.id] = q.en; items["craft_" + q.id + "_say"] = q.say; });
// 加工機食譜：做法那句
Object.keys(C.RECIPES).forEach(k => { items["cook_" + k] = C.RECIPES[k].how; });
const out = path.join(__dirname, "audio_town.json");
fs.writeFileSync(out, JSON.stringify({
  outdir: path.join(__dirname, "..", "audio", "town").replace(/\\/g, "/"),
  voice: "af_heart", speed: 0.9, items,
}, null, 1), "utf8");
console.log(Object.keys(items).length + " 段 → " + path.relative(process.cwd(), out));

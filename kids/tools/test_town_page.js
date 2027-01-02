// 四季小鎮頁面冒煙測試：真的執行 kids/town/index.html 的程式，走完一整輪玩法。
// 用法: node kids/tools/test_town_page.js
// 規則細節由 test_town_core.js 負責；這支抓的是「規則對、畫面卻壞」的那一類錯：
// 函式名打錯、onclick 叫到不存在的東西、某個分頁渲染時丟例外、音檔 key 對不上。
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DIR = path.join(__dirname, "..", "town");
const html = fs.readFileSync(path.join(DIR, "index.html"), "utf8");
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (inline.length !== 1) throw new Error("預期一段內嵌 script，實際 " + inline.length);

const els = new Map();
function el(id) {
  if (!els.has(id)) els.set(id, { id, innerHTML: "", textContent: "", hidden: false, disabled: false, style: {},
    classList: { _s: new Set(), add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); }, toggle(c, on) { on ? this._s.add(c) : this._s.delete(c); }, contains(c) { return this._s.has(c); } } });
  return els.get(id);
}
const store = new Map();
const sandbox = {
  console, URLSearchParams, Blob: function () {}, URL: { createObjectURL: () => "" },
  setTimeout, clearTimeout, setInterval: () => 0,
  location: { search: "" },
  document: { getElementById: el, body: { className: "" }, createElement: () => ({ click() {} }) },
  localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
  Audio: function () { return { play: () => Promise.resolve() }; },
};
sandbox.window = sandbox;
vm.createContext(sandbox);
["town_core.js", "town_content.js"].forEach(f => vm.runInContext(fs.readFileSync(path.join(DIR, f), "utf8"), sandbox, { filename: f }));
// const / let 不會掛到 sandbox，補取值器
vm.runInContext(inline[0] + ";globalThis.__T={get st(){return st},set st(v){st=v},get sel(){return sel},set sel(v){sel=v},get moving(){return moving},set moving(v){moving=v}};", sandbox, { filename: "index.html<script>" });
const S = sandbox, G = sandbox.__T;

let pass = 0, fail = 0;
const ok = (n, c, x) => { if (c) { pass++; console.log("  ✓ " + n); } else { fail++; console.log("  ✗ " + n + (x !== undefined ? "  → " + JSON.stringify(x) : "")); } };
const run = code => vm.runInContext(code, sandbox);
const day = d => { S.location.search = "?date=" + d; run("render()"); };

console.log("\n── 開頁 ──");
ok("預設是測試帳號", run("student") === "test");
ok("農莊畫出來了", el("map").innerHTML.includes("field"));
ok("HUD 有體力", el("hud").innerHTML.includes("⚡"));

console.log("\n── 從練習紀錄補體力 ──");
store.set("kidsProgress.test", JSON.stringify({ coins: { claimedDrills: { "2026-10-05::2026-10-05-vocab": {}, "2026-10-06::2026-10-06-vocab": {} } } }));
run("pick('test')");
ok("兩份練習 → 20 ⚡", run("T.apTotal(st)") === 20, run("T.apTotal(st)"));
day("2026-10-05");
ok("今天做過練習會顯示 ✅", el("today").innerHTML.includes("✅"));

console.log("\n── 測試帳號加體力 ──");
ok("測試帳號看得到不限量按鈕", el("hud").innerHTML.includes("testBoost(50)"));
const ap0 = run("T.apTotal(st)");
for (let i = 0; i < 4; i++) run("testBoost(50)");
ok("連按 4 次 +200，不受每週 100 限制", run("T.apTotal(st)") === ap0 + 200, run("T.apTotal(st)"));
ok("體力條先補滿 60，其餘進儲備", G.st.energy.wallet === 60 && G.st.energy.reserve === ap0 + 200 - 60, G.st.energy);

console.log("\n── 新手提示與目標卡 ──");
ok("第一次玩有開田提示", el("hint").hidden === false && el("hint").innerHTML.includes("綠色空地"));
ok("農莊頁的目標卡列出這一階要的東西", el("goal").innerHTML.includes("清理廣場") && el("goal").innerHTML.includes("🪵 木材 0/4") && el("goal").innerHTML.includes("🌼 花圃 0/1"));
ok("目標卡說明體力會存起來", el("goal").innerHTML.includes("不會不見"));
ok("今天卡片列出本週加分的四種來源", ["本週加分", "本月文法", "本月單字", "週測", "作業"].every(w => el("today").innerHTML.includes(w)));
ok("撿木材按鈕寫出用途", el("woodBtn").innerHTML.includes("小鎮廣場任務用 0/4"));

console.log("\n── 種田一輪 ──");
const fid = run("st.farm.fields[0].id");
run(`tapThing('${fid}')`);
ok("點田出現播種選單", el("sheet").innerHTML.includes("要種什麼"));
run(`act(T.plant(st,'${fid}','rice',today(),C))`);
ok("種下稻米", G.st.farm.fields[0].crop === "rice");
run("doCare()");
ok("照料按鈕變成今天照料過了", el("careBtn").innerHTML.includes("今天照料過了"));
["2026-10-06", "2026-10-07"].forEach(d => { day(d); run("doCare()"); });
day("2026-10-08");
ok("第 4 天成熟（田有金框）", el("map").innerHTML.includes("ripe"));
run(`tapThing('${fid}')`); ok("出現收成按鈕", el("sheet").innerHTML.includes("收成"));
run(`act(T.harvest(st,'${fid}',today(),C))`);
ok("背包有稻米", G.st.inv.rice === 1);

console.log("\n── 開田、擺裝飾、搬家 ──");
run("tapCell(8,4)"); ok("點空地出現開田", el("sheet").innerHTML.includes("開一片田"));
run("act(T.addField(st,8,4))"); ok("多一片田", G.st.farm.fields.length === 2);
run("st.money=20; act(T.buy(st,'lantern',1,C))");
run("tapCell(12,2)"); ok("空地選單出現燈籠", el("sheet").innerHTML.includes("擺燈籠"));
run("act(T.placeDecor(st,'lantern',12,2))");
const did = run("st.farm.decor[0].id");
run(`moving={id:'${did}'}; render()`); ok("搬家模式提示列打開", el("moveBar").hidden === false);
run("tapCell(13,2)"); ok("燈籠搬到 13,2", G.st.farm.decor[0].x === 13 && G.moving === null);

console.log("\n── 四個分頁都渲染得出來 ──");
["shop", "mail", "town"].forEach(k => { run(`tab('${k}')`); ok(k + " 分頁打開", el("p-" + k).hidden === false && el("p-" + k).innerHTML.length > 100); });
ok("商店有賣稻米按鈕", el("p-shop").innerHTML.includes("賣 1 個"));
ok("村民分頁看到本週的信", el("p-mail").innerHTML.includes("Mia"));
ok("下週的卡片還看不到", !el("p-mail").innerHTML.includes("w2-mail-leo"));
ok("小鎮分頁有廣場", el("p-town").innerHTML.includes("小鎮廣場"));

console.log("\n── 照料：加豐收機率 ──");
ok("農莊說明寫出不照料也會熟", html.includes("不照料也會長大") && html.includes("+10%"));
{
  const keep = run("JSON.stringify(st.farm.fields[0])"); run("Object.assign(st.farm.fields[0], { crop: 'rice', plantedDate: today(), careDates: [today()], days: 3 })"); const id = run("st.farm.fields[0].id");
  if (id) {
    run(`tapThing('${id}')`);
    ok("點田看得到還要幾天、豐收機率", el("sheet").innerHTML.includes("天成熟") && el("sheet").innerHTML.includes("收成 2 個的機率"));
    run(`sel = null; st.farm.fields[0] = ${keep}; render()`);
  } else ok("（找不到生長中的田，跳過）", true);
}

console.log("\n── 廣場任務與繁榮度 ──");
{
  const html = el("p-town").innerHTML;
  const shown = (html.match(/class="task[ "]/g) || []).length;
  ok("5 個任務同時列出來", shown === 5, shown);
  ok("每個任務都有村民頭像和語音", ["p1-wood", "p1-weeds", "p1-stone", "p1-carrot", "p1-flowers"].every(id => html.includes(`task_${id}`)));
  ok("合計需求列出來", html.includes("還需要") && html.includes(`src="img/ore/stone.png" alt="stone" onerror="this.outerHTML='🪨'"> 石頭 0/3`));
  ok("不夠的會說去哪裡拿", html.includes("去商店買"));
  ok("作物不夠：有「用小鎮幣補」按鈕和價錢", html.includes("🪙 補 2 個再交 <span class=\"spend\">−12🪙</span>") && html.includes("{buy:true}"));
  ok("木材任務沒有補的按鈕", !/doTask\(st,'plaza','p1-wood',today\(\),C,\{buy:true\}\)/.test(html));
  ok("後面兩階有預告", html.includes("石板路與燈籠") && html.includes("小舞台"));
  ok("有繁榮度條和下一位村民的門檻", html.includes("繁榮度") && html.includes("繁榮度到 <b>60</b>"));
  ok("頂端也有繁榮度", el("hud").innerHTML.includes("繁榮度"));
  ok("村民分頁還沒有 Nora", !el("p-mail").innerHTML.includes("openFolk('Nora')"));
  // 直接把第 1 階交到剩最後一個，交最後一個時應該升階、Nora 搬來、跳出慶祝卡
  run("['p1-wood','p1-weeds','p1-stone','p1-flowers'].forEach(id => st.tasks[id] = { date: today() }); st.inv.carrot = 2");
  run("act(T.doTask(st,'plaza','p1-carrot',today(),C))");
  ok("交完第 5 個升到第 2 階", G.st.town.plaza === 1);
  ok("跳出慶祝卡：階段完成＋Nora 搬來", el("folkModal").hidden === false && el("folkBox").innerHTML.includes("第 1 階修好了") && el("folkBox").innerHTML.includes("Nora 搬來小鎮了"));
  ok("慶祝卡可以聽 Nora 的信", el("folkBox").innerHTML.includes("arrive_Nora"));
  ok("慶祝卡直接秀出這一階的紀念照", el("folkBox").innerHTML.includes("img/photos/plaza-1.png") && el("folkBox").innerHTML.includes("A long table for the plaza"));
  ok("修好那天記進階段照", G.st.stagePhotos["plaza-1"] === run("today()"));
  ok("慶祝卡說可以多開一片田（最多 9 片）", el("folkBox").innerHTML.includes("多開一片田") && el("folkBox").innerHTML.includes("<b>9</b>"));
  run("sel = { x: 12, y: 7 }; render()");
  ok("點空地看得到田的數量和上限", /開一片田（2×2，免費，\d+\/9）/.test(el("sheet").innerHTML), el("sheet").innerHTML.slice(0, 200));
  run("sel = null; render()");
  run("closeFolk(); tab('mail')");
  ok("相簿有小鎮建設一欄 1/9", el("p-album").innerHTML.includes("小鎮建設 1/" + run("T.stageShots(st, C).length")) && el("p-album").innerHTML.includes("openPhoto('plaza-1')"));
  ok("還沒修的階段先寫地名", el("p-album").innerHTML.includes("小鎮廣場第 2 階") && el("p-album").innerHTML.includes("還沒開放的地方第 1 階"));
  run("openPhoto('plaza-1')");
  ok("點開階段照可以回顧那一階的任務和語音", ["清理廣場", "img/photos/plaza-1.png", "I need four pieces of wood.", "task_p1-carrot"].every(x => el("folkBox").innerHTML.includes(x)));
  run("openPhoto('plaza-2')");
  ok("還沒修好的階段照打不開", !el("folkBox").innerHTML.includes("plaza-2.png"));
  run("closeFolk(); tab('mail')");
  ok("村民分頁多了 Nora 和她的信", el("p-mail").innerHTML.includes("openFolk('Nora')") && el("p-mail").innerHTML.includes("新鄰居"));
  ok("新信有紅點", el("t-mail").innerHTML.includes("dot"));
  run("tab('town')");
  ok("第 2 階的任務換上來（有 Nora 的）", el("p-town").innerHTML.includes("task_p2-rice") && !el("p-town").innerHTML.includes("task_p1-wood"));
  ok("這一階用不到木材時還是可以撿、存著以後用", el("woodBtn").innerHTML.includes("存著以後用") && !el("woodBtn").disabled);
  ok("市集還鎖著，寫出開放條件", el("p-town").innerHTML.includes("週末市集：小鎮廣場全部修好後開放"));
  run("tab('shop')");
  ok("商店：南瓜種子還沒開賣、寫出條件", el("p-shop").innerHTML.includes("pumpkin seeds") && el("p-shop").innerHTML.includes("週末市集第 1 階修好後開賣"));
  ok("商店：還沒開賣的不能買", !el("p-shop").innerHTML.includes("buy(st,'pumpkin_seed'"));
  // 廣場第 3 階交到剩最後一個 → 交完應該說市集開放了
  run("st.town.plaza = 2; st.tasks = {}; ['p3-wood','p3-drums','p3-bench','p3-carrot'].forEach(id => st.tasks[id] = { date: today() }); st.decorOwned.flowers = 2; T.arrive(st, today(), C)");
  run("act(T.doTask(st,'plaza','p3-flowers',today(),C))");
  ok("廣場修完：慶祝卡說市集開放了", G.st.town.plaza === 3 && el("folkBox").innerHTML.includes("週末市集開放了"));
  run("closeFolk(); tab('town')");
  ok("小鎮分頁換成市集的 5 個任務", ["m1-wood", "m1-build", "m1-stone", "m1-potato", "m1-lantern"].every(id => el("p-town").innerHTML.includes("task_" + id)));
  ok("交市集任務的按鈕帶市集", el("p-town").innerHTML.includes("doTask(st,'market','m1-wood'"));
  ok("廣場縮成一行打勾", el("p-town").innerHTML.includes("小鎮廣場 ✅"));
  ok("農莊目標卡換成市集", el("goal").innerHTML.includes("週末市集") && el("goal").innerHTML.includes("搭起攤位"));
  {
    const h = el("p-town").innerHTML;
    ok("廣場番外收在可展開的區塊裡（主線沒修完不自動展開）", h.includes('<details class="extra">') && h.includes("番外「鐘塔」") && h.includes("task_p4-stone"));
    ok("番外寫出故事和限定裝飾", h.includes("Ben 的表演七點半開始") && h.includes("img/decor/clocktower.png") && h.includes("clock tower"));
    // 把廣場番外做完 → 慶祝卡秀出裝飾，商店的限定裝飾區顯示已拿到
    run("['p4-stone','p4-wood','p4-copper','p4-carry'].forEach(id => st.tasks[id] = { date: today() }); st.decorOwned.bench = 1; act(T.doTask(st,'plaza','p4-bench',today(),C))");
    ok("番外做完：慶祝卡秀出限定裝飾", G.st.town.plaza === 4 && G.st.decorOwned.clocktower === 1 && el("folkBox").innerHTML.includes("拿到限定裝飾") && el("folkBox").innerHTML.includes("img/decor/clocktower.png"));
    run("closeFolk(); tab('shop')");
    const shop = el("p-shop").innerHTML;
    ok("商店：限定裝飾另外列、沒拿到的顯示 ???、沒有購買按鈕", shop.includes("限定裝飾") && shop.includes("???") && !shop.includes("T.buy(st,'clocktower'") && !shop.includes("T.buy(st,'oven'"));
    run("tab('town')");
    ok("廣場番外做完後整個縮成一行", el("p-town").innerHTML.includes("小鎮廣場 ✅") && !el("p-town").innerHTML.includes("task_p4-stone"));
  }
  // 市集第 3 階交到剩最後一個 → 交完應該說海邊碼頭開放了，Jack 搬來
  run("st.town.plaza = 3; st.town.market = 2; st.tasks = {}; ['m3-mailbox','m3-carry','m3-pumpkin','m3-tree'].forEach(id => st.tasks[id] = { date: today() }); ['Nora','Ben','Sam','Lily','Tom'].forEach(v => st.residents[v] = today()); st.inv.rice = 4; T.arrive(st, today(), C)");
  run("act(T.doTask(st,'market','m3-rice',today(),C))");
  ok("市集修完：慶祝卡說海邊碼頭開放了", G.st.town.market === 3 && el("folkBox").innerHTML.includes("海邊碼頭開放了"));
  run("closeFolk(); st.money = 0; render(); tab('town')");
  ok("小鎮分頁換成碼頭的 5 個任務", ["h1-wood", "h1-fix", "h1-stone", "h1-nails", "h1-potato"].every(id => el("p-town").innerHTML.includes("task_" + id)));
  ok("交小鎮幣的任務寫出怎麼賺", el("p-town").innerHTML.includes("賣掉換小鎮幣"));
  ok("Jack 的頭像出現在任務上", el("p-town").innerHTML.includes("img/jack.png"));
  run("st.town.plaza = 1; st.town.market = 0; st.tasks = {}; tab('farm')");
}

console.log("\n── 村民人物卡 ──");
run("tab('mail')");
ok("村民分頁有可以點的頭像", el("p-mail").innerHTML.includes("openFolk('Mia')") && el("p-mail").innerHTML.includes("img/mia.png"));
run("openFolk('Leo')");
ok("點頭像打開人物卡", el("folkModal").hidden === false && el("folkBox").innerHTML.includes("carpenter"));
ok("人物卡有喜歡和不喜歡", el("folkBox").innerHTML.includes("potatoes") && el("folkBox").innerHTML.includes("broken tools"));
ok("人物卡有自我介紹語音", el("folkBox").innerHTML.includes("villager_Leo"));
run("closeFolk()"); ok("可以關掉", el("folkModal").hidden === true);
["Mia", "Leo"].forEach(v => ["", "_motto"].forEach(x => {
  const f = "villager_" + v + x;
  ok("音檔存在 " + f, fs.existsSync(path.join(__dirname, "..", "audio", "town", f + ".mp3")));
}));

console.log("\n── 村民 ──");
run("markRead('w1-mail-mia')");
ok("讀信後解鎖故事", el("p-mail").innerHTML.includes("沒有書名的書") && el("p-mail").innerHTML.includes("我念好了"));
const miaH0 = G.st.hearts.Mia || 0;
run("act(T.finishStory(st,findStory('w1-story-mia'),today(),C))");
ok("念完 Mia 亮一顆心", G.st.hearts.Mia === miaH0 + 1);
run("act(T.answer(st,findCard('w1-talk-leo'),'a',today()))");
ok("對話選擇被記住", el("p-mail").innerHTML.includes("choice picked"));
day("2026-10-11"); run("tab('mail')");
ok("換週後看得到下週的卡", el("p-mail").innerHTML.includes("朋友與情緒"));
ok("季節換成夏", S.document.body.className === "s-夏");

console.log("\n── 野外：釣魚、礦坑、送禮 ──");
{
  run("pick('test'); testBoost(50); tab('wild')");
  ok("野外分頁打開", el("p-wild").hidden === false && el("wildBody").innerHTML.includes("海邊釣魚") && el("wildBody").innerHTML.includes("礦坑"));
  ok("寫出這一季釣得到的魚", /這一季釣得到：/.test(el("wildBody").innerHTML));
  ok("圖鑑有 9 種魚、5 種礦", (el("wildBody").innerHTML.match(/class="no"|<div><span class="em">/g) || []).length === 14);
  // 小遊戲：按中
  const ap0 = run("T.apTotal(st)");
  run("startFish()");
  ok("甩竿打開小遊戲、當下扣 2 體力", el("fishGame").hidden === false && run("T.apTotal(st)") === ap0 - 2);
  run("startFish()");
  ok("再按一次甩竿不會重開、不會再扣", run("T.apTotal(st)") === ap0 - 2);
  run("tab('farm')");
  ok("切到別的分頁小遊戲就關掉", el("fishGame").hidden === true && run("fishing === null"));
  run("tab('wild')");
  ok("回來看到竿子還在水裡", el("wildBody").innerHTML.includes("竿子還在水裡"));
  run("startFish()");
  ok("繼續釣不會再扣", run("T.apTotal(st)") === ap0 - 2);
  run("fishing.pos = fishing.zone + 1; reel()");
  ok("按中：背包多一條魚", run("Object.keys(C.FISH).some(k => st.inv[k] > 0)"));
  ok("結果卡有整句英文和語音", el("wildBody").innerHTML.includes("You caught") && el("wildBody").innerHTML.includes("catch_"));
  ok("小遊戲收起來", el("fishGame").hidden === true);
  ok("最上面顯示釣到什麼，可以聽英文", el("wildBody").innerHTML.includes('class="find"') && el("wildBody").innerHTML.includes("wordAudio("));
  // 按偏
  run("startFish(); fishing.pos = (fishing.zone + 50) % 100 < fishing.zone ? 99 : (fishing.zone > 50 ? 0 : 100); reel()");
  ok("沒按中：顯示魚跑掉了", el("wildBody").innerHTML.includes(run("C.LINES.miss")));
  const ap1 = run("T.apTotal(st)");
  run("startFish(); quitFish()");
  ok("收線放棄：體力已經用掉、竿子收回", run("T.apTotal(st)") === ap1 - 2 && el("fishGame").hidden === true && !run("st.cast"));
  // 挖礦
  run("doDig()");
  ok("挖礦：挖了一次", run("st.mine.digs") === 1 && el("wildBody").innerHTML.includes('class="find"'));
  ok("背包也列出石頭（用圖）", el("wildBody").innerHTML.includes('src="img/ore/stone.png"') && el("wildBody").innerHTML.includes(" 石頭 ×"));
  run("st.inv.copper = 2; render()");
  ok("背包裡的銅礦用圖", el("wildBody").innerHTML.includes('src="img/ore/copper.png"'));
  ok("只開第 1 層時不顯示選層", !el("wildBody").innerHTML.includes("pickFloor("));
  run("st.mine.digs = 30; render()");
  ok("開到第 3 層：三層都能選", [0, 1, 2].every(i => el("wildBody").innerHTML.includes("pickFloor(" + i + ")")) && el("wildBody").innerHTML.includes("⛏️ 礦坑・第 3 層"));
  run("pickFloor(0)");
  ok("選第 1 層：標題換了、狀態記住", el("wildBody").innerHTML.includes("⛏️ 礦坑・第 1 層") && run("st.mine.floor") === 0);
  run("pickFloor(2)");
  ok("選回最深那層", run("st.mine.floor") === null && el("wildBody").innerHTML.includes("⛏️ 礦坑・第 3 層"));
  ok("背包一次只賣 1 個", /act\(T\.sell\(st,'[a-z]+',1,C\)\)/.test(el("wildBody").innerHTML) && !/全部賣/.test(el("wildBody").innerHTML));
  run("st.inv.carrot = 3; renderShop()");
  ok("商店一次只賣 1 個、沒有全部賣", el("p-shop").innerHTML.includes("T.sell(st,'carrot',1,C)") && !/全部賣/.test(el("p-shop").innerHTML));
run("st.inv.stone = 3; renderShop()");
ok("商店有用石頭做的裝飾按鈕", el("p-shop").innerHTML.includes("T.makeDecor(st,'stonepath',C)") && el("p-shop").innerHTML.includes("T.makeDecor(st,'statue',C)"));
  // 送禮
  run("st.inv.iron = 1; openFolk('Leo')");
  ok("人物卡有送禮、列出鐵礦", el("folkBox").innerHTML.includes("送禮") && el("folkBox").innerHTML.includes("giveGift('Leo','iron')"));
  const h0 = run("st.hearts.Leo || 0");
  run("giveGift('Leo','iron')");
  ok("送了之後好感 +1、卡片寫今天送過了", run("st.hearts.Leo") === h0 + 1 && el("folkBox").innerHTML.includes("今天已經送過了"));
  run("globalThis._mh = st.hearts.Mia; st.hearts.Mia = 20; openFolk('Mia')");
  ok("好感滿了：不給送", el("folkBox").innerHTML.includes("好感已經滿了") && !el("folkBox").innerHTML.includes("giveGift('Mia'"));
  run("st.hearts.Mia = globalThis._mh");
  run("closeFolk(); tab('farm')");
}

console.log("\n── 好感任務（畫面） ──");
{
  run("st.hearts.Leo = 5; st.inv.wood = 3; render(); tab('mail')");
  ok("愛心顯示成 ❤️×N", el("p-mail").innerHTML.includes('❤️<span class="x">×5</span>') && !el("p-mail").innerHTML.includes("❤️❤️"));
  ok("可以做任務的村民有標記", el("p-mail").innerHTML.includes("📷 任務"));
  ok("相簿另外一個分頁、村民分頁不放相簿", !el("p-mail").innerHTML.includes("紀念相簿") && !!el("t-album"));
  ok("有紀念相簿 0/14", el("p-album").innerHTML.includes("紀念相簿") && el("p-album").innerHTML.includes("0/" + run("C.QUESTS.length")));
  run("openFolk('Leo')");
  ok("人物卡列出好感任務、語音、要念的句子", el("folkBox").innerHTML.includes("一起做長椅") && el("folkBox").innerHTML.includes("quest_leo-5") && el("folkBox").innerHTML.includes("Let's build it together!"));
  ok("10 顆心那個鎖著", el("folkBox").innerHTML.includes("🔒 ❤️×10"));
  run("finishQuest('leo-5')");
  ok("完成後跳出紀念照", run("!!st.photos['leo-5']") && el("folkBox").innerHTML.includes("img/photos/leo-5.png"));
  ok("剛拿到時不重複列任務", !el("folkBox").innerHTML.includes("當時的任務"));
  run("closeFolk(); tab('mail')");
  ok("相簿變 1/14", el("p-album").innerHTML.includes("1/" + run("C.QUESTS.length")) && el("p-album").innerHTML.includes("openPhoto('leo-5')"));
  run("openPhoto('leo-5')");
  ok("相簿點開有當時的任務、對話、念的句子和語音", ["當時的任務", "一起做長椅", "Let's build it together!", "quest_leo-5_say", "quest_leo-5'"].every(s => el("folkBox").innerHTML.includes(s)));
  run("closeFolk(); st.money = 50; st.inv.rice = 2; tab('shop')");
  ok("賣的金額綠色、買的金額紅色", el("p-shop").innerHTML.includes('<span class="earn">+') && el("p-shop").innerHTML.includes('<span class="spend">−'));
  run("toast('賣出 2 個，得到 4 小鎮幣')");
  ok("訊息裡得到的錢是綠色", el("toast").innerHTML.includes('<span class="earn">得到 4 小鎮幣</span>'));
  run("toast('買好了，花 3 小鎮幣')");
  ok("訊息裡花的錢是紅色", el("toast").innerHTML.includes('<span class="spend">花 3 小鎮幣</span>'));
  run("tab('farm')");
}

console.log("\n── 每顆 🔊 都有音檔 ──");
const all = [...el("p-mail").innerHTML.matchAll(/townAudio\('([^']+)'\)/g)].map(m => m[1]);
const missing = [...new Set(all)].filter(k => !fs.existsSync(path.join(__dirname, "..", "audio", "town", k + ".mp3")));
ok("村民分頁 " + new Set(all).size + " 個音檔全部存在", all.length > 10 && !missing.length, missing);
// 還沒輪到的任務、還沒搬來的村民也要先有音檔
const later = [];
Object.values(run("C.LANDMARKS")).forEach(L => L.stages.forEach(sg => sg.tasks.forEach(t => later.push("task_" + t.id))));
run("C.QUESTS").forEach(q => later.push("quest_" + q.id, "quest_" + q.id + "_say"));
Object.values(run("C.CHATS")).forEach(w => w.items.forEach(q => later.push(q.id, ...q.choices.map(o => q.id + "_" + o.id))));
Object.keys(run("C.VILLAGERS")).forEach(v => { later.push("villager_" + v, "villager_" + v + "_motto"); if (run(`C.VILLAGERS.${v}.welcome`)) later.push("arrive_" + v); });
const miss2 = later.filter(k => !fs.existsSync(path.join(__dirname, "..", "audio", "town", k + ".mp3")));
ok("廣場任務與所有村民 " + later.length + " 個音檔全部存在", !miss2.length, miss2);
run("tapThing(st.farm.fields[1].id)");
const words = [...el("sheet").innerHTML.matchAll(/wordAudio\('([^']+)'\)/g)].map(m => m[1]);
Object.values(run("C.CROPS")).concat(Object.values(run("C.DECOR"))).forEach(x => words.push(x.en));
const wm = [...new Set(words)].filter(w => !fs.existsSync(path.join(__dirname, "..", "audio", "words", w.toLowerCase().replace(/[^a-z0-9]+/g, "") + ".mp3")));
ok("作物與裝飾的單字音檔都存在", !wm.length, wm);
// 魚用畫好的圖：每種魚都要有圖，圖示走 <img>
const fm = Object.keys(run("C.FISH")).filter(k => !fs.existsSync(path.join(DIR, "img", "fish", k + ".png")));
ok("每種魚都有圖", !fm.length, fm);
const pm = run("C.QUESTS").map(q => q.id).filter(id => !fs.existsSync(path.join(DIR, "img", "photos", id + ".png")));
ok("每個好感任務都有紀念照", !pm.length, pm);
const sm = run("T.stageShots(st, C)").map(s => s.id).filter(id => !fs.existsSync(path.join(DIR, "img", "photos", id + ".png")));
ok("每一階都有紀念照", !sm.length, sm);
ok("魚的圖示用圖片、圖載不到退回 emoji", run("itemIcon('salmon')").includes('src="img/fish/salmon.png"') && run("itemIcon('salmon')").includes("onerror") && run("itemIcon('carrot')") === "🥕");

console.log("\n── 屋內與一起做家具 ──");
{
  run("tab('farm')"); run("setView('home')");
  ok("切到屋內：農莊地圖藏起來、屋內出現", el("farmView").hidden && !el("homeView").hidden && el("homeView").innerHTML.includes('class="room"'));
  ok("屋內畫了 6×4 格", (el("homeView").innerHTML.match(/class="rc/g) || []).length === 24);
  ok("擴建寫什麼時候開放", el("homeView").innerHTML.includes("🔒 小鎮集會所全部修好後"));
  ok("家具收藏列出 20 件", el("homeView").innerHTML.includes("0/20"));
  G.st.hearts.Mia = 3; G.st.inv.wood = 5; run("testBoost(10)");
  run("render()");
  ok("可以做的家具在收藏裡標 ⭐", el("homeView").innerHTML.includes("⭐ 書架"));
  run("openFolk('Mia')");
  ok("村民卡有一起做家具", el("folkBox").innerHTML.includes("一起做家具") && el("folkBox").innerHTML.includes("craft_mia-shelf"));
  ok("村民頭像有家具徽章", run("questBadge('Mia')").includes("家具"));
  run("finishCraft('mia-shelf')");
  ok("做好跳出完成畫面", el("folkBox").innerHTML.includes("一起做好了") && G.st.decorOwned.bookshelf === 1);
  run("closeFolk();tab('farm');setView('home')");
  ok("背包裡的家具列在屋內", el("homeView").innerHTML.includes("還沒擺的家具"));
  run("hmoving={type:'bookshelf'}"); run("tapRoom(2,1)");
  ok("點一格就擺好", G.st.home.items.length === 1 && G.st.home.items[0].x === 2 && el("homeView").innerHTML.includes("bookshelf.png"));
  run("tapRoom(2,1)");
  ok("點家具打開選單（搬家、收回）", el("homeView").innerHTML.includes("收回背包"));
  run(`hmoving={id:'${G.st.home.items[0].id}'}`); run("tapRoom(5,3)");
  ok("屋內搬家", G.st.home.items[0].x === 5 && G.st.home.items[0].y === 3);
  run("sel={x:6,y:6};setView('farm');sel={x:6,y:6};render()");
  ok("農莊空地不會列出家具", !el("sheet").innerHTML.includes("書架"));
  run("sel='house';render()");
  ok("點房子可以進屋", el("sheet").innerHTML.includes("setView('home')"));
  run("sel=null;setView('farm')");
  const cm = run("C.CRAFTS").flatMap(q => ["craft_" + q.id, "craft_" + q.id + "_say"]).filter(k => !fs.existsSync(path.join(__dirname, "..", "audio", "town", k + ".mp3")));
  ok("家具任務的音檔都在", !cm.length, cm);
  const im = run("C.CRAFTS").map(q => run("C.DECOR")[q.item].img).filter(f => !fs.existsSync(path.join(DIR, f)));
  ok("家具都有圖", !im.length, im);
}

console.log("\n── 看中文會保持展開 ──");
run("tab('mail')"); run("showZh('w1-mail-leo')");
ok("第一次按看中文就展開（不會被重繪收回）", /card[^"]*showzh[^>]*>[\s\S]*?Leo/.test(el("p-mail").innerHTML));

console.log("\n── 每週聊天題 ──");
{
  const keep = S.location.search;
  day("2026-10-29"); run("tab('mail')");
  const q = run("C.CHATS['2026-10-25'].items[0]");
  ok("村民分頁有本週聊天題", el("p-mail").innerHTML.includes("本週聊天題") && el("p-mail").innerHTML.includes(q.en));
  ok("沒答的聊天題讓分頁有紅點", el("t-mail").innerHTML.includes("dot"));
  const card = () => el("p-mail").innerHTML.split('<div class="card chatq').find(c => c.includes(q.en));
  ok("沒答之前：沒有「看中文」、卡片不展開中文", !card().includes("showZh(") && !/^[^"]*showzh/.test(card()));
  const ap = run("T.apTotal(st)"), inv = JSON.stringify(G.st.inv);
  run(`answerChat('${q.id}','${q.answer}')`);
  ok("答完：題目和選項的中文自動出現", /^[^"]*showzh/.test(card()) && card().includes(q.choices[0].zh));
  const a = G.st.chats[q.id];
  ok("答對有記錄、有獎勵", a && a.ok && (run("T.apTotal(st)") === ap + 5 || JSON.stringify(G.st.inv) !== inv), a);
  ok("答完顯示拿到什麼和解說", el("p-mail").innerHTML.includes("答對了！拿到") && el("p-mail").innerHTML.includes(q.why));
  ok("答過的三個選項都鎖住", (el("p-mail").innerHTML.split(`disabled onclick="answerChat('${q.id}'`).length - 1) === 3);
  ok("存檔有寫進去", JSON.parse(store.get("kidsTown.v1.test")).chats[q.id].ok === true);
  const q2 = run("C.CHATS['2026-10-25'].items[1]"), bad = q2.choices.find(o => o.id !== q2.answer).id;
  run(`answerChat('${q2.id}','${bad}')`);
  ok("答錯顯示正解綠色、選的紅色", el("p-mail").innerHTML.includes("❌ 答錯了") && el("p-mail").innerHTML.includes("choice wrongpick") && el("p-mail").innerHTML.includes("choice right"));
  const q3 = run("C.CHATS['2026-10-25'].items[4]"), who3 = run(`T.chatSpeaker(st, C.CHATS['2026-10-25'].items[4], C)`);
  ok("Rosa 還沒搬來時換成 " + who3 + " 問", who3 !== "Rosa" && el("p-mail").innerHTML.split('class="card chatq').some(c => c.includes(q3.en) && c.includes(`openFolk('${who3}')`)));
  day("2027-03-01");
  ok("沒有聊天題的週會說還在準備", el("p-mail").innerHTML.includes("這週的聊天題還在準備"));
  S.location.search = keep; run("render()");
}

console.log("\n── 匯入 ──");
const before = store.get("kidsTown.v1.test");
run(`importSave({ files: [{ text: () => Promise.resolve('{"schemaVersion":1,"student":"albert"}') }] })`);
setTimeout(() => {
  ok("別人的存檔匯入失敗，原存檔沒被動到", store.get("kidsTown.v1.test") === before);

console.log("\n── 存檔 ──");
const saved = JSON.parse(store.get("kidsTown.v1.test"));
ok("存檔寫進 localStorage", saved.schemaVersion === 1 && saved.hearts.Mia === miaH0 + 1);
run("pick('albert')"); ok("換帳號是另一份存檔", G.st.student === "albert" && G.st.hearts.Mia === undefined);
ok("家長獎勵：打開就領，訊息寫出原因", G.st.energy.receipts["award:final-w1"] && el("toast").innerHTML.includes("🎁 期末考練習第 1 週"));
{ const ap0 = run("T.apTotal(st)"); run("refresh()"); ok("家長獎勵不會重複領", run("T.apTotal(st)") === ap0); }
ok("一般帳號沒有不限量按鈕", !el("hud").innerHTML.includes("testBoost"));
const apA = run("T.apTotal(st)"); run("testBoost(50)");
ok("一般帳號就算呼叫也不會加", run("T.apTotal(st)") === apA);
run("pick('test')"); ok("換回來進度還在", G.st.hearts.Mia === miaH0 + 1);
ok("存檔帶 savedAt（雲端合併用）", !isNaN(Date.parse(JSON.parse(store.get("kidsTown.v1.test")).savedAt)));

console.log("\n── 加工機：買、擺、做、隔天收、賣、送 ──");
{
  run("pick('test')");
  day("2026-12-01");
  run("testBoost(50); st.money = 200; st.inv.carrot = 2; st.town.market = st.town.market || 0; render(); tab('shop')");
  ok("商店有加工機區和料理圖鑑", el("p-shop").innerHTML.includes("🍳 加工機") && el("p-shop").innerHTML.includes("📖 加工圖鑑"));
  ok("可以買湯鍋", el("p-shop").innerHTML.includes("T.buy(st,'pot',1,C)"));
  run("act(T.buy(st,'pot',1,C))");
  // 找一塊空地
  const spot = run("(() => { for (let y = 2; y < 10; y++) for (let x = 3; x < 16; x++) if (T.areaFree(st, x, y, 1, 1)) return [x, y]; })()");
  run(`tab('farm'); tapCell(${spot[0]},${spot[1]})`);
  ok("空地面板有「擺湯鍋」", el("sheet").innerHTML.includes("T.placeMachine(st,'pot'"));
  run(`act(T.placeMachine(st,'pot',${spot[0]},${spot[1]},C)); sel = null; render()`);
  ok("農莊畫出湯鍋", el("map").innerHTML.includes('class="machine') && el("map").innerHTML.includes("img/machine/pot.png"));
  const mid = run("st.farm.machines[0].id");
  run(`tapThing('${mid}')`);
  const sh = el("sheet").innerHTML;
  ok("湯鍋面板列出 6 道湯和做法語音", sh.includes("carrot soup") && sh.includes("rice porridge") && sh.includes("cook_carrot_soup") && !sh.includes("carrot cake"));
  ok("紅蘿蔔夠了可以按「放進去」", sh.includes(`cookDish('${mid}','carrot_soup')`));
  ok("寫出誰最愛這道", sh.includes("Rosa 的最愛"));
  run(`cookDish('${mid}','carrot_soup')`);
  ok("放進去了，格子上有 ⏳", G.st.farm.machines[0].job && el("map").innerHTML.includes("⏳"));
  run(`tapThing('${mid}')`);
  ok("面板寫明天才好、不能收回", el("sheet").innerHTML.includes("明天就好了") && !el("sheet").innerHTML.includes("storeMachine"));
  day("2026-12-02");
  ok("隔天格子變 ✅", el("map").innerHTML.includes("✅"));
  run(`tapThing('${mid}')`);
  ok("面板有收起來的按鈕", el("sheet").innerHTML.includes(`collectDish('${mid}')`));
  run(`collectDish('${mid}')`);
  ok("收到紅蘿蔔湯", G.st.inv.carrot_soup === 1 && G.st.cooked.carrot_soup === 1);
  run("tab('shop')");
  ok("出貨區有紅蘿蔔湯、圖鑑記到 1 道", el("p-shop").innerHTML.includes("T.sell(st,'carrot_soup'") && el("p-shop").innerHTML.includes("1/" + run("Object.keys(C.RECIPES).length")));
  run("st.inv.carrot_cake = 1; openFolk('Mia')");
  ok("送禮列出 Mia 的最愛紅蘿蔔蛋糕 ❤️+2", el("folkBox").innerHTML.includes("giveGift('Mia','carrot_cake')") && el("folkBox").innerHTML.includes("❤️+2"));
  const h0 = run("st.hearts.Mia || 0");
  run("giveGift('Mia','carrot_cake')");
  ok("送了好感 +2（或到上限）", G.st.hearts.Mia === Math.min(20, h0 + 2), G.st.hearts.Mia);
  run("closeFolk(); tab('farm')");
}

console.log("\n── 登入與雲端 ──");
const pushed = [];
S.cloudSave = s => pushed.push(s);
S.cloudSyncOnOpen = () => {};
run("selectStudent('albert')");
ok("登入後頂端顯示帳號和登出，不給切換", el("who").innerHTML.includes("Albert") && el("who").innerHTML.includes("登出") && !el("who").innerHTML.includes("pick("));
run("st.rev++; persist(); st.rev++; persist()");
ok("連續存檔不會每一步都推雲端", pushed.length === 0 && run("cloudTimer !== null"));
run("pushCloud(true)");
ok("切到背景時推一次", pushed.length === 1 && pushed[0] === "albert", pushed);

console.log("\n── 匯入舊存檔：村民馬上搬來 ──");
run("pick('test')");
const rawOld = JSON.parse(JSON.stringify(G.st)); rawOld.town = { plaza: 2 }; rawOld.tasks = {}; rawOld.residents = {};
run(`importSave({ files: [{ text: () => Promise.resolve(${JSON.stringify(JSON.stringify(rawOld))}) }], value: "" })`);
setTimeout(() => {
  ok("匯入兩階制存檔：Nora、Ben 直接搬來", G.st.town.plaza === 2 && !!G.st.residents.Nora && !!G.st.residents.Ben, G.st.residents);
  console.log("\n── 集會所：參與的村民名單 ──");
{
  run("Object.keys(C.VILLAGERS).forEach(v => { if (C.VILLAGERS[v].arrive) st.residents[v] = '2026-10-05'; }); ['plaza','market','harbor','restaurant','forge'].forEach(k => st.town[k] = 3); st.town.bridge = 2; tab('town')");
  ok("石橋沒修完：集會所上鎖、不列名單", el("p-town").innerHTML.includes("小鎮集會所：河上石橋全部修好後開放") && !el("p-town").innerHTML.includes("已經參與的村民"));
  run("st.town.bridge = 3; render()");
  const cards = () => (el("p-town").innerHTML.split('class="helpers">')[1] || "").split("</div>")[0];
  ok("開放後列出十位村民、都還沒參與", el("p-town").innerHTML.includes("已經參與的村民 0/10") && (cards().match(/class="off"/g) || []).length === 10);
  run("testBoost(10); act(T.doTask(st, 'hall', 'c1-clean', today(), C)); render()");
  ok("幫 Mia 做完，名單變 1/10、Mia 1/2", el("p-town").innerHTML.includes("已經參與的村民 1/10") && (cards().match(/class="off"/g) || []).length === 9 && cards().includes("Mia<br> 1/2"));
  run("st.town.hall = 4; render()");
  ok("全部修好後名單還在、10/10", el("p-town").innerHTML.includes("已經參與的村民 10/10") && el("p-town").innerHTML.includes("小鎮集會所 ✅"));
}
  console.log("\n── 農莊小木屋擴建 ──");
{
  run("closeFolk(); st.town.hall = 3; tab('farm'); setView('home')");
  ok("集會所沒修完：屋內寫什麼時候能擴建", el("homeView").innerHTML.includes("小鎮集會所全部修好後，村民們會一起來幫你擴建") && !el("homeView").innerHTML.includes("goLandmark"));
  run("st.town.hall = 4; render()");
  ok("開放後：屋內有按鈕帶去任務、寫第 2 階會變大", el("homeView").innerHTML.includes("goLandmark('cabin')") && el("homeView").innerHTML.includes("做完第 2 階就會變大"));
  run("goLandmark('cabin')");
  ok("小鎮分頁列出任務、村民名單、變大預告和故事", ["農莊小木屋", "已經參與的村民 0/10", "你的家就會變成 <b>兩個房間的家", "這次換我們來幫你"].every(s => el("p-town").innerHTML.includes(s)));
  ok("擴建前農莊上是原本的小房子", !el("map").innerHTML.includes("bighouse"));
  run("st.town.cabin = 1; C.LANDMARKS.cabin.stages[1].tasks.forEach(t => { const k = t.need.item, n = t.need.n; if (k === 'ap') testBoost(10); else if (C.DECOR[k]) st.decorOwned[k] = n; else st.inv[k] = n; }); C.LANDMARKS.cabin.stages[1].tasks.forEach(t => act(T.doTask(st, 'cabin', t.id, today(), C)))");
  ok("第 2 階做完：慶祝畫面說家變大、有進屋按鈕", G.st.home.level === 2 && el("folkBox").innerHTML.includes("你的家變大了") && el("folkBox").innerHTML.includes("進屋看看") && el("folkBox").innerHTML.includes("cabin-2.png"));
  run("closeFolk(); tab('farm'); setView('home')");
  ok("屋內變成 8×5（40 格）", (el("homeView").innerHTML.match(/class="rc/g) || []).length === 40);
  run("setView('farm')");
  ok("農莊上的房子換成新圖、剛好一個", (el("map").innerHTML.match(/class="bighouse"/g) || []).length === 1 && el("map").innerHTML.includes("house-2.png") && !el("map").innerHTML.includes("cell house"));
  run("st.town.cabin = 4; st.home.level = 3; setView('home')");
  ok("兩層樓：60 格、有樓板、寫已經最大", (el("homeView").innerHTML.match(/class="rc/g) || []).length === 60 && (el("homeView").innerHTML.match(/ slab/g) || []).length === 10 && el("homeView").innerHTML.includes("已經是最大的家了"));
  const hi = run("C.HOUSE").filter(h => h.img && !fs.existsSync(path.join(DIR, h.img)));
  ok("房子的圖都在", !hi.length, hi);
}

console.log(`\n${fail === 0 ? "✅" : "❌"} pass ${pass} / fail ${fail}\n`);
  process.exit(fail ? 1 : 0);
}, 20);
}, 50);

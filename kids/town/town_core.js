// 四季小鎮：遊戲規則核心（第一階段小樣）
//
// 這支檔案只有規則與存檔，沒有畫面，node 測試直接 require 它（kids/tools/test_town_core.js）。
// 所有動作函式都長成 act(state, ...args, today) → { ok, msg }，並直接修改 state。
// today 一律由呼叫端傳入「本地日期字串 YYYY-MM-DD」，規則裡不讀時鐘，測試才能跨日。
//
// 定案規則見設計報告《四季小鎮》：
//   體力只來自學習：完成一份 +10，每週最多 70（週六 00:00 換週），體力條上限 60，溢出進儲備。
//   另有「本週加分」額度每週 40（2026-10-13 使用者決定另外給）：本月文法每課、本月單字每單元第一次完成 +10、
//   每週綜合測驗 +10、本週作業每項 +2。
//   小鎮幣只來自出貨與委託；建築收益為零。
//   作物：種下後照天數成熟（多數 3 天），不照料也會熟，永不枯死。
//         整片田一天照料一次 1 體力；每照料一天，收成時拿到 2 個的機率 +10%。
//   一週一季：秋冬春夏四週一輪，跟課表週同步（週日開始），2026-09-20 那週是秋。
(function (root) {
  "use strict";

  var SCHEMA = 1;
  var AP_PER_TASK = 10;
  var AP_WEEKLY_CAP = 100;     // 每日練習一週最多拿 100（一份 10）
  var AP_WALLET_CAP = 60;
  var AP_BONUS_CAP = 40;        // 本週加分：文法、單字、週測、作業，跟每日練習的 100 分開算
  var BONUS = { grammar: 10, vocab: 10, test: 10, homework: 2, exam: 20 };
  var CHAT_AP = 5, CHAT_SEEDS = 3;   // 每週聊天題答對：一半機會 ⚡5、一半機會種子 3 顆（不算在 100／40 的額度裡）
  var GROW_DAYS = 3;
  var MAX_FIELDS = 8;          // 一開始最多 8 片田
  var HEART_MAX = 20;          // 好感最多 20 顆（5、10、15、20 各有一個好感任務）
  var FIELD_BONUS_MAX = 8;     // 每修好一階（任何地標）多 1 片，最多再多 8 片
  var CARE_GROUP = 8;          // 照料費：每 8 片田 1 體力（8 片以內就是 1）
  var MAX_DECOR = 48;
  var W = 16, H = 12;
  var SEASON_ANCHOR = "2026-09-20";           // 秋季第一週的週日
  var SEASONS = ["秋", "冬", "春", "夏"];
  // 從這天起完成的每日練習才補發體力（小樣上線日）
  var TOWN_START = "2026-10-05";

  // ── 日期 ────────────────────────────────────────────────────────────────
  function parse(s) { var p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function ymd(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return ymd(d); }
  function dayDiff(a, b) { return Math.round((parse(b) - parse(a)) / 86400000); }
  // 體力週：跟 week_key.js 同一個定義 —— 最近一個週六
  function apWeek(s) { var d = parse(s); return addDays(s, -((d.getDay() + 1) % 7)); }
  // 課表週：週日開始
  function contentWeek(s) { var d = parse(s); return addDays(s, -d.getDay()); }
  function season(s) {
    var w = Math.floor(dayDiff(SEASON_ANCHOR, contentWeek(s)) / 7);
    return SEASONS[((w % 4) + 4) % 4];
  }

  // ── 地圖 ────────────────────────────────────────────────────────────────
  // 固定地形：最下兩排是河，左上 2×2 是家，第一排是通往小鎮的路。其餘是自由配置區。
  function terrainAt(x, y) {
    if (y >= 10) return "water";
    if (x <= 1 && y <= 1) return "house";
    if (y === 0) return "path";
    if (x === 2 && y === 1) return "bin";       // 出貨箱
    return "free";
  }
  function inBounds(x, y) { return x >= 0 && y >= 0 && x < W && y < H; }

  // ── 新存檔 ──────────────────────────────────────────────────────────────
  function newState(student, today) {
    return {
      schemaVersion: SCHEMA, student: student, createdAt: today, rev: 0,
      energy: { wallet: 0, reserve: 0, week: apWeek(today), weekEarned: 0, receipts: {} },
      money: 0,
      inv: { carrot_seed: 0, potato_seed: 0, corn_seed: 0, pumpkin_seed: 0, tomato_seed: 0,
             rice: 0, carrot: 0, potato: 0, corn: 0, pumpkin: 0, tomato: 0, wood: 0, stone: 0,
             // 魚（要跟 town_content.js 的 FISH 一致）
             sardine: 0, crab: 0, shrimp: 0, tuna: 0, eel: 0, salmon: 0, squid: 0, octopus: 0, pufferfish: 0,
             // 礦（MINERALS）
             copper: 0, iron: 0, gold: 0, quartz: 0, amethyst: 0,
             // 料理（RECIPES）
             carrot_soup: 0, potato_soup: 0, corn_soup: 0, pumpkin_soup: 0, tomato_soup: 0, rice_porridge: 0,
             carrot_cake: 0, pumpkin_pie: 0, corn_bread: 0, french_fries: 0, pizza: 0, smoked_fish: 0,
             copper_bar: 0, iron_bar: 0, gold_bar: 0 },
      dex: {},                   // 圖鑑：釣到／挖到過幾次 { 物品: 次數 }
      mine: { digs: 0, floor: null }, // digs＝挖了幾次（決定最深開到第幾層）；floor＝現在選在哪一層（null＝最深那層）
      gifts: {},                 // 送禮：{ 村民: 最後送的那天 }，一天一次
      photos: {},                // 好感任務拿到的紀念照 { 任務id: 那天 }
      stagePhotos: {},           // 修好一階拿到的紀念照 { "plaza-1": 那天 }；照片本身看 town 修到第幾階
      decorOwned: {},
      farm: {
        fields: [{ id: "f1", x: 4, y: 3, crop: null, plantedDate: null, careDates: [] }],
        decor: [], lastCare: null,
        machines: [],            // 加工機 { id: "m3", type, x, y, job: null | { recipe, start } }
      },
      machinesOwned: {},         // 買了還沒擺出去的加工機 { 種類: 台數 }
      cooked: {},                // 料理圖鑑：做過幾次 { 料理: 次數 }
      home: { level: 1, items: [] },   // 屋內：level＝房子第幾級（HOUSE），items＝擺著的家具 { id: "h3", type, x, y }
      crafts: {},                // 跟村民一起做的家具 { 任務id: 那天 }
      town: { plaza: 0 },        // 每個地標修好了幾階
      tasks: {},                 // 這一階交過的任務 { 任務id: { date } }；更早的階段整階算完成
      residents: {},             // 後來搬來的村民 { 名字: 搬來那天 }；Mia、Leo 一開始就在
      cards: {}, stories: {}, hearts: {}, quests: {},
      chats: {},         // 每週聊天題：{ 題目id: { date, choice, ok, got } }，每題只能答一次
      book: {},          // 生活冊：{ 週日日期: [ { date, text, en } ] }
      log: [],
      nextId: 2,
    };
  }

  function note(st, today, text, en) {
    var wk = contentWeek(today);
    (st.book[wk] = st.book[wk] || []).push({ date: today, text: text, en: en || "" });
    st.log.unshift({ date: today, text: text });
    if (st.log.length > 40) st.log.length = 40;
  }
  var fail = function (msg) { return { ok: false, msg: msg }; };
  var done = function (st, msg) { st.rev++; return { ok: true, msg: msg }; };

  // ── 體力 ────────────────────────────────────────────────────────────────
  function apTotal(st) { return st.energy.wallet + st.energy.reserve; }
  function rollWeek(st, today) {
    var wk = apWeek(today);
    if (st.energy.week !== wk) { st.energy.week = wk; st.energy.weekEarned = 0; }
  }
  // 學習完成 → 體力。同一個 activityId 只發一次。週上限以「學習那天」所屬的週計，
  // 這樣上週做的練習這週才打開小鎮補發，也不會吃掉這週的額度。
  // bonus＝true 時算「本週加分」額度（40），否則算每日練習的 100
  function grant(st, activityId, amount, learnedOn, bonus) {
    if (st.energy.receipts[activityId]) return fail("已經領過");
    var e = st.energy, wk = apWeek(learnedOn), key = bonus ? "bonusByWeek" : "byWeek", cap = bonus ? AP_BONUS_CAP : AP_WEEKLY_CAP;
    e[key] = e[key] || {};
    var used = e[key][wk] || 0;
    var give = Math.max(0, Math.min(amount, cap - used));
    e[key][wk] = used + give;
    e.receipts[activityId] = { on: learnedOn, amount: give };
    var room = Math.max(0, AP_WALLET_CAP - e.wallet);
    var toWallet = Math.min(give, room);
    e.wallet += toWallet;
    e.reserve += give - toWallet;
    if (!bonus && wk === e.week) e.weekEarned = e.byWeek[wk];
    st.rev++;
    return { ok: true, amount: give, capped: give < amount };
  }
  function spend(st, n) {
    if (apTotal(st) < n) return false;
    var e = st.energy, a = Math.min(e.wallet, n);
    e.wallet -= a; e.reserve -= (n - a);
    // 隨身用掉之後，從儲備補回隨身條（畫面上只是一個數字移動，總量不變）
    var refill = Math.min(e.reserve, AP_WALLET_CAP - e.wallet);
    e.wallet += refill; e.reserve -= refill;
    return true;
  }
  // 讀 kidsProgress 的每日練習完成紀錄，補發還沒發的體力。
  // 完成紀錄本來就跟著雲端同步，所以換裝置打開小鎮也拿得到。
  // 週上限與上線日一律看「實際完成那天」（claimedAt），不看題目日期：
  // 週一補做上週五的題目，算在這週；同一天補做八份舊題，也只能拿到這週剩下的額度。
  // 去重用完整的完成紀錄鍵，同一天兩份不同練習各算一份。
  function completedOn(v, fallback) {
    var t = v && v.claimedAt && Date.parse(v.claimedAt);
    return t ? ymd(new Date(t)) : fallback;
  }
  function syncFromProgress(st, progress) {
    var claimed = (progress && progress.coins && progress.coins.claimedDrills) || {};
    var got = 0;
    Object.keys(claimed).sort().forEach(function (k) {
      var date = k.split("::")[0];
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
      var on = completedOn(claimed[k], date);
      if (on < TOWN_START) return;
      var r = grant(st, "daily:" + k, AP_PER_TASK, on);
      if (r.ok) got += r.amount;
    });
    // 本週加分：每一項只發一次，日期用紀錄上的完成日；小鎮上線前做的不算
    var bonus = function (id, amount, on) {
      if (!DATE_RE.test(on) || on < TOWN_START) return;
      var r = grant(st, id, amount, on, true);
      if (r.ok) got += r.amount;
    };
    var nodes = (progress && progress.grammar && progress.grammar.nodes) || {};
    Object.keys(nodes).sort().forEach(function (id) { bonus("grammar:" + id, BONUS.grammar, String((nodes[id] || {}).lastAt || "")); });
    var units = (progress && progress.vocab && progress.vocab.units) || {};
    Object.keys(units).sort().forEach(function (id) { bonus("vocab:" + id, BONUS.vocab, String((units[id] || {}).lastAt || "")); });
    ((progress && progress.weeklyTests) || []).forEach(function (t) { if (t && t.week) bonus("test:" + t.week, BONUS.test, String(t.at || "")); });
    // 模擬考：每一份只算第一次交卷
    var exams = (progress && progress.exams) || {};
    Object.keys(exams).sort().forEach(function (id) { bonus("exam:" + id, BONUS.exam, String((exams[id] || {}).at || "")); });
    var hw = (progress && progress.homework && progress.homework.weeks) || {};
    Object.keys(hw).sort().forEach(function (wk) {
      ["write", "speak"].forEach(function (kind) {
        var items = (hw[wk] && hw[wk][kind]) || {};
        Object.keys(items).sort().forEach(function (id) { bonus("hw:" + wk + ":" + kind + ":" + id, BONUS.homework, String((items[id] || {}).at || "")); });
      });
    });
    return got;
  }

  // ── 田地 ────────────────────────────────────────────────────────────────
  // 成長看種下幾天（f.days，種的時候從作物表抄過來）；照料不影響成熟時間
  function cropDays(f) { return f.days || GROW_DAYS; }
  function growth(f, today) {
    if (!f.crop || !f.plantedDate) return 0;
    return Math.max(0, Math.min(dayDiff(f.plantedDate, today), cropDays(f)));
  }
  function isRipe(f, today) { return !!f.crop && growth(f, today) >= cropDays(f); }
  // 收成 2 個的機率（%）：成熟前每照料一天 +CARE_BONUS
  function careDays(f) {
    if (!f.crop || !f.plantedDate) return 0;
    var ripeOn = addDays(f.plantedDate, cropDays(f));
    return f.careDates.filter(function (d) { return d >= f.plantedDate && d < ripeOn; }).length;
  }
  function doubleChance(f, C) { return Math.min(100, careDays(f) * ((C && C.CARE_BONUS) || 10)); }
  // 擲骰固定由「誰、哪片田、哪天種的」決定：重新整理頁面也不會變，不能重抽
  function roll(st, f) {
    var s = st.student + "|" + f.id + "|" + f.plantedDate, h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h % 100;
  }
  // 種子／裝飾有沒有開賣：unlock 寫的每個地標都要修到那一階
  function unlocked(st, thing) {
    var u = thing && thing.unlock;
    return !u || Object.keys(u).every(function (k) { return (st.town[k] || 0) >= u[k]; });
  }
  function caredToday(f, today) { return f.careDates.indexOf(today) >= 0; }

  function occupied(st, x, y, ignoreId) {
    var hit = null;
    st.farm.fields.forEach(function (f) {
      if (f.id !== ignoreId && x >= f.x && x <= f.x + 1 && y >= f.y && y <= f.y + 1) hit = f.id;
    });
    st.farm.decor.forEach(function (d) { if (d.id !== ignoreId && d.x === x && d.y === y) hit = d.id; });
    (st.farm.machines || []).forEach(function (m) { if (m.id !== ignoreId && m.x === x && m.y === y) hit = m.id; });
    return hit;
  }
  function areaFree(st, x, y, w, h, ignoreId) {
    for (var dy = 0; dy < h; dy++) for (var dx = 0; dx < w; dx++) {
      var cx = x + dx, cy = y + dy;
      if (!inBounds(cx, cy) || terrainAt(cx, cy) !== "free" || occupied(st, cx, cy, ignoreId)) return false;
    }
    return true;
  }
  // 田的上限：8 片＋修好的階數（所有地標加起來，最多 +8）
  function stagesBuilt(st) { var n = 0; Object.keys(st.town).forEach(function (k) { n += st.town[k] || 0; }); return n; }
  function maxFields(st) { return MAX_FIELDS + Math.min(FIELD_BONUS_MAX, stagesBuilt(st)); }
  function addField(st, x, y) {
    var cap = maxFields(st);
    if (st.farm.fields.length >= cap) {
      return fail("田最多 " + cap + " 片" + (cap < MAX_FIELDS + FIELD_BONUS_MAX ? "，小鎮每修好一階可以多開一片" : ""));
    }
    if (!areaFree(st, x, y, 2, 2)) return fail("這裡放不下 2×2 的田");
    st.farm.fields.push({ id: "f" + (st.nextId++), x: x, y: y, crop: null, plantedDate: null, careDates: [] });
    return done(st, "開了一片新田");
  }
  // 搬動田或裝飾：免費，田裡的作物和成長紀錄跟著走
  function move(st, id, x, y) {
    var f = st.farm.fields.find(function (q) { return q.id === id; });
    if (f) {
      if (!areaFree(st, x, y, 2, 2, id)) return fail("這裡放不下");
      f.x = x; f.y = y; return done(st, "搬好了");
    }
    var d = st.farm.decor.find(function (q) { return q.id === id; }) || st.farm.machines.find(function (q) { return q.id === id; });
    if (d) {
      if (!areaFree(st, x, y, 1, 1, id)) return fail("這裡放不下");
      d.x = x; d.y = y; return done(st, "搬好了");
    }
    return fail("找不到要搬的東西");
  }

  function plant(st, fieldId, crop, today, C) {
    var f = st.farm.fields.find(function (q) { return q.id === fieldId; });
    if (!f) return fail("找不到這片田");
    if (f.crop) return fail("這片田已經種了東西");
    var info = C.CROPS[crop];
    if (!info) return fail("沒有這種種子");
    if (!unlocked(st, info)) return fail(info.zh + "還沒開賣");
    if (!info.freeSeed && (st.inv[crop + "_seed"] || 0) < 1) return fail("沒有" + info.zh + "種子，先去商店買");
    if (!spend(st, C.COST.plant)) return fail("體力不夠（播種要 " + C.COST.plant + "）");
    if (!info.freeSeed) st.inv[crop + "_seed"]--;
    f.crop = crop; f.plantedDate = today; f.careDates = []; f.days = info.days || GROW_DAYS;
    return done(st, "種下了 " + info.en + "，" + f.days + " 天後成熟");
  }
  // 照料：整座農莊一天一次，每 8 片田收 1 體力。當天新種的也算進今天的照料；
  // 今天已經付過的份不再收（例如先照料 3 片、再種 2 片來照料，還在 8 片以內就免費）。
  function paidToday(st, today) {
    var p = st.farm.carePaid;
    if (p && p.date === today) return p.n;
    return st.farm.lastCare === today ? 1 : 0;              // 舊存檔沒有 carePaid：今天照料過就算付過 1 份
  }
  function careCost(st, today, C) {
    var growing = st.farm.fields.filter(function (f) { return f.crop && !isRipe(f, today) && !caredToday(f, today); }).length;
    if (!growing) return 0;
    var cared = st.farm.fields.filter(function (f) { return caredToday(f, today); }).length;
    return Math.max(0, Math.ceil((cared + growing) / CARE_GROUP) - paidToday(st, today)) * C.COST.care;
  }
  function care(st, today, C) {
    var growing = st.farm.fields.filter(function (f) { return f.crop && !isRipe(f, today) && !caredToday(f, today); });
    if (!growing.length) {
      return fail(st.farm.lastCare === today ? "今天已經照料過了，明天再來看它們長大" : "現在沒有需要照料的作物");
    }
    var cost = careCost(st, today, C);
    if (!spend(st, cost)) return fail("體力不夠（照料要 " + cost + "）");
    var paid = paidToday(st, today) + cost / C.COST.care;
    growing.forEach(function (f) { f.careDates.push(today); });
    st.farm.lastCare = today;
    st.farm.carePaid = { date: today, n: paid };
    return done(st, "照料了 " + growing.length + " 片田，收成 2 個的機率 +" + ((C && C.CARE_BONUS) || 10) + "%" + (cost ? "" : "（今天已付過照料費）"));
  }
  function harvest(st, fieldId, today, C) {
    var f = st.farm.fields.find(function (q) { return q.id === fieldId; });
    if (!f || !isRipe(f, today)) return fail("還沒成熟");
    var crop = f.crop, n = roll(st, f) < doubleChance(f, C) ? 2 : 1;
    st.inv[crop] = (st.inv[crop] || 0) + n;
    f.crop = null; f.plantedDate = null; f.careDates = []; delete f.days;
    var first = !st.firstHarvest;
    st.firstHarvest = st.firstHarvest || today;
    note(st, today, (first ? "第一次收成！" : n > 1 ? "大豐收！" : "收成了 ") + C.CROPS[crop].zh + (n > 1 ? " ×2" : ""), "a " + C.CROPS[crop].en);
    var r = done(st, n > 1 ? "🎉 大豐收！收成了 2 個 " + C.CROPS[crop].en : "收成了 1 個 " + C.CROPS[crop].en);
    r.n = n; return r;
  }

  // ── 買賣與採集 ──────────────────────────────────────────────────────────
  function qty(n) { return typeof n === "number" && isFinite(n) && n >= 1 && Math.floor(n) === n; }
  function sell(st, item, n, C) {
    if (!qty(n)) return fail("數量不對");
    var price = C.SELL[item];
    if (!price) return fail("這個不能賣");
    if ((st.inv[item] || 0) < n) return fail("數量不夠");
    st.inv[item] -= n; st.money += price * n;
    return done(st, "賣出 " + n + " 個，得到 " + price * n + " 小鎮幣");
  }
  function buy(st, item, n, C) {
    if (!qty(n)) return fail("數量不對");
    var price = C.BUY[item];
    if (!price) return fail("商店沒有賣這個");
    if (C.MACHINES && C.MACHINES[item]) return buyMachine(st, item, n, price, C);
    var thing = C.DECOR[item] || C.CROPS[item.replace(/_seed$/, "")];
    if (!unlocked(st, thing)) return fail("還沒開賣");
    if (st.money < price * n) return fail("小鎮幣不夠");
    st.money -= price * n;
    if (C.DECOR[item]) st.decorOwned[item] = (st.decorOwned[item] || 0) + n;
    else st.inv[item] = (st.inv[item] || 0) + n;
    return done(st, "買好了，花 " + price * n + " 小鎮幣");
  }
  // 用材料做裝飾（DECOR 有 make 的，例如石板路）：一次做一個，材料從背包扣，不花小鎮幣
  function makeDecor(st, type, C) {
    var dd = C.DECOR[type];
    if (!dd || !dd.make) return fail("這個不能自己做");
    if (!unlocked(st, dd)) return fail("還不能做");
    var short = dd.make.filter(function (nd) { return haveOf(st, nd.item, C) < nd.n; })[0];
    if (short) return fail("還差 " + (short.n - haveOf(st, short.item, C)) + " 個" + (C.NAME[short.item] || short.item));
    dd.make.forEach(function (nd) { take(st, nd.item, nd.n, C); });
    st.decorOwned[type] = (st.decorOwned[type] || 0) + 1;
    return done(st, "做好了" + dd.zh + "，在背包裡，可以擺在農莊");
  }

  // ── 加工機與料理 ────────────────────────────────────────────────────────
  // 加工機：商店買 → 背包（machinesOwned）→ 擺到農莊空地。每種最多 MACHINE_MAX 台（背包＋農莊）。
  // 放材料扣 COST.cook 體力；放進去那天之後（日期換日）才能收。晚收不會壞，一台一次一份。
  function machineCount(st, type) {
    return (st.machinesOwned[type] || 0) + st.farm.machines.filter(function (m) { return m.type === type; }).length;
  }
  function buyMachine(st, type, n, price, C) {
    var mc = C.MACHINES[type], max = C.MACHINE_MAX || 2;
    if (!unlocked(st, mc)) return fail("還沒開賣");
    if (machineCount(st, type) + n > max) return fail(mc.zh + "最多 " + max + " 台");
    if (st.money < price * n) return fail("小鎮幣不夠");
    st.money -= price * n;
    st.machinesOwned[type] = (st.machinesOwned[type] || 0) + n;
    return done(st, "買好了，花 " + price * n + " 小鎮幣。到農莊點一塊空地把" + mc.zh + "擺出來");
  }
  function placeMachine(st, type, x, y, C) {
    if (!C.MACHINES[type]) return fail("沒有這種加工機");
    if ((st.machinesOwned[type] || 0) < 1) return fail("背包裡沒有" + C.MACHINES[type].zh);
    if (!areaFree(st, x, y, 1, 1)) return fail("這裡放不下");
    st.machinesOwned[type]--;
    st.farm.machines.push({ id: "m" + (st.nextId++), type: type, x: x, y: y, job: null });
    return done(st, "擺好了" + C.MACHINES[type].zh + "，點它就能用");
  }
  function storeMachine(st, id) {
    var i = st.farm.machines.findIndex(function (m) { return m.id === id; });
    if (i < 0) return fail("找不到");
    if (st.farm.machines[i].job) return fail("裡面還有東西，做好收起來才能收回");
    var m = st.farm.machines.splice(i, 1)[0];
    st.machinesOwned[m.type] = (st.machinesOwned[m.type] || 0) + 1;
    return done(st, "收回背包了");
  }
  function machineOf(st, id) { return st.farm.machines.find(function (m) { return m.id === id; }) || null; }
  // 做好了沒：放進去之後過了一天
  function machineReady(m, today) { return !!(m && m.job) && dayDiff(m.job.start, today) >= 1; }
  // 這種機器做得出來的料理（含還沒開放的，畫面上要列出來告訴他怎麼開）
  function recipesFor(type, C) {
    return Object.keys(C.RECIPES).filter(function (k) { return C.RECIPES[k].machine === type; });
  }
  function fishPlan(st, n, C) {
    var out = [];
    Object.keys(C.FISH).sort(function (a, b) { return (C.SELL[a] || 0) - (C.SELL[b] || 0) || (a < b ? -1 : 1); }).forEach(function (k) {
      var use = Math.min(n, st.inv[k] || 0);
      if (use) { out.push({ k: k, n: use }); n -= use; }
    });
    return out;
  }
  function cook(st, id, recipe, today, C, opts) {
    var m = machineOf(st, id);
    if (!m) return fail("找不到這台加工機");
    if (m.job) return fail(machineReady(m, today) ? "裡面的東西做好了，先收起來" : "還在做，明天再來");
    var rc = C.RECIPES[recipe];
    if (!rc || rc.machine !== m.type) return fail(C.MACHINES[m.type].zh + "不能做這個");
    if (!unlocked(st, rc)) return fail(rc.zh + "還不能做");
    if (apTotal(st) < C.COST.cook) return fail("體力不夠（加工要 " + C.COST.cook + "）");
    var bought = 0;
    if (opts && opts.buy) {
      var other = rc.needs.filter(function (nd) { return haveOf(st, nd.item, C) < nd.n && !fillCost(st, nd.item, nd.n, C); });
      if (other.length) return fail("還差 " + other.map(function (nd) { return (nd.n - haveOf(st, nd.item, C)) + " " + (C.NAME[nd.item] || nd.item); }).join("、") + "（不能用小鎮幣補）");
      var f = craftFill(st, rc, C);
      if (f && st.money < f.cost) return fail("小鎮幣不夠（補齊要 " + f.cost + " 幣）");
      rc.needs.forEach(function (nd) {
        if (haveOf(st, nd.item, C) >= nd.n) return;
        bought += fillCost(st, nd.item, nd.n, C).cost;
        fillUp(st, nd.item, nd.n, C);
      });
    }
    var miss = rc.needs.filter(function (nd) { return haveOf(st, nd.item, C) < nd.n; });
    if (miss.length) return fail("還差 " + miss.map(function (nd) { return (nd.n - haveOf(st, nd.item, C)) + " " + (C.NAME[nd.item] || nd.item); }).join("、"));
    spend(st, C.COST.cook);
    rc.needs.forEach(function (nd) { take(st, nd.item, nd.n, C); });
    m.job = { recipe: recipe, start: today };
    return done(st, (bought ? "花 " + bought + " 小鎮幣補齊，" : "") + "放進" + C.MACHINES[m.type].zh + "了，明天就能收 " + rc.en);
  }
  function collect(st, id, today, C) {
    var m = machineOf(st, id);
    if (!m || !m.job) return fail("裡面沒有東西");
    if (!machineReady(m, today)) return fail("還在做，明天再來");
    var k = m.job.recipe, rc = C.RECIPES[k], first = !st.cooked[k];
    m.job = null;
    st.inv[k] = (st.inv[k] || 0) + 1;
    st.cooked[k] = (st.cooked[k] || 0) + 1;
    note(st, today, (first ? "第一次做出" : "做好了") + rc.zh, rc.en);
    var r = done(st, (first ? (rc.kind === "bar" ? "📖 新的金屬條！" : "📖 新料理！") : "") + "做好了 " + rc.en + "（" + rc.zh + "）");
    r.dish = k; r.first = first; return r;
  }
  // 主線階段數：extra＝true 的是修好之後才加的番外階段（有限定裝飾），不擋下一個地標
  function coreStages(L) { return L.stages.filter(function (sg) { return !sg.extra; }).length; }
  // 地標開放了沒：after 寫的前一個地標主線要全部修好（番外不算）
  function landmarkOpen(st, key, C) {
    var L = C.LANDMARKS[key];
    return !!L && (!L.after || (st.town[L.after] || 0) >= coreStages(C.LANDMARKS[L.after]));
  }
  // 這一階還沒交的任務，總共還要多少某種材料（只算開放中地標的目前這一階，跟畫面上列出來的一致）
  function materialNeed(st, item, C) {
    var need = 0;
    Object.keys(C.LANDMARKS).forEach(function (k) {
      if (!landmarkOpen(st, k, C)) return;
      var sg = C.LANDMARKS[k].stages[st.town[k] || 0];
      if (sg) sg.tasks.forEach(function (t) { if (!st.tasks[t.id] && t.need.item === item) need += t.need.n; });
    });
    return need;
  }
  // 下一個目標：第一個還沒修完的地標的這一階（給農莊頁的目標卡）
  function nextGoal(st, C) {
    var keys = Object.keys(C.LANDMARKS).filter(function (k) { return landmarkOpen(st, k, C); });
    // 主線還沒修完的優先；主線都好了才輪到番外階段
    var key = keys.find(function (k) { return (st.town[k] || 0) < coreStages(C.LANDMARKS[k]); }) ||
              keys.find(function (k) { return (st.town[k] || 0) < C.LANDMARKS[k].stages.length; });
    return key ? stageView(st, key, C) : null;
  }
  function gather(st, material, today, C) {
    if (material !== "wood" && material !== "stone") return fail("沒有這種材料");
    if (!spend(st, C.COST.gather)) return fail("體力不夠（採集要 " + C.COST.gather + "）");
    st.inv[material]++;
    return done(st, "採到 1 份 " + material);
  }
  function placeDecor(st, type, x, y, today, C) {
    if ((st.decorOwned[type] || 0) < 1) return fail("背包裡沒有這個裝飾");
    if (C && C.DECOR[type] && C.DECOR[type].indoor) return fail("這是家具，要擺在屋子裡");
    if (st.farm.decor.length >= MAX_DECOR) return fail("裝飾最多 " + MAX_DECOR + " 件");
    if (!areaFree(st, x, y, 1, 1)) return fail("這裡放不下");
    st.decorOwned[type]--;
    st.farm.decor.push({ id: "d" + (st.nextId++), type: type, x: x, y: y });
    var came = (today && C) ? arrive(st, today, C) : [];
    var r = done(st, "擺好了" + (came.length ? "　🏠 " + came.join("、") + " 搬來小鎮了！" : ""));
    r.arrived = came; return r;
  }
  function storeDecor(st, id) {
    var i = st.farm.decor.findIndex(function (d) { return d.id === id; });
    if (i < 0) return fail("找不到");
    var d = st.farm.decor.splice(i, 1)[0];
    st.decorOwned[d.type] = (st.decorOwned[d.type] || 0) + 1;
    return done(st, "收回背包了");
  }

  // ── 我的家：屋內家具 ────────────────────────────────────────────────────
  // 屋子大小看 home.level（C.HOUSE 第幾級），每格放一件家具。只有 indoor 的家具能擺進來。
  function houseLevel(st, C) { return C.HOUSE[Math.max(1, Math.min(st.home.level, C.HOUSE.length)) - 1]; }
  function homeAt(st, x, y, ignoreId) {
    var hit = null;
    st.home.items.forEach(function (d) { if (d.id !== ignoreId && d.x === x && d.y === y) hit = d.id; });
    return hit;
  }
  function homeFree(st, x, y, C, ignoreId) {
    var L = houseLevel(st, C);
    return x >= 0 && y >= 0 && x < L.w && y < L.h && x === Math.floor(x) && y === Math.floor(y) && !homeAt(st, x, y, ignoreId);
  }
  function placeHome(st, type, x, y, C) {
    var dd = C.DECOR[type];
    if (!dd) return fail("沒有這個東西");
    if (!dd.indoor) return fail("這個要擺在外面的農莊");
    if ((st.decorOwned[type] || 0) < 1) return fail("背包裡沒有" + dd.zh);
    if (!homeFree(st, x, y, C)) return fail("這裡放不下");
    st.decorOwned[type]--;
    st.home.items.push({ id: "h" + (st.nextId++), type: type, x: x, y: y });
    return done(st, "把" + dd.zh + "擺好了");
  }
  function moveHome(st, id, x, y, C) {
    var d = st.home.items.find(function (q) { return q.id === id; });
    if (!d) return fail("找不到要搬的家具");
    if (!homeFree(st, x, y, C, id)) return fail("這裡放不下");
    d.x = x; d.y = y;
    return done(st, "搬好了");
  }
  function storeHome(st, id) {
    var i = st.home.items.findIndex(function (q) { return q.id === id; });
    if (i < 0) return fail("找不到");
    var d = st.home.items.splice(i, 1)[0];
    st.decorOwned[d.type] = (st.decorOwned[d.type] || 0) + 1;
    return done(st, "收回背包了");
  }
  // 擴建：地標階段寫了 house: N，做完就升到第 N 級（農莊小木屋）。等級一律由修好的階段算出來，變大不會動到已經擺好的家具。
  function nextHouse(st, C) { return C.HOUSE[st.home.level] || null; }
  function builtHouse(st, C) {
    var lv = 1;
    Object.keys(C.LANDMARKS).forEach(function (k) {
      C.LANDMARKS[k].stages.forEach(function (sg, i) { if (sg.house && (st.town[k] || 0) > i) lv = Math.max(lv, sg.house); });
    });
    return Math.min(lv, C.HOUSE.length);
  }
  // 某個地標接下來哪一階會讓家變大：{ stage: 第幾階, house: HOUSE 那一級 }，沒有就 null
  function houseAhead(st, key, C) {
    var sgs = C.LANDMARKS[key].stages;
    for (var i = st.town[key] || 0; i < sgs.length; i++) if (sgs[i].house) return { stage: i + 1, house: C.HOUSE[sgs[i].house - 1] };
    return null;
  }

  // ── 跟村民一起做家具 ────────────────────────────────────────────────────
  // 狀態：done（做好了）、ready（可以做）、locked（還沒搬來、好感不夠，或第 1 件還沒做）
  function craftOf(id, C) { return (C.CRAFTS || []).find(function (q) { return q.id === id; }) || null; }
  function craftState(st, q, C) {
    if (st.crafts[q.id]) return "done";
    if (!isResident(st, q.by, C) || (st.hearts[q.by] || 0) < q.at || (q.after && !st.crafts[q.after])) return "locked";
    return "ready";
  }
  // 缺的作物和魚（指定魚種）用小鎮幣補齊要多少錢；沒有缺、或缺的東西有補不了的就回傳 null
  function craftFill(st, q, C) {
    var cost = 0, any = false;
    for (var i = 0; i < q.needs.length; i++) {
      var nd = q.needs[i];
      if (haveOf(st, nd.item, C) >= nd.n) continue;
      var f = fillCost(st, nd.item, nd.n, C);
      if (!f) return null;
      cost += f.cost; any = true;
    }
    return any ? { cost: cost } : null;
  }
  function doCraft(st, id, today, C, opts) {
    var q = craftOf(id, C);
    if (!q) return fail("沒有這件家具");
    var s = craftState(st, q, C);
    if (s === "done") return fail("這件已經做好了");
    if (s === "locked") {
      if (!isResident(st, q.by, C)) return fail(q.by + " 還沒搬來");
      if (q.after && !st.crafts[q.after]) return fail("先跟 " + q.by + " 做完" + C.DECOR[craftOf(q.after, C).item].zh);
      return fail(q.by + " 的好感要 " + q.at + " 顆心才能一起做");
    }
    var bought = 0;
    if (opts && opts.buy) {
      var f = craftFill(st, q, C);
      if (!f) return fail("缺的東西不能用小鎮幣補");
      // 要交的東西裡也有小鎮幣的話，補完之後錢還要夠交
      var moneyNeed = q.needs.filter(function (nd) { return nd.item === "money"; }).reduce(function (a, nd) { return a + nd.n; }, 0);
      if (st.money < f.cost + moneyNeed) return fail("小鎮幣不夠（補齊要 " + f.cost + " 幣" + (moneyNeed ? "，還要交 " + moneyNeed + " 幣" : "") + "）");
      // 補之前先確認其他東西都夠，免得錢花了還是交不出去
      var other = q.needs.filter(function (nd) { return haveOf(st, nd.item, C) < nd.n && !fillCost(st, nd.item, nd.n, C); });
      if (other.length) return fail("還差 " + other.map(function (nd) { return (nd.n - haveOf(st, nd.item, C)) + " " + (C.NAME[nd.item] || nd.item); }).join("、"));
      q.needs.forEach(function (nd) {
        if (haveOf(st, nd.item, C) >= nd.n) return;
        bought += fillCost(st, nd.item, nd.n, C).cost;
        fillUp(st, nd.item, nd.n, C);
      });
    }
    var miss = q.needs.filter(function (nd) { return haveOf(st, nd.item, C) < nd.n; });
    if (miss.length) return fail("還差 " + miss.map(function (nd) { return (nd.n - haveOf(st, nd.item, C)) + " " + (C.NAME[nd.item] || nd.item); }).join("、"));
    q.needs.forEach(function (nd) { take(st, nd.item, nd.n, C); });
    st.crafts[q.id] = today;
    st.decorOwned[q.item] = (st.decorOwned[q.item] || 0) + 1;
    st.hearts[q.by] = Math.min(HEART_MAX, (st.hearts[q.by] || 0) + 1);
    var dd = C.DECOR[q.item];
    note(st, today, "跟 " + q.by + " 一起做了" + dd.zh, q.say);
    var came = arrive(st, today, C);
    st.rev++;
    return { ok: true, msg: (bought ? "花 " + bought + " 小鎮幣補齊，" : "") + "跟 " + q.by + " 一起做好了 " + dd.en + "（" + dd.zh + "）！❤️ +1　到農莊的 🏠 屋內就能擺",
             craft: q.id, item: q.item, arrived: came };
  }

  // ── 小鎮任務 ────────────────────────────────────────────────────────────
  // 每一階 5 個任務同時開放、順序隨意；5 個都交完，地標升一階。
  // 手上有多少：ap＝體力總量、裝飾＝背包裡還沒擺出去的、其他＝背包
  function haveOf(st, item, C) {
    if (item === "ap") return apTotal(st);
    if (item === "money") return st.money;
    if (item === "fish") return Object.keys(C.FISH).reduce(function (n, k) { return n + (st.inv[k] || 0); }, 0);
    if (C.DECOR[item]) return st.decorOwned[item] || 0;
    return st.inv[item] || 0;
  }
  // 把東西從手上拿走：ap 扣體力、money 扣錢、裝飾從背包、其他從背包（呼叫前要先確認夠）
  function take(st, item, n, C) {
    if (item === "ap") spend(st, n);
    else if (item === "money") st.money -= n;
    else if (item === "fish") {
      // 任何魚都收：先拿最便宜的，稀有的留在背包
      Object.keys(C.FISH).sort(function (a, b) { return (C.SELL[a] || 0) - (C.SELL[b] || 0) || (a < b ? -1 : 1); }).forEach(function (k) {
        var use = Math.min(n, st.inv[k] || 0); st.inv[k] -= use; n -= use;
      });
    }
    else if (C.DECOR[item]) st.decorOwned[item] -= n;
    else st.inv[item] -= n;
  }
  function isResident(st, v, C) { var p = C.VILLAGERS[v]; return !!p && (!p.arrive || !!st.residents[v]); }
  // 某個地標目前這一階的樣子：每個任務的進度，以及「還沒交的任務」合計要多少東西
  function stageView(st, key, C) {
    var L = C.LANDMARKS[key], i = st.town[key] || 0, sg = L.stages[i];
    if (!sg) return null;
    var sum = {};
    var tasks = sg.tasks.map(function (t, ti) {
      var have = haveOf(st, t.need.item, C), doneT = !!st.tasks[t.id], here = isResident(st, t.by, C);
      // inOrder 的階段：前面的任務都交了，這個才開
      var locked = !!sg.inOrder && !doneT && sg.tasks.slice(0, ti).some(function (q) { return !st.tasks[q.id]; });
      if (!doneT) sum[t.need.item] = (sum[t.need.item] || 0) + t.need.n;
      return { task: t, done: doneT, have: have, need: t.need.n, here: here, locked: locked, ready: !doneT && here && !locked && have >= t.need.n };
    });
    var parts = Object.keys(sum).map(function (k) { return { k: k, need: sum[k], have: haveOf(st, k, C) }; });
    return { key: key, name: L.zh, stage: i, total: L.stages.length, title: sg.title, done: sg.done, tasks: tasks, parts: parts,
             extra: !!sg.extra, inOrder: !!sg.inOrder, reward: sg.reward || null, story: sg.story || null,
             left: tasks.filter(function (x) { return !x.done; }).length,
             ready: tasks.some(function (x) { return x.ready; }) };
  }
  // 每位村民在這個地標出了幾個任務、幫完幾個（集會所卡片上的參與名單，照村民順序）
  function helpers(st, key, C) {
    var built = st.town[key] || 0, by = {};
    C.LANDMARKS[key].stages.forEach(function (sg, i) {
      sg.tasks.forEach(function (t) {
        var h = by[t.by] = by[t.by] || { who: t.by, done: 0, total: 0 };
        h.total++;
        if (i < built || st.tasks[t.id]) h.done++;
      });
    });
    return Object.keys(C.VILLAGERS).filter(function (v) { return by[v]; }).map(function (v) { return by[v]; });
  }
  // 作物不夠時用小鎮幣補齊的價錢：只補差的數量，每個＝賣價＋FILL_EXTRA。不是作物、還沒開賣就不能補。
  function fillCost(st, item, n, C) {
    var crop = C.CROPS[item] || (C.FISH && C.FISH[item]);
    if (!crop || !unlocked(st, crop)) return null;
    var missing = Math.max(0, n - (st.inv[item] || 0));
    return { missing: missing, each: (C.SELL[item] || 0) + (C.FILL_EXTRA || 0), cost: missing * ((C.SELL[item] || 0) + (C.FILL_EXTRA || 0)) };
  }
  // 照 fillCost 扣錢、把作物補進背包；錢不夠回傳失敗訊息
  function fillUp(st, item, n, C) {
    var f = fillCost(st, item, n, C);
    if (!f) return "這個不能用小鎮幣補";
    if (st.money < f.cost) return "小鎮幣不夠（補 " + f.missing + " 個要 " + f.cost + " 幣）";
    st.money -= f.cost; st.inv[item] = (st.inv[item] || 0) + f.missing;
    return "";
  }
  function doTask(st, key, taskId, today, C, opts) {
    var L = C.LANDMARKS[key];
    if (!L) return fail("沒有這個地方");
    if (!landmarkOpen(st, key, C)) return fail(L.zh + "還沒開放");
    var i = st.town[key] || 0, sg = L.stages[i];
    if (!sg) return fail("已經全部修好了");
    var t = sg.tasks.find(function (q) { return q.id === taskId; });
    if (!t) return fail("這個任務不在這一階");
    if (st.tasks[t.id]) return fail("這個任務已經完成了");
    if (!isResident(st, t.by, C)) return fail(t.by + " 還沒搬來");
    if (sg.inOrder && sg.tasks.slice(0, sg.tasks.indexOf(t)).some(function (q) { return !st.tasks[q.id]; })) return fail("這一階要照順序，先完成前面的任務");
    var item = t.need.item, n = t.need.n, have = haveOf(st, item, C), bought = null;
    if (have < n && opts && opts.buy) {
      bought = fillCost(st, item, n, C);
      var err = fillUp(st, item, n, C);
      if (err) return fail(err);
      have = haveOf(st, item, C);
    }
    if (have < n) {
      return fail("還差 " + (n - have) + " " + (C.NAME[item] || item) + (C.DECOR[item] ? "（擺在農莊的可以先收回背包）" : ""));
    }
    take(st, item, n, C);
    st.tasks[t.id] = { date: today };
    st.hearts[t.by] = Math.min(HEART_MAX, (st.hearts[t.by] || 0) + 1);
    note(st, today, "幫 " + t.by + " 完成" + L.zh + "任務", t.en);
    var msg = (bought && bought.missing ? "花 " + bought.cost + " 小鎮幣補了 " + bought.missing + " 個，" : "") + "交給 " + t.by + " 了！❤️ +1、繁榮度 +" + C.PROSPERITY.task;
    var stageDone = sg.tasks.every(function (q) { return st.tasks[q.id]; }), opened = [], capBefore = maxFields(st);
    if (stageDone) {
      st.town[key] = i + 1;
      st.stagePhotos[stageShotId(key, i)] = today;
      note(st, today, L.zh + "第 " + (i + 1) + " 階完成：" + sg.done, "");
      msg += "　🎉 " + L.zh + "第 " + (i + 1) + " 階完成：" + sg.done;
      if (sg.reward && C.DECOR[sg.reward]) {
        st.decorOwned[sg.reward] = (st.decorOwned[sg.reward] || 0) + 1;
        msg += "　🎁 得到限定裝飾「" + C.DECOR[sg.reward].zh + "」，在背包裡，可以擺在農莊";
      }
      if (sg.house) { st.home.level = builtHouse(st, C); var hl = houseLevel(st, C); msg += "　🏠 家變大了：" + hl.zh + "（" + hl.w + "×" + hl.h + " 格）"; }
      if (maxFields(st) > capBefore) msg += "　🟫 可以多開一片田了（最多 " + maxFields(st) + " 片）";
    }
    var came = arrive(st, today, C);
    if (came.length) msg += "　🏠 " + came.join("、") + " 搬來小鎮了！";
    if (stageDone) Object.keys(C.LANDMARKS).forEach(function (k) { if (C.LANDMARKS[k].after === key && landmarkOpen(st, k, C)) opened.push(k); });
    st.rev++;
    return { ok: true, msg: msg, key: key, stageDone: stageDone, arrived: came, opened: opened, moreFields: maxFields(st) > capBefore,
             stagePhoto: stageDone ? stageShotId(key, i) : null, reward: (stageDone && sg.reward) || null, house: (stageDone && sg.house) || null };
  }
  // 階段紀念照：每個地標每修好一階一張，id＝地標-第幾階（plaza-1）
  function stageShotId(key, i) { return key + "-" + (i + 1); }
  // 全部階段照（照地標順序），got＝已經修好；date＝拿到那天（舊存檔沒記到就是 null）
  function stageShots(st, C) {
    var out = [];
    Object.keys(C.LANDMARKS).forEach(function (k) {
      C.LANDMARKS[k].stages.forEach(function (sg, i) {
        var id = stageShotId(k, i);
        out.push({ id: id, key: k, stage: i + 1, title: sg.title, done: sg.done, caption: sg.photo.caption, captionZh: sg.photo.captionZh,
                   got: (st.town[k] || 0) > i, date: (st.town[k] || 0) > i ? (st.stagePhotos[id] || null) : null });
      });
    });
    return out;
  }
  function stageShot(st, id, C) { return stageShots(st, C).find(function (s) { return s.id === id; }) || null; }

  // ── 釣魚與挖礦 ──────────────────────────────────────────────────────────
  // 機率表抽一個：table＝{ 東西: 權重 }，r＝0～1 的亂數（畫面用 Math.random，測試自己給）
  function pickWeighted(table, r) {
    var keys = Object.keys(table), total = 0;
    keys.forEach(function (k) { total += table[k]; });
    var x = r * total;
    for (var i = 0; i < keys.length; i++) { x -= table[keys[i]]; if (x < 0) return keys[i]; }
    return keys[keys.length - 1];
  }
  // 這一季釣得到的魚與權重
  function fishTable(today, C) {
    var s = season(today), t = {};
    Object.keys(C.FISH).forEach(function (k) {
      var f = C.FISH[k];
      if (f.seasons.indexOf(s) >= 0) t[k] = C.FISH_TIER[f.tier];
    });
    return t;
  }
  function found(st, item) {
    var first = !st.dex[item];
    st.dex[item] = (st.dex[item] || 0) + 1;
    st.inv[item] = (st.inv[item] || 0) + 1;
    return first;
  }
  // 釣魚分兩步：甩竿（扣體力、記下「竿子在水裡」）→ 收竿（看小遊戲有沒有按中）。
  // 甩竿就算錢，放棄不退；竿子還在水裡時再甩不會再扣（例如關掉頁面再回來）。
  function cast(st, today, C) {
    if (st.cast) return { ok: true, msg: "", resumed: true };
    if (!spend(st, C.COST.fish)) return fail("體力不夠（釣魚要 " + C.COST.fish + "）");
    st.cast = { on: today };
    return done(st, "");
  }
  function giveUp(st) {
    if (!st.cast) return fail("");
    delete st.cast;
    return done(st, "收線了，這次的體力已經用掉");
  }
  function fish(st, today, C, hit, r) {
    if (!st.cast) return fail("先甩竿");
    delete st.cast;
    st.rev++;
    if (!hit) return { ok: true, msg: "魚跑掉了，再試一次！", caught: null };
    var k = pickWeighted(fishTable(today, C), r), f = C.FISH[k], first = found(st, k);
    if (first) note(st, today, "第一次釣到" + f.zh, f.say);
    return { ok: true, msg: (first ? "📖 新圖鑑！" : "") + "釣到了 " + f.en + "（" + f.zh + "）", caught: k, first: first };
  }
  // 最深開到第幾層（0 起算）：挖越多次開越深，開了就一直開著
  function mineFloor(st, C) {
    var d = st.mine.digs, i = 0;
    while (i + 1 < C.MINE_FLOORS.length && d >= C.MINE_FLOORS[i + 1].at) i++;
    return i;
  }
  // 現在挖哪一層：可以回到上面的層（例如回第 1 層挖銅礦），沒選就是最深那層
  function digFloor(st, C) {
    var deep = mineFloor(st, C), f = st.mine.floor;
    return typeof f === "number" && f >= 0 && f < deep ? f : deep;
  }
  function chooseFloor(st, f, C) {
    var deep = mineFloor(st, C);
    if (typeof f !== "number" || f < 0 || f > deep || f !== Math.floor(f)) return fail("還沒開到這一層");
    st.mine.floor = f === deep ? null : f;
    return done(st, "");
  }
  function dig(st, today, C, r) {
    if (!spend(st, C.COST.dig)) return fail("體力不夠（挖礦要 " + C.COST.dig + "）");
    var deep = mineFloor(st, C), k = pickWeighted(C.MINE_FLOORS[digFloor(st, C)].table, r);
    var first = found(st, k);
    st.mine.digs++;
    var deeper = mineFloor(st, C) > deep, m = C.MINERALS[k];
    if (first && m) note(st, today, "第一次挖到" + m.zh, m.say);
    if (deeper) note(st, today, "礦坑下到" + C.MINE_FLOORS[mineFloor(st, C)].zh, "");
    st.rev++;
    var name = m ? m.en + "（" + m.zh + "）" : "stone（石頭）";
    return { ok: true, msg: (first && m ? "📖 新圖鑑！" : "") + "挖到了 " + name + (deeper ? "　⛏️ 往下到" + C.MINE_FLOORS[mineFloor(st, C)].zh + "了！" : ""),
             found: k, first: first && !!m, deeper: deeper };
  }

  // ── 送禮 ────────────────────────────────────────────────────────────────
  // 只能送村民喜歡的東西（likes 裡有 item 的），每位一天一次，好感 +1（最多 HEART_MAX）
  // 最愛料理（likes 標 love）好感 +2，其他 +1
  function giftHearts(v, item, C) {
    var like = (C.VILLAGERS[v].likes || []).find(function (x) { return x.item === item; });
    return like && like.love ? 2 : 1;
  }
  function giftable(v, C) { return (C.VILLAGERS[v].likes || []).filter(function (x) { return x.item; }).map(function (x) { return x.item; }); }
  function gift(st, v, item, today, C) {
    if (!isResident(st, v, C)) return fail(v + " 還沒搬來");
    if (giftable(v, C).indexOf(item) < 0) return fail(v + " 不特別喜歡這個");
    if (st.gifts[v] === today) return fail("今天已經送過 " + v + " 了，明天再來");
    if ((st.hearts[v] || 0) >= HEART_MAX) return fail(v + " 的好感已經滿了，留著送別人吧");
    if (haveOf(st, item, C) < 1) return fail("背包裡沒有" + (C.NAME[item] || item) + (C.DECOR[item] ? "（擺在農莊的可以先收回）" : ""));
    take(st, item, 1, C);
    st.gifts[v] = today;
    var before = st.hearts[v] || 0;
    st.hearts[v] = Math.min(HEART_MAX, before + giftHearts(v, item, C));
    note(st, today, "送 " + v + " " + (C.NAME[item] || item), "");
    var came = arrive(st, today, C);
    st.rev++;
    return { ok: true, msg: v + "：" + C.LINES.thanks + "　❤️ +" + (st.hearts[v] - before) +
             (came.length ? "　🏠 " + came.join("、") + " 搬來小鎮了！" : ""), arrived: came };
  }

  // ── 好感任務 ────────────────────────────────────────────────────────────
  // 狀態：locked（好感不夠或還沒搬來）、ready（可以做）、done（拿到紀念照）
  function questOf(id, C) { return C.QUESTS.find(function (q) { return q.id === id; }) || null; }
  function questState(st, q, C) {
    if (st.photos[q.id]) return "done";
    return isResident(st, q.by, C) && (st.hearts[q.by] || 0) >= q.at ? "ready" : "locked";
  }
  function doQuest(st, id, today, C, opts) {
    var q = questOf(id, C);
    if (!q) return fail("沒有這個任務");
    var s = questState(st, q, C);
    if (s === "done") return fail("這張紀念照已經拿到了");
    if (s === "locked") return fail(q.by + " 的好感要 " + q.at + " 顆心才能做");
    var item = q.need.item, n = q.need.n, have = haveOf(st, item, C);
    if (have < n && opts && opts.buy) {
      var err = fillUp(st, item, n, C);
      if (err) return fail(err);
      have = haveOf(st, item, C);
    }
    if (have < n) return fail("還差 " + (n - have) + " " + (C.NAME[item] || item) + (C.DECOR[item] ? "（擺在農莊的可以先收回背包）" : ""));
    take(st, item, n, C);
    st.photos[q.id] = today;
    note(st, today, "和 " + q.by + "：" + q.title + "（拿到紀念照）", q.say);
    var came = arrive(st, today, C);
    st.rev++;
    return { ok: true, msg: "📷 拿到紀念照「" + q.captionZh + "」！繁榮度 +" + C.PHOTO_PROSPERITY +
             (came.length ? "　🏠 " + came.join("、") + " 搬來小鎮了！" : ""), photo: q.id, arrived: came };
  }

  // ── 繁榮度與新村民 ──────────────────────────────────────────────────────
  // 繁榮度不存檔，每次從進度算：交過的任務、修好的階段、所有好感、擺在農莊的裝飾（有上限）
  function prosperity(st, C) {
    var P = C.PROSPERITY, tasks = 0, stages = 0, hearts = 0;
    Object.keys(C.LANDMARKS).forEach(function (k) {
      var built = st.town[k] || 0;
      stages += built;
      C.LANDMARKS[k].stages.forEach(function (sg, i) {
        sg.tasks.forEach(function (t) { if (i < built || st.tasks[t.id]) tasks++; });
      });
    });
    Object.keys(st.hearts).forEach(function (v) { hearts += st.hearts[v] || 0; });
    var decor = Math.min(st.farm.decor.length, P.decorMax);
    var photos = Object.keys(st.photos || {}).length * (C.PHOTO_PROSPERITY || 0);
    return tasks * P.task + stages * P.stage + hearts * P.heart + decor * P.decor + photos;
  }
  function prosperityLevel(st, C) {
    var score = prosperity(st, C), lv = C.PROSPERITY.levels, i = 0;
    while (i + 1 < lv.length && score >= lv[i + 1].at) i++;
    var waiting = Object.keys(C.VILLAGERS).filter(function (v) { return C.VILLAGERS[v].arrive && !st.residents[v]; })
      .sort(function (a, b) { return C.VILLAGERS[a].arrive - C.VILLAGERS[b].arrive; });
    return { score: score, level: lv[i], index: i, next: lv[i + 1] || null, nextVillager: waiting[0] || null };
  }
  // 繁榮度夠了就搬來（只會多不會少：之後收回裝飾讓分數掉下來，已經搬來的也不會走）
  function arrive(st, today, C) {
    var score = prosperity(st, C), came = [];
    Object.keys(C.VILLAGERS).forEach(function (v) {
      var p = C.VILLAGERS[v];
      if (p.arrive && !st.residents[v] && score >= p.arrive) {
        st.residents[v] = today;
        note(st, today, v + " 搬來小鎮了", "");
        came.push(v);
      }
    });
    return came;
  }

  // ── 英文內容 ────────────────────────────────────────────────────────────
  function readCard(st, card, today) {
    if (!weekOpen(card, today)) return fail("還沒開放");
    if (!st.cards[card.id]) {
      st.cards[card.id] = { readAt: today };
      if (card.type === "letter") note(st, today, "讀了 " + card.speaker + " 的信", card.keep || "");
    }
    return done(st, "");
  }
  function answer(st, card, choiceId, today) {
    if (!weekOpen(card, today)) return fail("還沒開放");
    var c = (card.choices || []).find(function (q) { return q.id === choiceId; });
    if (!c) return fail("沒有這個回答");
    st.cards[card.id] = Object.assign(st.cards[card.id] || {}, { readAt: today, choice: choiceId });
    note(st, today, "跟 " + card.speaker + " 聊天", c.en);
    return done(st, "");
  }
  // ── 每週聊天題 ──
  // 村民說一句話，選出最適合的回答。每題只能答一次；答對隨機拿體力或種子，答錯看解說。
  // 抽獎用「學生＋題目」算雜湊，同一題在哪台裝置答都是同一個結果，重新整理也不會變。
  function chatOf(id, C) {
    var hit = null;
    Object.keys(C.CHATS || {}).forEach(function (wk) { C.CHATS[wk].items.forEach(function (q) { if (q.id === id) hit = q; }); });
    return hit;
  }
  // 出題的村民還沒搬來，就換成一開始就在的 Mia／Leo 來問
  function chatSpeaker(st, q, C) { return isResident(st, q.speaker, C) ? q.speaker : (q.idx % 2 ? "Leo" : "Mia"); }
  function chatSeedKinds(st, C) {
    return Object.keys(C.CROPS).filter(function (k) { return !C.CROPS[k].freeSeed && unlocked(st, C.CROPS[k]); }).map(function (k) { return k + "_seed"; });
  }
  function chatPrize(st, id, C) {
    var s = st.student + "|chat|" + id, h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    if (h % 100 < 50) return { ap: CHAT_AP };
    var kinds = chatSeedKinds(st, C);
    return { item: kinds[Math.floor(h / 100) % kinds.length], n: CHAT_SEEDS };
  }
  // 體力直接加：先放隨身，滿了放儲備
  function addEnergy(st, n) {
    var e = st.energy, toWallet = Math.min(n, Math.max(0, AP_WALLET_CAP - e.wallet));
    e.wallet += toWallet; e.reserve += n - toWallet;
  }
  // 家長發的獎勵：網站以外的學習（紙本練習卷、訂正）。清單在 TownContent.AWARDS[學生]，
  // 每筆 id 只發一次（收據 award:<id>），不算在每日 100／加分 40 的週上限裡。
  function claimAwards(st, C) {
    var list = (C && C.AWARDS && C.AWARDS[st.student]) || [];
    var got = 0, items = [];
    list.forEach(function (a) {
      if (!a || typeof a.id !== "string" || !(a.ap > 0)) return;
      var key = "award:" + a.id;
      if (st.energy.receipts[key]) return;
      st.energy.receipts[key] = { on: DATE_RE.test(a.on) ? a.on : st.createdAt, amount: a.ap };
      addEnergy(st, a.ap);
      got += a.ap; items.push(a);
    });
    if (got) st.rev++;
    return { ap: got, items: items };
  }

  // 只有這一週的題目能答（過了那週就看不到）
  function chatAnswer(st, id, choiceId, today, C) {
    var q = chatOf(id, C);
    if (!q || q.week !== contentWeek(today)) return fail("這題不是這週的");
    if (st.chats[id]) return fail("這題答過了");
    var c = q.choices.find(function (o) { return o.id === choiceId; });
    if (!c) return fail("沒有這個回答");
    var ok = choiceId === q.answer, got = ok ? chatPrize(st, id, C) : null;
    st.chats[id] = { date: today, choice: choiceId, ok: ok };
    if (got && got.ap) { addEnergy(st, got.ap); st.chats[id].got = "ap"; }
    if (got && got.item) { st.inv[got.item] += got.n; st.chats[id].got = got.item; }
    note(st, today, "跟 " + chatSpeaker(st, q, C) + " 聊天" + (ok ? "，答對了" : ""), c.en);
    var r = done(st, ok ? (got.ap ? "答對了！⚡+" + got.ap : "答對了！" + C.NAME[got.item] + " ×" + got.n) : "這題答錯了，看看解說");
    r.chat = { ok: ok, got: got };
    return r;
  }

  // 委託：交物品得到小鎮幣，金額等於直接賣掉的價值，不加成（避免變成新的賺錢捷徑）
  function deliver(st, card, today, C, opts) {
    if (!weekOpen(card, today)) return fail("這個委託還沒開放");
    if (st.quests[card.id]) return fail("已經交過了");
    var q = card.quest, have = st.inv[q.item] || 0, bought = null;
    if (have < q.n && opts && opts.buy) {
      bought = fillCost(st, q.item, q.n, C);
      var err = fillUp(st, q.item, q.n, C);
      if (err) return fail(err);
      have = st.inv[q.item] || 0;
    }
    if (have < q.n) return fail("需要 " + q.n + " 個 " + C.CROPS[q.item].en + "，你有 " + have + " 個");
    st.inv[q.item] -= q.n;
    var pay = (C.SELL[q.item] || 0) * q.n;
    st.money += pay;
    st.quests[card.id] = { date: today };
    st.hearts[card.speaker] = st.hearts[card.speaker] || 0;
    note(st, today, "幫 " + card.speaker + " 完成委託", card.keep || "");
    return done(st, (bought && bought.missing ? "花 " + bought.cost + " 小鎮幣補了 " + bought.missing + " 個，" : "") + "交給 " + card.speaker + " 了，得到 " + pay + " 小鎮幣");
  }
  // 心事件：讀完、最後一句自己念出來，亮一顆心。只看有沒有完成，不看答對率。
  function weekOpen(item, today) { return !!item && !!item.week && item.week <= contentWeek(today); }
  function finishStory(st, story, today, C) {
    if (!weekOpen(story, today)) return fail("這段故事還沒開放");
    if (!st.cards[story.needCard]) return fail("先讀 " + story.speaker + " 的信");
    st.stories[story.id] = st.stories[story.id] || {};
    if (st.stories[story.id].done) return fail("這段故事已經完成了");
    st.stories[story.id].done = today;
    st.hearts[story.speaker] = Math.min(HEART_MAX, (st.hearts[story.speaker] || 0) + 1);
    note(st, today, "和 " + story.speaker + " 的故事：" + story.title, story.speak);
    var came = C ? arrive(st, today, C) : [];
    var r = done(st, story.speaker + " 的心亮了一顆 ❤️" + (came.length ? "　🏠 " + came.join("、") + " 搬來小鎮了！" : ""));
    r.arrived = came; return r;
  }

  // ── 存檔 ────────────────────────────────────────────────────────────
  // normalize：把讀進來的資料（本機或匯入檔）整理成合法狀態，不合法就丟例外。
  // 數字一律轉成非負整數、id 只接受 f12 / d3 這種格式、類型必須存在於內容表 ——
  // 這些值之後會被插進畫面，不能讓匯入檔夾帶文字或程式碼。
  var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  function isDate(v) { return typeof v === "string" && DATE_RE.test(v); }
  function realDate(v) { return isDate(v) && ymd(parse(v)) === v; }
  function int(v, max) { v = Math.floor(Number(v)); if (!isFinite(v) || v < 0) v = 0; return max != null ? Math.min(v, max) : v; }
  function str(v, max) { return String(v == null ? "" : v).slice(0, max || 200); }
  function dates(a) { return Array.isArray(a) ? a.filter(function (d) { return DATE_RE.test(d); }).slice(0, 400) : []; }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function normalize(raw, student, today, C) {
    if (!raw || typeof raw !== "object") throw new Error("存檔不是物件");
    if (raw.schemaVersion !== SCHEMA) throw new Error("存檔版本 " + raw.schemaVersion + " 不認得");
    if (raw.student !== student) throw new Error("這不是 " + student + " 的存檔");
    var st = newState(student, DATE_RE.test(raw.createdAt) ? raw.createdAt : today);
    st.rev = int(raw.rev);
    if (typeof raw.savedAt === "string" && !isNaN(Date.parse(raw.savedAt))) st.savedAt = raw.savedAt.slice(0, 30);
    st.nextId = Math.max(int(raw.nextId), 2);
    var e = obj(raw.energy);
    st.energy.wallet = int(e.wallet, AP_WALLET_CAP);
    st.energy.reserve = int(e.reserve, 100000);
    st.energy.week = DATE_RE.test(e.week) ? e.week : apWeek(today);
    st.energy.weekEarned = int(e.weekEarned, AP_WEEKLY_CAP);
    st.energy.byWeek = {};
    Object.keys(obj(e.byWeek)).forEach(function (k) { if (DATE_RE.test(k)) st.energy.byWeek[k] = int(e.byWeek[k], AP_WEEKLY_CAP); });
    st.energy.bonusByWeek = {};
    Object.keys(obj(e.bonusByWeek)).forEach(function (k) { if (DATE_RE.test(k)) st.energy.bonusByWeek[k] = int(e.bonusByWeek[k], AP_BONUS_CAP); });
    Object.keys(obj(e.receipts)).forEach(function (k) {
      var r = obj(e.receipts[k]);
      st.energy.receipts[str(k, 80)] = { on: DATE_RE.test(r.on) ? r.on : today, amount: int(r.amount, AP_PER_TASK) };
    });
    st.money = int(raw.money, 10000000);
    var inv = obj(raw.inv);
    Object.keys(st.inv).forEach(function (k) { st.inv[k] = int(inv[k], 100000); });
    var dec = obj(raw.decorOwned);
    Object.keys(dec).forEach(function (k) { if (C.DECOR[k]) st.decorOwned[k] = int(dec[k], 1000); });
    var farm = obj(raw.farm), seen = {};
    st.farm.fields = (Array.isArray(farm.fields) ? farm.fields : []).filter(function (f) {
      return f && /^f\d+$/.test(f.id) && !seen[f.id] && (seen[f.id] = 1);
    }).slice(0, MAX_FIELDS + FIELD_BONUS_MAX).map(function (f) {
      var crop = Object.prototype.hasOwnProperty.call(C.CROPS, f.crop) ? f.crop : null;
      var g = { id: f.id, x: int(f.x, W - 2), y: int(f.y, H - 2), crop: crop,
                plantedDate: crop ? (DATE_RE.test(f.plantedDate) ? f.plantedDate : today) : null, careDates: [] };
      if (crop) {
        // 成熟天數一律照作物表，不信匯入值；照料日期去重、只留生長期間內的
        g.days = C.CROPS[crop].days || GROW_DAYS;
        var end = addDays(g.plantedDate, g.days), seenD = {};
        g.careDates = dates(f.careDates).filter(function (d) { return d >= g.plantedDate && d < end && !seenD[d] && (seenD[d] = 1); });
      }
      return g;
    });
    st.farm.decor = (Array.isArray(farm.decor) ? farm.decor : []).filter(function (d) {
      return d && /^d\d+$/.test(d.id) && C.DECOR[d.type] && !C.DECOR[d.type].indoor && !seen[d.id] && (seen[d.id] = 1);
    }).slice(0, MAX_DECOR).map(function (d) { return { id: d.id, type: d.type, x: int(d.x, W - 1), y: int(d.y, H - 1) }; });
    // 加工機：種類要存在、id 不重複、放在空地上不重疊；裡面的料理要是這台做得出來的
    var MC = C.MACHINES || {}, RC = C.RECIPES || {}, own0 = Object.prototype.hasOwnProperty;
    (Array.isArray(farm.machines) ? farm.machines : []).forEach(function (m) {
      if (!m || !/^m\d+$/.test(m.id) || !own0.call(MC, m.type) || seen[m.id]) return;
      var g = { id: m.id, type: m.type, x: int(m.x, W - 1), y: int(m.y, H - 1), job: null }, j = obj(m.job);
      if (terrainAt(g.x, g.y) !== "free" || occupied(st, g.x, g.y)) return;
      if (own0.call(RC, j.recipe) && RC[j.recipe].machine === m.type) g.job = { recipe: j.recipe, start: realDate(j.start) && j.start <= today ? j.start : today };
      seen[m.id] = 1;
      st.farm.machines.push(g);
    });
    var mo = obj(raw.machinesOwned);
    Object.keys(MC).forEach(function (k) {
      var max = C.MACHINE_MAX || 2, placed = st.farm.machines.filter(function (m) { return m.type === k; });
      // 超過上限（存檔被改）：多的從後面丟掉
      placed.slice(max).forEach(function (m) { st.farm.machines.splice(st.farm.machines.indexOf(m), 1); });
      var bag = Math.min(int(mo[k], max), Math.max(0, max - placed.length));
      if (bag) st.machinesOwned[k] = bag;
    });
    var ck = obj(raw.cooked);
    Object.keys(RC).forEach(function (k) { var n = int(ck[k], 100000); if (n) st.cooked[k] = n; });
    st.farm.lastCare = DATE_RE.test(farm.lastCare) ? farm.lastCare : null;
    var cp = obj(farm.carePaid);
    if (DATE_RE.test(cp.date)) st.farm.carePaid = { date: cp.date, n: int(cp.n, 2) };
    var town = obj(raw.town);
    Object.keys(C.LANDMARKS).forEach(function (k) { st.town[k] = int(town[k], C.LANDMARKS[k].stages.length); });
    ["cards", "stories", "quests"].forEach(function (k) {
      var src = obj(raw[k]);
      // 只收認得的欄位：日期欄位要是日期、choice 只能是短代號（這些值會被插進畫面）
      Object.keys(src).forEach(function (id) {
        var v = obj(src[id]), o = {};
        ["readAt", "done", "date"].forEach(function (f) { if (isDate(v[f])) o[f] = v[f]; });
        if (typeof v.choice === "string" && /^[a-z0-9]{1,8}$/.test(v.choice)) o.choice = v.choice;
        st[k][str(id, 60)] = o;
      });
    });
    var ch = obj(raw.chats);
    Object.keys(ch).forEach(function (id) {
      var v = obj(ch[id]), q = chatOf(id, C);
      if (!q || !isDate(v.date) || !q.choices.some(function (o) { return o.id === v.choice; })) return;
      st.chats[id] = { date: v.date, choice: v.choice, ok: v.choice === q.answer };
      if (st.chats[id].ok && (v.got === "ap" || Object.prototype.hasOwnProperty.call(st.inv, v.got))) st.chats[id].got = v.got;
    });
    Object.keys(C.VILLAGERS).forEach(function (v) { var h = obj(raw.hearts)[v]; if (h != null) st.hearts[v] = int(h, HEART_MAX); });
    // 任務：只收這一階的；這一階 5 個都交了就升階（不重發獎勵）；還沒開放的階段一律不算
    var tk = obj(raw.tasks), own = Object.prototype.hasOwnProperty;
    Object.keys(C.LANDMARKS).forEach(function (k) {
      var stages = C.LANDMARKS[k].stages;
      stages.forEach(function (sg) { sg.tasks.forEach(function (t) {
        if (own.call(tk, t.id)) st.tasks[t.id] = { date: DATE_RE.test(obj(tk[t.id]).date) ? tk[t.id].date : today };
      }); });
      var open = landmarkOpen(st, k, C);
      if (!open) st.town[k] = 0;
      while (open && st.town[k] < stages.length && stages[st.town[k]].tasks.every(function (t) { return st.tasks[t.id]; })) st.town[k]++;
      stages.forEach(function (sg, i) { if (!open || i !== st.town[k]) sg.tasks.forEach(function (t) { delete st.tasks[t.id]; }); });
    });
    st.farm.fields = st.farm.fields.slice(0, maxFields(st));
    // 限定裝飾：那一階修好了就剛好有一個（背包＋農莊），沒修好就沒有。存檔壞掉或被改也會自己修回來
    Object.keys(C.LANDMARKS).forEach(function (k) {
      C.LANDMARKS[k].stages.forEach(function (sg, i) {
        if (!sg.reward || !C.DECOR[sg.reward]) return;
        var want = st.town[k] > i ? 1 : 0, placed = 0;
        st.farm.decor = st.farm.decor.filter(function (d) { return d.type !== sg.reward || ++placed <= want; });
        st.decorOwned[sg.reward] = Math.max(0, want - Math.min(placed, want));
      });
    });
    // 屋內：等級看修好的階段（不信存檔寫的）；家具只收 indoor、在屋子裡、不重疊的
    var hm = obj(raw.home);
    st.home.level = builtHouse(st, C);
    var HL = houseLevel(st, C), cellUsed = {};
    st.home.items = (Array.isArray(hm.items) ? hm.items : []).filter(function (d) {
      if (!d || !/^h\d+$/.test(d.id) || seen[d.id] || !C.DECOR[d.type] || !C.DECOR[d.type].indoor) return false;
      var x = int(d.x), y = int(d.y), c = x + "," + y;
      if (x >= HL.w || y >= HL.h || cellUsed[c]) return false;
      seen[d.id] = 1; cellUsed[c] = 1; return true;
    }).map(function (d) { return { id: d.id, type: d.type, x: int(d.x), y: int(d.y) }; });
    var cf = obj(raw.crafts);
    (C.CRAFTS || []).forEach(function (q) { if (isDate(cf[q.id])) st.crafts[q.id] = cf[q.id]; });
    // 家具：做好了就剛好有一個（背包＋屋內），沒做就沒有。存檔壞掉或被改也會自己修回來
    (C.CRAFTS || []).forEach(function (q) {
      var want = st.crafts[q.id] ? 1 : 0, placed = 0;
      st.home.items = st.home.items.filter(function (d) { return d.type !== q.item || ++placed <= want; });
      st.decorOwned[q.item] = Math.max(0, want - Math.min(placed, want));
    });
    var dx = obj(raw.dex);
    Object.keys(dx).forEach(function (k) { if (Object.prototype.hasOwnProperty.call(st.inv, k)) st.dex[k] = int(dx[k], 100000); });
    st.mine.digs = int(obj(raw.mine).digs, 1000000);
    var mf = obj(raw.mine).floor;
    st.mine.floor = typeof mf === "number" && mf >= 0 && mf < mineFloor(st, C) && mf === Math.floor(mf) ? mf : null;
    var gf = obj(raw.gifts);
    Object.keys(gf).forEach(function (v) { if (Object.prototype.hasOwnProperty.call(C.VILLAGERS, v) && isDate(gf[v])) st.gifts[v] = gf[v]; });
    var ph = obj(raw.photos);
    C.QUESTS.forEach(function (q) { if (isDate(ph[q.id])) st.photos[q.id] = ph[q.id]; });
    if (raw.cast && typeof raw.cast === "object") st.cast = { on: isDate(raw.cast.on) ? raw.cast.on : today };
    var rs = obj(raw.residents);
    Object.keys(rs).forEach(function (v) { if (own.call(C.VILLAGERS, v) && C.VILLAGERS[v].arrive) st.residents[v] = isDate(rs[v]) ? rs[v] : today; });
    Object.keys(st.photos).forEach(function (id) {
      var q = questOf(id, C);
      if (!q || !isResident(st, q.by, C) || (st.hearts[q.by] || 0) < q.at) delete st.photos[id];
    });
    var sp = obj(raw.stagePhotos);
    Object.keys(C.LANDMARKS).forEach(function (k) {
      for (var i = 0; i < (st.town[k] || 0); i++) { var id = stageShotId(k, i); if (isDate(sp[id])) st.stagePhotos[id] = sp[id]; }
    });
    var book = obj(raw.book);
    Object.keys(book).forEach(function (wk) {
      if (!DATE_RE.test(wk) || !Array.isArray(book[wk])) return;
      st.book[wk] = book[wk].slice(0, 200).map(function (x) {
        x = obj(x); return { date: DATE_RE.test(x.date) ? x.date : wk, text: str(x.text), en: str(x.en) };
      });
    });
    st.log = (Array.isArray(raw.log) ? raw.log : []).slice(0, 40).map(function (x) { x = obj(x); return { date: str(x.date, 10), text: str(x.text) }; });
    if (DATE_RE.test(raw.firstHarvest)) st.firstHarvest = raw.firstHarvest;
    st.farm.fields.concat(st.farm.decor, st.farm.machines, st.home.items).forEach(function (q) {
      st.nextId = Math.max(st.nextId, int(String(q.id).slice(1)) + 1);
    });
    return st;
  }

  function key(student) { return "kidsTown.v1." + student; }
  // 讀不懂的存檔不覆蓋：先另存一份備份，再開新存檔，並回報給畫面
  function load(storage, student, today, C) {
    var raw = storage.getItem(key(student)), st = null, problem = null;
    if (raw) {
      try { st = normalize(JSON.parse(raw), student, today, C); }
      catch (e) {
        problem = e.message;
        try { storage.setItem(key(student) + ".broken." + today + "." + Date.now(), raw); } catch (e2) {}
      }
    }
    if (!st) st = newState(student, today);
    rollWeek(st, today);
    arrive(st, today, C);
    st._baseRev = raw && !problem ? st.rev : -1;
    return { st: st, problem: problem };
  }
  // 存檔前檢查：如果別的分頁已經存了更新的版本，這邊不要蓋掉它
  function save(storage, st) {
    var cur = null;
    try { cur = JSON.parse(storage.getItem(key(st.student)) || "null"); } catch (e) { cur = null; }
    if (cur && typeof cur.rev === "number" && st._baseRev >= 0 && cur.rev > st._baseRev) return { ok: false, conflict: true };
    st.savedAt = new Date().toISOString();                       // 雲端合併時「較新的勝出」看這個
    var copy = Object.assign({}, st); delete copy._baseRev;
    storage.setItem(key(st.student), JSON.stringify(copy));      // 寫不進去會丟例外，交給呼叫端
    st._baseRev = st.rev;
    return { ok: true };
  }

  var api = {
    SCHEMA: SCHEMA, AP_PER_TASK: AP_PER_TASK, AP_WEEKLY_CAP: AP_WEEKLY_CAP, AP_WALLET_CAP: AP_WALLET_CAP,
    AP_BONUS_CAP: AP_BONUS_CAP, BONUS: BONUS, CHAT_AP: CHAT_AP, CHAT_SEEDS: CHAT_SEEDS,
    GROW_DAYS: GROW_DAYS, MAX_FIELDS: MAX_FIELDS, HEART_MAX: HEART_MAX, FIELD_BONUS_MAX: FIELD_BONUS_MAX, CARE_GROUP: CARE_GROUP, W: W, H: H, TOWN_START: TOWN_START,
    maxFields: maxFields, careCost: careCost, fillCost: fillCost,
    questOf: questOf, questState: questState, doQuest: doQuest,
    houseLevel: houseLevel, nextHouse: nextHouse, houseAhead: houseAhead, homeAt: homeAt, homeFree: homeFree, placeHome: placeHome, moveHome: moveHome, storeHome: storeHome,
    craftOf: craftOf, craftState: craftState, craftFill: craftFill, doCraft: doCraft, stageShotId: stageShotId, stageShots: stageShots, stageShot: stageShot,
    makeDecor: makeDecor, pickWeighted: pickWeighted, fishTable: fishTable, cast: cast, giveUp: giveUp, fish: fish, mineFloor: mineFloor, digFloor: digFloor, chooseFloor: chooseFloor, dig: dig, giftable: giftable, gift: gift,
    ymd: ymd, addDays: addDays, apWeek: apWeek, contentWeek: contentWeek, season: season,
    terrainAt: terrainAt, occupied: occupied, areaFree: areaFree,
    coreStages: coreStages, newState: newState, apTotal: apTotal, grant: grant, spend: spend, syncFromProgress: syncFromProgress,
    growth: growth, isRipe: isRipe, caredToday: caredToday, cropDays: cropDays, careDays: careDays, doubleChance: doubleChance,
    roll: roll, unlocked: unlocked, landmarkOpen: landmarkOpen, chatOf: chatOf, chatSpeaker: chatSpeaker, chatPrize: chatPrize, chatSeedKinds: chatSeedKinds, chatAnswer: chatAnswer, claimAwards: claimAwards,
    addField: addField, move: move, plant: plant, care: care, harvest: harvest,
    sell: sell, buy: buy, gather: gather, placeDecor: placeDecor, storeDecor: storeDecor,
    machineCount: machineCount, placeMachine: placeMachine, storeMachine: storeMachine, machineOf: machineOf, machineReady: machineReady,
    recipesFor: recipesFor, cook: cook, collect: collect, giftHearts: giftHearts, fishPlan: fishPlan,
    materialNeed: materialNeed, nextGoal: nextGoal, stageView: stageView, helpers: helpers, doTask: doTask, haveOf: haveOf,
    isResident: isResident, prosperity: prosperity, prosperityLevel: prosperityLevel, arrive: arrive,
    readCard: readCard, answer: answer, deliver: deliver, finishStory: finishStory,
    key: key, load: load, save: save, normalize: normalize, weekOpen: weekOpen,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.TownCore = api;
})(typeof window !== "undefined" ? window : this);

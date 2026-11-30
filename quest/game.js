// Side Quest: the game itself. Screens (make a hero, pick a level, play), the top-down engine,
// talking, quests, doors, gates, saving, and the English / Chinese text.
(function () {
  const D = window.QDATA, G = window.QGEN, A = window.QART;
  const { T, BLOCK } = G;
  const S = A.S;
  const $ = (id) => document.getElementById(id);

  // ---------- words ----------
  const DICT = {
    en: {
      pageTitle: "Side Quest", back: "← Fun Zone", title: "Side Quest",
      lede: "Help the villagers with their little side quests to earn what you need for the big main quest. First, make your hero!",
      pickHero: "1. Pick your hero", nameHero: "2. Name your hero", namePh: "Type a name…", pickHat: "3. Pick a hat", hatColor: "Hat colour",
      shirtColor: "4. Outfit colour", skin: "Skin", hairColor: "Hair", start: "Start adventure!", save: "Save hero",
      editHero: "Change hero", toMap: "← Levels", quests: "Quests", bag: "Bag", talk: "Talk",
      mapLede: "Each level has one main quest. Talk to everyone, solve their side quests, and collect enough to finish it. Finish a level to unlock the next one.",
      helpKeys: "Arrow keys or WASD to walk, Space to talk, Q for quests, B for your bag. ",
      helpTap: "Tap anywhere to walk there. Walk into doors to go inside.",
      restart: "Restart level", restartAsk: "Start this level again from the beginning?", yes: "Yes, restart", no: "Keep playing",
      levels: "Levels {a}–{b}", locked: "🔒 Finish level {n} to unlock", level: "Level {n}",
      questLog: "Quest log", mainQuest: "Main quest", sideQuests: "Side quests", noQuests: "Talk to people with a ! over their head to get side quests.",
      bagTitle: "Your bag", bagEmpty: "Your bag is empty. Look for sparkly things on the ground!",
      qFetch: "Find the {item} for {giver}", qFetchD: "It's {where}.", qFetchHave: "You have it! Take it back to {giver}.",
      qDeliver: "Bring the {item} to {target}", qDeliverD: "{target} is {where}.",
      qRiddle: "Answer {giver}'s riddle", qRiddleD: "Talk to {giver} again to answer.",
      reward: "Reward: {r}", mainHave: "{have} of {n} collected. Bring them to {who}.", mainReady: "You have them all! Go see {who}!",
      mainFirst: "Find {who} in the big square and ask what they need.",
      clear: "Level complete!", next: "Next level", backMap: "Level map", newArea: "New place unlocked: {a}!", allDone: "You finished all 20 levels! You're a true hero!",
      skip: "Tap to continue", hint: "Hint", hello: "Hello!", noTalk: "There's nobody here to talk to.",
      kindHuman: "Human",
    },
    zh: {
      pageTitle: "支线任务", back: "← 趣味乐园", title: "支线任务",
      lede: "帮村民们完成小小的支线任务，收集完成主线任务需要的东西。先来创造你的英雄吧！",
      pickHero: "1. 选择你的英雄", nameHero: "2. 给英雄起名字", namePh: "输入名字…", pickHat: "3. 选一顶帽子", hatColor: "帽子颜色",
      shirtColor: "4. 衣服颜色", skin: "肤色", hairColor: "发色", start: "开始冒险！", save: "保存英雄",
      editHero: "更换英雄", toMap: "← 关卡", quests: "任务", bag: "背包", talk: "对话",
      mapLede: "每一关都有一个主线任务。和大家聊天，完成他们的支线任务，收集足够的东西来完成主线。完成一关就能解锁下一关。",
      helpKeys: "用方向键或 WASD 走路，空格键对话，Q 打开任务，B 打开背包。",
      helpTap: "点一下地图就能走过去。走进门就能进屋。",
      restart: "重新开始本关", restartAsk: "要从头重新开始这一关吗？", yes: "是的，重来", no: "继续玩",
      levels: "第 {a}–{b} 关", locked: "🔒 完成第 {n} 关解锁", level: "第 {n} 关",
      questLog: "任务日志", mainQuest: "主线任务", sideQuests: "支线任务", noQuests: "去找头上有 ! 的人，就能接到支线任务。",
      bagTitle: "你的背包", bagEmpty: "背包是空的。留意地上闪闪发光的东西！",
      qFetch: "帮{giver}找到{item}", qFetchD: "它{where}。", qFetchHave: "找到啦！拿回去给{giver}吧。",
      qDeliver: "把{item}送给{target}", qDeliverD: "{target}{where}。",
      qRiddle: "猜出{giver}的谜语", qRiddleD: "再和{giver}说话来回答。",
      reward: "奖励：{r}", mainHave: "已收集 {have}/{n}。把它们交给{who}。", mainReady: "全都集齐啦！快去找{who}！",
      mainFirst: "去大广场找{who}，问问他们需要什么。",
      clear: "过关啦！", next: "下一关", backMap: "关卡地图", newArea: "解锁新地点：{a}！", allDone: "你完成了全部 20 关！你是真正的英雄！",
      skip: "点击继续", hint: "提示", hello: "你好！", noTalk: "这里没有人可以说话。",
      kindHuman: "人类",
    },
  };
  I18N.init(DICT);
  const t = (k, v) => fmt(I18N.t(k), v);
  const li = () => (I18N.lang === "zh" ? 1 : 0);
  const tr = (pair) => pair[li()];
  function fmt(s, v) { return v ? s.replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m)) : s; }
  const say = (k, v) => fmt(tr(D.say[k]), v);
  const itemName = (id) => { const it = D.items[id]; return it ? it[0] + " " + it[1 + li()] : id; };
  const itemEmoji = (id) => (D.items[id] ? D.items[id][0] : "❔");

  // ---------- hero looks ----------
  const HERO = {
    boy: { kind: "human", look: { skin: "#f2c9a0", hair: "#5a3a22", style: "short", shirt: "#4fa8e8" } },
    girl: { kind: "human", look: { skin: "#f6d2b5", hair: "#8a4b2a", style: "long", shirt: "#ff8fb1" } },
    cat: { kind: "cat", look: { fur: "#ffb35c" } },
    dog: { kind: "dog", look: { fur: "#ecd0a0", ear: "#a86b3c" } },
    penguin: { kind: "penguin", look: { fur: "#2f3442" } },
    rabbit: { kind: "rabbit", look: { fur: "#f5f1ee" } },
    fox: { kind: "fox", look: { fur: "#ff8a3d" } },
    bear: { kind: "bear", look: { fur: "#b07a4a" } },
    panda: { kind: "panda", look: { fur: "#ffffff" } },
    frog: { kind: "frog", look: { fur: "#7ed37a" } },
    duck: { kind: "duck", look: { fur: "#ffe066" } },
  };
  const SHIRTS = ["", "#4fa8e8", "#ff8fb1", "#5cc97a", "#ffd84d", "#e8476b", "#7a5cff", "#ff9a3d", "#3b3b4f", "#ffffff"];
  const SKINS = ["#ffe0c4", "#f2c9a0", "#d9a77c", "#a8714a", "#6e4a2e"];
  const HAIRS = ["#2a1d16", "#5a3a22", "#8a4b2a", "#e8a23a", "#dcdcdc", "#e8476b", "#4fa8e8"];

  function heroSpec(h) {
    const base = HERO[h.kind] || HERO.boy;
    const look = { ...base.look };
    if (base.kind === "human") { look.skin = h.skin || look.skin; look.hair = h.hair || look.hair; look.shirt = h.shirt || look.shirt; }
    else if (h.shirt) look.shirt = h.shirt;
    return { kind: base.kind, look, hat: h.hat, hatColor: h.hatColor };
  }
  const npcSpec = (key) => { const d = D.npcs[key]; return { kind: d.kind, look: d.look }; };

  // ---------- save ----------
  const SAVE_KEY = "funzone-quest";
  let save = { hero: null, unlocked: 1, done: [], progress: {} };
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); if (s && typeof s === "object") save = { ...save, ...s, progress: s.progress || {} }; } catch (e) {}
  function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} }

  // ---------- screens ----------
  function show(id) {
    ["create", "levels", "game"].forEach((s) => ($(s).hidden = s !== id));
    if (id !== "game") stopGame();
    window.scrollTo(0, 0);
  }

  // ========== 1. hero creator ==========
  let draft = null;
  function drawHeroOn(cv, spec, scale, bg) {
    const ctx = cv.getContext("2d");
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, cv.width, cv.height); }
    A.character(ctx, spec, cv.width / 2, cv.height * 0.86, "down", 0, scale, performance.now() / 1000);
  }
  function chip(container, pressed, onClick, build) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "pick"; b.setAttribute("aria-pressed", String(pressed));
    build(b);
    b.addEventListener("click", onClick);
    container.appendChild(b);
    return b;
  }
  function swatch(container, color, pressed, onClick) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "swatch" + (color ? "" : " none");
    if (color) b.style.background = color;
    b.setAttribute("aria-pressed", String(pressed));
    b.setAttribute("aria-label", color || "none");
    b.addEventListener("click", onClick);
    container.appendChild(b);
  }
  function openCreate() {
    draft = { kind: "boy", name: "", hat: "tophat", hatColor: "#e8476b", shirt: "", skin: "", hair: "", ...(save.hero || {}) };
    $("nameInput").value = draft.name || "";
    show("create");
    buildCreate();
  }
  function buildCreate() {
    const hc = $("heroChips"); hc.innerHTML = "";
    D.heroes.forEach((h) => {
      chip(hc, draft.kind === h.id, () => { draft.kind = h.id; buildCreate(); }, (b) => {
        const cv = document.createElement("canvas"); cv.width = 108; cv.height = 108; b.appendChild(cv);
        const sp = heroSpec({ ...draft, kind: h.id }); drawHeroOn(cv, sp, 2.1);
        const s = document.createElement("span"); s.textContent = tr(h.name); b.appendChild(s);
      });
    });
    const hatc = $("hatChips"); hatc.innerHTML = "";
    D.hats.forEach((h) => {
      chip(hatc, draft.hat === h.id, () => { draft.hat = h.id; buildCreate(); }, (b) => {
        const cv = document.createElement("canvas"); cv.width = 108; cv.height = 108; b.appendChild(cv);
        const sp = heroSpec({ ...draft, hat: h.id }); drawHeroOn(cv, sp, 2.1);
        const s = document.createElement("span"); s.textContent = tr(h.name); b.appendChild(s);
      });
    });
    const col = $("hatColors"); col.innerHTML = "";
    D.hatColors.forEach((c) => swatch(col, c, draft.hatColor === c, () => { draft.hatColor = c; buildCreate(); }));
    const human = HERO[draft.kind].kind === "human";
    const sc = $("shirtColors"); sc.innerHTML = "";
    SHIRTS.forEach((c) => { if (!c && human) return; swatch(sc, c, (draft.shirt || "") === c || (human && !draft.shirt && c === HERO[draft.kind].look.shirt), () => { draft.shirt = c; buildCreate(); }); });
    $("skinWrap").hidden = !human;
    const sk = $("skinColors"); sk.innerHTML = "";
    SKINS.forEach((c) => swatch(sk, c, (draft.skin || HERO[draft.kind].look.skin) === c, () => { draft.skin = c; buildCreate(); }));
    const hr = $("hairColors"); hr.innerHTML = "";
    HAIRS.forEach((c) => swatch(hr, c, (draft.hair || HERO[draft.kind].look.hair) === c, () => { draft.hair = c; buildCreate(); }));
    $("hatColors").parentElement.querySelectorAll("h3")[1].style.display = draft.hat === "none" ? "none" : "";
    col.style.display = draft.hat === "none" ? "none" : "";
    updatePreview();
    $("startBtn").textContent = save.hero ? t("save") : t("start");
  }
  function updatePreview() {
    draft.name = $("nameInput").value.trim();
    drawHeroOn($("heroPreview"), heroSpec(draft), 6.5);
    $("pName").textContent = draft.name || "…";
    const h = D.heroes.find((x) => x.id === draft.kind);
    $("pKind").textContent = h ? tr(h.name) : "";
  }
  $("nameInput").addEventListener("input", updatePreview);
  $("nameInput").addEventListener("keydown", (e) => { if (e.key === "Enter") $("startBtn").click(); });
  $("startBtn").addEventListener("click", () => {
    updatePreview();
    if (!draft.name) { $("nameInput").focus(); $("nameInput").style.borderColor = "#e8476b"; return; }
    $("nameInput").style.borderColor = "";
    save.hero = { ...draft };
    persist();
    openLevels();
  });

  // ========== 2. level map ==========
  function openLevels() {
    show("levels");
    drawHeroOn($("badge"), heroSpec(save.hero), 1.9, "#bfe8a8");
    $("badgeName").textContent = save.hero.name;
    const list = $("areaList"); list.innerHTML = "";
    D.areas.forEach((a) => {
      const [lo, hi] = a.levels;
      const sec = document.createElement("section");
      const locked = save.unlocked < lo;
      sec.className = "area " + a.id + (locked ? " locked" : "");
      sec.innerHTML = `<h2>${a.id === "village" ? "🏡" : a.id === "town" ? "🏮" : "🏰"} ${esc(tr(a.name))}</h2><p class="sub"><i>${esc(tr(a.tag))}</i> · ${esc(t("levels", { a: lo, b: hi }))}</p>`;
      if (locked) { const m = document.createElement("div"); m.className = "lockmsg"; m.textContent = t("locked", { n: lo - 1 }); sec.appendChild(m); }
      const grid = document.createElement("div"); grid.className = "levels";
      for (let n = lo; n <= hi; n++) {
        const b = document.createElement("button");
        const done = save.done.includes(n), open = n <= save.unlocked;
        b.className = "lvl" + (done ? " done" : "") + (open ? "" : " locked") + (open && !done && n === save.unlocked ? " next" : "");
        b.innerHTML = `<span class="num">${done ? "★" : open ? n : "🔒"}</span><span class="t">${esc(t("level", { n }))}<br>${esc(tr(D.main[n - 1].title))}</span>`;
        b.disabled = !open;
        b.addEventListener("click", () => startLevel(n));
        grid.appendChild(b);
      }
      sec.appendChild(grid);
      list.appendChild(sec);
    });
  }
  $("editHero").addEventListener("click", openCreate);
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  // ========== 3. the game ==========
  const view = $("view"), vctx = view.getContext("2d");
  const mini = $("mini"), mctx = mini.getContext("2d");
  let L = null;        // the generated level
  let st = null;       // this level's progress (saved)
  let player = null;
  let layers = {};     // rendered map images
  let miniBase = null;
  let running = false, raf = 0, last = 0, clock = 0;
  let keys = new Set(), path = [], afterPath = null;
  let dialog = null, panel = null, modalOpen = false, busy = false;
  let particles = [];
  let zoom = 1, cam = { x: 0, y: 0 };
  const LAYER_SCALE = Math.min(2, Math.max(1, window.devicePixelRatio || 1));

  function startLevel(n) {
    L = G.generate(n);
    const saved = save.progress[n];
    st = saved && saved.v === 2 ? saved : {
      v: 2, taken: [], gates: [], quests: {}, bag: [], tokens: 0, mainSeen: false,
      pos: { map: "out", x: L.start.x, y: L.start.y, dir: "right" },
    };
    save.progress[n] = st;
    // apply saved changes to the fresh map
    L.gates.forEach((g) => { if (st.gates.includes(g.id)) { g.open = true; L.maps.out.set(g.x, g.y, T.PATH); } });
    L.quests.forEach((q) => { if (st.quests[q.id]) q.state = st.quests[q.id]; });
    L.items = L.items.filter((it) => !st.taken.includes(it.id));
    L.npcs.forEach((np) => { np.px = np.x; np.py = np.y; np.dir = "down"; np.step = 0; np.moveT = 0; np.timer = 1 + Math.random() * 3; np.spec = npcSpec(np.key); });
    player = { map: st.pos.map, x: st.pos.x, y: st.pos.y, px: st.pos.x, py: st.pos.y, dir: st.pos.dir || "down", from: null, prog: 0, step: 0 };
    if (!L.maps[player.map]) Object.assign(player, { map: "out", x: L.start.x, y: L.start.y, px: L.start.x, py: L.start.y });
    L.lamps = [];
    for (let y = 0; y < L.maps.out.h; y++) for (let x = 0; x < L.maps.out.w; x++) if (L.maps.out.get(x, y) === T.LAMP) L.lamps.push([x, y]);
    motes = [];
    layers = {}; miniBase = null; path = []; afterPath = null; particles = []; dialog = null;
    closePanel(); $("dialog").hidden = true;
    show("game");
    updateHud();
    resize();
    running = true; last = performance.now();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    if (!st.welcomed) {
      st.welcomed = true; persist();
      const main = npcById(L.main.npc);
      setTimeout(() => toast("📍 " + t("mainFirst", { who: tr(D.npcs[main.key].name) })), 400);
    }
    persist();
  }
  function stopGame() { running = false; cancelAnimationFrame(raf); keys.clear(); }

  const npcById = (id) => L.npcs.find((n) => n.id === id);
  const questById = (id) => L.quests.find((q) => q.id === id);
  const npcName = (np) => tr(D.npcs[np.key].name);
  const curMap = () => L.maps[player.map];
  const tokenStr = () => L.main.token[0] + " " + L.main.token[1 + li()];
  const rewardStr = (r) => (r === "token" ? tokenStr() : itemName(r));

  function updateHud() {
    $("lvlTitle").innerHTML = `${esc(t("level", { n: L.n }))} · ${esc(tr(L.main.title))}<small>${esc(tr(D.areas.find((a) => a.id === L.area).name))}</small>`;
    $("tokens").textContent = `${L.main.token[0]} ${st.tokens} / ${L.main.need}`;
    const m = curMap();
    const rn = $("roomName");
    if (m.theme === "inside") { rn.hidden = false; rn.textContent = tr(m.name); } else rn.hidden = true;
    mini.hidden = m.theme === "inside";
  }

  // ---------- sizes ----------
  function resize() {
    if (!L) return;
    const dpr = window.devicePixelRatio || 1;
    const w = view.clientWidth, h = view.clientHeight;
    view.width = Math.round(w * dpr); view.height = Math.round(h * dpr);
    zoom = Math.max(0.72, Math.min(2.1, Math.min(w / (S * 15), h / (S * 10.5))));
    const mw = Math.min(170, w * 0.3);
    const out = L.maps.out;
    mini.style.width = mw + "px"; mini.style.height = (mw * out.h) / out.w + "px";
    mini.width = Math.round(mw * dpr); mini.height = Math.round(((mw * out.h) / out.w) * dpr);
  }
  window.addEventListener("resize", resize);

  function layerFor(id) {
    if (!layers[id]) layers[id] = A.renderMap(L.maps[id], L.area, id === "out" ? L.buildings : [], LAYER_SCALE, (b) => tr(b.name));
    return layers[id];
  }

  // ---------- walking ----------
  const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const npcAt = (mapId, x, y) => L.npcs.find((n) => n.map === mapId && ((n.x === x && n.y === y) || (n.moveT > 0 && n.fx === x && n.fy === y)));
  function walkable(m, x, y) { return !BLOCK.has(m.get(x, y)); }

  function tryStep(dir) {
    if (player.from || dialog || modalOpen) return false;
    player.dir = dir;
    const [dx, dy] = DIRS[dir];
    const nx = player.x + dx, ny = player.y + dy, m = curMap();
    const np = npcAt(player.map, nx, ny);
    if (np) { path = []; talkTo(np); return false; }
    const tile = m.get(nx, ny);
    if (tile === T.GATE) { path = []; bumpGate(nx, ny); return false; }
    if (!walkable(m, nx, ny)) { path = []; return false; }
    player.from = { x: player.x, y: player.y };
    player.x = nx; player.y = ny; player.prog = 0;
    return true;
  }

  function arrive() {
    const m = curMap();
    // pick up items
    const it = L.items.find((i) => i.map === player.map && i.x === player.x && i.y === player.y);
    if (it) {
      L.items = L.items.filter((i) => i !== it);
      st.taken.push(it.id); st.bag.push(it.item);
      toast(say("found", { item: itemName(it.item) }));
      burst(player.x, player.y, itemEmoji(it.item));
      persist();
    }
    const tile = m.get(player.x, player.y);
    if (tile === T.DOOR) {
      const b = L.buildings.find((bb) => bb.door.x === player.x && bb.door.y === player.y);
      if (b) { const im = L.maps[b.id]; changeMap(b.id, im.exit.x, im.exit.y - 1, "up"); return; }
    }
    if (tile === T.EXIT) {
      const b = L.buildings.find((bb) => bb.id === player.map);
      if (b) { changeMap("out", b.door.x, b.door.y + 1, "down"); return; }
    }
    savePos();
  }

  function changeMap(id, x, y, dir) {
    busy = true; path = [];
    $("fade").classList.add("on");
    setTimeout(() => {
      Object.assign(player, { map: id, x, y, px: x, py: y, dir, from: null });
      updateHud(); savePos();
      $("fade").classList.remove("on");
      busy = false;
    }, 190);
  }
  let posTimer = 0;
  function savePos() { st.pos = { map: player.map, x: player.x, y: player.y, dir: player.dir }; clearTimeout(posTimer); posTimer = setTimeout(persist, 400); }

  function bumpGate(x, y) {
    const g = L.gates.find((gg) => gg.x === x && gg.y === y);
    if (!g) return;
    const i = st.bag.indexOf(g.key);
    if (i >= 0) {
      st.bag.splice(i, 1);
      g.open = true; st.gates.push(g.id);
      L.maps.out.set(g.x, g.y, T.PATH);
      delete layers.out; miniBase = null;
      toast(say("gateOpen", { item: itemName(g.key) }));
      burst(x, y, "✨");
      persist();
    } else {
      openDialog({ name: "🔒", spec: null, pages: [say("gateLocked", { item: itemName(g.key) })] });
    }
  }

  // tap-to-walk path finding (NPCs count as blocked)
  function findPath(tx, ty) {
    const m = curMap();
    const W = m.w;
    const goal = (x, y) => x === tx && y === ty;
    const blockedGoal = !walkable(m, tx, ty) || npcAt(player.map, tx, ty);
    const prev = new Map();
    const key = (x, y) => y * W + x;
    const q = [[player.x, player.y]];
    prev.set(key(player.x, player.y), -1);
    let end = null;
    while (q.length) {
      const [x, y] = q.shift();
      if (blockedGoal ? Math.abs(x - tx) + Math.abs(y - ty) === 1 : goal(x, y)) { end = [x, y]; break; }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, k = key(nx, ny);
        if (nx < 0 || ny < 0 || nx >= m.w || ny >= m.h || prev.has(k)) continue;
        if (!walkable(m, nx, ny) || npcAt(player.map, nx, ny)) continue;
        // only step onto a door or exit if it is where we are going
        const tt = m.get(nx, ny);
        if ((tt === T.DOOR || tt === T.EXIT) && !goal(nx, ny)) continue;
        prev.set(k, key(x, y));
        q.push([nx, ny]);
      }
      if (prev.size > 6000) break;
    }
    if (!end) return null;
    const steps = [];
    let k = key(end[0], end[1]);
    while (prev.get(k) !== -1) { const p = prev.get(k); const px = p % W, py = Math.floor(p / W); const cx = k % W, cy = Math.floor(k / W); steps.unshift(cx > px ? "right" : cx < px ? "left" : cy > py ? "down" : "up"); k = p; }
    if (blockedGoal) steps.push(tx > end[0] ? "right" : tx < end[0] ? "left" : ty > end[1] ? "down" : "up");
    return steps;
  }

  function screenToTile(cx, cy) {
    const r = view.getBoundingClientRect();
    const wx = (cx - r.left) / zoom + cam.x, wy = (cy - r.top) / zoom + cam.y;
    return [Math.floor(wx / S), Math.floor(wy / S)];
  }
  view.addEventListener("pointerdown", (e) => {
    if (!running || modalOpen || busy) return;
    if (dialog) { advanceDialog(); return; }
    if (panel) { closePanel(); return; }
    let [tx, ty] = screenToTile(e.clientX, e.clientY);
    // tapping a house walks to its door
    if (curMap().get(tx, ty) === T.BUILD) {
      const b = L.buildings.find((bb) => tx >= bb.x && tx < bb.x + bb.w && ty >= bb.y && ty < bb.y + bb.h);
      if (b) { tx = b.door.x; ty = b.door.y; }
    }
    // tapping the hero talks to whoever they face
    if (tx === player.x && ty === player.y) { interact(); return; }
    const p = findPath(tx, ty);
    if (p && p.length) { path = p; }
  });

  // keyboard
  const KEYMAP = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right", W: "up", S: "down", A: "left", D: "right" };
  window.addEventListener("keydown", (e) => {
    if ($("game").hidden || modalOpen) return;
    if (e.target && e.target.tagName === "INPUT") return;
    const k = e.key;
    if (KEYMAP[k]) {
      e.preventDefault();
      if (dialog) return;
      if (panel) closePanel();
      keys.add(KEYMAP[k]); path = [];
      return;
    }
    if (k === " " || k === "Enter" || k === "e" || k === "E") {
      e.preventDefault();
      if (dialog) advanceDialog(); else if (panel) closePanel(); else interact();
    } else if (k === "q" || k === "Q") { e.preventDefault(); togglePanel("quests"); }
    else if (k === "b" || k === "B" || k === "i" || k === "I") { e.preventDefault(); togglePanel("bag"); }
    else if (k === "Escape") { if (panel) closePanel(); else if (dialog && !dialog.choices) closeDialog(); }
    else if (/^[1-3]$/.test(k) && dialog && dialog.choices && dialog.typed) { const b = $("opts").children[+k - 1]; if (b) b.click(); }
  });
  window.addEventListener("keyup", (e) => { if (KEYMAP[e.key]) keys.delete(KEYMAP[e.key]); });
  window.addEventListener("blur", () => keys.clear());

  // on-screen d-pad
  document.querySelectorAll(".dpad button").forEach((b) => {
    const d = b.dataset.dir;
    const on = (e) => { e.preventDefault(); if (dialog) { advanceDialog(); return; } if (panel) closePanel(); keys.add(d); path = []; b.classList.add("held"); };
    const off = () => { keys.delete(d); b.classList.remove("held"); };
    b.addEventListener("pointerdown", on);
    b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); b.addEventListener("pointercancel", off);
    b.addEventListener("contextmenu", (e) => e.preventDefault());
  });
  if (window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0) document.body.classList.add("touch");
  $("aBtn").addEventListener("click", () => { if (dialog) advanceDialog(); else if (panel) closePanel(); else interact(); });

  function interact() {
    if (player.from || busy) return;
    const [dx, dy] = DIRS[player.dir];
    let np = npcAt(player.map, player.x + dx, player.y + dy);
    if (!np && curMap().get(player.x + dx, player.y + dy) === T.GATE) { bumpGate(player.x + dx, player.y + dy); return; }
    if (!np) { // anyone next to us at all?
      for (const d of Object.keys(DIRS)) { const [ax, ay] = DIRS[d]; np = npcAt(player.map, player.x + ax, player.y + ay); if (np) { player.dir = d; break; } }
    }
    if (np) talkTo(np);
  }

  // ---------- talking and quests ----------
  function hasItem(id) { return st.bag.includes(id); }
  function takeItem(id) { const i = st.bag.indexOf(id); if (i >= 0) st.bag.splice(i, 1); }
  function setQuest(q, state) { q.state = state; st.quests[q.id] = state; persist(); }
  function give(reward, np) {
    if (reward === "token") st.tokens++;
    else st.bag.push(reward);
    toast(say("got", { item: rewardStr(reward) }));
    burst(np ? np.x : player.x, np ? np.y : player.y, reward === "token" ? L.main.token[0] : itemEmoji(reward));
    updateHud(); persist();
  }
  function whereText(w) {
    if (!w) return "";
    if (w.map !== "out") { const b = L.buildings.find((bb) => bb.id === w.map); return fmt(tr(D.where.inside), { place: b ? tr(b.name) : "" }); }
    const out = L.maps.out;
    const fx = w.x / out.w, fy = w.y / out.h;
    let k = fx < 0.34 ? "west" : fx > 0.66 ? "east" : fy < 0.34 ? "north" : fy > 0.66 ? "south" : "middle";
    // near a building? say so, it is easier to find
    let near = null, best = 5;
    L.buildings.forEach((b) => { const d = Math.abs(b.door.x - w.x) + Math.abs(b.door.y + 1 - w.y); if (d < best) { best = d; near = b; } });
    if (near) return fmt(tr(D.where.outside), { place: tr(near.name) });
    return tr(D.where[k]);
  }

  function talkTo(np) {
    // face each other
    const dx = player.x - np.x, dy = player.y - np.y;
    np.dir = dx > 0 ? "right" : dx < 0 ? "left" : dy > 0 ? "down" : "up";
    player.dir = dx > 0 ? "left" : dx < 0 ? "right" : dy > 0 ? "up" : "down";
    path = []; keys.clear();
    const name = npcName(np), spec = np.spec;
    const open = (pages, extra = {}) => openDialog({ name, spec, pages, ...extra });
    const hero = save.hero.name;

    if (np.role === "main") {
      const who = name;
      if (st.tokens >= L.main.need) {
        open([tr(L.main.done)], { onDone: () => levelClear() });
      } else if (!st.mainSeen) {
        st.mainSeen = true; persist();
        open([fmt(tr(L.main.ask), { n: L.main.need }), say("mainWait", { have: st.tokens, n: L.main.need })]);
      } else open([say("mainWait", { have: st.tokens, n: L.main.need })]);
      void who;
      return;
    }
    if (np.role === "quest") {
      const q = questById(np.quest);
      const reward = rewardStr(q.reward);
      if (q.state === "done") { open([say("afterDone", { hero })]); return; }
      if (q.type === "fetch") {
        const item = itemName(q.item), where = whereText(q.where);
        if (hasItem(q.item)) {
          takeItem(q.item); setQuest(q, "done");
          open([say("fetchDone", { item, reward })], { onDone: () => give(q.reward, np) });
        } else if (q.state === "new") { setQuest(q, "active"); open([say("fetchAsk", { item, where })]); }
        else open([say("fetchWait", { item, where })]);
        return;
      }
      if (q.type === "deliver") {
        const target = npcById(q.target);
        const v = { item: itemName(q.item), target: npcName(target), where: whereText(target) };
        if (q.state === "new") { setQuest(q, "active"); st.bag.push(q.item); persist(); open([say("deliverAsk", v)], { onDone: () => toast(say("got", { item: v.item })) }); }
        else if (q.state === "delivered") open([say("deliverThanks")]);
        else open([say("deliverWait", v)]);
        return;
      }
      if (q.type === "riddle") {
        if (q.state === "new") setQuest(q, "active");
        const r = q.riddle;
        const choices = r.a.map((a, i) => ({ label: a[li()], right: i === r.c }));
        open([say("riddleAsk", { reward }), tr(r.q)], {
          choices,
          onChoose: (c) => {
            if (c.right) { setQuest(q, "done"); openDialog({ name, spec, pages: [say("riddleRight", { reward })], onDone: () => give(q.reward, np) }); }
            else openDialog({ name, spec, pages: [say("riddleWrong")] });
          },
        });
        return;
      }
    }
    if (np.role === "target") {
      const q = questById(np.quest);
      if (q.state === "active" && hasItem(q.item)) {
        const giver = npcById(q.giver);
        takeItem(q.item); setQuest(q, "done"); st.quests[q.id] = "done";
        open([say("deliverDone", { item: itemName(q.item), from: npcName(giver), reward: rewardStr(q.reward) })], { onDone: () => give(q.reward, np) });
        return;
      }
    }
    const lines = (D.chatterArea[L.area] || []).concat(D.chatterArea[L.area] || [], D.chatter);
    open([tr(lines[(np.line || 0) % lines.length])]);
  }

  // ---------- dialog box ----------
  function openDialog(d) {
    dialog = { ...d, page: 0, shown: 0, typed: false };
    $("dialog").hidden = false;
    $("who").textContent = d.name;
    const pc = $("portrait"), pctx = pc.getContext("2d");
    pctx.clearRect(0, 0, pc.width, pc.height);
    if (d.spec) A.character(pctx, d.spec, pc.width / 2, pc.height * 1.12, "down", 0, 3.2, clock);
    else { pctx.font = "80px serif"; pctx.textAlign = "center"; pctx.textBaseline = "middle"; pctx.fillText(d.name, pc.width / 2, pc.height / 2 + 4); }
    pc.style.visibility = "visible";
    renderDialog();
  }
  function renderDialog() {
    const d = dialog;
    $("txt").textContent = d.pages[d.page].slice(0, Math.floor(d.shown));
    const last = d.page === d.pages.length - 1;
    const opts = $("opts");
    if (d.typed && last && d.choices) {
      if (!opts.children.length) {
        d.choices.forEach((c, i) => {
          const b = document.createElement("button"); b.type = "button"; b.textContent = (i + 1) + ". " + c.label;
          b.addEventListener("click", (e) => { e.stopPropagation(); const fn = d.onChoose; closeDialog(true); fn(c); });
          opts.appendChild(b);
        });
      }
    } else opts.innerHTML = "";
    $("more").hidden = !(d.typed && !(last && d.choices));
  }
  function advanceDialog() {
    const d = dialog;
    if (!d) return;
    if (!d.typed) { d.shown = d.pages[d.page].length; d.typed = true; renderDialog(); return; }
    if (d.page < d.pages.length - 1) { d.page++; d.shown = 0; d.typed = false; $("opts").innerHTML = ""; renderDialog(); return; }
    if (d.choices) return; // must pick an answer
    closeDialog();
  }
  function closeDialog(silent) {
    const d = dialog;
    dialog = null;
    $("dialog").hidden = true; $("opts").innerHTML = "";
    if (!silent && d && d.onDone) d.onDone();
  }
  $("dialog").addEventListener("pointerdown", (e) => { if (e.target.closest("#opts button")) return; e.stopPropagation(); advanceDialog(); });

  // ---------- toasts and sparkles ----------
  function toast(msg) {
    const el = document.createElement("div"); el.className = "toast"; el.textContent = msg;
    $("toasts").appendChild(el);
    setTimeout(() => el.remove(), 2900);
    while ($("toasts").children.length > 4) $("toasts").firstChild.remove();
  }
  function burst(x, y, emoji) {
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      particles.push({ map: player.map, x: x * S + S / 2, y: y * S + S / 2, vx: Math.cos(a) * 60, vy: Math.sin(a) * 60 - 40, life: 0.8, star: true });
    }
    particles.push({ map: player.map, x: x * S + S / 2, y: y * S - 10, vx: 0, vy: -30, life: 1.3, emoji });
  }

  // ---------- panels ----------
  function togglePanel(kind) { if (panel === kind) closePanel(); else openPanel(kind); }
  function closePanel() { panel = null; $("panel").hidden = true; }
  function openPanel(kind) {
    if (dialog) return;
    panel = kind;
    const p = $("panel");
    p.hidden = false;
    if (kind === "bag") {
      const counts = {};
      st.bag.forEach((i) => (counts[i] = (counts[i] || 0) + 1));
      const cells = Object.keys(counts).map((i) => `<div><span>${itemEmoji(i)}</span>${esc(D.items[i] ? D.items[i][1 + li()] : i)}${counts[i] > 1 ? " ×" + counts[i] : ""}</div>`);
      cells.unshift(`<div><span>${L.main.token[0]}</span>${esc(L.main.token[1 + li()])} ×${st.tokens}</div>`);
      p.innerHTML = `<h3>🎒 ${esc(t("bagTitle"))}<button class="x" aria-label="close">✕</button></h3><div class="bag">${cells.join("")}</div>${st.bag.length ? "" : `<p class="empty">${esc(t("bagEmpty"))}</p>`}`;
    } else {
      const main = npcById(L.main.npc), who = npcName(main);
      let html = `<h3>📜 ${esc(t("questLog"))}<button class="x" aria-label="close">✕</button></h3>`;
      html += `<div class="q main"><b>${esc(tr(L.main.title))}</b><div class="d">${esc(!st.mainSeen ? t("mainFirst", { who }) : st.tokens >= L.main.need ? t("mainReady", { who }) : t("mainHave", { have: st.tokens, n: L.main.need, who }))}</div></div>`;
      const qs = L.quests.filter((q) => q.state !== "new");
      if (!qs.length) html += `<p class="empty">${esc(t("noQuests"))}</p>`;
      qs.sort((a, b) => (a.state === "done") - (b.state === "done")).forEach((q) => {
        const giver = npcById(q.giver), g = npcName(giver);
        let title = "", desc = "";
        if (q.type === "fetch") { title = t("qFetch", { item: itemName(q.item), giver: g }); desc = hasItem(q.item) ? t("qFetchHave", { giver: g }) : t("qFetchD", { where: whereText(q.where) }); }
        else if (q.type === "deliver") { const tg = npcById(q.target); title = t("qDeliver", { item: itemName(q.item), target: npcName(tg) }); desc = t("qDeliverD", { target: npcName(tg), where: whereText(tg) }); }
        else { title = t("qRiddle", { giver: g }); desc = t("qRiddleD", { giver: g }); }
        html += `<div class="q${q.state === "done" ? " done" : ""}"><b>${esc(title)}</b>${q.state === "done" ? "" : `<div class="d">${esc(desc)}</div>`}<div class="d">${esc(t("reward", { r: rewardStr(q.reward) }))}</div></div>`;
      });
      p.innerHTML = html;
    }
    p.querySelector(".x").addEventListener("click", closePanel);
  }
  $("questBtn").addEventListener("click", () => togglePanel("quests"));
  $("bagBtn").addEventListener("click", () => togglePanel("bag"));
  $("toMap").addEventListener("click", () => { persist(); openLevels(); });

  // ---------- modals ----------
  function modal(html, wire) {
    modalOpen = true; keys.clear();
    $("modalCard").innerHTML = html;
    $("modal").hidden = false;
    wire($("modalCard"));
  }
  function closeModal() { modalOpen = false; $("modal").hidden = true; }
  $("restartBtn").addEventListener("click", () => {
    modal(`<div class="big">🔄</div><p>${esc(t("restartAsk"))}</p><div class="row"><button class="btn" data-a="no">${esc(t("no"))}</button><button class="btn primary" data-a="yes">${esc(t("yes"))}</button></div>`, (c) => {
      c.querySelector('[data-a="no"]').onclick = closeModal;
      c.querySelector('[data-a="yes"]').onclick = () => { closeModal(); delete save.progress[L.n]; persist(); startLevel(L.n); };
    });
  });

  function levelClear() {
    const n = L.n;
    if (!save.done.includes(n)) save.done.push(n);
    const wasUnlocked = save.unlocked;
    save.unlocked = Math.max(save.unlocked, Math.min(20, n + 1));
    delete save.progress[n];
    persist();
    confetti();
    let extra = "";
    if (n === 20) extra = `<p><b>${esc(t("allDone"))}</b></p>`;
    else if ((n === 7 || n === 14) && wasUnlocked <= n) extra = `<p><b>${esc(t("newArea", { a: tr(D.areas[n === 7 ? 1 : 2].name) }))}</b></p>`;
    modal(`<div class="big">${L.main.token[0]}🎉</div><h2>${esc(t("clear"))}</h2><p>${esc(tr(L.main.title))}</p>${extra}<div class="row"><button class="btn" data-a="map">${esc(t("backMap"))}</button>${n < 20 ? `<button class="btn primary" data-a="next">${esc(t("next"))} →</button>` : ""}</div>`, (c) => {
      c.querySelector('[data-a="map"]').onclick = () => { closeModal(); openLevels(); };
      const nx = c.querySelector('[data-a="next"]');
      if (nx) nx.onclick = () => { closeModal(); startLevel(n + 1); };
    });
  }
  function confetti() {
    const em = ["🎉", "⭐", "✨", "🎊", L.main.token[0]];
    for (let i = 0; i < 26; i++) {
      const s = document.createElement("div"); s.className = "confetti"; s.textContent = em[i % em.length];
      s.style.left = Math.random() * 100 + "vw"; s.style.animationDuration = 1.8 + Math.random() * 1.6 + "s"; s.style.animationDelay = Math.random() * 0.5 + "s";
      document.body.appendChild(s); setTimeout(() => s.remove(), 4200);
    }
  }

  // ---------- update ----------
  const STAND_NPC = new Set([T.GRASS, T.FLOWER, T.TALL, T.FLOOR, T.RUG]);
  function update(dt) {
    clock += dt;
    // player
    if (player.from) {
      player.prog += dt * 5.2;
      player.step += dt * 2.6;
      if (player.prog >= 1) { player.from = null; player.prog = 0; arrive(); }
    }
    if (!player.from && !dialog && !modalOpen && !busy && !panel) {
      const held = ["up", "down", "left", "right"].filter((d) => keys.has(d));
      if (held.length) tryStep(held[held.length - 1]);
      else if (path.length) { const d = path.shift(); if (!tryStep(d)) path = []; }
    }
    if (player.from) { const p = player.prog; player.px = player.from.x + (player.x - player.from.x) * p; player.py = player.from.y + (player.y - player.from.y) * p; }
    else { player.px = player.x; player.py = player.y; if (!keys.size && !path.length) player.step = 0; }

    // villagers stroll around their home spot
    L.npcs.forEach((np) => {
      if (np.moveT > 0) {
        np.moveT -= dt * 2.2; np.step += dt * 2;
        const p = 1 - Math.max(0, np.moveT);
        np.px = np.fx + (np.x - np.fx) * p; np.py = np.fy + (np.y - np.fy) * p;
        if (np.moveT <= 0) { np.moveT = 0; np.px = np.x; np.py = np.y; np.step = 0; }
        return;
      }
      if (!np.wander || dialog) return;
      np.timer -= dt;
      if (np.timer > 0) return;
      np.timer = 2 + Math.random() * 4;
      const ds = Object.keys(DIRS), d = ds[Math.floor(Math.random() * 4)];
      const [dx, dy] = DIRS[d], nx = np.x + dx, ny = np.y + dy;
      np.dir = d;
      const m = L.maps[np.map];
      if (Math.abs(nx - np.hx) > 2 || Math.abs(ny - np.hy) > 2) return;
      if (!STAND_NPC.has(m.get(nx, ny))) return;
      if (npcAt(np.map, nx, ny)) return;
      if (player.map === np.map && ((player.x === nx && player.y === ny) || (player.from && player.from.x === nx && player.from.y === ny))) return;
      if (L.items.some((i) => i.map === np.map && i.x === nx && i.y === ny)) return;
      for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const tt = m.get(nx + ax, ny + ay); if (tt === T.DOOR || tt === T.EXIT || tt === T.GATE) return; }
      np.fx = np.x; np.fy = np.y; np.x = nx; np.y = ny; np.moveT = 1;
    });

    // sparkles
    particles.forEach((p) => { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.star) p.vy += 120 * dt; });
    particles = particles.filter((p) => p.life > 0);

    // typewriter
    if (dialog && !dialog.typed) {
      dialog.shown += dt * (li() ? 28 : 55);
      if (dialog.shown >= dialog.pages[dialog.page].length) { dialog.shown = dialog.pages[dialog.page].length; dialog.typed = true; }
      renderDialog();
    }
  }

  // ---------- quest markers ----------
  function markerFor(np) {
    if (np.role === "main") {
      if (st.tokens >= L.main.need) return "?";
      return st.mainSeen ? null : "!";
    }
    if (np.role === "quest") {
      const q = questById(np.quest);
      if (q.state === "new") return "!";
      if (q.state === "active" && q.type === "fetch" && hasItem(q.item)) return "?";
      if (q.state === "active" && q.type === "riddle") return "?";
      return null;
    }
    if (np.role === "target") {
      const q = questById(np.quest);
      if (q.state === "active" && hasItem(q.item)) return "?";
    }
    return null;
  }

  // ---------- draw ----------
  function draw() {
    const dpr = window.devicePixelRatio || 1;
    const vw = view.width / dpr / zoom, vh = view.height / dpr / zoom;
    const m = curMap();
    const mw = m.w * S, mh = m.h * S;
    const cx = player.px * S + S / 2, cy = player.py * S + S / 2;
    cam.x = mw <= vw ? (mw - vw) / 2 : Math.max(0, Math.min(mw - vw, cx - vw / 2));
    cam.y = mh <= vh ? (mh - vh) / 2 : Math.max(0, Math.min(mh - vh, cy - vh / 2));
    cam.x = Math.round(cam.x * zoom * dpr) / (zoom * dpr); cam.y = Math.round(cam.y * zoom * dpr) / (zoom * dpr);

    const c = vctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = m.theme === "inside" ? "#2a1d16" : "#2d4a26";
    c.fillRect(0, 0, view.width, view.height);
    c.setTransform(zoom * dpr, 0, 0, zoom * dpr, -cam.x * zoom * dpr, -cam.y * zoom * dpr);
    c.imageSmoothingEnabled = true;
    c.drawImage(layerFor(player.map), 0, 0, mw, mh);

    // water shimmer + tall grass sway outside
    if (m.theme !== "inside") {
      const x0 = Math.max(0, Math.floor(cam.x / S)), y0 = Math.max(0, Math.floor(cam.y / S));
      const x1 = Math.min(m.w - 1, Math.ceil((cam.x + vw) / S)), y1 = Math.min(m.h - 1, Math.ceil((cam.y + vh) / S));
      c.strokeStyle = "rgba(255,255,255,.45)"; c.lineWidth = 1.5;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        if (m.get(x, y) !== T.WATER) continue;
        const ph = clock * 1.6 + x * 0.9 + y * 1.7;
        const ox = (Math.sin(ph) * 0.5 + 0.5) * 14;
        c.beginPath(); c.moveTo(x * S + 6 + ox, y * S + 12 + (x % 2) * 8); c.lineTo(x * S + 13 + ox, y * S + 12 + (x % 2) * 8); c.stroke();
      }
    }

    // items
    L.items.forEach((it) => {
      if (it.map !== player.map) return;
      const bx = it.x * S + S / 2, by = it.y * S + S / 2 + Math.sin(clock * 3 + it.x) * 2;
      c.fillStyle = "rgba(255,240,150,.45)";
      c.beginPath(); c.ellipse(bx, it.y * S + S - 5, 9, 3, 0, 0, Math.PI * 2); c.fill();
      c.font = "19px system-ui, 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(itemEmoji(it.item), bx, by - 2);
      const tw = (Math.sin(clock * 5 + it.y) * 0.5 + 0.5);
      c.fillStyle = `rgba(255,255,255,${tw})`;
      star(c, bx + 9, by - 11, 3.5);
    });

    // characters, sorted by depth
    const chars = L.npcs.filter((n) => n.map === player.map).map((n) => ({ y: n.py, n }));
    chars.push({ y: player.py, p: true });
    chars.sort((a, b) => a.y - b.y);
    chars.forEach((o) => {
      if (o.p) A.character(c, heroSpec(save.hero), player.px * S + S / 2, player.py * S + S - 3, player.dir, player.step, 1, clock);
      else { const n = o.n; A.character(c, n.spec, n.px * S + S / 2, n.py * S + S - 3, n.dir, n.step, 1, clock); }
    });

    drawAtmo(c, m, vw, vh);

    // markers and nearby names
    L.npcs.forEach((n) => {
      if (n.map !== player.map) return;
      const mk = markerFor(n);
      const near = Math.abs(n.x - player.x) + Math.abs(n.y - player.y) <= 2;
      const x = n.px * S + S / 2, y = n.py * S - (near ? 34 : 18) + Math.sin(clock * 4) * 2;
      if (mk) {
        c.fillStyle = mk === "!" ? "#ffcf3d" : "#7fe08a"; c.strokeStyle = "#3b2a22"; c.lineWidth = 2;
        c.beginPath(); c.arc(x, y - 6, 8, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = "#3b2a22"; c.font = "bold 12px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
        c.fillText(mk, x, y - 5.5);
      }
      if (near) {
        const label = npcName(n);
        c.font = "bold 10px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
        const w = c.measureText(label).width + 10, ly = n.py * S - 18;
        c.fillStyle = "rgba(59,42,34,.82)"; A.rr(c, x - w / 2, ly - 7, w, 14, 7); c.fill();
        c.fillStyle = "#fff"; c.fillText(label, x, ly);
      }
    });

    // tap target
    if (path.length) {
      let x = player.x, y = player.y;
      path.forEach((d) => { x += DIRS[d][0]; y += DIRS[d][1]; });
      c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = 2;
      c.beginPath(); c.ellipse(x * S + S / 2, y * S + S - 6, 9 + Math.sin(clock * 8), 4, 0, 0, Math.PI * 2); c.stroke();
    }

    // sparkles
    particles.forEach((p) => {
      if (p.map !== player.map) return;
      c.globalAlpha = Math.min(1, p.life * 1.5);
      if (p.emoji) { c.font = "22px system-ui, 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"; c.textAlign = "center"; c.fillText(p.emoji, p.x, p.y); }
      else { c.fillStyle = "#ffe46b"; star(c, p.x, p.y, 3.5); }
      c.globalAlpha = 1;
    });

    if (m.theme !== "inside") drawMini();
  }
  // ---------- mood: clouds, mist, lights and floating magic ----------
  // Each region keeps its own feel: a sunny misty meadow with fireflies,
  // a lantern town stuck in a golden dusk, and a starlit castle wrapped in fog.
  const MOOD = {
    village: {
      tint: "rgba(255,220,150,0.08)", fog: "255,255,250", fogA: 0.34, fogN: 7, cloud: "255,255,255", cloudA: 0.42, shadows: true,
      mote: "230,255,140", motes: 28, vignette: "40,70,30", vigA: 0.30,
      inside: { tint: "rgba(255,230,170,0.06)", mote: "255,240,200", motes: 10 },
    },
    town: {
      tint: "rgba(90,40,120,0.26)", warm: "rgba(255,150,70,0.10)", fog: "255,215,200", fogA: 0.16, fogN: 5, cloud: "255,190,200", cloudA: 0.28,
      mote: "255,200,110", motes: 18, lanterns: 9, lamps: true, playerLight: "255,200,130", vignette: "50,20,60", vigA: 0.45,
      inside: { tint: "rgba(255,160,80,0.10)", mote: "255,210,140", motes: 12 },
    },
    castle: {
      tint: "rgba(24,20,86,0.48)", fog: "205,195,255", fogA: 0.30, fogN: 8, cloud: "150,140,210", cloudA: 0.30, stars: 46,
      mote: "160,215,255", motes: 30, playerLight: "190,210,255", vignette: "10,8,40", vigA: 0.55,
      inside: { tint: "rgba(40,30,110,0.20)", mote: "190,200,255", motes: 16, playerLight: "200,210,255" },
    },
  };
  const MAGIC_KINDS = new Set(["fairy", "wisp", "ghost", "unicorn", "slime", "dragon"]);
  let motes = [];
  const fract = (v) => v - Math.floor(v);
  function glow(c, x, y, r, rgb, a) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function blob(c, x, y, rx, ry, rgb, a) {
    c.save(); c.translate(x, y); c.scale(1, ry / rx);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.6, `rgba(${rgb},${a * 0.5})`); g.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, rx, 0, Math.PI * 2); c.fill(); c.restore();
  }
  function drawAtmo(c, m, vw, vh) {
    const base = MOOD[L.area];
    const inside = m.theme === "inside";
    const md = inside ? { ...base.inside } : base;
    const mw = m.w * S, mh = m.h * S, x0 = cam.x, y0 = cam.y;
    const inView = (x, y, r) => x + r > x0 && x - r < x0 + vw && y + r > y0 && y - r < y0 + vh;

    // cloud shadows sliding over the meadow
    if (!inside && md.shadows) {
      for (let i = 0; i < 4; i++) {
        const x = fract(i * 0.37 + clock * 0.006) * (mw + 700) - 350, y = fract(i * 0.61 + clock * 0.0025) * (mh + 400) - 200;
        if (inView(x, y, 260)) blob(c, x, y, 230, 130, "20,50,20", 0.13);
      }
    }
    // colour of the hour
    c.fillStyle = md.tint; c.fillRect(x0, y0, vw, vh);
    if (md.warm) { const g = c.createLinearGradient(0, y0, 0, y0 + vh); g.addColorStop(0, "rgba(255,150,70,0)"); g.addColorStop(1, md.warm); c.fillStyle = g; c.fillRect(x0, y0, vw, vh); }

    // twinkling stars resting on the castle grounds
    if (!inside && md.stars) {
      for (let i = 0; i < md.stars; i++) {
        const x = x0 + fract(i * 0.6180339 + x0 * 0.00007) * vw, y = y0 + fract(i * 0.4142 + 0.13) * vh;
        const tw = Math.max(0, Math.sin(clock * (1.3 + (i % 5) * 0.4) + i * 2.1));
        if (tw < 0.05) continue;
        c.fillStyle = `rgba(255,255,255,${0.75 * tw})`;
        star(c, x, y, 1.2 + tw * 2.2);
      }
    }

    // lights (added on top so they glow)
    c.save(); c.globalCompositeOperation = "lighter";
    if (!inside && md.lamps) (L.lamps || []).forEach(([lx, ly]) => { const x = lx * S + S / 2, y = ly * S + 6; if (inView(x, y, 80)) glow(c, x, y, 70 + Math.sin(clock * 3 + lx) * 4, "255,180,90", 0.42); });
    if (md.playerLight) glow(c, player.px * S + S / 2, player.py * S + 8, 95, md.playerLight, 0.28);
    if (!inside && L.area === "castle") (m.deco || []).forEach((d) => { if (d.kind === "fountain") glow(c, d.x * S + S, d.y * S + S, 90, "120,200,255", 0.35 + Math.sin(clock * 2) * 0.08); });
    L.npcs.forEach((n) => { if (n.map !== player.map || !MAGIC_KINDS.has(n.spec.kind)) return; const x = n.px * S + S / 2, y = n.py * S + 2; if (inView(x, y, 60)) glow(c, x, y, 46 + Math.sin(clock * 2.5 + n.x) * 5, n.spec.kind === "wisp" ? hexRgb(n.spec.look.fur) : "220,210,255", 0.30); });
    // floating sky lanterns in Lantern Town
    if (!inside && md.lanterns) {
      for (let i = 0; i < md.lanterns; i++) {
        const y = mh + 60 - fract(i * 0.29 + clock * 0.012) * (mh + 160);
        const x = fract(i * 0.618 + 0.05) * mw + Math.sin(clock * 0.7 + i) * 14;
        if (!inView(x, y, 60)) continue;
        glow(c, x, y, 34, "255,170,80", 0.45);
        c.fillStyle = "rgba(255,190,110,0.9)"; A.rr(c, x - 5, y - 7, 10, 13, 4); c.fill();
        c.fillStyle = "rgba(255,240,200,0.9)"; c.fillRect(x - 2, y + 3, 4, 2);
      }
    }
    // fireflies / embers / star motes
    const want = md.motes || 0;
    motes = motes.filter((p) => p.map === player.map && p.life > 0 && inView(p.x, p.y, 40));
    while (motes.length < want) motes.push({ map: player.map, x: x0 + Math.random() * vw, y: y0 + Math.random() * vh, vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.6) * 10, ph: Math.random() * 6, life: 4 + Math.random() * 6 });
    motes.forEach((p) => {
      p.life -= 1 / 60; p.x += (p.vx + Math.sin(clock + p.ph) * 6) / 60; p.y += (p.vy + Math.cos(clock * 0.8 + p.ph) * 5) / 60;
      const a = Math.max(0, Math.sin(clock * 2.2 + p.ph)) * Math.min(1, p.life / 1.5);
      if (a < 0.03) return;
      glow(c, p.x, p.y, 9, md.mote, 0.55 * a);
      c.fillStyle = `rgba(${md.mote},${a})`; c.fillRect(p.x - 1, p.y - 1, 2, 2);
    });
    c.restore();

    if (!inside) {
      // rolling mist
      for (let i = 0; i < md.fogN; i++) {
        const y = ((i + 0.5) / md.fogN) * mh + Math.sin(clock * 0.15 + i * 1.7) * 30;
        const x = fract(i * 0.4142 + clock * (0.004 + (i % 3) * 0.0015)) * (mw + 600) - 300;
        if (inView(x, y, 260)) blob(c, x, y, 240 + (i % 3) * 60, 60 + (i % 2) * 20, md.fog, md.fogA);
      }
      // high clouds drifting over the top of everything
      for (let i = 0; i < 3; i++) {
        const sx = fract(i * 0.43 + clock * 0.01) * (vw + 500) - 250, sy = (0.12 + i * 0.33) * vh;
        const x = x0 + sx, y = y0 + sy;
        [[0, 0, 60], [-50, 10, 42], [52, 12, 46], [-18, -22, 40], [24, -18, 38]].forEach(([dx, dy, r]) => blob(c, x + dx, y + dy, r * 1.1, r * 0.9, md.cloud, md.cloudA * 0.8));
      }
    }
    // soft dark edges
    const cxv = x0 + vw / 2, cyv = y0 + vh / 2, R = Math.max(vw, vh) * 0.75;
    const g = c.createRadialGradient(cxv, cyv, Math.min(vw, vh) * 0.35, cxv, cyv, R);
    g.addColorStop(0, `rgba(${base.vignette},0)`); g.addColorStop(1, `rgba(${base.vignette},${inside ? base.vigA * 0.7 : base.vigA})`);
    c.fillStyle = g; c.fillRect(x0, y0, vw, vh);
  }
  function hexRgb(hex) { const n = parseInt((hex || "#ffffff").slice(1), 16); return `${n >> 16},${(n >> 8) & 255},${n & 255}`; }

  function star(c, x, y, r) {
    c.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, rr = i % 2 ? r * 0.4 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.closePath(); c.fill();
  }

  // ---------- minimap ----------
  const MINI_COL = {
    [T.GRASS]: "#8fd16a", [T.FLOWER]: "#8fd16a", [T.TALL]: "#7fc45c", [T.PATH]: "#ead29e", [T.BRIDGE]: "#b98b55", [T.PLAZA]: "#f1dca8",
    [T.TREE]: "#3f8f45", [T.BUSH]: "#4fa850", [T.WATER]: "#5bb8e8", [T.BUILD]: "#c8603b", [T.DOOR]: "#5a3a22", [T.WALL]: "#6b5a4a",
    [T.GATE]: "#ffcf3d", [T.LAMP]: "#8fd16a", [T.FOUNTAIN]: "#5bb8e8",
  };
  function drawMini() {
    const out = L.maps.out;
    if (!miniBase) {
      miniBase = document.createElement("canvas");
      miniBase.width = out.w; miniBase.height = out.h;
      const g = miniBase.getContext("2d");
      for (let y = 0; y < out.h; y++) for (let x = 0; x < out.w; x++) { g.fillStyle = MINI_COL[out.get(x, y)] || "#8fd16a"; g.fillRect(x, y, 1, 1); }
      L.buildings.forEach((b) => { g.fillStyle = b.roof; g.fillRect(b.x, b.y, b.w, b.h - 1); });
    }
    const c = mctx, sx = mini.width / out.w, sy = mini.height / out.h;
    c.imageSmoothingEnabled = false;
    c.drawImage(miniBase, 0, 0, mini.width, mini.height);
    const dot = (x, y, col, r) => { c.fillStyle = col; c.beginPath(); c.arc((x + 0.5) * sx, (y + 0.5) * sy, r * sx, 0, Math.PI * 2); c.fill(); };
    // where things are, outside or at the door of the building they're in
    const outPos = (o) => { if (o.map === "out") return [o.x, o.y]; const b = L.buildings.find((bb) => bb.id === o.map); return b ? [b.door.x, b.door.y] : [0, 0]; };
    const pulse = 1 + Math.sin(clock * 5) * 0.25;
    L.npcs.forEach((n) => { const mk = markerFor(n); if (!mk) return; const [x, y] = outPos(n); dot(x, y, "#3b2a22", 1.25 * pulse); dot(x, y, mk === "!" ? "#ffcf3d" : "#7fe08a", 0.95 * pulse); });
    L.quests.forEach((q) => {
      if (q.state !== "active") return;
      if (q.type === "fetch" && !hasItem(q.item)) { const it = L.items.find((i) => i.quest === q.id); if (it) { const [x, y] = outPos(it); dot(x, y, "#ffffff", 0.9 * pulse); } }
      if (q.type === "deliver" && hasItem(q.item)) { const [x, y] = outPos(npcById(q.target)); dot(x, y, "#ffffff", 0.9 * pulse); }
    });
    const mainN = npcById(L.main.npc); const [mx, my] = outPos(mainN);
    c.fillStyle = "#ff5a7a"; c.font = `${Math.max(9, 2.4 * sx)}px system-ui`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("★", (mx + 0.5) * sx, (my - 1.2) * sy);
    dot(player.x, player.y, "#ffffff", 1.4); dot(player.x, player.y, "#e8476b", 1);
  }

  // ---------- loop ----------
  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    update(dt);
    draw();
    raf = requestAnimationFrame(loop);
  }

  // ---------- language switch ----------
  I18N.onChange(() => {
    if (!$("create").hidden && draft) buildCreate();
    if (!$("levels").hidden) openLevels();
    if (!$("game").hidden && L) {
      layers = {}; updateHud();
      if (panel) openPanel(panel);
      if (dialog) closeDialog(true);
    }
  });

  // debugging and tests can peek at the running level
  window.QGAME = { get level() { return L; }, get state() { return st; }, get player() { return player; }, startLevel, talkTo: (id) => talkTo(npcById(id)), save: () => save, findPath: (x, y) => findPath(x, y), get cam() { return { ...cam, zoom }; } };

  // ---------- start ----------
  if (save.hero && save.hero.name) openLevels(); else openCreate();
})();

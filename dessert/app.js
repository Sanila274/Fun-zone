(function () {
  const P = window.PANTRY, R = window.DessertRender;
  const $ = (id) => document.getElementById(id);
  const L = (pair) => pair[I18N.lang === "zh" ? 1 : 0];
  const byId = (list, id) => list.find((x) => x.id === id) || list[0];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const DICT = {
    en: {
      pageTitle: "Dessert Maker", back: "← Fun Zone", title: "Dessert Maker",
      lede: "Pick a dessert, add your ingredients, decorate it with toppings, then press “Make it!” to bring it to life.",
      random: "🎲 Surprise me", make: "✨ Make it!", savePic: "📷 Save picture", addBakery: "🧺 Put it in my bakery",
      bakeryTitle: "🧺 My bakery", emptyShelf: "Desserts you make and keep will show up here.",
      tiers: "How many tiers?", sponge: "Sponge flavor", tierN: ["Bottom tier", "Middle tier", "Top tier"],
      frostIt: "🧁 Frost the cake!", unfrost: "Scrape the frosting off", cutIt: "🔪 Cut a slice to see inside", uncut: "Put the slice back", frostHint: "Pick your sponge flavours first, then wrap the cake in frosting.",
      filling: "Filling", frosting: "Frosting color", style: "Frosting style", liner: "Cupcake liner",
      cakeFlavor: "Cake flavor", cone: "Cone or cup", scoops: "Scoops", scoopN: "Scoop {n}",
      addScoop: "+ Add a scoop", removeScoop: "− Remove top scoop", kind: "Pudding type", flavor: "Flavor",
      dough: "Dough", glaze: "Glaze color", layers: "Layers (bottom to top)", addLayer: "Tap to add a layer:",
      clearLayers: "Start over", sauce: "Sauce", sprinkles: "Sprinkles", toppings: "Toppings",
      toppingsHint: "Tap to add, then drag them around on your dessert.", plate: "Plate", background: "Background",
      sec: { base: "Make the base", cream: "Frost it", extras: "Sauce & sprinkles", top: "Toppings", serve: "Serve it" },
      tip: "Tip: drag toppings to move them. Drag one off the picture to throw it away.",
      bigger: "➕ Bigger", smaller: "➖ Smaller", spin: "🔄 Turn", remove: "🗑️ Remove", clearTops: "Clear all toppings",
      steps: { mix: "Mixing the batter…", bake: "Baking in the oven…", freeze: "Freezing…", chill: "Chilling in the fridge…", fry: "Frying…", scoop: "Scooping…", layer: "Layering…", decorate: "Decorating…", done: "Ta-da!" },
      recipe: "Made with {list}.", saved: "Saved to your bakery!", cupStyles: { swirl: "Tall swirl", dome: "Smooth dome", rosettes: "Rosettes", none: "No frosting" },
      maxLayers: "That's the top of the glass!", by: "Made in the Fun Zone Dessert Maker",
    },
    zh: {
      pageTitle: "甜品工坊", back: "← 趣味乐园", title: "甜品工坊",
      lede: "选一种甜品，加入你的食材，用配料装饰，然后按“做出来！”让它变成真的。",
      random: "🎲 随机惊喜", make: "✨ 做出来！", savePic: "📷 保存图片", addBakery: "🧺 放进我的甜品店",
      bakeryTitle: "🧺 我的甜品店", emptyShelf: "你做好并保存的甜品会出现在这里。",
      tiers: "要几层？", sponge: "蛋糕胚口味", tierN: ["底层", "中层", "顶层"],
      frostIt: "🧁 给蛋糕抹奶油！", unfrost: "把奶油刮掉", cutIt: "🔪 切一块看看里面", uncut: "把那块放回去", frostHint: "先选好蛋糕胚的口味，再给整个蛋糕裹上奶油。",
      filling: "夹心", frosting: "奶油颜色", style: "抹面风格", liner: "纸杯",
      cakeFlavor: "蛋糕口味", cone: "甜筒还是杯子", scoops: "冰淇淋球", scoopN: "第{n}球",
      addScoop: "+ 加一球", removeScoop: "− 拿掉最上面一球", kind: "布丁种类", flavor: "口味",
      dough: "面团", glaze: "糖霜颜色", layers: "层次（从下到上）", addLayer: "点一下加一层：",
      clearLayers: "重新开始", sauce: "酱汁", sprinkles: "糖粒", toppings: "配料",
      toppingsHint: "点一下加上去，然后在甜品上拖动它们。", plate: "盘子", background: "背景",
      sec: { base: "做底", cream: "抹奶油", extras: "酱汁和糖粒", top: "配料", serve: "装盘" },
      tip: "提示：拖动配料可以移动。拖出图片就会扔掉。",
      bigger: "➕ 变大", smaller: "➖ 变小", spin: "🔄 转一转", remove: "🗑️ 拿掉", clearTops: "清空所有配料",
      steps: { mix: "搅拌面糊……", bake: "放进烤箱……", freeze: "冷冻中……", chill: "放进冰箱冷藏……", fry: "油炸中……", scoop: "挖冰淇淋……", layer: "一层一层叠……", decorate: "装饰中……", done: "完成啦！" },
      recipe: "用料：{list}。", saved: "已放进你的甜品店！", cupStyles: { swirl: "高高的旋转", dome: "光滑圆顶", rosettes: "玫瑰裱花", none: "不要奶油" },
      maxLayers: "杯子已经满啦！", by: "来自趣味乐园甜品工坊",
    },
  };
  const t = (k) => { const d = DICT[I18N.lang === "zh" ? "zh" : "en"]; return k.split(".").reduce((o, p) => o && o[p], d) ?? k; };

  // ---------- state ----------
  const fresh = () => ({
    type: "cake",
    cake: { tiers: 2, flavors: ["strawberry", "vanilla", "chocolate"], filling: "jam", frosting: "pink", style: "smooth", frosted: false, cut: false },
    cupcake: { liner: "pinkstripe", flavor: "chocolate", frosting: "lavender", style: "swirl" },
    icecream: { cone: "waffle", scoops: ["strawberry", "mint"] },
    pudding: { kind: "flan", flavor: "vanilla" },
    donut: { dough: "vanilla", glaze: "pink" },
    parfait: { layers: ["granola", "yogurt", "berries", "cream"] },
    sauce: "chocolate", sprinkles: "rainbow", plate: "stand", bg: "pink",
    toppings: [],
  });
  let st = fresh();
  let selected = null, lastSurface = null;

  // ---------- stage ----------
  const svg = $("stage");
  function draw(anim) {
    const out = R.render(st, { anim, selected });
    // keep toppings riding on the dessert when its height changes
    if (lastSurface && out.surface && Math.abs(out.surface.cy - lastSurface.cy) > 0.5 && st.toppings.length) {
      const dy = out.surface.cy - lastSurface.cy;
      st.toppings.forEach((tp) => (tp.y += dy));
      lastSurface = out.surface;
      return draw(anim);
    }
    lastSurface = out.surface;
    svg.innerHTML = out.svg;
    svg.parentElement.style.background = byId(P.backgrounds, st.bg).a;
    renderTopTools();
  }

  function addTopping(id) {
    if (st.toppings.length >= 40) st.toppings.shift();
    const s = lastSurface || { cx: 250, cy: 200, rx: 80, ry: 15 };
    const a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random());
    st.toppings.push({ id, x: s.cx + Math.cos(a) * s.rx * 0.8 * d, y: s.cy + Math.sin(a) * s.ry * 0.7 * d - 12, s: 1, r: Math.round((Math.random() - 0.5) * 30) });
    selected = st.toppings.length - 1;
    draw("top" + selected);
  }

  // dragging toppings
  let drag = null;
  const toSvg = (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  };
  svg.addEventListener("pointerdown", (e) => {
    const g = e.target.closest(".topping");
    if (!g) {
      const wob = e.target.closest(".wobble");
      if (wob) { wob.classList.remove("go"); void wob.getBBox(); wob.classList.add("go"); }
      if (selected !== null) { selected = null; draw(); }
      return;
    }
    const i = +g.dataset.top;
    if (selected !== i) { selected = i; draw(); }
    const p = toSvg(e), tp = st.toppings[i];
    drag = { i, dx: tp.x - p.x, dy: tp.y - p.y };
    svg.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const p = toSvg(e), tp = st.toppings[drag.i];
    tp.x = p.x + drag.dx; tp.y = p.y + drag.dy;
    const g = svg.querySelector(`.topping[data-top="${drag.i}"]`);
    if (g) {
      g.setAttribute("transform", `translate(${tp.x.toFixed(1)},${tp.y.toFixed(1)})`);
      g.style.opacity = outside(tp) ? 0.35 : 1;
    }
  });
  const outside = (tp) => tp.x < -10 || tp.x > 510 || tp.y < -10 || tp.y > 510;
  const endDrag = () => {
    if (!drag) return;
    const tp = st.toppings[drag.i];
    if (outside(tp)) { st.toppings.splice(drag.i, 1); selected = null; }
    else { tp.x = Math.max(10, Math.min(490, tp.x)); tp.y = Math.max(10, Math.min(490, tp.y)); }
    drag = null;
    draw();
  };
  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);
  svg.addEventListener("dblclick", (e) => {
    const g = e.target.closest(".topping");
    if (!g) return;
    st.toppings.splice(+g.dataset.top, 1); selected = null; draw();
  });

  function renderTopTools() {
    const box = $("topTools");
    box.innerHTML = "";
    const btn = (label, fn) => { const b = document.createElement("button"); b.className = "mini"; b.textContent = label; b.onclick = fn; box.appendChild(b); };
    if (selected !== null && st.toppings[selected]) {
      const tp = st.toppings[selected];
      btn(t("bigger"), () => { tp.s = Math.min(2.4, (tp.s || 1) + 0.2); draw(); });
      btn(t("smaller"), () => { tp.s = Math.max(0.4, (tp.s || 1) - 0.2); draw(); });
      btn(t("spin"), () => { tp.r = ((tp.r || 0) + 30) % 360; draw(); });
      btn(t("remove"), () => { st.toppings.splice(selected, 1); selected = null; draw(); });
    } else if (st.toppings.length) {
      btn(t("clearTops"), () => { st.toppings = []; draw(); });
      const h = document.createElement("span"); h.className = "hint"; h.textContent = t("tip"); box.appendChild(h);
    } else {
      const h = document.createElement("span"); h.className = "hint"; h.textContent = t("toppingsHint"); box.appendChild(h);
    }
  }

  // ---------- control panel ----------
  function chips(list, current, onPick, opts = {}) {
    const wrap = document.createElement("div");
    wrap.className = "chips";
    list.forEach((item) => {
      const b = document.createElement("button");
      b.className = "chip" + (opts.dot === false ? " nodot" : "");
      b.setAttribute("aria-pressed", String(item.id === current));
      const color = opts.color ? opts.color(item) : item.color;
      b.innerHTML = (opts.dot === false ? "" : `<i style="background:${color || "transparent"}"></i>`) + `<span>${opts.label ? opts.label(item) : L(item.name)}</span>`;
      b.onclick = () => onPick(item.id);
      wrap.appendChild(b);
    });
    return wrap;
  }
  function section(step, title, ...children) {
    const s = document.createElement("div");
    s.className = "section";
    s.innerHTML = `<h3><span class="step">${step}</span>${title}</h3>`;
    children.flat().forEach((c) => c && s.appendChild(c));
    return s;
  }
  const sub = (text) => { const d = document.createElement("div"); d.className = "sub"; d.textContent = text; return d; };
  const set = (fn, anim) => () => { fn(); renderPanel(); draw(anim); };

  function renderTypes() {
    const box = $("types");
    box.innerHTML = "";
    P.types.forEach((ty) => {
      const b = document.createElement("button");
      b.setAttribute("aria-pressed", String(st.type === ty.id));
      b.innerHTML = `<span class="e">${ty.emoji}</span>${L(ty.name)}`;
      b.onclick = () => { st.type = ty.id; st.toppings = []; selected = null; lastSurface = null; renderTypes(); renderPanel(); draw("all"); };
      box.appendChild(b);
    });
  }

  function basePanel() {
    const c = st[st.type];
    const flavorDot = (f) => f.color;
    switch (st.type) {
      case "cake": {
        const stepper = document.createElement("div");
        stepper.className = "stepper";
        stepper.innerHTML = `<button aria-label="-">−</button><b>${c.tiers}</b><button aria-label="+">+</button>`;
        stepper.children[0].onclick = set(() => (c.tiers = Math.max(1, c.tiers - 1)));
        stepper.children[2].onclick = set(() => (c.tiers = Math.min(3, c.tiers + 1)), "tier" + c.tiers);
        const rows = [sub(t("tiers")), stepper];
        for (let i = 0; i < c.tiers; i++) {
          rows.push(sub(c.tiers === 1 ? t("sponge") : `${t("sponge")} · ${t("tierN")[c.tiers === 2 && i === 1 ? 2 : i]}`));
          rows.push(chips(P.flavors, c.flavors[i], (id) => set(() => (c.flavors[i] = id), "tier" + i)(), { color: flavorDot }));
        }
        rows.push(sub(t("filling")), chips(P.fillings, c.filling, (id) => set(() => (c.filling = id), "tier0")()));
        return rows;
      }
      case "cupcake":
        return [sub(t("liner")), chips(P.liners, c.liner, (id) => set(() => (c.liner = id), "base")(), { color: (l) => `repeating-linear-gradient(90deg, ${l.a} 0 5px, ${l.b} 5px 9px)` }),
          sub(t("cakeFlavor")), chips(P.flavors, c.flavor, (id) => set(() => (c.flavor = id), "base")())];
      case "icecream": {
        const rows = [sub(t("cone")), chips(P.cones, c.cone, (id) => set(() => (c.cone = id), "base")(), { dot: false })];
        c.scoops.forEach((s, i) => {
          rows.push(sub(t("scoopN").replace("{n}", i + 1)));
          rows.push(chips(P.flavors, s, (id) => set(() => (c.scoops[i] = id), "scoop" + i)()));
        });
        const actions = document.createElement("div");
        actions.className = "chips";
        actions.style.marginTop = "8px";
        if (c.scoops.length < 4) { const b = document.createElement("button"); b.className = "mini"; b.textContent = t("addScoop"); b.onclick = set(() => c.scoops.push(pick(P.flavors).id), "scoop" + c.scoops.length); actions.appendChild(b); }
        if (c.scoops.length > 1) { const b = document.createElement("button"); b.className = "mini"; b.textContent = t("removeScoop"); b.onclick = set(() => c.scoops.pop()); actions.appendChild(b); }
        rows.push(actions);
        return rows;
      }
      case "pudding":
        return [sub(t("kind")), chips(P.puddingKinds, c.kind, (id) => set(() => (c.kind = id), "base")(), { dot: false }),
          sub(t("flavor")), chips(P.flavors, c.flavor, (id) => set(() => (c.flavor = id), "base")())];
      case "donut":
        return [sub(t("dough")), chips(P.flavors.filter((f) => ["vanilla", "chocolate", "strawberry", "matcha", "ube", "redvelvet", "lemon", "coffee"].includes(f.id)), c.dough, (id) => set(() => (c.dough = id), "base")())];
      case "parfait": {
        const stack = document.createElement("div");
        stack.className = "stack";
        c.layers.forEach((id, i) => {
          const Ly = byId(P.parfaitLayers, id);
          const row = document.createElement("div");
          row.className = "lay";
          row.innerHTML = `<i style="background:${Ly.color}"></i>${L(Ly.name)}<button aria-label="remove">✕</button>`;
          row.querySelector("button").onclick = set(() => c.layers.splice(i, 1));
          stack.appendChild(row);
        });
        const clear = document.createElement("button");
        clear.className = "mini"; clear.textContent = t("clearLayers");
        clear.onclick = set(() => (c.layers = []));
        return [sub(t("layers")), stack, clear, sub(t("addLayer")),
          chips(P.parfaitLayers, null, (id) => {
            if (c.layers.length >= 6) { alertish(t("maxLayers")); return; }
            set(() => c.layers.push(id), "layer" + c.layers.length)();
          })];
      }
    }
  }

  function creamPanel() {
    const c = st[st.type];
    if (st.type === "cake") {
      const frosted = c.frosted !== false;
      const big = document.createElement("button");
      big.className = frosted ? "mini" : "btn primary";
      big.style.margin = "4px 0 6px";
      big.textContent = frosted ? t("unfrost") : t("frostIt");
      big.onclick = set(() => { c.frosted = !frosted; if (c.frosted && c.style === "naked") c.style = "smooth"; }, frosted ? null : "frost");
      const cutBtn = document.createElement("button");
      cutBtn.className = "mini"; cutBtn.style.marginLeft = "6px";
      cutBtn.textContent = c.cut ? t("uncut") : t("cutIt");
      cutBtn.onclick = set(() => (c.cut = !c.cut));
      const row = document.createElement("div"); row.className = "chips"; row.append(big, cutBtn);
      if (!frosted) return [sub(t("frostHint")), row];
      return [row, sub(t("frosting")), chips(P.creams, c.frosting, (id) => set(() => (c.frosting = id), "frost")()),
        sub(t("style")), chips(P.frostStyles, c.style, (id) => set(() => (c.style = id), "frost")(), { dot: false })];
    }
    if (st.type === "cupcake")
      return [sub(t("frosting")), chips(P.creams, c.frosting, (id) => set(() => (c.frosting = id), "frost")()),
        sub(t("style")), chips(["swirl", "dome", "rosettes", "none"].map((id) => ({ id })), c.style, (id) => set(() => (c.style = id), "frost")(), { dot: false, label: (x) => t("cupStyles")[x.id] })];
    if (st.type === "donut")
      return [sub(t("glaze")), chips(P.creams, c.glaze, (id) => set(() => (c.glaze = id), "frost")())];
    return null;
  }

  function renderPanel() {
    const panel = $("panel");
    panel.innerHTML = "";
    let n = 1;
    panel.appendChild(section(n++, t("sec.base"), basePanel()));
    const cream = creamPanel();
    if (cream) panel.appendChild(section(n++, t("sec.cream"), cream));
    panel.appendChild(section(n++, t("sec.extras"),
      sub(t("sauce")), chips(P.sauces, st.sauce, (id) => set(() => (st.sauce = id), "sauce")(), { color: (s) => s.color || "transparent" }),
      sub(t("sprinkles")), chips(P.sprinkles, st.sprinkles, (id) => set(() => (st.sprinkles = id), "sauce")(), { color: (s) => s.colors ? `conic-gradient(${s.colors.join(",")})` : "transparent" })));
    const grid = document.createElement("div");
    grid.className = "toppings";
    P.toppings.forEach((tp) => {
      const b = document.createElement("button");
      b.title = L(tp.name);
      b.innerHTML = `<svg viewBox="-30 -34 60 68" aria-hidden="true">${R.topping(tp.id)}</svg><span>${L(tp.name)}</span>`;
      b.onclick = () => addTopping(tp.id);
      grid.appendChild(b);
    });
    panel.appendChild(section(n++, t("sec.top"), sub(t("toppingsHint")), grid));
    panel.appendChild(section(n++, t("sec.serve"),
      st.type === "parfait" ? null : sub(t("plate")),
      st.type === "parfait" ? null : chips(P.plates, st.plate, (id) => set(() => (st.plate = id), "plate")(), { color: (p) => p.color }),
      sub(t("background")), chips(P.backgrounds, st.bg, (id) => set(() => (st.bg = id))(), { color: (b) => b.a })));
  }

  function alertish(text) {
    const box = $("topTools");
    box.innerHTML = `<span class="hint" style="color:var(--accent);font-weight:600">${text}</span>`;
    setTimeout(renderTopTools, 1800);
  }

  // ---------- surprise me ----------
  function randomize() {
    const ids = (list) => pick(list).id;
    st.type = ids(P.types);
    st.cake = { tiers: 1 + Math.floor(Math.random() * 3), flavors: [ids(P.flavors), ids(P.flavors), ids(P.flavors)], filling: ids(P.fillings), frosting: ids(P.creams), style: ids(P.frostStyles), frosted: Math.random() < 0.85, cut: Math.random() < 0.35 };
    st.cupcake = { liner: ids(P.liners), flavor: ids(P.flavors), frosting: ids(P.creams), style: pick(["swirl", "swirl", "dome", "rosettes"]) };
    st.icecream = { cone: ids(P.cones), scoops: Array.from({ length: 1 + Math.floor(Math.random() * 3) }, () => ids(P.flavors)) };
    st.pudding = { kind: ids(P.puddingKinds), flavor: ids(P.flavors) };
    st.donut = { dough: pick(["vanilla", "chocolate", "strawberry", "matcha"]), glaze: ids(P.creams) };
    st.parfait = { layers: Array.from({ length: 3 + Math.floor(Math.random() * 3) }, () => ids(P.parfaitLayers)) };
    st.sauce = ids(P.sauces); st.sprinkles = ids(P.sprinkles); st.plate = ids(P.plates); st.bg = ids(P.backgrounds);
    st.toppings = []; selected = null; lastSurface = null;
    renderTypes(); renderPanel(); draw("all");
    const n = 2 + Math.floor(Math.random() * 5);
    const kinds = Array.from({ length: 2 }, () => ids(P.toppings));
    for (let i = 0; i < n; i++) { addTopping(kinds[i % 2]); }
    selected = null; draw("all");
  }

  // ---------- naming ----------
  function mainFlavors() {
    const c = st[st.type];
    const ids = { cake: c.flavors && c.flavors.slice(0, st.cake.tiers), cupcake: [c.flavor], icecream: c.scoops, pudding: [c.flavor], donut: [c.dough], parfait: c.layers }[st.type] || [];
    const list = st.type === "parfait" ? P.parfaitLayers : P.flavors;
    return [...new Set(ids)].slice(0, 2).map((id) => L(byId(list, id).name));
  }
  function hash(o) { let h = 0; const s = JSON.stringify(o); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function makeName() {
    const adj = L(P.adjectives[hash(st) % P.adjectives.length]);
    const noun = L(byId(P.types, st.type).noun);
    const fl = mainFlavors();
    return I18N.lang === "zh" ? `${adj}${fl.join("")}${noun}` : `${adj} ${fl.join(" ")} ${noun}`;
  }
  function recipeList() {
    const c = st[st.type];
    const items = [];
    const add = (list, id) => { if (id) items.push(L(byId(list, id).name)); };
    if (st.type === "cake") { c.flavors.slice(0, c.tiers).forEach((f) => add(P.flavors, f)); add(P.fillings, c.filling); if (c.style !== "naked" && c.frosted !== false) add(P.creams, c.frosting); }
    if (st.type === "cupcake") { add(P.flavors, c.flavor); if (c.style !== "none") add(P.creams, c.frosting); }
    if (st.type === "icecream") { add(P.cones, c.cone); c.scoops.forEach((f) => add(P.flavors, f)); }
    if (st.type === "pudding") { add(P.puddingKinds, c.kind); add(P.flavors, c.flavor); }
    if (st.type === "donut") { add(P.flavors, c.dough); add(P.creams, c.glaze); }
    if (st.type === "parfait") c.layers.forEach((f) => add(P.parfaitLayers, f));
    if (st.sauce !== "none") add(P.sauces, st.sauce);
    if (st.sprinkles !== "none") add(P.sprinkles, st.sprinkles);
    [...new Set(st.toppings.map((x) => x.id))].forEach((id) => add(P.toppings, id));
    return [...new Set(items)];
  }

  // ---------- make it! ----------
  let making = false;
  async function makeIt() {
    if (making) return;
    making = true;
    selected = null; draw();
    const seq = {
      cake: [["🥣", "mix", "spin"], ["🔥", "bake", "pulse"], ["🎨", "decorate", "spin"]],
      cupcake: [["🥣", "mix", "spin"], ["🔥", "bake", "pulse"], ["🎨", "decorate", "spin"]],
      icecream: [["🥛", "mix", "spin"], ["❄️", "freeze", "pulse"], ["🍨", "scoop", "spin"]],
      pudding: [["🥣", "mix", "spin"], ["🧊", "chill", "pulse"], ["🎨", "decorate", "spin"]],
      donut: [["🥣", "mix", "spin"], ["🍳", "fry", "pulse"], ["🎨", "decorate", "spin"]],
      parfait: [["🥄", "layer", "spin"], ["🧊", "chill", "pulse"], ["🎨", "decorate", "spin"]],
    }[st.type];
    const ov = $("overlay"), em = $("ovEmoji"), tx = $("ovText"), bar = $("ovBar");
    ov.hidden = false; bar.style.width = "0";
    for (let i = 0; i < seq.length; i++) {
      const [e, k, cls] = seq[i];
      em.textContent = e; em.className = "big " + cls; tx.textContent = t("steps." + k);
      bar.style.width = ((i + 1) / seq.length) * 100 + "%";
      await new Promise((r) => setTimeout(r, 1100));
    }
    ov.hidden = true;
    draw("all");
    confetti();
    const r = $("result");
    $("rname").value = makeName();
    const stars = Math.min(5, 3 + Math.floor(st.toppings.length / 3) + (st.sauce !== "none" ? 1 : 0) - (st.toppings.length > 25 ? 1 : 0));
    $("rstars").textContent = "★".repeat(stars) + "☆".repeat(5 - stars);
    $("rrecipe").textContent = t("recipe").replace("{list}", recipeList().join(I18N.lang === "zh" ? "、" : ", "));
    r.hidden = false;
    r.scrollIntoView({ behavior: "smooth", block: "nearest" });
    making = false;
  }
  function confetti() {
    const box = $("confetti");
    const colors = ["#ff5d8f", "#ffd84d", "#5dbbe8", "#7bd36b", "#b38cff", "#ff8a3d"];
    box.innerHTML = Array.from({ length: 60 }, (_, i) =>
      `<i style="left:${Math.random() * 100}%;background:${colors[i % 6]};animation-delay:${Math.random() * 0.5}s;animation-duration:${1.2 + Math.random()}s"></i>`).join("");
    setTimeout(() => (box.innerHTML = ""), 2600);
  }

  // ---------- pictures ----------
  function pictureCanvas(size, withName) {
    const name = $("result").hidden ? makeName() : $("rname").value || makeName();
    const out = R.render(st, {});
    const footer = withName
      ? `<rect x="0" y="456" width="500" height="44" fill="rgba(255,255,255,.88)"/>
         <text x="250" y="478" text-anchor="middle" font-size="19" font-weight="800" fill="#4a3428" font-family="system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif">${escapeXml(name)}</text>
         <text x="250" y="494" text-anchor="middle" font-size="10" fill="#8a7a70" font-family="system-ui, sans-serif">${escapeXml(t("by"))}</text>`
      : "";
    const xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="${size}" height="${size}">${out.svg}${footer}</svg>`;
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const cv = document.createElement("canvas");
        cv.width = cv.height = size;
        cv.getContext("2d").drawImage(img, 0, 0, size, size);
        resolve(cv);
      };
      img.onerror = reject;
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
    });
  }
  const escapeXml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  async function savePicture() {
    selected = null; draw();
    const cv = await pictureCanvas(1000, true);
    const name = ($("result").hidden ? makeName() : $("rname").value || makeName()).replace(/[\\/:*?"<>|]/g, "");
    cv.toBlob(async (blob) => {
      const file = new File([blob], `${name || "dessert"}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia("(pointer: coarse)").matches) {
        try { await navigator.share({ files: [file], title: name }); return; } catch (e) {}
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, "image/png");
  }

  // ---------- my bakery ----------
  const KEY = "funzone-bakery";
  const loadShelf = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } };
  const saveShelf = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch (e) { return false; } };
  function renderShelf() {
    const list = loadShelf();
    $("emptyShelf").hidden = list.length > 0;
    const shelf = $("shelf");
    shelf.innerHTML = "";
    list.forEach((item, i) => {
      const d = document.createElement("div");
      d.className = "item";
      d.innerHTML = `<img alt="" src="${item.thumb}"><span></span><button aria-label="delete">✕</button>`;
      d.querySelector("span").textContent = item.name;
      d.onclick = () => {
        st = Object.assign(fresh(), JSON.parse(JSON.stringify(item.state)));
        selected = null; lastSurface = null;
        renderTypes(); renderPanel(); draw("all");
        $("rname").value = item.name;
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
      d.querySelector("button").onclick = (e) => { e.stopPropagation(); const l = loadShelf(); l.splice(i, 1); saveShelf(l); renderShelf(); };
      shelf.appendChild(d);
    });
  }
  async function addToBakery() {
    selected = null; draw();
    const cv = await pictureCanvas(240, false);
    const list = loadShelf();
    list.unshift({ name: $("rname").value || makeName(), state: JSON.parse(JSON.stringify(st)), thumb: cv.toDataURL("image/jpeg", 0.8) });
    while (list.length > 12) list.pop();
    if (saveShelf(list)) { renderShelf(); alertish(t("saved")); }
  }

  // ---------- wire up ----------
  $("random").onclick = randomize;
  $("make").onclick = makeIt;
  $("savePic").onclick = savePicture;
  $("savePic2").onclick = savePicture;
  $("addBakery").onclick = addToBakery;
  $("rclose").onclick = () => ($("result").hidden = true);

  I18N.init(DICT);
  I18N.onChange(() => { renderTypes(); renderPanel(); renderTopTools(); renderShelf(); if (!$("result").hidden) $("rrecipe").textContent = t("recipe").replace("{list}", recipeList().join(I18N.lang === "zh" ? "、" : ", ")); });

  renderTypes();
  renderPanel();
  draw("all");
  // a couple of starter toppings so the first view looks yummy
  ["strawberry", "strawberry", "candle"].forEach((id, i) => {
    const s = lastSurface;
    st.toppings.push({ id, x: s.cx + [-40, 40, 0][i], y: s.cy - [6, 6, 14][i], s: 1, r: 0 });
  });
  draw("all");
  renderShelf();
})();

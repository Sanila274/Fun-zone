(function () {
  const DICT = {
    en: {
      pageTitle: "Circle Buddy", back: "← Fun Zone", title: "Circle Buddy",
      lede: "A tiny round friend who does whatever you ask. Give them a name, then tell them what to do.",
      nameLabel: "First, give your buddy a name", namePh: "e.g. Bobo", nameBtn: "That's the name!",
      promptPh: "e.g. ride a boat", goBtn: "Go!", rename: "Change name or color",
      ask: "What should {name} do?",
      unknown: "{name} doesn't know how to “{what}” yet. Try one of these!",
      hmm: "Hmm?", defaultName: "Bobo",
      hi: "Hi! I'm {name}!",
    },
    zh: {
      pageTitle: "圆圆小伙伴", back: "← 趣味乐园", title: "圆圆小伙伴",
      lede: "一个什么都愿意为你做的圆滚滚小朋友。先给它起个名字，再告诉它做什么。",
      nameLabel: "先给你的小伙伴起个名字吧", namePh: "比如：波波", nameBtn: "就叫这个！",
      promptPh: "比如：坐船", goBtn: "出发！", rename: "改名字或颜色",
      ask: "{name}要做什么呢？",
      unknown: "{name}还不会“{what}”呢。试试下面这些吧！",
      hmm: "嗯？", defaultName: "波波",
      hi: "你好！我是{name}！",
    },
  };
  const COLORS = ["#ffb347", "#ff8fb1", "#7fd1ff", "#8fe08a", "#c9a7ff", "#ffe066"];
  const SCENES = window.BUDDY_SCENES;
  const $ = (id) => document.getElementById(id);
  const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- saved buddy ----------
  let buddy = { name: "", color: COLORS[0] };
  try { Object.assign(buddy, JSON.parse(localStorage.getItem("funzone-buddy") || "{}")); } catch (e) {}
  const save = () => { try { localStorage.setItem("funzone-buddy", JSON.stringify(buddy)); } catch (e) {} };

  // ---------- stage api ----------
  const pos = $("pos"), flip = $("flip"), bobber = $("bobber"), body = $("buddy");
  let x = 300, y = 236, dir = 1, token = 0;
  const setPos = () => pos.setAttribute("transform", `translate(${x},${y})`);
  const setDir = (d) => { dir = d; flip.setAttribute("transform", `scale(${dir},1)`); };

  function tween(tx, ty, ms, my) {
    const sx = x, sy = y, t0 = performance.now();
    if (Math.abs(tx - sx) > 1) setDir(tx > sx ? 1 : -1);
    return new Promise((res) => {
      (function step(now) {
        if (my !== token) return res();
        const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        x = sx + (tx - sx) * e; y = sy + (ty - sy) * e; setPos();
        k < 1 ? requestAnimationFrame(step) : res();
      })(t0);
    });
  }

  function makeApi(my) {
    let poseClasses = [];
    const api = {
      get x() { return x; },
      L: (pair) => fill(pair[I18N.lang === "zh" ? 1 : 0], { name: buddy.name }),
      el: (id) => document.getElementById(id),
      bg: (svg) => { $("bg").innerHTML = svg; },
      back: (svg, add) => { add ? $("back").insertAdjacentHTML("beforeend", svg) : ($("back").innerHTML = svg); },
      front: (svg, add) => { add ? $("front").insertAdjacentHTML("beforeend", svg) : ($("front").innerHTML = svg); },
      carry: (svg) => { $("carry").innerHTML = svg; },
      carryBack: (svg) => { $("carryBack").innerHTML = svg; },
      hat: (svg) => { $("hat").innerHTML = svg; api.nameTag(!svg); },
      pose: (...cls) => { body.classList.remove(...poseClasses); poseClasses = cls; body.classList.add(...cls); },
      place: (nx, ny) => { x = nx; y = ny ?? 236; setPos(); },
      bob: (on) => bobber.classList.toggle("bob", on),
      hide: () => { pos.style.opacity = 0; },
      show: () => { pos.style.opacity = 1; },
      wait: (ms) => new Promise((r) => setTimeout(r, ms)).then(() => { if (my !== token) throw "cancelled"; }),
      async walkTo(tx, ms) {
        const extra = poseClasses.filter((c) => c !== "walking");
        api.pose("walking", ...extra);
        await tween(tx, y, ms ?? Math.max(400, Math.abs(tx - x) * 7), my);
        api.pose(...extra);
        if (my !== token) throw "cancelled";
      },
      async glideTo(tx, ty, ms) { await tween(tx, ty, ms, my); if (my !== token) throw "cancelled"; },
      bubble(text, bx, by) { showBubble(text, bx ?? x, by ?? y - 92); },
      nameTag: (on) => { $("nameTag").style.display = on ? "" : "none"; },
      clearBubble: () => { $("bubbleLayer")?.remove(); },
    };
    return api;
  }

  function showBubble(text, bx, by) {
    $("bubbleLayer")?.remove();
    const wide = [...text].reduce((w, ch) => w + (ch.charCodeAt(0) > 255 ? 17 : 9.5), 0);
    const w = Math.max(60, wide + 26), h = 36;
    const left = Math.min(600 - w - 6, Math.max(6, bx - w / 2));
    const top = Math.max(6, by - h - 14);
    const tipX = Math.min(left + w - 16, Math.max(left + 16, bx));
    $("front").insertAdjacentHTML("beforeend",
      `<g id="bubbleLayer" class="pop" style="transform-origin:${tipX}px ${top + h}px">
        <path d="M${left + 14} ${top} H${left + w - 14} Q${left + w} ${top} ${left + w} ${top + 14} V${top + h - 14} Q${left + w} ${top + h} ${left + w - 14} ${top + h}
                 H${tipX + 8} L${tipX} ${top + h + 10} L${tipX - 8} ${top + h} H${left + 14} Q${left} ${top + h} ${left} ${top + h - 14} V${top + 14} Q${left} ${top} ${left + 14} ${top}Z"
              fill="#fff" stroke="#3b2f2f" stroke-width="2.5"/>
        <text x="${left + w / 2}" y="${top + h / 2 + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#3b2f2f"
              font-family="system-ui, 'PingFang SC', 'Microsoft YaHei', sans-serif">${esc(text)}</text></g>`);
  }

  function resetStage() {
    ["back", "front", "carry", "carryBack", "hat"].forEach((id) => ($(id).innerHTML = ""));
    bobber.classList.remove("bob");
    pos.style.opacity = 1;
    $("nameTag").style.display = "";
    body.className.baseVal = "";
    y = 236; setPos(); setDir(1);
  }

  // ---------- matching prompts ----------
  // Short or very general words count for less, so "ride a boat" picks the boat, not the bike.
  const WEAK = new Set(["ride", "play", "fly", "water", "grow", "star", "cold", "eat", "sea", "night", "rest", "hi", "hey", "玩", "骑", "买", "吃", "跳", "冷", "读", "唱", "种", "send", "post", "float", "信", "寄", "飘", "鱼", "钓", "抱", "亲", "吻"]);
  function match(text) {
    const t = text.toLowerCase();
    let best = null, bestScore = 0;
    for (const s of SCENES) {
      for (const k of s.keys) {
        let hit;
        if (/^[\x00-\x7f]+$/.test(k)) {
          const re = new RegExp(`\\b${k.replace(/ /g, "\\s*")}${k.length >= 4 ? "[a-z]{0,4}" : ""}\\b`);
          hit = re.test(t);
        } else hit = t.includes(k);
        if (!hit) continue;
        const score = k.length * (WEAK.has(k) ? 0.5 : 1) * (/^[\x00-\x7f]+$/.test(k) ? 1 : 2.5);
        if (score > bestScore) { bestScore = score; best = s; }
      }
    }
    return best;
  }

  // ---------- running a prompt ----------
  let playing = false;
  async function run(scene, raw) {
    const my = ++token;
    playing = true;
    setBusy(true);
    resetStage();
    $("bubbleLayer")?.remove();
    const api = makeApi(my);
    try {
      if (scene) {
        $("caption").textContent = api.L(scene.caption);
        await scene.play(api);
      } else {
        $("bg").innerHTML = window.BUDDY_PARK();
        api.place(300);
        api.pose("tilt");
        api.bubble(I18N.t("hmm"));
        $("caption").textContent = fill(I18N.t("unknown"), { name: buddy.name, what: raw });
        await api.wait(1800);
        api.pose();
      }
    } catch (e) {
      if (e !== "cancelled") console.error(e);
    }
    if (my === token) { playing = false; setBusy(false); }
  }
  function setBusy(b) {
    $("goBtn").disabled = b;
    document.querySelectorAll("#chips .chip").forEach((c) => (c.disabled = b));
  }

  function renderChips() {
    const chips = $("chips");
    chips.innerHTML = "";
    for (const s of SCENES) {
      if (s.secret) continue;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = s.chip[I18N.lang === "zh" ? 1 : 0];
      b.disabled = playing;
      b.onclick = () => { $("promptInput").value = b.textContent; run(s, b.textContent); };
      chips.appendChild(b);
    }
  }

  // ---------- naming ----------
  function renderColors() {
    $("colors").innerHTML = "";
    COLORS.forEach((c) => {
      const b = document.createElement("button");
      b.style.background = c;
      b.setAttribute("aria-pressed", String(c === buddy.color));
      b.setAttribute("aria-label", c);
      b.onclick = () => { buddy.color = c; applyLook(); renderColors(); };
      $("colors").appendChild(b);
    });
  }
  function applyLook() {
    $("bodyCircle").setAttribute("fill", buddy.color);
    $("nameTag").textContent = buddy.name;
  }
  function updateAsk() { $("askLabel").textContent = fill(I18N.t("ask"), { name: buddy.name }); }

  function confirmName() {
    buddy.name = $("nameInput").value.trim() || I18N.t("defaultName");
    save();
    applyLook();
    $("namePanel").hidden = true;
    $("playPanel").hidden = false;
    updateAsk();
    run(SCENES.find((s) => s.id === "hello"), "");
    $("promptInput").focus({ preventScroll: true });
  }

  $("nameBtn").onclick = confirmName;
  $("nameInput").onkeydown = (e) => { if (e.key === "Enter") confirmName(); };
  $("promptForm").onsubmit = (e) => {
    e.preventDefault();
    const raw = $("promptInput").value.trim();
    if (!raw || playing) return;
    run(match(raw), raw);
  };
  $("rename").onclick = () => {
    $("nameInput").value = buddy.name;
    $("namePanel").hidden = false;
    $("playPanel").hidden = true;
    $("nameInput").focus();
  };

  I18N.init(DICT);
  I18N.onChange(() => { renderChips(); updateAsk(); });

  // first paint: a calm park with the buddy standing in the middle
  $("bg").innerHTML = window.BUDDY_PARK();
  applyLook();
  renderColors();
  renderChips();
  if (buddy.name) {
    $("nameInput").value = buddy.name;
    $("namePanel").hidden = true;
    $("playPanel").hidden = false;
    updateAsk();
  }
})();

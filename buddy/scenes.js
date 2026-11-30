// Scenes Circle Buddy can act out. Each scene has keywords (English and Chinese),
// a caption, a chip label, and a play() function that drives the stage through `api`.
// Coordinates: the stage is 600 x 360, the ground starts at y = 300, and the
// buddy stands with his body centre at y = 236. His right hand is at (56, 20).

(function () {
  const OUT = "#3b2f2f";

  // ---------- reusable drawing bits ----------
  const cloud = (x, y, s = 1) =>
    `<g transform="translate(${x},${y}) scale(${s})" fill="#fff" opacity=".95">
      <ellipse cx="0" cy="0" rx="34" ry="20"/><ellipse cx="28" cy="6" rx="26" ry="16"/><ellipse cx="-28" cy="8" rx="22" ry="13"/></g>`;
  const sun = (x, y) =>
    `<g transform="translate(${x},${y})"><circle r="44" fill="#fff3b0" opacity=".6"/><circle r="30" fill="#ffd84d"/></g>`;
  const sky = (top = "#9fd8ff", bottom = "#d9f1ff") =>
    `<defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
     <rect width="600" height="360" fill="url(#skyg)"/>`;
  const grass = (color = "#8fd16a", dark = "#6fb84c") =>
    `<rect y="300" width="600" height="60" fill="${color}"/><rect y="300" width="600" height="6" fill="${dark}"/>`;
  const tuft = (x) => `<path d="M${x} 312 l4 -10 l4 10 l4 -8 l3 8" stroke="#5fa53f" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  const flower = (x, y, c = "#ff8fb1", cls = "") =>
    `<g class="${cls}" transform="translate(${x},${y})"><g class="sway"><path d="M0 0 V-26" stroke="#4f9a3a" stroke-width="3"/>
      <ellipse cx="7" cy="-12" rx="6" ry="3" fill="#6fb84c"/>
      ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-36" rx="5" ry="8" fill="${c}" transform="rotate(${a} 0 -28)"/>`).join("")}
      <circle cx="0" cy="-28" r="5" fill="#ffd84d"/></g></g>`;
  const park = () =>
    sky() + sun(520, 60) +
    `<g class="slide" style="animation-duration:18s">${cloud(140, 70)}${cloud(380, 110, .8)}${cloud(680, 60, .9)}</g>` +
    grass() + [40, 110, 230, 470, 560].map(tuft).join("") +
    flower(70, 304, "#ff8fb1") + flower(540, 306, "#b38cff");
  const night = () =>
    `<rect width="600" height="360" fill="#1d2550"/>` +
    Array.from({ length: 26 }, (_, i) =>
      `<circle class="twinkle" style="animation-delay:${(i % 7) * 0.3}s" cx="${(i * 97) % 600}" cy="${(i * 53) % 230 + 10}" r="${1 + (i % 3) * 0.7}" fill="#fff"/>`).join("") +
    `<g transform="translate(500,70)"><circle r="30" fill="#fff6c9"/><circle cx="12" cy="-8" r="28" fill="#1d2550"/></g>`;
  const sea = () =>
    sky("#8fd3ff", "#e3f6ff") + sun(90, 70) + cloud(420, 80, .9) +
    `<rect y="262" width="600" height="100" fill="#3f9be0"/>` +
    `<g class="slide" style="animation-duration:3s">${waves(268, "#7cc4f5", 680)}</g>`;
  function waves(y, color, w = 680) {
    let d = `M0 ${y}`;
    for (let x = 0; x < w; x += 40) d += ` q10 -8 20 0 t20 0`;
    return `<path d="${d}" stroke="${color}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  const heart = (x, y, delay = 0) =>
    `<path class="floatup" style="animation-delay:${delay}s" transform="translate(${x},${y})" d="M0 6 C-10 -2 -8 -12 0 -6 C8 -12 10 -2 0 6Z" fill="#ff5d8f"/>`;
  const note = (x, y, delay = 0, c = "#7a5cff") =>
    `<g class="floatup" style="animation-delay:${delay}s"><text x="${x}" y="${y}" font-size="26" fill="${c}" font-family="serif">♪</text></g>`;
  const sparkle = (x, y, delay = 0) =>
    `<path class="floatup" style="animation-delay:${delay}s" transform="translate(${x},${y})" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z" fill="#ffd84d"/>`;

  // ---------- the scenes ----------
  const scenes = [
    {
      id: "hello",
      keys: ["hello", "hi", "wave", "greet", "hey", "你好", "招手", "打招呼", "挥手"],
      chip: ["say hello", "打招呼"],
      caption: ["{name} says hello! 👋", "{name}向你打招呼！👋"],
      async play(api) {
        api.bg(park());
        await api.walkTo(300);
        api.pose("waving", "happy");
        api.bubble(api.L(["Hi! I'm {name}!", "你好！我是{name}！"]));
        await api.wait(2600);
        api.pose("happy");
      },
    },
    {
      id: "boat",
      keys: ["boat", "sail", "row", "ship", "canoe", "船", "划船", "帆船", "坐船"],
      chip: ["ride a boat", "坐船"],
      caption: ["{name} is riding a boat! ⛵", "{name}正在坐船！⛵"],
      async play(api) {
        api.bg(sea());
        api.front(`<g class="slide" style="animation-duration:2.4s">${waves(300, "#a9dcff")}${waves(330, "#a9dcff")}</g>`);
        api.place(-90, 238);
        api.carryBack(`<path d="M-6 28 V-92" stroke="#7a4b2a" stroke-width="5"/><path d="M-2 -88 L60 -20 L-2 -20Z" fill="#fff" stroke="${OUT}" stroke-width="2.5"/><path d="M-2 -92 l22 6 l-22 6z" fill="#ff5d5d"/>`);
        api.carry(`<path d="M-72 28 H72 L54 60 H-54Z" fill="#c0703a" stroke="${OUT}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-66 38 H66" stroke="#e39a5e" stroke-width="4"/>`);
        api.bob(true);
        api.nameTag(false);
        api.pose("happy");
        await api.glideTo(300, 238, 2600);
        api.pose("waving", "happy");
        api.bubble(api.L(["Ahoy!", "出发啦！"]));
        await api.wait(2000);
        api.pose("happy");
        await api.glideTo(700, 238, 2800);
      },
    },
    {
      id: "shop",
      keys: ["shop", "store", "buy", "market", "groceries", "grocery", "mall", "商店", "买", "超市", "购物", "逛街", "商场"],
      chip: ["go to the shop", "去商店"],
      caption: ["{name} goes shopping! 🛍️", "{name}去购物啦！🛍️"],
      async play(api) {
        const sign = api.L(["SHOP", "商店"]);
        api.bg(park() +
          `<g transform="translate(370,150)">
            <rect x="0" y="20" width="200" height="132" fill="#fff4e0" stroke="${OUT}" stroke-width="3.5"/>
            ${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 25} 20 h25 v22 a12.5 12.5 0 0 1 -25 0z" fill="${i % 2 ? "#fff" : "#ff6b6b"}" stroke="${OUT}" stroke-width="2"/>`).join("")}
            <rect x="60" y="-14" width="80" height="30" rx="6" fill="#ffd84d" stroke="${OUT}" stroke-width="3"/>
            <text x="100" y="7" text-anchor="middle" font-size="17" font-weight="800" fill="${OUT}" font-family="system-ui,sans-serif">${sign}</text>
            <rect x="72" y="72" width="56" height="80" rx="4" fill="#8ac6ff" stroke="${OUT}" stroke-width="3"/>
            <circle cx="118" cy="114" r="3.5" fill="${OUT}"/>
            <rect x="14" y="70" width="44" height="40" fill="#bfe6ff" stroke="${OUT}" stroke-width="3"/>
            <rect x="142" y="70" width="44" height="40" fill="#bfe6ff" stroke="${OUT}" stroke-width="3"/>
            <circle cx="28" cy="98" r="6" fill="#ff8a3d"/><circle cx="42" cy="100" r="6" fill="#ff5d5d"/><circle cx="160" cy="98" r="6" fill="#7bd36b"/>
          </g>`);
        api.place(60, 236);
        await api.walkTo(470);
        api.hide();
        api.bubble(api.L(["(rustle rustle…)", "（挑呀挑…）"]), 470, 120);
        await api.wait(1700);
        api.clearBubble();
        api.carry(`<g transform="translate(56,22)"><path d="M-14 0 H14 L12 30 H-12Z" fill="#d9a066" stroke="${OUT}" stroke-width="2.5"/>
          <path d="M-7 0 Q0 -12 7 0" stroke="${OUT}" stroke-width="2.5" fill="none"/>
          <circle cx="-5" cy="-3" r="5" fill="#7bd36b"/><path d="M4 -10 v12" stroke="#ff8a3d" stroke-width="5" stroke-linecap="round"/></g>`);
        api.show();
        api.pose("happy", "jumping");
        await api.wait(1300);
        api.pose("happy");
        await api.walkTo(200);
        api.bubble(api.L(["Got snacks!", "买到零食啦！"]));
      },
    },
    {
      id: "eat",
      keys: ["eat", "ice cream", "icecream", "snack", "food", "lunch", "dinner", "breakfast", "hungry", "吃", "冰淇淋", "零食", "饭", "饿"],
      chip: ["eat ice cream", "吃冰淇淋"],
      caption: ["{name} is eating ice cream! 🍦", "{name}在吃冰淇淋！🍦"],
      async play(api) {
        api.bg(park());
        await api.walkTo(300);
        const cone = (n) => `<g transform="translate(50,0)"><path d="M-10 14 L0 44 L10 14Z" fill="#e8b46a" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>
          ${["#ffb3c7", "#fff0b3", "#a8e6cf"].slice(0, n).map((c, i) => `<circle cx="0" cy="${6 - i * 13}" r="11" fill="${c}" stroke="${OUT}" stroke-width="2.5"/>`).join("")}</g>`;
        api.pose("hold");
        for (let n = 3; n >= 0; n--) {
          api.carry(cone(n));
          await api.wait(n === 3 ? 900 : 200);
          if (n > 0) { api.pose("hold", "chomp"); await api.wait(900); api.pose("hold"); }
        }
        api.carry("");
        api.pose("happy");
        api.front(heart(api.x - 20, 160) + heart(api.x + 24, 150, .4) + heart(api.x, 140, .8));
        api.bubble(api.L(["Yum!", "好吃！"]));
        await api.wait(1800);
      },
    },
    {
      id: "dance",
      keys: ["dance", "disco", "party dance", "boogie", "跳舞", "舞", "蹦迪"],
      chip: ["dance", "跳舞"],
      caption: ["{name} is dancing! 💃", "{name}在跳舞！💃"],
      async play(api) {
        api.bg(`<rect width="600" height="360" fill="#2b1d4a"/>
          ${["#ff5d8f", "#ffd84d", "#5dd6ff", "#9b7bff"].map((c, i) => `<path class="twinkle" style="animation-delay:${i * .35}s" d="M${90 + i * 140} 0 L${40 + i * 140} 300 H${140 + i * 140}Z" fill="${c}" opacity=".35"/>`).join("")}
          <circle cx="300" cy="34" r="22" fill="#cfd6e6" stroke="#fff" stroke-width="2"/><path d="M286 26 h28 M282 36 h36 M288 46 h24" stroke="#fff" stroke-width="2"/>
          <rect y="300" width="600" height="60" fill="#3d2a66"/>
          ${Array.from({ length: 10 }, (_, i) => `<rect class="twinkle" style="animation-delay:${i * .2}s" x="${i * 60}" y="300" width="60" height="60" fill="${["#ff5d8f", "#5dd6ff", "#ffd84d"][i % 3]}" opacity=".35"/>`).join("")}`);
        api.place(300, 236);
        api.pose("dancing", "happy");
        api.front(note(220, 180) + note(380, 170, .6, "#ff5d8f") + note(250, 140, 1.2, "#5dd6ff") + note(360, 130, 1.6));
        await api.wait(4200);
        api.pose("happy");
      },
    },
    {
      id: "sleep",
      keys: ["sleep", "nap", "bed", "tired", "rest", "night", "睡", "觉", "午睡", "休息", "困"],
      chip: ["go to sleep", "睡觉"],
      caption: ["{name} is fast asleep… 😴", "{name}睡着了……😴"],
      async play(api) {
        api.bg(night() + `<rect y="300" width="600" height="60" fill="#2c3570"/>
          <g transform="translate(300,270)"><rect x="-110" y="0" width="220" height="40" rx="10" fill="#8a6fd1" stroke="${OUT}" stroke-width="3"/>
          <rect x="-118" y="-30" width="16" height="74" rx="6" fill="#6b54ad" stroke="${OUT}" stroke-width="3"/>
          <rect x="102" y="-14" width="16" height="58" rx="6" fill="#6b54ad" stroke="${OUT}" stroke-width="3"/></g>`);
        api.place(300, 236);
        api.pose("sleeping");
        api.front(`<path d="M190 300 h220 v-24 q-110 -20 -220 0z" fill="#ffd1e0" stroke="${OUT}" stroke-width="3"/>` +
          [0, .7, 1.4].map((d, i) => `<g class="floatup" style="animation-delay:${d}s"><text x="${330 + i * 12}" y="${190 - i * 8}" font-size="${18 + i * 5}" font-weight="700" fill="#fff" font-family="system-ui">z</text></g>`).join(""));
        await api.wait(4500);
      },
    },
    {
      id: "jump",
      keys: ["jump", "hop", "bounce", "跳", "蹦"],
      chip: ["jump", "跳一跳"],
      caption: ["{name} is jumping! 🦘", "{name}在蹦蹦跳跳！🦘"],
      async play(api) {
        api.bg(park());
        await api.walkTo(300);
        api.pose("jumping", "happy");
        api.front(sparkle(260, 200) + sparkle(340, 190, .5) + sparkle(300, 150, 1));
        await api.wait(3200);
        api.pose("happy");
      },
    },
    {
      id: "rain",
      keys: ["rain", "umbrella", "storm", "雨", "伞", "下雨"],
      chip: ["walk in the rain", "雨中散步"],
      caption: ["{name} has an umbrella! ☔", "{name}撑着伞！☔"],
      async play(api) {
        api.bg(sky("#9aa7b8", "#cdd5df") + cloud(140, 60, 1.3).replace(/#fff/g, "#e5e9ef") + cloud(440, 50, 1.4).replace(/#fff/g, "#e5e9ef") +
          grass("#7fbf5a", "#5fa53f") + `<ellipse cx="160" cy="318" rx="50" ry="8" fill="#8fb3d9"/><ellipse cx="450" cy="326" rx="40" ry="6" fill="#8fb3d9"/>`);
        api.front(Array.from({ length: 40 }, (_, i) =>
          `<path class="fall" style="animation-delay:${(i * 0.137) % 0.8}s" d="M${(i * 47) % 600} 0 l-4 14" stroke="#5a8fd6" stroke-width="2" stroke-linecap="round"/>`).join(""));
        api.place(60, 236);
        api.carry(`<path d="M50 20 V-78" stroke="${OUT}" stroke-width="3"/><path d="M50 20 q0 8 -8 8" stroke="${OUT}" stroke-width="3" fill="none"/>
          <path d="M-20 -76 Q50 -140 120 -76 Q102 -86 85 -76 Q68 -86 50 -76 Q32 -86 15 -76 Q-2 -86 -20 -76Z" fill="#ff6b9a" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`);
        api.pose("hold", "happy");
        await api.walkTo(520, 4200);
        api.bubble(api.L(["Splish splash!", "啪嗒啪嗒！"]));
        await api.wait(1500);
      },
    },
    {
      id: "kite",
      keys: ["kite", "fly", "wind", "风筝", "放风筝"],
      chip: ["fly a kite", "放风筝"],
      caption: ["{name} is flying a kite! 🪁", "{name}在放风筝！🪁"],
      async play(api) {
        api.bg(park());
        api.place(80, 236);
        api.carry(`<path d="M56 20 Q130 -60 170 -150" stroke="${OUT}" stroke-width="1.5" fill="none"/>
          <g transform="translate(170,-150)"><g class="sway" style="animation-duration:.9s">
          <path d="M0 -30 L22 0 L0 34 L-22 0Z" fill="#ffd84d" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M0 -30 V34 M-22 0 H22" stroke="${OUT}" stroke-width="2"/>
          <path d="M0 34 q8 12 0 22 q-8 10 0 22" stroke="#ff5d8f" stroke-width="3" fill="none"/></g></g>`);
        api.pose("happy");
        await api.walkTo(340, 4200);
        api.bubble(api.L(["Wheee!", "飞呀飞！"]));
        await api.wait(1500);
      },
    },
    {
      id: "bike",
      keys: ["bike", "bicycle", "cycle", "ride", "自行车", "骑车", "单车", "骑"],
      chip: ["ride a bike", "骑自行车"],
      caption: ["{name} is riding a bike! 🚲", "{name}在骑自行车！🚲"],
      async play(api) {
        api.bg(park() + `<rect y="314" width="600" height="20" fill="#c9c2b4"/><path d="M0 324 H600" stroke="#fff" stroke-width="3" stroke-dasharray="20 18"/>`);
        const wheel = (x) => `<g transform="translate(${x},62)"><g class="spin"><circle r="20" fill="none" stroke="${OUT}" stroke-width="4"/>
          <path d="M-20 0 H20 M0 -20 V20 M-14 -14 L14 14 M-14 14 L14 -14" stroke="${OUT}" stroke-width="1.5"/></g></g>`;
        api.carry(wheel(-40) + wheel(42) + `<path d="M-40 62 L-6 30 L20 62 L42 62 M-6 30 L30 30 L42 62 M30 30 L34 14 M28 14 h12" stroke="#ff5d5d" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`);
        api.place(-80, 230);
        api.pose("happy");
        await api.glideTo(680, 230, 4200);
        api.place(-80, 230);
        await api.glideTo(300, 230, 1600);
        api.bubble(api.L(["Ding ding!", "叮铃铃！"]));
        await api.wait(1200);
      },
    },
    {
      id: "ball",
      keys: ["ball", "soccer", "football", "kick", "play", "球", "踢", "足球", "玩"],
      chip: ["play ball", "踢球"],
      caption: ["{name} scores a goal! ⚽", "{name}进球啦！⚽"],
      async play(api) {
        api.bg(park() + `<g transform="translate(540,230)"><path d="M0 0 H50 V70 M0 0 V70" stroke="#fff" stroke-width="5" fill="none"/>
          <path d="M6 6 L44 64 M44 6 L6 64 M6 24 H44 M6 44 H44" stroke="#fff" stroke-width="1.5" opacity=".7"/></g>`);
        api.back(`<g id="ballEl" style="transition: transform .9s cubic-bezier(.2,.7,.4,1)"><g transform="translate(330,286)"><g class="spin" style="animation-duration:1s">
          <circle r="14" fill="#fff" stroke="${OUT}" stroke-width="2.5"/><path d="M0 -6 l6 4 -2 7 h-8 l-2 -7z" fill="${OUT}"/></g></g></g>`);
        api.place(120, 236);
        await api.walkTo(280);
        api.pose("arms-up");
        await api.wait(200);
        api.el("ballEl").style.transform = "translate(230px, -40px)";
        await api.wait(900);
        api.pose("jumping", "happy");
        api.bubble(api.L(["GOAL!", "进球！"]));
        await api.wait(2000);
        api.pose("happy");
      },
    },
    {
      id: "garden",
      keys: ["flower", "garden", "plant", "water", "grow", "花", "花园", "种", "浇水"],
      chip: ["plant flowers", "种花"],
      caption: ["{name} is growing flowers! 🌷", "{name}在种花！🌷"],
      async play(api) {
        api.bg(sky() + sun(80, 60) + grass() + `<rect x="150" y="306" width="330" height="14" rx="7" fill="#9a6a44"/>`);
        api.carry(`<g transform="translate(60,0)"><path d="M-12 8 H14 L10 34 H-8Z" fill="#5dbbe8" stroke="${OUT}" stroke-width="2.5"/>
          <path d="M12 14 L32 4" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/><path d="M-12 14 q-10 8 0 16" stroke="${OUT}" stroke-width="2.5" fill="none"/>
          <g>${[0, .25, .5].map((d) => `<circle class="fall" style="animation-duration:.7s;animation-delay:${d}s" cx="34" cy="8" r="2.5" fill="#5dbbe8"/>`).join("")}</g></g>`);
        api.place(100, 236);
        api.pose("hold");
        const colors = ["#ff8fb1", "#ffd84d", "#b38cff", "#ff7b5d", "#7fd1ff"];
        for (let i = 0; i < 5; i++) {
          const x = 180 + i * 66;
          await api.walkTo(x - 70, 650);
          api.back(flower(x, 312, colors[i], "pop"), true);
          await api.wait(350);
        }
        api.carry("");
        api.pose("happy", "jumping");
        await api.wait(1500);
        api.pose("happy");
      },
    },
    {
      id: "read",
      keys: ["read", "book", "study", "library", "读", "书", "看书", "学习"],
      chip: ["read a book", "看书"],
      caption: ["{name} is reading a book! 📖", "{name}在看书！📖"],
      async play(api) {
        api.bg(`<rect width="600" height="360" fill="#ffe9cf"/><rect y="300" width="600" height="60" fill="#c98f5c"/>
          <rect x="60" y="60" width="120" height="100" fill="#bfe6ff" stroke="${OUT}" stroke-width="4"/><path d="M120 60 V160 M60 110 H180" stroke="${OUT}" stroke-width="3"/>
          <g transform="translate(420,90)"><rect width="140" height="210" fill="#a86b3c" stroke="${OUT}" stroke-width="3"/>
          ${[40, 110, 180].map((y) => `<path d="M0 ${y} H140" stroke="${OUT}" stroke-width="3"/>`).join("")}
          ${Array.from({ length: 15 }, (_, i) => `<rect x="${8 + (i % 5) * 26}" y="${[12, 82, 152][Math.floor(i / 5)]}" width="18" height="28" fill="${["#ff6b6b", "#5dbbe8", "#ffd84d", "#7bd36b", "#b38cff"][i % 5]}"/>`).join("")}</g>`);
        api.place(270, 236);
        api.carry(`<g transform="translate(0,24)"><path d="M0 0 L-30 -6 V20 L0 26Z" fill="#fff" stroke="${OUT}" stroke-width="2.5"/>
          <path d="M0 0 L30 -6 V20 L0 26Z" fill="#fff" stroke="${OUT}" stroke-width="2.5"/><path d="M0 0 V26" stroke="#5dbbe8" stroke-width="3"/>
          <path d="M-24 2 l18 3 M-24 8 l18 3 M6 5 l18 -3 M6 11 l18 -3" stroke="#bbb" stroke-width="1.5"/></g>`);
        await api.wait(1800);
        api.bubble(api.L(["Ooh, a dragon!", "哇，有一条龙！"]));
        api.pose("happy");
        await api.wait(2000);
      },
    },
    {
      id: "sing",
      keys: ["sing", "song", "music", "karaoke", "唱", "歌", "音乐"],
      chip: ["sing a song", "唱歌"],
      caption: ["{name} is singing! 🎤", "{name}在唱歌！🎤"],
      async play(api) {
        api.bg(`<rect width="600" height="360" fill="#3b1b2e"/><path d="M220 0 L160 300 H440 L380 0Z" fill="#fff6c9" opacity=".18"/>
          <path d="M0 0 H110 Q90 160 120 300 H0Z M600 0 H490 Q510 160 480 300 H600Z" fill="#c2324a"/>
          <rect y="300" width="600" height="60" fill="#7a4b2a"/>`);
        api.place(300, 236);
        api.carry(`<path d="M50 20 L36 -6" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/><circle cx="33" cy="-12" r="8" fill="#888" stroke="${OUT}" stroke-width="2.5"/>`);
        api.pose("sing");
        api.front(note(240, 190) + note(360, 180, .5, "#ffd84d") + note(260, 150, 1, "#ff8fb1") + note(350, 140, 1.5));
        await api.wait(4000);
        api.pose("happy");
        api.bubble(api.L(["Thank you!", "谢谢大家！"]));
        await api.wait(1200);
      },
    },
    {
      id: "space",
      keys: ["space", "rocket", "moon", "star", "planet", "astronaut", "太空", "火箭", "月亮", "星星", "宇宙"],
      chip: ["go to space", "去太空"],
      caption: ["{name} blasts off to space! 🚀", "{name}飞向太空！🚀"],
      async play(api) {
        api.bg(park());
        api.place(300, 220);
        api.nameTag(false);
        api.carryBack(`<path d="M-50 40 Q-50 -80 0 -130 Q50 -80 50 40Z" fill="#eef2f7" stroke="${OUT}" stroke-width="3.5"/>
          <path d="M-50 10 L-80 60 L-50 50Z M50 10 L80 60 L50 50Z" fill="#ff5d5d" stroke="${OUT}" stroke-width="3"/>
          <g id="flame" opacity="0"><path class="twinkle" style="animation-duration:.15s" d="M-30 44 Q0 120 30 44Z" fill="#ffb347"/><path d="M-16 44 Q0 90 16 44Z" fill="#ffe066"/></g>`);
        api.pose("happy");
        api.bubble(api.L(["3… 2… 1…", "3……2……1……"]));
        await api.wait(1600);
        api.clearBubble();
        api.el("flame").setAttribute("opacity", "1");
        await api.glideTo(300, -200, 1600);
        api.bg(`<rect width="600" height="360" fill="#0d0f2b"/>` + night().replace('fill="#1d2550"', 'fill="#0d0f2b"').replace(/fill="#1d2550"/g, 'fill="#0d0f2b"') +
          `<circle cx="110" cy="260" r="50" fill="#ffb36b"/><ellipse cx="110" cy="260" rx="80" ry="14" fill="none" stroke="#ffe0b3" stroke-width="5"/>
           <circle cx="500" cy="270" r="26" fill="#7fd1ff"/>`);
        api.place(300, 460);
        await api.glideTo(300, 180, 1800);
        api.bubble(api.L(["Hello, stars!", "星星你好！"]));
        await api.wait(1800);
      },
    },
    {
      id: "swim",
      keys: ["swim", "beach", "pool", "sea", "游泳", "海边", "海滩", "泳"],
      chip: ["go swimming", "去游泳"],
      caption: ["{name} is swimming! 🏊", "{name}在游泳！🏊"],
      async play(api) {
        api.bg(sea());
        api.front(`<rect y="262" width="600" height="100" fill="#3f9be0" opacity=".85"/><g class="slide" style="animation-duration:2s">${waves(268, "#a9dcff")}${waves(300, "#a9dcff")}</g>`);
        api.hat(`<rect x="-30" y="-10" width="60" height="8" rx="4" fill="#5dbbe8"/><circle cx="-13" cy="-4" r="9" fill="#bfe6ff" opacity=".6" stroke="#2a6fae" stroke-width="2.5"/><circle cx="13" cy="-4" r="9" fill="#bfe6ff" opacity=".6" stroke="#2a6fae" stroke-width="2.5"/>`);
        api.place(-60, 262);
        api.bob(true);
        api.pose("dancing");
        await api.glideTo(300, 262, 2600);
        api.pose("happy");
        api.bubble(api.L(["Splash!", "扑通！"]));
        await api.wait(1500);
        api.pose("dancing");
        await api.glideTo(660, 262, 2600);
      },
    },
    {
      id: "party",
      keys: ["party", "birthday", "cake", "celebrate", "派对", "生日", "蛋糕", "庆祝"],
      chip: ["have a party", "开派对"],
      caption: ["It's {name}'s party! 🎉", "{name}的派对！🎉"],
      async play(api) {
        api.bg(`<rect width="600" height="360" fill="#fff0f6"/><rect y="300" width="600" height="60" fill="#e8c9a8"/>
          <path d="M0 30 Q150 70 300 30 T600 30" stroke="${OUT}" stroke-width="2" fill="none"/>
          ${Array.from({ length: 12 }, (_, i) => `<path d="M${25 + i * 50} ${36 + Math.sin(i) * 8} l12 26 l12 -26z" fill="${["#ff5d8f", "#ffd84d", "#5dbbe8", "#7bd36b"][i % 4]}"/>`).join("")}
          <g transform="translate(450,250)"><rect x="-60" y="20" width="120" height="30" fill="#c98f5c" stroke="${OUT}" stroke-width="3"/>
          <rect x="-40" y="-14" width="80" height="34" rx="6" fill="#ffd1e0" stroke="${OUT}" stroke-width="3"/>
          <path d="M-40 -2 q10 8 20 0 t20 0 t20 0 t20 0" stroke="#fff" stroke-width="4" fill="none"/>
          <rect x="-3" y="-34" width="6" height="20" fill="#5dbbe8"/><path class="twinkle" style="animation-duration:.3s" d="M0 -46 q6 8 0 12 q-6 -4 0 -12" fill="#ffb347"/></g>`);
        api.hat(`<path d="M-16 -36 L4 -84 L20 -32Z" fill="#5dbbe8" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/><circle cx="4" cy="-86" r="6" fill="#ffd84d" stroke="${OUT}" stroke-width="2"/><path d="M-10 -48 L14 -44 M-4 -62 L10 -60" stroke="#fff" stroke-width="3"/>`);
        api.front(Array.from({ length: 30 }, (_, i) =>
          `<rect class="fall" style="animation-duration:${1.6 + (i % 5) * .3}s;animation-delay:${(i * .19) % 1.6}s" x="${(i * 41) % 600}" y="0" width="7" height="11" fill="${["#ff5d8f", "#ffd84d", "#5dbbe8", "#7bd36b", "#b38cff"][i % 5]}"/>`).join(""));
        api.place(220, 236);
        api.pose("jumping", "happy");
        api.bubble(api.L(["Party time!", "派对开始！"]));
        await api.wait(3500);
        api.pose("happy");
      },
    },
    {
      id: "pet",
      keys: ["cat", "dog", "pet", "puppy", "kitten", "猫", "狗", "宠物", "小猫", "小狗"],
      chip: ["pet a kitty", "摸摸小猫"],
      caption: ["{name} made a furry friend! 🐱", "{name}交了个毛茸茸的朋友！🐱"],
      async play(api) {
        api.bg(park());
        api.back(`<g id="cat" style="transition: transform 2.4s ease-out; transform: translateX(260px)"><g transform="translate(380,286)">
          <path d="M22 0 q22 -6 18 -30" stroke="#f2a65a" stroke-width="6" fill="none" stroke-linecap="round" class="sway"/>
          <ellipse cx="0" cy="0" rx="26" ry="16" fill="#f2a65a" stroke="${OUT}" stroke-width="3"/>
          <circle cx="-22" cy="-16" r="15" fill="#f2a65a" stroke="${OUT}" stroke-width="3"/>
          <path d="M-34 -26 l2 -14 l9 9z M-18 -30 l6 -12 l4 13z" fill="#f2a65a" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>
          <circle cx="-27" cy="-17" r="2.4" fill="${OUT}"/><circle cx="-17" cy="-17" r="2.4" fill="${OUT}"/>
          <path d="M-24 -11 q2 2 4 0" stroke="${OUT}" stroke-width="1.8" fill="none"/></g></g>`);
        await api.walkTo(260);
        await api.wait(50);
        api.el("cat").style.transform = "translateX(0)";
        await api.wait(2500);
        api.pose("waving", "happy");
        api.front(heart(330, 240) + heart(300, 180, .5) + heart(350, 200, 1));
        api.bubble(api.L(["Hello, kitty!", "你好呀，小猫！"]));
        await api.wait(2400);
        api.pose("happy");
      },
    },
    {
      id: "snow",
      keys: ["snow", "snowman", "winter", "cold", "雪", "雪人", "冬天", "冷"],
      chip: ["build a snowman", "堆雪人"],
      caption: ["{name} built a snowman! ⛄", "{name}堆了个雪人！⛄"],
      async play(api) {
        api.bg(sky("#b8cfe8", "#e8f0fa") + `<rect y="300" width="600" height="60" fill="#fff"/><ellipse cx="300" cy="302" rx="320" ry="10" fill="#fff"/>`);
        api.front(Array.from({ length: 34 }, (_, i) =>
          `<circle class="fall" style="animation-duration:${3 + (i % 4)}s;animation-delay:${(i * .23) % 3}s" cx="${(i * 37) % 600}" cy="0" r="${2 + (i % 3)}" fill="#fff"/>`).join(""));
        api.hat(`<path d="M-30 18 Q0 34 30 18 L30 26 Q0 42 -30 26Z" fill="#ff5d5d" stroke="${OUT}" stroke-width="2"/><rect x="18" y="24" width="10" height="22" rx="3" fill="#ff5d5d" stroke="${OUT}" stroke-width="2"/>`);
        api.place(120, 236);
        api.pose("happy");
        const parts = [
          `<circle cx="420" cy="276" r="30" fill="#fff" stroke="#9fb3c8" stroke-width="3"/>`,
          `<circle cx="420" cy="230" r="22" fill="#fff" stroke="#9fb3c8" stroke-width="3"/>`,
          `<circle cx="413" cy="226" r="2.6" fill="${OUT}"/><circle cx="427" cy="226" r="2.6" fill="${OUT}"/><path d="M420 232 l14 3 l-14 3z" fill="#ff8a3d"/>
           <rect x="404" y="196" width="32" height="6" fill="${OUT}"/><rect x="410" y="176" width="20" height="22" fill="${OUT}"/>`,
        ];
        await api.walkTo(340);
        for (const p of parts) { api.pose("arms-up"); await api.wait(300); api.back(`<g class="pop">${p}</g>`, true); api.pose("happy"); await api.wait(600); }
        api.pose("jumping", "happy");
        await api.wait(1400);
        api.pose("happy");
      },
    },
  ];

  window.BUDDY_SCENES = scenes;
  window.BUDDY_PARK = park;
})();

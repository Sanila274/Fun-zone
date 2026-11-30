// All the drawing for Side Quest: ground tiles, buildings, furniture and characters.
// Everything is drawn with canvas shapes, so the art is original and scales cleanly.
(function () {
  const { T } = window.QGEN;
  const S = 32; // tile size
  const OUT = "#3b2a22";

  const THEMES = {
    village: { grass: "#8fd16a", grass2: "#84c75f", path: "#e9d29e", path2: "#dcc189", plaza: "#ead6a8", wall: "hedge" },
    town: { grass: "#90cc72", grass2: "#86c269", path: "#d9cfc0", path2: "#c6bba9", plaza: "#e8ded0", wall: "brick" },
    castle: { grass: "#86c46a", grass2: "#7cb960", path: "#cfc9bf", path2: "#bdb6aa", plaza: "#c8323a", wall: "stone" },
  };

  function hash(x, y) { let h = (x * 374761393 + y * 668265263) ^ 0x5bd1e995; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); };
  function circle(ctx, x, y, r, fill, stroke, lw = 2) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } }
  function ellipse(ctx, x, y, rx, ry, fill, stroke, lw = 2, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } }
  function poly(ctx, pts, fill, stroke, lw = 2) { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = "round"; ctx.stroke(); } }

  // ---------- ground ----------
  function ground(ctx, map, x, y, theme) {
    const t = map.get(x, y), px = x * S, py = y * S, h = hash(x, y);
    if (map.theme === "inside") {
      const castle = map.room === "throne" || map.room === "magic";
      if (t === T.IWALL) return; // drawn later
      ctx.fillStyle = castle ? (((x + y) & 1) ? "#cfc8bd" : "#c4bcb0") : ((y & 1) ? "#dcae7c" : "#d4a473");
      ctx.fillRect(px, py, S, S);
      if (!castle) { ctx.fillStyle = "rgba(0,0,0,.06)"; ctx.fillRect(px + ((y * 13) % S), py, 2, S); ctx.fillRect(px, py + S - 2, S, 2); }
      if (t === T.RUG) { ctx.fillStyle = map.room === "throne" ? "#c8323a" : "#e8476b"; ctx.globalAlpha = .55; ctx.fillRect(px, py, S, S); ctx.globalAlpha = 1; }
      return;
    }
    const th = THEMES[theme];
    ctx.fillStyle = h < 0.5 ? th.grass : th.grass2;
    ctx.fillRect(px, py, S, S);
    if (h > 0.8) { ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.fillRect(px + h * 20, py + (h * 97 % 20), 3, 3); }
    if (t === T.PATH || t === T.DOOR || t === T.GATE || t === T.BRIDGE) {
      ctx.fillStyle = th.path; ctx.fillRect(px, py, S, S);
      ctx.fillStyle = th.path2;
      if (theme === "village") { ctx.fillRect(px + h * 24, py + (h * 53 % 26), 4, 3); ctx.fillRect(px + (h * 71 % 24), py + h * 20, 3, 2); }
      else { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { rr(ctx, px + i * 16 + 1, py + j * 16 + 1 + (i ? 4 : 0) % 16, 14, 13, 3); ctx.fill(); } ctx.fillStyle = th.path; }
    }
    if (t === T.PLAZA) {
      if (theme === "castle") { ctx.fillStyle = "#c8323a"; ctx.fillRect(px, py, S, S); ctx.fillStyle = "#e0b83e"; ctx.fillRect(px, py, S, 2); }
      else { ctx.fillStyle = ((x + y) & 1) ? th.plaza : th.path; ctx.fillRect(px, py, S, S); }
    }
    if (t === T.WATER || t === T.BRIDGE) {
      if (t === T.WATER) { ctx.fillStyle = "#5fb2ec"; ctx.fillRect(px, py, S, S); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + 6 + h * 8, py + 12); ctx.quadraticCurveTo(px + 11 + h * 8, py + 8, px + 16 + h * 8, py + 12); ctx.stroke(); }
      else { ctx.fillStyle = "#5fb2ec"; ctx.fillRect(px, py, S, S); ctx.fillStyle = "#b9844f"; ctx.fillRect(px + 2, py, S - 4, S); ctx.fillStyle = "#9a6b3c"; for (let i = 0; i < 4; i++) ctx.fillRect(px + 2, py + i * 8 + 6, S - 4, 2); }
    }
    if (t === T.FLOWER) {
      const cols = ["#ff8fb1", "#ffd84d", "#ffffff", "#b38cff", "#ff7b5d"];
      for (let i = 0; i < 3; i++) { const fx = px + 6 + ((h * 97 + i * 9) % 20), fy = py + 6 + ((h * 53 + i * 7) % 20); circle(ctx, fx, fy, 3, cols[Math.floor(h * 5 + i) % 5]); circle(ctx, fx, fy, 1.2, "#ffd84d"); }
    }
    if (t === T.TALL) { ctx.strokeStyle = "#5fa53f"; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i < 3; i++) { const bx = px + 7 + i * 8; ctx.moveTo(bx, py + 26); ctx.lineTo(bx - 3, py + 14); ctx.moveTo(bx, py + 26); ctx.lineTo(bx + 3, py + 15); } ctx.stroke(); }
  }

  function tree(ctx, px, py, h, theme) {
    ellipse(ctx, px + 16, py + 28, 12, 4, "rgba(0,0,0,.15)");
    ctx.fillStyle = "#8a5a2b"; ctx.fillRect(px + 13, py + 16, 6, 12);
    const g = theme === "castle" ? ["#3f8f4f", "#4fa860"] : theme === "town" ? ["#4caf50", "#62c46a"] : ["#4fae4f", "#6cc65e"];
    circle(ctx, px + 16, py + 8, 15, g[0], OUT, 2);
    circle(ctx, px + 12, py + 4, 7, g[1]);
    if (h > 0.7 && theme === "village") { circle(ctx, px + 21, py + 10, 2.6, "#e8476b"); circle(ctx, px + 10, py + 13, 2.6, "#e8476b"); }
  }
  function bush(ctx, px, py, theme) {
    if (theme === "castle") { // little topiary
      ctx.fillStyle = "#8a5a2b"; ctx.fillRect(px + 14, py + 20, 4, 8);
      rr(ctx, px + 7, py + 26, 18, 5, 2); ctx.fillStyle = "#b9844f"; ctx.fill();
      circle(ctx, px + 16, py + 14, 9, "#3f8f4f", OUT, 2); return;
    }
    ellipse(ctx, px + 16, py + 20, 13, 10, "#5aa84a", OUT, 2);
    circle(ctx, px + 11, py + 17, 4, "#74c45e");
    if (theme === "village") { circle(ctx, px + 20, py + 17, 2, "#ff8fb1"); circle(ctx, px + 14, py + 24, 2, "#ffffff"); }
  }
  function wall(ctx, px, py, theme, map, x, y) {
    const kind = THEMES[theme].wall;
    if (kind === "hedge") {
      rr(ctx, px + 1, py + 2, S - 2, S - 2, 8); ctx.fillStyle = "#3f8f3f"; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke();
      circle(ctx, px + 10, py + 10, 4, "#59ab52"); circle(ctx, px + 22, py + 20, 3, "#59ab52");
    } else if (kind === "brick") {
      ctx.fillStyle = "#c8695a"; ctx.fillRect(px, py, S, S);
      ctx.fillStyle = "#e9d6c8";
      for (let r = 0; r < 4; r++) { ctx.fillRect(px, py + r * 8, S, 1.5); for (let c = 0; c < 3; c++) ctx.fillRect(px + ((c * 12 + (r & 1) * 6) % S), py + r * 8, 1.5, 8); }
      ctx.strokeStyle = OUT; ctx.lineWidth = 1.5; ctx.strokeRect(px + .5, py + .5, S - 1, S - 1);
    } else {
      ctx.fillStyle = "#a9a39a"; ctx.fillRect(px, py, S, S);
      ctx.fillStyle = "#c3bdb3"; ctx.fillRect(px + 2, py + 2, 13, 12); ctx.fillRect(px + 17, py + 2, 13, 12); ctx.fillRect(px + 2, py + 17, 20, 13); ctx.fillRect(px + 24, py + 17, 6, 13);
      if (map.get(x, y - 1) !== T.WALL) { ctx.fillStyle = "#a9a39a"; ctx.fillRect(px + 3, py - 6, 8, 6); ctx.fillRect(px + 20, py - 6, 8, 6); }
    }
  }
  function gate(ctx, px, py) {
    ctx.fillStyle = "#b9844f"; ctx.fillRect(px + 2, py + 4, S - 4, S - 6);
    ctx.fillStyle = "#8a5a2b"; for (let i = 0; i < 4; i++) ctx.fillRect(px + 4 + i * 7, py + 4, 3, S - 6);
    ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.strokeRect(px + 2, py + 4, S - 4, S - 6);
    rr(ctx, px + 10, py + 12, 12, 10, 2); ctx.fillStyle = "#ffcf33"; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(px + 16, py + 12, 4, Math.PI, 0); ctx.stroke();
    circle(ctx, px + 16, py + 16, 1.6, OUT);
  }
  function lamp(ctx, px, py) {
    ellipse(ctx, px + 16, py + 29, 7, 3, "rgba(0,0,0,.15)");
    ctx.fillStyle = "#3b3b4f"; ctx.fillRect(px + 14, py + 6, 4, 22);
    circle(ctx, px + 16, py + 4, 9, "rgba(255,216,77,.35)");
    rr(ctx, px + 10, py - 2, 12, 11, 3); ctx.fillStyle = "#ffe27a"; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke();
  }
  function fountain(ctx, px, py) {
    ellipse(ctx, px + 32, py + 36, 30, 22, "#c3bdb3", OUT, 2.5);
    ellipse(ctx, px + 32, py + 34, 24, 16, "#5fb2ec");
    ctx.fillStyle = "#c3bdb3"; ctx.fillRect(px + 28, py + 10, 8, 24);
    circle(ctx, px + 32, py + 10, 7, "#c3bdb3", OUT, 2);
    ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px + 32, py + 6); ctx.quadraticCurveTo(px + 20, py - 6, px + 14, py + 26); ctx.moveTo(px + 32, py + 6); ctx.quadraticCurveTo(px + 44, py - 6, px + 50, py + 26); ctx.stroke();
  }

  function building(ctx, b, theme) {
    const px = b.x * S, py = b.y * S, w = b.w * S, h = b.h * S;
    const roofH = Math.round(h * 0.55);
    ellipse(ctx, px + w / 2, py + h + 2, w / 2 + 4, 6, "rgba(0,0,0,.14)");
    // walls
    rr(ctx, px + 2, py + roofH - 6, w - 4, h - roofH + 6, 3); ctx.fillStyle = b.wall; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; ctx.stroke();
    if (theme === "castle") {
      ctx.fillStyle = "rgba(0,0,0,.06)"; for (let i = 0; i < b.w * 2; i++) ctx.fillRect(px + 4 + i * 16, py + roofH, 1.5, h - roofH);
    }
    // roof
    if (theme === "castle") {
      ctx.fillStyle = b.roof; ctx.fillRect(px - 2, py + 6, w + 4, roofH - 6);
      for (let i = 0; i < b.w * 2; i++) if (i % 2 === 0) ctx.fillRect(px - 2 + i * 16, py - 2, 14, 10);
      ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; ctx.strokeRect(px - 2, py + 6, w + 4, roofH - 6);
      // flag
      ctx.fillStyle = "#8a5a2b"; ctx.fillRect(px + w / 2 - 1, py - 22, 3, 22);
      poly(ctx, [[px + w / 2 + 2, py - 22], [px + w / 2 + 18, py - 17], [px + w / 2 + 2, py - 12]], "#ffd84d", OUT, 1.5);
    } else {
      poly(ctx, [[px - 4, py + roofH], [px + 8, py + 2], [px + w - 8, py + 2], [px + w + 4, py + roofH]], b.roof, OUT, 2.5);
      ctx.strokeStyle = "rgba(0,0,0,.15)"; ctx.lineWidth = 2;
      for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(px + 2 - i * 0, py + 2 + (roofH * i) / 4); ctx.lineTo(px + w - 2, py + 2 + (roofH * i) / 4); ctx.stroke(); }
      if (theme === "village") { ctx.fillStyle = "#9a6b5a"; ctx.fillRect(px + w - 26, py - 6, 10, 16); ctx.strokeStyle = OUT; ctx.strokeRect(px + w - 26, py - 6, 10, 16); }
    }
    // windows
    const wy = py + roofH + 6;
    for (let i = 0; i < b.w; i++) {
      if (b.x + i === b.door.x) continue;
      if (i === 0 || i === b.w - 1 || (b.w > 4 && i % 2 === 0)) {
        const wx = px + i * S + 7;
        rr(ctx, wx, wy, 18, 15, 3); ctx.fillStyle = "#bfe6ff"; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wx + 9, wy); ctx.lineTo(wx + 9, wy + 15); ctx.moveTo(wx, wy + 7.5); ctx.lineTo(wx + 18, wy + 7.5); ctx.stroke();
        ctx.fillStyle = "#ff8fb1"; ctx.fillRect(wx - 1, wy + 15, 20, 4);
      }
    }
    // door
    const dx = b.door.x * S, dy = b.door.y * S;
    rr(ctx, dx + 7, dy + 4, 18, S - 4, [8, 8, 0, 0]); ctx.fillStyle = "#8a5a2b"; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; ctx.stroke();
    circle(ctx, dx + 21, dy + 19, 1.8, "#ffd84d");
    // sign
    rr(ctx, dx - 6, dy - 12, 44, 12, 3); ctx.fillStyle = "#fff8e8"; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = OUT; ctx.font = "bold 8px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(b.label || "", dx + 16, dy - 6, 40);
  }

  // ---------- furniture ----------
  function furniture(ctx, f) {
    const px = f.x * S, py = f.y * S, w = f.w * S;
    const box = (x, y, ww, hh, fill, r = 3) => { rr(ctx, x, y, ww, hh, r); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke(); };
    switch (f.kind) {
      case "bed": box(px + 2, py + 2, w - 4, S - 2, "#ffffff"); box(px + 2, py + 10, w - 4, S - 10, "#7fb8ff"); box(px + 5, py + 4, 16, 8, "#fff8e8"); break;
      case "table": box(px + 3, py + 6, w - 6, S - 12, "#b9844f"); circle(ctx, px + w / 2, py + 14, 4, "#ff8fb1"); break;
      case "chair": box(px + 8, py + 8, 16, 18, "#c48a42"); break;
      case "shelf": case "breadshelf": case "bookshelf": {
        box(px + 2, py, w - 4, S - 2, "#8a5a2b");
        const cols = f.kind === "breadshelf" ? ["#e8b46a", "#d9963f", "#f0c98a"] : ["#e8476b", "#4fa8e8", "#ffd84d", "#5cc97a", "#b38cff"];
        for (let r = 0; r < 2; r++) for (let i = 0; i < f.w * 3; i++) { ctx.fillStyle = cols[(i + r) % cols.length]; f.kind === "breadshelf" ? ellipse(ctx, px + 8 + i * 9, py + 9 + r * 12, 4, 3, cols[i % 3]) : ctx.fillRect(px + 6 + i * 8, py + 4 + r * 13, 6, 10); }
        break;
      }
      case "plant": box(px + 10, py + 18, 12, 12, "#d9603b"); circle(ctx, px + 16, py + 12, 9, "#5cc97a", OUT, 2); circle(ctx, px + 12, py + 9, 3, "#7bd36b"); break;
      case "stove": case "oven": box(px + 3, py + 2, S - 6, S - 4, "#5a5f6e"); box(px + 8, py + 12, 16, 12, "#ff9a3d"); break;
      case "clock": box(px + 9, py + 2, 14, S - 4, "#8a5a2b"); circle(ctx, px + 16, py + 10, 5, "#fff8e8", OUT, 1.5); break;
      case "dresser": box(px + 3, py + 4, S - 6, S - 6, "#c48a42"); ctx.fillStyle = OUT; ctx.fillRect(px + 12, py + 12, 8, 2); ctx.fillRect(px + 12, py + 20, 8, 2); break;
      case "counter": box(px + 1, py + 6, w - 2, S - 8, "#d9a066"); ctx.fillStyle = "#fff"; ctx.fillRect(px + 2, py + 6, w - 4, 5); circle(ctx, px + 12, py + 4, 4, "#ffd84d", OUT, 1.5); break;
      case "barrel": ellipse(ctx, px + 16, py + 17, 10, 12, "#b9844f", OUT, 2); ctx.fillStyle = "#5a5f6e"; ctx.fillRect(px + 6, py + 10, 20, 2); ctx.fillRect(px + 6, py + 22, 20, 2); break;
      case "crate": box(px + 4, py + 4, S - 8, S - 8, "#c9934f", 1); ctx.strokeStyle = "#8a5a2b"; ctx.beginPath(); ctx.moveTo(px + 4, py + 4); ctx.lineTo(px + S - 4, py + S - 4); ctx.stroke(); break;
      case "hay": box(px + 2, py + 6, w - 4, S - 8, "#f2d16b", 6); ctx.strokeStyle = "#d9b04a"; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(px + 6 + i * 10, py + 10); ctx.lineTo(px + 8 + i * 10, py + 24); ctx.stroke(); } break;
      case "trough": box(px + 3, py + 12, S - 6, 12, "#8a5a2b"); ctx.fillStyle = "#5fb2ec"; ctx.fillRect(px + 6, py + 14, S - 12, 4); break;
      case "globe": box(px + 12, py + 22, 8, 8, "#8a5a2b"); circle(ctx, px + 16, py + 14, 9, "#5fb2ec", OUT, 2); ctx.fillStyle = "#5cc97a"; ctx.fillRect(px + 12, py + 10, 6, 5); break;
      case "planter": box(px + 2, py + 14, S - 4, 14, "#b9844f"); for (let i = 0; i < 3; i++) circle(ctx, px + 8 + i * 8, py + 12, 5, ["#ff8fb1", "#ffd84d", "#b38cff"][i], OUT, 1.5); break;
      case "piano": box(px + 2, py + 2, w - 4, S - 6, "#3b3b4f"); ctx.fillStyle = "#fff"; ctx.fillRect(px + 4, py + 18, w - 8, 8); ctx.fillStyle = "#3b3b4f"; for (let i = 0; i < f.w * 5; i++) ctx.fillRect(px + 7 + i * 6, py + 18, 2, 5); break;
      case "workbench": box(px + 2, py + 8, w - 4, S - 12, "#b9844f"); circle(ctx, px + 14, py + 8, 4, "#9aa6b8", OUT, 1.5); ctx.fillStyle = "#5a5f6e"; ctx.fillRect(px + 30, py + 2, 4, 10); break;
      case "easel": ctx.strokeStyle = "#8a5a2b"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 8, py + 30); ctx.lineTo(px + 16, py + 2); ctx.lineTo(px + 24, py + 30); ctx.stroke(); box(px + 6, py + 6, 20, 16, "#fff"); circle(ctx, px + 13, py + 13, 3, "#e8476b"); circle(ctx, px + 20, py + 16, 3, "#4fa8e8"); break;
      case "bench": box(px + 2, py + 12, w - 4, 10, "#b9844f"); break;
      case "statue": box(px + 8, py + 22, 16, 8, "#a9a39a"); circle(ctx, px + 16, py + 12, 8, "#c3bdb3", OUT, 2); break;
      case "cauldron": ellipse(ctx, px + 16, py + 20, 12, 9, "#3b3b4f", OUT, 2); ellipse(ctx, px + 16, py + 13, 10, 3, "#7bd36b"); circle(ctx, px + 12, py + 8, 2.5, "#b6f0b0"); circle(ctx, px + 19, py + 5, 2, "#b6f0b0"); break;
      case "crystal": box(px + 10, py + 22, 12, 8, "#8a5a2b"); circle(ctx, px + 16, py + 14, 8, "#d6c2f2", OUT, 2); circle(ctx, px + 13, py + 11, 2.5, "#fff"); break;
      case "throne": box(px + 4, py - 6, S - 8, S + 4, "#d9a03a", 6); box(px + 8, py + 8, S - 16, 14, "#c8323a"); circle(ctx, px + 16, py - 2, 4, "#e8476b", OUT, 1.5); break;
      case "banner": ctx.fillStyle = "#c8323a"; poly(ctx, [[px + 8, py], [px + 24, py], [px + 24, py + 26], [px + 16, py + 20], [px + 8, py + 26]], "#c8323a", OUT, 2); circle(ctx, px + 16, py + 10, 4, "#ffd84d"); break;
      default: box(px + 4, py + 4, S - 8, S - 8, "#c48a42");
    }
  }

  function interiorWalls(ctx, map) {
    const wallCol = map.wall || "#fff1d6";
    for (let x = 0; x < map.w; x++) {
      ctx.fillStyle = wallCol; ctx.fillRect(x * S, 0, S, 2 * S);
      ctx.fillStyle = "rgba(0,0,0,.05)"; if (x % 2) ctx.fillRect(x * S, 0, S, 2 * S);
      ctx.fillStyle = "#b9844f"; ctx.fillRect(x * S, 2 * S - 6, S, 6);
    }
    // a window or two on the back wall
    for (let x = 2; x < map.w - 2; x += 4) { rr(ctx, x * S + 6, 14, 22, 22, 4); ctx.fillStyle = "#bfe6ff"; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x * S + 17, 14); ctx.lineTo(x * S + 17, 36); ctx.stroke(); }
    ctx.fillStyle = "#4a3428";
    for (let y = 0; y < map.h; y++) { ctx.fillRect(0, y * S, S, S); ctx.fillRect((map.w - 1) * S, y * S, S, S); }
    for (let x = 0; x < map.w; x++) { if (map.get(x, map.h - 1) === T.EXIT) continue; ctx.fillRect(x * S, (map.h - 1) * S, S, S); }
    const e = map.exit;
    ctx.fillStyle = "#f2d16b"; ctx.fillRect(e.x * S + 2, e.y * S, S - 4, S);
    ctx.fillStyle = OUT; ctx.font = "bold 18px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("▼", e.x * S + 16, e.y * S + 16);
  }

  // Draw a whole map into an offscreen canvas (the static layer).
  function renderMap(map, theme, buildings, scale, labelFor) {
    const cv = document.createElement("canvas");
    cv.width = map.w * S * scale; cv.height = map.h * S * scale;
    const ctx = cv.getContext("2d");
    ctx.scale(scale, scale);
    for (let y = 0; y < map.h; y++) for (let x = 0; x < map.w; x++) ground(ctx, map, x, y, theme);
    if (map.theme === "inside") {
      interiorWalls(ctx, map);
      map.deco.forEach((f) => furniture(ctx, f));
      return cv;
    }
    for (let y = 0; y < map.h; y++) for (let x = 0; x < map.w; x++) {
      const t = map.get(x, y), px = x * S, py = y * S;
      if (t === T.WALL) wall(ctx, px, py, theme, map, x, y);
      else if (t === T.GATE) gate(ctx, px, py);
    }
    map.deco.forEach((d) => { if (d.kind === "fountain") fountain(ctx, d.x * S, d.y * S); });
    buildings.forEach((b) => { b.label = labelFor(b); building(ctx, b, theme); });
    for (let y = 0; y < map.h; y++) for (let x = 0; x < map.w; x++) {
      const t = map.get(x, y), px = x * S, py = y * S;
      if (t === T.TREE) tree(ctx, px, py, hash(x, y), theme);
      else if (t === T.BUSH) bush(ctx, px, py, theme);
      else if (t === T.LAMP) lamp(ctx, px, py);
    }
    return cv;
  }

  // ---------- characters ----------
  // spec: { kind, look, hat, hatColor }  ·  drawn with feet at (x, y)
  function character(ctx, spec, x, y, dir = "down", step = 0, scale = 1, t = 0) {
    const L = spec.look || {};
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    const k = spec.kind;
    ellipse(ctx, 0, 0, 10, 3.5, "rgba(0,0,0,.18)");
    if (k === "tree") { drawTreeFolk(ctx, t); ctx.restore(); return; }
    if (k === "mushroom") { drawMushroom(ctx, L, t); ctx.restore(); return; }
    if (k === "ghost") { drawGhost(ctx, t); ctx.restore(); return; }
    if (k === "slime") { drawSlime(ctx, L, t); ctx.restore(); return; }
    if (k === "wisp") { drawWisp(ctx, L, t); ctx.restore(); return; }
    const float = k === "fairy" ? Math.sin(t * 3) * 3 - 6 : 0;
    ctx.translate(0, float);
    const bob = step ? Math.abs(Math.sin(step * Math.PI)) * 1.5 : 0;
    const side = dir === "left" ? -1 : dir === "right" ? 1 : 0;
    const back = dir === "up";
    const fur = L.fur || L.skin || "#f2c9a0";
    const isHuman = k === "human" || k === "fairy";
    const shirt = L.shirt || "#7fb8ff";
    // wings behind (fairy, dragon)
    if (k === "fairy") { ellipse(ctx, -9, -20, 7, 11, "rgba(190,240,255,.75)", "#9fd8f0", 1.5, -0.4); ellipse(ctx, 9, -20, 7, 11, "rgba(190,240,255,.75)", "#9fd8f0", 1.5, 0.4); }
    if (k === "dragon") { poly(ctx, [[-6, -16], [-20, -26], [-16, -12]], "#8fe08a", OUT, 1.5); poly(ctx, [[6, -16], [20, -26], [16, -12]], "#8fe08a", OUT, 1.5); }
    // feet
    const fA = step ? Math.sin(step * Math.PI * 2) * 2.5 : 0;
    const footCol = k === "penguin" || k === "duck" ? "#ff9a3d" : k === "frog" ? "#5aaa55" : OUT;
    ellipse(ctx, -4.5, -1 + fA * (side ? 0 : 1), 3.6, 2.4, footCol);
    ellipse(ctx, 4.5, -1 - fA * (side ? 0 : 1), 3.6, 2.4, footCol);
    // body
    const bodyCol = k === "penguin" ? "#2f3442" : isHuman || L.shirt ? shirt : fur;
    rr(ctx, -8, -16 - bob, 16, 15, 6); ctx.fillStyle = bodyCol; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke();
    if (k === "penguin" && !back) ellipse(ctx, 0, -8 - bob, 5, 6, "#ffffff");
    if (k === "dragon" && !back) ellipse(ctx, 0, -8 - bob, 5, 6, "#d9f5c8");
    // arms
    ctx.strokeStyle = isHuman ? fur : bodyCol === fur ? shade(fur) : fur; ctx.lineWidth = 3.5; ctx.lineCap = "round";
    const aA = step ? Math.sin(step * Math.PI * 2) * 3 : 0;
    ctx.beginPath(); ctx.moveTo(-8, -12 - bob); ctx.lineTo(-11, -5 - bob + aA); ctx.moveTo(8, -12 - bob); ctx.lineTo(11, -5 - bob - aA); ctx.stroke();
    if (k === "unicorn" || k === "dragon" || k === "fox" || k === "cat" || k === "raccoon") { // tail
      ctx.strokeStyle = k === "unicorn" ? L.mane || "#ff8fb1" : k === "raccoon" ? "#5a5a66" : fur; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(back ? 0 : -6 * (side || 1), -6); ctx.quadraticCurveTo(-14 * (side || 1), -8, -13 * (side || 1), -16); ctx.stroke();
      if (k === "fox") circle(ctx, -13 * (side || 1), -16, 3, "#fff");
    }
    // head
    ctx.translate(0, -27 - bob);
    head(ctx, k, L, fur, side, back);
    // hat
    const hat = spec.hat || L.hat;
    if (hat && hat !== "none") drawHat(ctx, hat, spec.hatColor || L.hatColor, side, k);
    ctx.restore();
  }
  function shade(hex) { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.max(0, v - 30); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }

  function eyes(ctx, side, y = 1, gap = 5, size = 2.2) {
    const ox = side * 3;
    ellipse(ctx, -gap + ox, y, size, size * 1.25, "#2a2020");
    ellipse(ctx, gap + ox, y, size, size * 1.25, "#2a2020");
    circle(ctx, -gap + ox + .8, y - 1, .8, "#fff");
    circle(ctx, gap + ox + .8, y - 1, .8, "#fff");
  }
  function blush(ctx, side) { ellipse(ctx, -8 + side * 3, 5, 2.6, 1.6, "rgba(255,120,150,.55)"); ellipse(ctx, 8 + side * 3, 5, 2.6, 1.6, "rgba(255,120,150,.55)"); }

  function head(ctx, k, L, fur, side, back) {
    const R = 12;
    const ears = () => {
      if (k === "cat" || k === "fox" || k === "raccoon") { poly(ctx, [[-11, -4], [-9, -15], [-2, -10]], fur, OUT); poly(ctx, [[11, -4], [9, -15], [2, -10]], fur, OUT); poly(ctx, [[-9, -6], [-8.5, -12], [-4, -9]], "#ffb3c6"); poly(ctx, [[9, -6], [8.5, -12], [4, -9]], "#ffb3c6"); }
      if (k === "rabbit") { ellipse(ctx, -5, -17, 3.6, 9, fur, OUT, 2, -0.15); ellipse(ctx, 5, -17, 3.6, 9, fur, OUT, 2, 0.15); ellipse(ctx, -5, -17, 1.6, 6, "#ffb3c6", null, 0, -0.15); ellipse(ctx, 5, -17, 1.6, 6, "#ffb3c6", null, 0, 0.15); }
      if (k === "bear") { circle(ctx, -9, -9, 4.5, fur, OUT); circle(ctx, 9, -9, 4.5, fur, OUT); }
      if (k === "panda") { circle(ctx, -9, -9, 4.5, "#2f3442", OUT); circle(ctx, 9, -9, 4.5, "#2f3442", OUT); }
      if (k === "pig") { poly(ctx, [[-10, -6], [-9, -13], [-4, -10]], fur, OUT); poly(ctx, [[10, -6], [9, -13], [4, -10]], fur, OUT); }
      if (k === "owl") { poly(ctx, [[-10, -6], [-11, -15], [-4, -10]], fur, OUT); poly(ctx, [[10, -6], [11, -15], [4, -10]], fur, OUT); }
      if (k === "unicorn") { poly(ctx, [[-9, -6], [-8, -13], [-4, -9]], fur, OUT); poly(ctx, [[9, -6], [8, -13], [4, -9]], fur, OUT); }
      if (k === "dragon") { poly(ctx, [[-7, -9], [-9, -17], [-3, -11]], "#fff1b8", OUT, 1.5); poly(ctx, [[7, -9], [9, -17], [3, -11]], "#fff1b8", OUT, 1.5); }
      if (k === "frog") { circle(ctx, -6, -10, 5, fur, OUT); circle(ctx, 6, -10, 5, fur, OUT); }
    };
    if (k !== "dog") ears();
    let headCol = k === "penguin" ? "#2f3442" : k === "golem" ? "#9aa6b8" : fur;
    if (k === "frog") { ellipse(ctx, 0, 1, R + 1, R - 2, headCol, OUT, 2); }
    else circle(ctx, 0, 0, R, headCol, OUT, 2);
    if (k === "dog") { ellipse(ctx, -11, 0, 4, 8, L.ear || "#a86b3c", OUT, 2, 0.3); ellipse(ctx, 11, 0, 4, 8, L.ear || "#a86b3c", OUT, 2, -0.3); }
    if (k === "unicorn" || k === "dragon" || k === "human" || k === "fairy") {} // handled below
    if (k === "unicorn") { poly(ctx, [[-2, -11], [0, -22], [2, -11]], "#ffd84d", OUT, 1.5); ctx.fillStyle = L.mane || "#ff8fb1"; ellipse(ctx, back ? 0 : -6 * (side || 1), -8, 7, 5, L.mane || "#ff8fb1"); }
    if (k === "human" || k === "fairy") hair(ctx, L, side, back, true);
    if (back) {
      if (k === "human" || k === "fairy") hair(ctx, L, side, back, false);
      return;
    }
    if (k === "golem") { ctx.fillStyle = "#2f3442"; rr(ctx, -8 + side * 2, -2, 16, 4, 2); ctx.fill(); circle(ctx, -4 + side * 2, 0, 1.5, "#7fd1ff"); circle(ctx, 4 + side * 2, 0, 1.5, "#7fd1ff"); return; }
    // face details
    if (k === "penguin") ellipse(ctx, side * 2, 2, 8, 8, "#ffffff");
    if (k === "panda") { ellipse(ctx, -5 + side * 3, 1, 3.6, 4.6, "#2f3442", null, 0, 0.4); ellipse(ctx, 5 + side * 3, 1, 3.6, 4.6, "#2f3442", null, 0, -0.4); }
    if (k === "raccoon") { rr(ctx, -10 + side * 2, -2, 20, 6, 3); ctx.fillStyle = "#4a4a56"; ctx.fill(); }
    if (k === "fox") { poly(ctx, [[-10 + side * 2, 2], [side * 3, 11], [10 + side * 2, 2], [side * 3, 5]], "#ffffff"); }
    if (k === "owl") { circle(ctx, -5 + side * 2, 1, 4.5, "#fff3d6", OUT, 1.5); circle(ctx, 5 + side * 2, 1, 4.5, "#fff3d6", OUT, 1.5); }
    if (k === "frog") { circle(ctx, -6 + side * 2, -10, 2.4, "#2a2020"); circle(ctx, 6 + side * 2, -10, 2.4, "#2a2020"); circle(ctx, -5.4 + side * 2, -10.8, .8, "#fff"); circle(ctx, 6.6 + side * 2, -10.8, .8, "#fff"); }
    else if (k === "panda") { circle(ctx, -5 + side * 3, 1, 1.6, "#fff"); circle(ctx, 5 + side * 3, 1, 1.6, "#fff"); }
    else eyes(ctx, side, k === "owl" ? 1 : 1, 5, k === "owl" ? 2.4 : 2.2);
    blush(ctx, side);
    // mouths and noses
    ctx.strokeStyle = "#2a2020"; ctx.lineWidth = 1.5; ctx.lineCap = "round";
    if (k === "penguin" || k === "duck" || k === "owl") { poly(ctx, [[-3 + side * 3, 4], [3 + side * 3, 4], [side * 3 + side * 2, 8]], "#ff9a3d", OUT, 1.2); }
    else if (k === "pig") { ellipse(ctx, side * 3, 6, 4.5, 3.2, "#ff8fae", OUT, 1.5); circle(ctx, -1.5 + side * 3, 6, .9, OUT); circle(ctx, 1.5 + side * 3, 6, .9, OUT); }
    else if (k === "frog") { ctx.beginPath(); ctx.arc(side * 2, 2, 6, 0.2, Math.PI - 0.2); ctx.stroke(); }
    else {
      if (k === "cat" || k === "dog" || k === "bear" || k === "fox" || k === "raccoon" || k === "rabbit" || k === "panda") ellipse(ctx, side * 3, 4.5, 1.8, 1.3, "#2a2020");
      ctx.beginPath(); ctx.moveTo(-2 + side * 3, 6.5); ctx.quadraticCurveTo(side * 3, 8.5, 2 + side * 3, 6.5); ctx.stroke();
      if (k === "cat") { ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-6 + side * 3, 5); ctx.lineTo(-13 + side * 3, 4); ctx.moveTo(6 + side * 3, 5); ctx.lineTo(13 + side * 3, 4); ctx.stroke(); }
    }
    if (L.beard) { ctx.fillStyle = L.hair === "#ffffff" || L.hair === "#dcdcdc" ? "#f2f2f2" : L.hair || "#7a4b2a"; ctx.beginPath(); ctx.ellipse(side * 3, 9, 7, 5, 0, 0, Math.PI); ctx.fill(); }
    if (L.glasses) { ctx.strokeStyle = "#2a2020"; ctx.lineWidth = 1.3; circle(ctx, -5 + side * 3, 1, 3.6, null, "#2a2020", 1.3); circle(ctx, 5 + side * 3, 1, 3.6, null, "#2a2020", 1.3); }
  }

  function hair(ctx, L, side, back, front) {
    const c = L.hair || "#7a4b2a", st = L.style || "short";
    if (st === "bald") { if (front) { ellipse(ctx, -11, 2, 2.5, 4, c); ellipse(ctx, 11, 2, 2.5, 4, c); } return; }
    if (!front) { // back of the head
      ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke();
      if (st === "long") { rr(ctx, -12, 0, 24, 14, 6); ctx.fillStyle = c; ctx.fill(); }
      if (st === "bun") circle(ctx, 0, -13, 5, c, OUT, 2);
      return;
    }
    if (st === "long") { rr(ctx, -13, -4, 6, 18, 3); ctx.fillStyle = c; ctx.fill(); rr(ctx, 7, -4, 6, 18, 3); ctx.fill(); }
    ctx.beginPath(); ctx.arc(0, 0, 12.5, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(6 + side * 3, -4, side * 3, -6); ctx.quadraticCurveTo(-6 + side * 3, -4, -12.4, -1); ctx.closePath();
    ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke();
    if (st === "spiky") { poly(ctx, [[-8, -9], [-6, -16], [-2, -11], [1, -17], [3, -11], [7, -15], [8, -8]], c, OUT, 1.5); }
    if (st === "bun") circle(ctx, 0, -13, 5, c, OUT, 2);
  }

  function drawHat(ctx, hat, color, side, kind) {
    const c = color || "#e8476b";
    const top = kind === "rabbit" ? -9 : -9;
    switch (hat) {
      case "cap": ctx.beginPath(); ctx.arc(0, top + 1, 11, Math.PI, 0); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke(); ellipse(ctx, side ? side * 12 : 0, top + 1, side ? 7 : 10, 2.5, c, OUT, 1.5); circle(ctx, 0, top - 10, 1.8, "#fff"); break;
      case "beanie": ctx.beginPath(); ctx.arc(0, top + 2, 12, Math.PI, 0); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke(); rr(ctx, -12, top - 1, 24, 5, 2); ctx.fillStyle = shade(c); ctx.fill(); ctx.stroke(); circle(ctx, 0, top - 11, 4, "#ffffff", OUT, 1.5); break;
      case "tophat": rr(ctx, -15, top - 1, 30, 4, 2); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke(); rr(ctx, -9, top - 19, 18, 19, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = c === "#ffffff" ? "#e8476b" : "#ffffff"; ctx.fillRect(-9, top - 5, 18, 3.5); break;
      case "witch": ellipse(ctx, 0, top + 1, 16, 4, c, OUT, 2); poly(ctx, [[-10, top], [3, top - 26], [10, top]], c, OUT, 2); circle(ctx, 2, top - 8, 2, "#ffd84d"); break;
      case "bow": ellipse(ctx, 6, top - 1, 6, 4, c, OUT, 1.5, 0.5); ellipse(ctx, 14, top + 3, 6, 4, c, OUT, 1.5, -0.4); circle(ctx, 10, top + 1, 2.6, c, OUT, 1.5); break;
      case "crown": poly(ctx, [[-9, top + 1], [-10, top - 10], [-5, top - 5], [0, top - 13], [5, top - 5], [10, top - 10], [9, top + 1]], color || "#ffd84d", OUT, 1.8); circle(ctx, 0, top - 3, 1.8, "#e8476b"); break;
      case "chef": rr(ctx, -9, top - 4, 18, 6, 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 1.8; ctx.stroke(); circle(ctx, -5, top - 10, 6, "#fff", OUT, 1.8); circle(ctx, 5, top - 10, 6, "#fff", OUT, 1.8); circle(ctx, 0, top - 13, 6, "#fff", OUT, 1.8); break;
      case "straw": ellipse(ctx, 0, top + 1, 17, 4.5, "#f2d16b", OUT, 2); ctx.beginPath(); ctx.arc(0, top, 9, Math.PI, 0); ctx.fillStyle = "#f2d16b"; ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e8476b"; ctx.fillRect(-9, top - 3, 18, 3); break;
      case "helmet": ctx.beginPath(); ctx.arc(0, top + 4, 13, Math.PI, 0); ctx.closePath(); ctx.fillStyle = "#b8c2d0"; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = "#e8476b"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, top - 8); ctx.quadraticCurveTo(-8, top - 18, -12, top - 12); ctx.stroke(); break;
      case "beret": ellipse(ctx, 3, top - 1, 12, 5, c, OUT, 2, -0.15); circle(ctx, 3, top - 6, 1.5, OUT); break;
      case "jester": poly(ctx, [[-11, top + 2], [-16, top - 12], [0, top - 4], [16, top - 12], [11, top + 2]], c, OUT, 2); poly(ctx, [[-3, top - 2], [0, top - 4], [3, top - 2]], "#e8476b"); circle(ctx, -16, top - 12, 2.5, "#ffd84d", OUT, 1.2); circle(ctx, 16, top - 12, 2.5, "#ffd84d", OUT, 1.2); break;
    }
  }

  function drawTreeFolk(ctx, t) {
    ctx.fillStyle = "#8a5a2b"; rr(ctx, -9, -30, 18, 30, 5); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke();
    const sway = Math.sin(t * 1.5) * 1.5;
    circle(ctx, sway, -44, 20, "#4fae4f", OUT, 2); circle(ctx, -12 + sway, -36, 10, "#5cbf55", OUT, 2); circle(ctx, 12 + sway, -36, 10, "#5cbf55", OUT, 2); circle(ctx, -5 + sway, -50, 6, "#74d06a");
    ellipse(ctx, -4, -18, 2, 2.6, "#2a2020"); ellipse(ctx, 4, -18, 2, 2.6, "#2a2020");
    ctx.strokeStyle = "#2a2020"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, -13, 3, 0.2, Math.PI - 0.2); ctx.stroke();
    ellipse(ctx, -7, -14, 2, 1.2, "rgba(255,120,150,.5)"); ellipse(ctx, 7, -14, 2, 1.2, "rgba(255,120,150,.5)");
  }
  function drawMushroom(ctx, L, t) {
    rr(ctx, -7, -16, 14, 16, 5); ctx.fillStyle = "#fff6e6"; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -18, 16, 12, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = L.cap || "#e8476b"; ctx.fill(); ctx.stroke();
    circle(ctx, -7, -23, 3, "#fff"); circle(ctx, 5, -26, 2.5, "#fff"); circle(ctx, 9, -20, 2, "#fff");
    ellipse(ctx, -3, -9, 1.4, 2, "#2a2020"); ellipse(ctx, 3, -9, 1.4, 2, "#2a2020");
    ellipse(ctx, -5.5, -6, 1.6, 1, "rgba(255,120,150,.55)"); ellipse(ctx, 5.5, -6, 1.6, 1, "rgba(255,120,150,.55)");
  }
  function drawGhost(ctx, t) {
    ctx.translate(0, Math.sin(t * 2.5) * 3 - 6);
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-12, -20); ctx.arc(0, -20, 12, Math.PI, 0); ctx.lineTo(12, 0);
    for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(9 - i * 6, -5, 6 - i * 6, 0);
    ctx.closePath(); ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.fill(); ctx.strokeStyle = "#9aa6b8"; ctx.lineWidth = 2; ctx.stroke();
    ellipse(ctx, -4, -20, 2, 3, "#3b3b4f"); ellipse(ctx, 4, -20, 2, 3, "#3b3b4f"); ellipse(ctx, 0, -13, 2.5, 3, "#3b3b4f");
    ellipse(ctx, -8, -15, 2.2, 1.3, "rgba(255,150,180,.6)"); ellipse(ctx, 8, -15, 2.2, 1.3, "rgba(255,150,180,.6)");
  }
  // a little floating ball of magic light
  function drawWisp(ctx, L, t) {
    const c = L.fur || "#b8ff9a", y = -20 + Math.sin(t * 2.4) * 3;
    const g = ctx.createRadialGradient(0, y, 2, 0, y, 22);
    g.addColorStop(0, "rgba(255,255,255,.75)"); g.addColorStop(0.35, hexA(c, 0.45)); g.addColorStop(1, hexA(c, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, y, 22, 0, Math.PI * 2); ctx.fill();
    // flame-like tip
    const sw = Math.sin(t * 5) * 2;
    ctx.beginPath(); ctx.moveTo(-8, y - 3); ctx.quadraticCurveTo(-3 + sw, y - 16, sw * 1.5, y - 20); ctx.quadraticCurveTo(3 + sw, y - 14, 8, y - 3); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    circle(ctx, 0, y, 9.5, c, OUT, 1.8);
    ellipse(ctx, -3.5, y - 4, 2.6, 1.6, "rgba(255,255,255,.85)");
    ellipse(ctx, -3.2, y + 0.5, 1.5, 2.1, "#2a2020"); ellipse(ctx, 3.2, y + 0.5, 1.5, 2.1, "#2a2020");
    ellipse(ctx, -6, y + 3.5, 2, 1.2, "rgba(255,120,150,.55)"); ellipse(ctx, 6, y + 3.5, 2, 1.2, "rgba(255,120,150,.55)");
    ellipse(ctx, 0, 0, 6, 2, "rgba(0,0,0,.12)");
  }
  function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }

  function drawSlime(ctx, L, t) {
    const sq = Math.sin(t * 4) * 1.5;
    ctx.beginPath(); ctx.moveTo(-14 - sq, 0); ctx.quadraticCurveTo(-15, -22 + sq, 0, -22 + sq); ctx.quadraticCurveTo(15, -22 + sq, 14 + sq, 0); ctx.closePath();
    ctx.fillStyle = L.fur || "#7fd1ff"; ctx.globalAlpha = .9; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke();
    ellipse(ctx, -6, -14, 3, 2, "rgba(255,255,255,.7)");
    ellipse(ctx, -4, -9, 1.8, 2.4, "#2a2020"); ellipse(ctx, 4, -9, 1.8, 2.4, "#2a2020");
    ctx.strokeStyle = "#2a2020"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, -6, 2.5, 0.2, Math.PI - 0.2); ctx.stroke();
  }

  window.QART = { S, renderMap, character, building, THEMES, circle, rr };
})();

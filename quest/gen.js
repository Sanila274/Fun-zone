// Builds each level: a big outdoor map split into zones by walls and locked gates,
// buildings you can walk into, and a set of side quests that unlock the main quest.
// Everything comes from a seeded random generator, so a level is the same every time.
(function () {
  const D = window.QDATA;
  const T = {
    GRASS: 0, PATH: 1, TREE: 2, WATER: 3, BUILD: 4, WALL: 5, GATE: 6, FLOWER: 7, BUSH: 8, DOOR: 9,
    BRIDGE: 10, FLOOR: 11, IWALL: 12, FURN: 13, EXIT: 14, RUG: 15, TALL: 16, LAMP: 17, FOUNTAIN: 18, PLAZA: 19,
  };
  const BLOCK = new Set([T.TREE, T.WATER, T.BUILD, T.WALL, T.GATE, T.BUSH, T.IWALL, T.FURN, T.LAMP, T.FOUNTAIN]);
  const STANDABLE = new Set([T.GRASS, T.FLOWER, T.TALL, T.FLOOR, T.RUG]);

  function rng(seed) {
    let a = seed >>> 0;
    const f = () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
    f.pick = (arr) => arr[Math.floor(f() * arr.length)];
    f.shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
    return f;
  }

  function makeMap(id, w, h, fill, theme) {
    const tiles = new Uint8Array(w * h).fill(fill);
    return {
      id, w, h, tiles, theme, deco: [],
      get(x, y) { return x < 0 || y < 0 || x >= w || y >= h ? T.TREE : tiles[y * w + x]; },
      set(x, y, v) { if (x >= 0 && y >= 0 && x < w && y < h) tiles[y * w + x] = v; },
    };
  }

  // Breadth-first search over walkable tiles. Returns a distance grid (-1 = unreachable).
  function bfs(map, sx, sy, extraBlock) {
    const dist = new Int32Array(map.w * map.h).fill(-1);
    const q = [[sx, sy]];
    dist[sy * map.w + sx] = 0;
    while (q.length) {
      const [x, y] = q.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= map.w || ny >= map.h) continue;
        const i = ny * map.w + nx;
        if (dist[i] >= 0) continue;
        const t = map.tiles[i];
        if (BLOCK.has(t) || (extraBlock && extraBlock(nx, ny, t))) continue;
        dist[i] = dist[y * map.w + x] + 1;
        q.push([nx, ny]);
      }
    }
    return dist;
  }

  // Carve a walkable path from (x0,y0) to the nearest PATH tile, through grass only.
  function carveToRoad(map, x0, y0) {
    const prev = new Int32Array(map.w * map.h).fill(-2);
    const q = [[x0, y0]];
    prev[y0 * map.w + x0] = -1;
    while (q.length) {
      const [x, y] = q.shift();
      const here = map.get(x, y);
      if ((here === T.PATH || here === T.PLAZA) && !(x === x0 && y === y0)) {
        let i = y * map.w + x;
        while (i >= 0) {
          const t = map.tiles[i];
          if (t === T.GRASS || t === T.FLOWER || t === T.TALL) map.tiles[i] = T.PATH;
          i = prev[i];
        }
        return true;
      }
      for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 2 || ny < 2 || nx >= map.w - 2 || ny >= map.h - 2) continue;
        const i = ny * map.w + nx;
        if (prev[i] !== -2) continue;
        const t = map.tiles[i];
        if (t !== T.GRASS && t !== T.PATH && t !== T.FLOWER && t !== T.TALL && t !== T.PLAZA) continue;
        prev[i] = y * map.w + x;
        q.push([nx, ny]);
      }
    }
    return false;
  }

  function carveLine(map, x0, y0, x1, y1, r) {
    let x = x0, y = y0;
    const mark = () => { const t = map.get(x, y); if (t !== T.GATE && t !== T.WALL) map.set(x, y, T.PATH); };
    mark();
    // wobble a little so roads don't look ruler-straight
    while (x !== x1 || y !== y1) {
      if (x !== x1 && (y === y1 || r() < 0.7)) x += Math.sign(x1 - x); else y += Math.sign(y1 - y);
      mark();
    }
  }

  // ---------- interiors ----------
  const FURN = {
    home: ["bed", "table", "shelf", "plant", "stove", "chair", "clock", "dresser"],
    bakery: ["oven", "counter", "breadshelf", "table", "plant", "barrel"],
    barn: ["hay", "hay", "barrel", "crate", "crate", "trough"],
    library: ["bookshelf", "bookshelf", "bookshelf", "table", "globe", "plant"],
    garden: ["planter", "planter", "planter", "plant", "plant", "barrel"],
    shop: ["counter", "shelf", "shelf", "crate", "barrel", "plant"],
    cafe: ["counter", "table", "table", "table", "plant", "piano"],
    workshop: ["workbench", "shelf", "crate", "clock", "barrel", "easel"],
    hall: ["piano", "bench", "bench", "plant", "plant", "statue"],
    magic: ["cauldron", "bookshelf", "globe", "crystal", "shelf", "plant"],
    throne: ["throne", "statue", "statue", "plant", "plant", "banner"],
  };

  function makeInterior(id, b, r) {
    const w = r.int(10, 13), h = r.int(8, 10);
    const m = makeMap(id, w, h, T.FLOOR, "inside");
    m.room = b.room; m.wall = b.wall; m.name = b.name;
    for (let x = 0; x < w; x++) { m.set(x, 0, T.IWALL); m.set(x, 1, T.IWALL); m.set(x, h - 1, T.IWALL); }
    for (let y = 0; y < h; y++) { m.set(0, y, T.IWALL); m.set(w - 1, y, T.IWALL); }
    const ex = Math.floor(w / 2);
    m.set(ex, h - 1, T.EXIT);
    m.exit = { x: ex, y: h - 1 };
    // a rug in the middle
    for (let y = 3; y < h - 3; y++) for (let x = ex - 2; x <= ex + 2; x++) m.set(x, y, T.RUG);
    // furniture along the back wall and the sides, never in front of the door
    const kinds = r.shuffle(FURN[b.room].slice());
    const spots = [];
    for (let x = 1; x < w - 1; x++) spots.push([x, 2]);
    for (let y = 3; y < h - 3; y++) { spots.push([1, y]); spots.push([w - 2, y]); }
    r.shuffle(spots);
    let placed = 0;
    for (const [x, y] of spots) {
      if (placed >= Math.min(kinds.length + 2, 8)) break;
      if (Math.abs(x - ex) <= 1 && y === 2 && b.room === "throne") continue;
      if (m.get(x, y) !== T.FLOOR) continue;
      const kind = kinds[placed % kinds.length];
      const wide = ["bed", "counter", "bookshelf", "table", "workbench", "piano", "hay", "breadshelf", "bench"].includes(kind) && y === 2 && m.get(x + 1, y) === T.FLOOR;
      m.set(x, y, T.FURN);
      if (wide) m.set(x + 1, y, T.FURN);
      m.deco.push({ kind, x, y, w: wide ? 2 : 1 });
      placed++;
    }
    if (b.room === "throne") { m.set(ex, 2, T.FURN); m.deco.push({ kind: "throne", x: ex, y: 2, w: 1 }); }
    return m;
  }

  // ---------- the level ----------
  function areaFor(n) { return n <= 7 ? "village" : n <= 14 ? "town" : "castle"; }

  function generate(n) {
    const r = rng(n * 7919 + 1234);
    const area = areaFor(n);
    const W = 30 + n, H = 22 + Math.floor(n / 2);
    const gates = n <= 2 ? 0 : n <= 8 ? 1 : n <= 15 ? 2 : 3;
    const tokens = Math.min(6, 2 + Math.floor((n - 1) / 4));
    const zones = gates + 1;
    const out = makeMap("out", W, H, T.GRASS, area);
    const maps = { out };

    // border
    const border = area === "castle" ? T.WALL : T.TREE;
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (x < 2 || y < 2 || x >= W - 2 || y >= H - 2) out.set(x, y, border);

    // zone walls with one gate each
    const wallX = [];
    for (let i = 0; i < gates; i++) wallX.push(Math.round(2 + ((W - 4) * (i + 1)) / zones));
    const zoneOf = (x) => { let z = 0; for (const wx of wallX) if (x > wx) z++; return z; };
    const gateList = [];
    wallX.forEach((wx, i) => {
      for (let y = 2; y < H - 2; y++) out.set(wx, y, T.WALL);
      const gy = r.int(5, H - 6);
      out.set(wx, gy, T.GATE);
      gateList.push({ id: "g" + i, x: wx, y: gy, key: "key" + (i + 1), open: false });
    });

    // main road from the start, through each gate, to the plaza in the last zone
    const start = { x: 3, y: r.int(6, H - 7) };
    let cx = start.x, cy = start.y;
    for (const g of gateList) { carveLine(out, cx, cy, g.x - 1, g.y, r); cx = g.x + 1; cy = g.y; out.set(cx, cy, T.PATH); }
    const lastStart = gates ? wallX[gates - 1] + 1 : 2;
    const plaza = { x: Math.round((lastStart + W - 3) / 2) + r.int(0, 2), y: r.int(6, H - 7) };
    carveLine(out, cx, cy, plaza.x, plaza.y + 2, r);
    for (let y = plaza.y - 2; y <= plaza.y + 2; y++) for (let x = plaza.x - 3; x <= plaza.x + 3; x++) out.set(x, y, T.PLAZA);

    // a north-south lane in each zone
    for (let z = 0; z < zones; z++) {
      const x0 = z === 0 ? 3 : wallX[z - 1] + 2, x1 = z === zones - 1 ? W - 4 : wallX[z] - 2;
      const lx = r.int(x0 + 1, Math.max(x0 + 1, x1 - 1));
      carveLine(out, lx, 3, lx, H - 4, r);
    }

    // buildings
    const bTypes = r.shuffle(D.buildings[area].slice());
    const buildings = [];
    const perZone = 2 + Math.floor(n / 6);
    for (let z = 0; z < zones; z++) {
      const x0 = z === 0 ? 3 : wallX[z - 1] + 2, x1 = z === zones - 1 ? W - 4 : wallX[z] - 2;
      let made = 0;
      for (let tries = 0; tries < 200 && made < perZone; tries++) {
        const bw = r.int(4, 5), bh = r.int(3, 4);
        const bx = r.int(x0, x1 - bw + 1), by = r.int(3, H - 4 - bh);
        let ok = true;
        for (let y = by - 1; y <= by + bh + 1 && ok; y++) for (let x = bx - 1; x <= bx + bw; x++) {
          const t = out.get(x, y);
          if (t !== T.GRASS || (z < zones && zoneOf(x) !== z)) { ok = false; break; }
        }
        if (!ok) continue;
        const type = bTypes[buildings.length % bTypes.length];
        for (let y = by; y < by + bh; y++) for (let x = bx; x < bx + bw; x++) out.set(x, y, T.BUILD);
        const door = { x: bx + Math.floor(bw / 2), y: by + bh - 1 };
        out.set(door.x, door.y, T.DOOR);
        const b = { id: "b" + buildings.length, x: bx, y: by, w: bw, h: bh, door, zone: z, ...type };
        buildings.push(b);
        carveToRoad(out, door.x, door.y + 1) || out.set(door.x, door.y + 1, T.PATH);
        out.set(door.x, door.y + 1, T.PATH);
        made++;
      }
    }

    // water, fountains, lamps
    if (area === "village" || (area === "castle" && r() < 0.5)) {
      for (let p = 0; p < 1 + (n > 4 ? 1 : 0); p++) {
        const px = r.int(6, W - 7), py = r.int(5, H - 6), rx = r.int(2, 4), ry = r.int(2, 3);
        for (let y = py - ry; y <= py + ry; y++) for (let x = px - rx; x <= px + rx; x++) {
          if (((x - px) / rx) ** 2 + ((y - py) / ry) ** 2 > 1) continue;
          const t = out.get(x, y);
          if (t === T.GRASS || t === T.FLOWER) out.set(x, y, T.WATER);
          else if (t === T.PATH) out.set(x, y, T.BRIDGE);
        }
      }
    }
    if (area !== "village") {
      // fountain somewhere on grass
      for (let tries = 0; tries < 60; tries++) {
        const fx = r.int(4, W - 6), fy = r.int(4, H - 6);
        let ok = true;
        for (let y = fy - 1; y <= fy + 3; y++) for (let x = fx - 1; x <= fx + 3; x++) if (out.get(x, y) !== T.GRASS) ok = false;
        if (!ok) continue;
        for (let y = fy; y < fy + 2; y++) for (let x = fx; x < fx + 2; x++) out.set(x, y, T.FOUNTAIN);
        out.deco.push({ kind: "fountain", x: fx, y: fy });
        break;
      }
    }

    // nature: trees, bushes, flowers, tall grass
    const dens = { village: [0.08, 0.03, 0.07, 0.06], town: [0.035, 0.03, 0.05, 0.02], castle: [0.025, 0.035, 0.04, 0.01] }[area];
    for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) {
      if (out.get(x, y) !== T.GRASS) continue;
      // keep a gap next to roads, doors and gates so nothing gets boxed in
      let nearRoad = false;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const t = out.get(x + dx, y + dy); if (t === T.PATH || t === T.DOOR || t === T.GATE || t === T.PLAZA || t === T.BRIDGE) nearRoad = true; }
      const v = r();
      if (!nearRoad && v < dens[0]) out.set(x, y, T.TREE);
      else if (!nearRoad && v < dens[0] + dens[1]) out.set(x, y, T.BUSH);
      else if (v < dens[0] + dens[1] + dens[2]) out.set(x, y, T.FLOWER);
      else if (v < dens[0] + dens[1] + dens[2] + dens[3]) out.set(x, y, T.TALL);
    }
    if (area === "town") {
      // street lamps beside the roads
      for (let y = 3; y < H - 3; y++) for (let x = 3; x < W - 3; x++) {
        if (out.get(x, y) !== T.GRASS || r() > 0.06) continue;
        const nearPath = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => out.get(x + dx, y + dy) === T.PATH);
        const nearDoor = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]].some(([dx, dy]) => out.get(x + dx, y + dy) === T.DOOR);
        if (nearPath && !nearDoor) out.set(x, y, T.LAMP);
      }
    }

    // interiors
    buildings.forEach((b) => { maps[b.id] = makeInterior(b.id, b, r); maps[b.id].building = b.id; });

    // reachable spots per zone (gates count as walls) and per interior
    const occupied = new Set();
    const okSpot = (m, x, y) => {
      if (!STANDABLE.has(m.get(x, y)) || occupied.has(m.id + ":" + x + "," + y)) return false;
      let open = 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const t = m.get(x + dx, y + dy);
        if (t === T.DOOR || t === T.EXIT || t === T.GATE) return false;
        if (!BLOCK.has(t)) open++;
      }
      if (m.exit && x === m.exit.x && y >= m.exit.y - 2) return false;
      return open >= 3;
    };
    const reach = bfs(out, start.x, start.y, (x, y, t) => t === T.GATE);
    const zoneSpots = [];
    for (let z = 0; z < zones; z++) zoneSpots.push([]);
    // run BFS from each zone's entry
    const entries = [start, ...gateList.map((g) => ({ x: g.x + 1, y: g.y }))];
    entries.forEach((e, z) => {
      const d = z === 0 ? reach : bfs(out, e.x, e.y, (x, y, t) => t === T.GATE);
      for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) if (d[y * W + x] >= 0 && zoneOf(x) === z && okSpot(out, x, y)) zoneSpots[z].push([x, y]);
    });
    const doorReachable = (b) => {
      const d = bfs(out, entries[b.zone].x, entries[b.zone].y, (x, y, t) => t === T.GATE);
      return d[(b.door.y + 1) * W + b.door.x] >= 0;
    };
    const usableBuildings = buildings.filter(doorReachable);

    function spot(zoneMax, preferInside, zoneExact) {
      for (let tries = 0; tries < 80; tries++) {
        const z = zoneExact !== undefined ? zoneExact : r.int(0, zoneMax);
        const inside = usableBuildings.filter((b) => b.zone === z);
        if (preferInside && inside.length && r() < 0.85) {
          const b = r.pick(inside), m = maps[b.id];
          const x = r.int(1, m.w - 2), y = r.int(3, m.h - 2);
          if (okSpot(m, x, y)) { occupied.add(m.id + ":" + x + "," + y); return { map: m.id, x, y, zone: z, building: b.id }; }
          continue;
        }
        const list = zoneSpots[z];
        if (!list.length) continue;
        const [x, y] = r.pick(list);
        if (!okSpot(out, x, y) || (Math.abs(x - start.x) + Math.abs(y - start.y) < 3)) continue;
        occupied.add("out:" + x + "," + y);
        return { map: "out", x, y, zone: z };
      }
      // fallback: next to the start
      const [x, y] = zoneSpots[0][0];
      return { map: "out", x, y, zone: 0 };
    }

    // ---------- characters and quests ----------
    const main = D.main[n - 1];
    const areaNpcs = Object.keys(D.npcs).filter((k) => D.npcs[k].area === area && k !== main.main);
    const others = r.shuffle(Object.keys(D.npcs).filter((k) => D.npcs[k].area !== area && !D.main.some((m) => m.main === k)));
    const pool = r.shuffle(areaNpcs).concat(others);
    let poolI = 0;
    const nextNpc = () => pool[poolI++ % pool.length];
    const npcs = [];
    const addNpc = (key, at, extra = {}) => {
      const npc = { id: "n" + npcs.length, key, map: at.map, x: at.x, y: at.y, hx: at.x, hy: at.y, zone: at.zone, building: at.building, wander: !["tree", "mushroom", "golem"].includes(D.npcs[key].kind), ...extra };
      npcs.push(npc);
      return npc;
    };

    // main quest giver stands at the top of the plaza
    occupied.add("out:" + plaza.x + "," + (plaza.y - 1));
    const mainNpc = addNpc(main.main, { map: "out", x: plaza.x, y: plaza.y - 1, zone: zones - 1 }, { role: "main", wander: false });

    const items = [];
    const quests = [];
    const fetchItems = r.shuffle(D.fetchPool.slice());
    const parcels = r.shuffle(D.parcelPool.slice());
    const tier = area === "village" ? 1 : area === "town" ? 2 : 3;
    const riddles = r.shuffle(D.riddles.filter((q) => q.tier === tier || (tier === 3 && q.tier === 2 && n < 18)));
    let fi = 0, pi = 0, ri = 0;
    const insideP = 0.25 + n * 0.025;

    const plan = [];
    for (let i = 0; i < gates; i++) plan.push({ zone: i, reward: "key" + (i + 1) });
    for (let i = 0; i < tokens; i++) plan.push({ zone: r.int(0, zones - 1), reward: "token" });

    plan.forEach((p, qi) => {
      const roll = r();
      let type = roll < 0.3 ? "riddle" : roll < (n >= 3 ? 0.6 : 0.3) ? "deliver" : "fetch";
      if (type === "riddle" && ri >= riddles.length) type = "fetch";
      const at = spot(p.zone, r() < insideP, p.zone);
      const giver = addNpc(nextNpc(), at, { role: "quest", quest: "q" + qi });
      const q = { id: "q" + qi, type, giver: giver.id, reward: p.reward, state: "new", zone: p.zone };
      if (type === "fetch") {
        const where = spot(p.zone, r() < insideP);
        const item = fetchItems[fi++ % fetchItems.length];
        items.push({ id: "i" + items.length, item, map: where.map, x: where.x, y: where.y, quest: q.id });
        q.item = item; q.where = where;
      } else if (type === "deliver") {
        const where = spot(p.zone, r() < insideP);
        const target = addNpc(nextNpc(), where, { role: "target", quest: q.id });
        q.item = parcels[pi++ % parcels.length]; q.target = target.id; q.where = where;
      } else {
        q.riddle = riddles[ri++];
      }
      quests.push(q);
    });

    // a few chatty folks to make the place feel alive
    const chatters = 2 + Math.floor(n / 5);
    for (let i = 0; i < chatters && poolI < areaNpcs.length; i++) addNpc(nextNpc(), spot(zones - 1, r() < 0.4), { role: "chat", line: r.int(0, 99) });

    return {
      n, area, maps, start, plaza, buildings, gates: gateList, npcs, items, quests, zones, wallX,
      main: { npc: mainNpc.id, need: tokens, token: main.token, title: main.title, ask: main.ask, done: main.done },
    };
  }

  window.QGEN = { generate, T, BLOCK, bfs, rng, areaFor };
})();

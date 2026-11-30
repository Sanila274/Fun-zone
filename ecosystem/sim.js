// Tiny Ecosystem simulation: grass, rabbits and foxes.
// No DOM in here, so it can also run headless for tuning.
(function (root) {
  const W = 800, H = 500, CELL = 20;
  const COLS = W / CELL, ROWS = H / CELL;

  const P = {
    grassRegrow: 0.002,
    rabbit: { speed: 0.9, fleeSpeed: 1.05, vision: 55, metabolism: 0.1, bite: 0.35, biteEnergy: 10,
              startEnergy: 30, maxEnergy: 60, breedEnergy: 42, breedChance: 0.012, maxAge: 1400, cap: 320 },
    fox:    { speed: 0.7, chaseSpeed: 1.5, vision: 95, metabolism: 0.09, eatEnergy: 40,
              startEnergy: 70, maxEnergy: 130, breedEnergy: 80, breedChance: 0.008, maxAge: 2600, cap: 40 },
  };

  const rand = (a, b) => a + Math.random() * (b - a);

  function makeAnimal(kind, x, y, energy) {
    const p = P[kind];
    return {
      kind, x: x ?? rand(10, W - 10), y: y ?? rand(10, H - 10),
      dir: rand(0, Math.PI * 2), energy: energy ?? p.startEnergy * rand(0.8, 1.2),
      age: Math.floor(rand(0, p.maxAge * 0.4)), dead: false, born: 0,
    };
  }

  class World {
    constructor(opts = {}) {
      this.gentle = opts.gentle !== false;
      this.reset(opts.rabbits ?? 40, opts.foxes ?? 5);
    }
    reset(r, f) {
      this.tick = 0;
      this.grass = new Float32Array(COLS * ROWS).map(() => rand(0.3, 1));
      this.rabbits = Array.from({ length: r }, () => makeAnimal("rabbit"));
      this.foxes = Array.from({ length: f }, () => makeAnimal("fox"));
      this.events = [];
    }
    add(kind, n) {
      const list = kind === "fox" ? this.foxes : this.rabbits;
      for (let i = 0; i < n && list.length < P[kind].cap; i++) list.push(makeAnimal(kind));
    }
    grassTotal() {
      let s = 0;
      for (let i = 0; i < this.grass.length; i++) s += this.grass[i];
      return s / this.grass.length; // 0..1
    }

    move(a, speed, angle) {
      a.dir = angle;
      a.x += Math.cos(angle) * speed;
      a.y += Math.sin(angle) * speed;
      // bounce gently off the edges
      if (a.x < 6) { a.x = 6; a.dir = Math.PI - a.dir; }
      if (a.x > W - 6) { a.x = W - 6; a.dir = Math.PI - a.dir; }
      if (a.y < 6) { a.y = 6; a.dir = -a.dir; }
      if (a.y > H - 6) { a.y = H - 6; a.dir = -a.dir; }
    }

    step() {
      this.tick++;
      const g = this.grass;
      for (let i = 0; i < g.length; i++) if (g[i] < 1) g[i] = Math.min(1, g[i] + P.grassRegrow);

      const R = P.rabbit, F = P.fox;
      const babies = [];

      // Rabbits: flee the nearest fox, otherwise wander and nibble.
      for (const r of this.rabbits) {
        let near = null, nd = R.vision * R.vision;
        for (const f of this.foxes) {
          const d = (f.x - r.x) ** 2 + (f.y - r.y) ** 2;
          if (d < nd) { nd = d; near = f; }
        }
        if (near) {
          this.move(r, R.fleeSpeed, Math.atan2(r.y - near.y, r.x - near.x) + rand(-0.3, 0.3));
          r.energy -= R.metabolism * 1.5;
        } else {
          const ci = Math.floor(r.y / CELL) * COLS + Math.floor(r.x / CELL);
          if (g[ci] > 0.25) {
            const take = Math.min(R.bite, g[ci]);
            g[ci] -= take;
            r.energy = Math.min(R.maxEnergy, r.energy + R.biteEnergy * take);
            this.move(r, R.speed * 0.25, r.dir + rand(-0.4, 0.4));
          } else {
            this.move(r, R.speed, r.dir + rand(-0.35, 0.35));
          }
          r.energy -= R.metabolism;
        }
        r.age++;
        if (r.energy > R.breedEnergy && Math.random() < R.breedChance &&
            this.rabbits.length + babies.length < R.cap) {
          r.energy /= 2;
          babies.push(makeAnimal("rabbit", r.x, r.y, r.energy));
          babies[babies.length - 1].age = 0;
          babies[babies.length - 1].born = this.tick;
        }
        if (r.energy <= 0 || r.age > R.maxAge) r.dead = true;
      }

      // Foxes: chase the nearest rabbit they can see.
      for (const f of this.foxes) {
        let near = null, nd = F.vision * F.vision;
        for (const r of this.rabbits) {
          if (r.dead) continue;
          const d = (f.x - r.x) ** 2 + (f.y - r.y) ** 2;
          if (d < nd) { nd = d; near = r; }
        }
        if (near && nd < 100) {
          near.dead = true;
          f.energy = Math.min(F.maxEnergy, f.energy + F.eatEnergy);
          this.events.push({ x: near.x, y: near.y, t: this.tick });
        } else if (near) {
          this.move(f, F.chaseSpeed, Math.atan2(near.y - f.y, near.x - f.x));
        } else {
          this.move(f, F.speed, f.dir + rand(-0.25, 0.25));
        }
        f.energy -= F.metabolism;
        f.age++;
        if (f.energy > F.breedEnergy && Math.random() < F.breedChance &&
            this.foxes.length + babies.length < F.cap + 200) {
          f.energy /= 2;
          const kit = makeAnimal("fox", f.x, f.y, f.energy);
          kit.age = 0; kit.born = this.tick;
          babies.push(kit);
        }
        if (f.energy <= 0 || f.age > F.maxAge) f.dead = true;
      }

      this.rabbits = this.rabbits.filter((a) => !a.dead);
      this.foxes = this.foxes.filter((a) => !a.dead);
      for (const b of babies) {
        if (b.kind === "rabbit") this.rabbits.push(b);
        else if (this.foxes.length < F.cap) this.foxes.push(b);
      }

      // Gentle mode: a few newcomers wander in so the show never ends.
      if (this.gentle) {
        if (this.rabbits.length < 4 && this.tick % 60 === 0) this.add("rabbit", 3);
        if (this.foxes.length === 0 && this.rabbits.length > 60 && this.tick % 120 === 0) this.add("fox", 2);
      }
      if (this.events.length > 40) this.events.splice(0, this.events.length - 40);
    }
  }

  root.EcoSim = { World, P, W, H, CELL, COLS, ROWS };
  if (typeof module !== "undefined") module.exports = root.EcoSim;
})(typeof window !== "undefined" ? window : globalThis);

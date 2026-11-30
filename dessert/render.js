// Draws a dessert as SVG (500 x 500). Pure functions: state in, markup out.
(function () {
  const P = window.PANTRY;
  const OUT = "#4a3428";
  const byId = (list, id) => list.find((x) => x.id === id) || list[0];

  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const shade = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
    return "#" + [n >> 16, (n >> 8) & 255, n & 255].map((v) => c(v).toString(16).padStart(2, "0")).join("");
  };
  const g = (key, inner, anim, extra = "") =>
    `<g data-part="${key}" class="${anim === key || anim === "all" ? (key === "frost" ? "pour" : "drop") : ""}" ${extra}>${inner}</g>`;

  // ---------- background, table and plate ----------
  function background(st) {
    const b = byId(P.backgrounds, st.bg);
    let dots = "";
    const r = rng(7);
    for (let i = 0; i < 26; i++) {
      const x = r() * 500, y = r() * 380;
      dots += b.night
        ? `<circle cx="${x}" cy="${y}" r="${1 + r() * 1.8}" fill="#fff" opacity="${0.5 + r() * 0.5}"/>`
        : `<circle cx="${x}" cy="${y}" r="${5 + r() * 6}" fill="#fff" opacity=".35"/>`;
    }
    return `<defs><linearGradient id="bgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b.a}"/><stop offset="1" stop-color="${b.b}"/></linearGradient></defs>
      <rect width="500" height="500" fill="url(#bgg)"/>${dots}
      <rect y="440" width="500" height="60" fill="${b.table}"/><rect y="440" width="500" height="5" fill="${shade(b.table, -0.06)}"/>`;
  }

  function plate(st, anim) {
    const p = byId(P.plates, st.plate);
    const y = 428;
    let s = "";
    if (p.stand) {
      s += `<path d="M232 ${y + 6} L224 470 H276 L268 ${y + 6}Z" fill="${p.color}" stroke="${OUT}" stroke-width="3"/>
            <ellipse cx="250" cy="474" rx="58" ry="10" fill="${p.color}" stroke="${OUT}" stroke-width="3"/>`;
    }
    if (st.plate === "wood") {
      s += `<rect x="70" y="${y - 10}" width="360" height="26" rx="12" fill="${p.color}" stroke="${OUT}" stroke-width="3"/>
            <path d="M100 ${y} h120 M250 ${y + 6} h140" stroke="${p.rim}" stroke-width="2.5" stroke-linecap="round"/>`;
    } else {
      s += `<ellipse cx="250" cy="${y + 4}" rx="196" ry="26" fill="${p.rim}" stroke="${OUT}" stroke-width="3"/>
            <ellipse cx="250" cy="${y}" rx="180" ry="20" fill="${p.color}"/>`;
    }
    return g("plate", s, anim);
  }

  // ---------- sprinkles scattered inside an ellipse ----------
  function sprinkleField(st, cx, cy, rx, ry, count, seed, hole = 0) {
    const sp = byId(P.sprinkles, st.sprinkles);
    if (!sp.colors) return "";
    const r = rng(seed);
    let s = "";
    for (let i = 0; i < count; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(hole * hole + r() * (1 - hole * hole));
      const x = cx + Math.cos(a) * rx * d * 0.92, y = cy + Math.sin(a) * ry * d * 0.85;
      const c = sp.colors[i % sp.colors.length], rot = r() * 180;
      if (sp.round) s += `<circle cx="${x}" cy="${y}" r="2.6" fill="${c}" stroke="#d8cfe0" stroke-width=".8"/>`;
      else if (sp.star) s += `<path transform="translate(${x},${y}) rotate(${rot}) scale(.55)" d="M0 -8 L2.4 -2.5 L8 -2.5 L3.5 1 L5 7 L0 3.6 L-5 7 L-3.5 1 L-8 -2.5 L-2.4 -2.5Z" fill="${c}"/>`;
      else if (sp.heart) s += `<path transform="translate(${x},${y}) rotate(${rot / 4 - 20}) scale(.5)" d="M0 6 C-10 -2 -8 -12 0 -6 C8 -12 10 -2 0 6Z" fill="${c}"/>`;
      else s += `<rect x="${x - 4}" y="${y - 1.4}" width="8" height="2.8" rx="1.4" fill="${c}" transform="rotate(${rot} ${x} ${y})"/>`;
    }
    return s;
  }

  // A zigzag drizzle across an ellipse.
  function drizzle(color, cx, cy, rx, ry, seed) {
    if (!color) return "";
    const r = rng(seed);
    let d = "";
    const n = 7;
    for (let i = 0; i <= n; i++) {
      const x = cx - rx * 0.8 + (i / n) * rx * 1.6;
      const y = cy + (i % 2 ? 1 : -1) * ry * (0.45 + r() * 0.3);
      d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return `<path d="${d}" stroke="${color}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  // Drips hanging off the front rim of an ellipse.
  function drips(color, cx, cy, rx, ry, seed, maxLen = 38) {
    const r = rng(seed);
    let d = `M${cx - rx} ${cy}`;
    const steps = Math.max(6, Math.round(rx / 13));
    for (let i = 1; i <= steps; i++) {
      const x = cx - rx + (i / steps) * rx * 2;
      const t = (x - cx) / rx;
      const edge = cy + ry * Math.sqrt(Math.max(0, 1 - t * t));
      if (i % 2 && i < steps) {
        const len = 10 + r() * maxLen, w = 6;
        d += ` L${x - w} ${edge} L${x - w} ${edge + len} a${w} ${w} 0 0 0 ${w * 2} 0 L${x + w} ${edge}`;
      } else d += ` L${x} ${edge}`;
    }
    d += ` L${cx + rx} ${cy} Z`;
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}"/><path d="${d}" fill="${color}" stroke="${OUT}" stroke-width="2"/>
            <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
  }

  function specks(flv, cx, cy, rad, seed, n = 14) {
    if (!flv.specks) return "";
    const r = rng(seed);
    let s = "";
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * rad * 0.8;
      s += `<ellipse cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d}" rx="2.6" ry="1.8" fill="${flv.specks}" transform="rotate(${r() * 180} ${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d})"/>`;
    }
    return s;
  }

  // Crumb, chips, fruit bits and zest so each flavor looks different, not just a different colour.
  function texture(flv, x0, y0, w, h, seed, density = 1) {
    const r = rng(seed);
    let s = "";
    const area = (w * h) / 1000;
    const pores = Math.round(area * 1.6 * density);
    for (let i = 0; i < pores; i++) {
      const x = x0 + r() * w, y = y0 + r() * h;
      s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(0.8 + r() * 1.6).toFixed(1)}" ry="${(0.6 + r() * 1).toFixed(1)}" fill="${flv.dark}" opacity=".55"/>`;
    }
    if (flv.bits) {
      const n = Math.round(area * (flv.bit > 2.5 ? 0.5 : 1.1) * density);
      for (let i = 0; i < n; i++) {
        const x = x0 + r() * w, y = y0 + r() * h, c = flv.bits[i % flv.bits.length], sz = flv.bit * (0.7 + r() * 0.6);
        if (flv.zest) s += `<rect x="${(x - sz * 1.6).toFixed(1)}" y="${(y - sz * 0.35).toFixed(1)}" width="${(sz * 3.2).toFixed(1)}" height="${(sz * 0.7).toFixed(1)}" rx="${(sz * 0.35).toFixed(1)}" fill="${c}" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        else s += `<path d="M${(x - sz).toFixed(1)} ${y.toFixed(1)} q${sz * 0.3} ${-sz} ${sz} ${-sz * 0.9} q${sz} ${sz * 0.2} ${sz} ${sz} q${-sz * 0.4} ${sz} ${-sz} ${sz * 0.9} q${-sz * 0.9} ${-sz * 0.1} ${-sz} ${-sz}Z" fill="${c}"/>`;
      }
    }
    if (flv.ribbon) {
      for (let i = 0; i < Math.max(1, Math.round(w / 120)); i++) {
        const y = y0 + h * (0.25 + r() * 0.5), x = x0 + r() * w * 0.3;
        s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${w * 0.15} ${-h * 0.25} ${w * 0.3} 0 t${w * 0.3} 0" stroke="${flv.ribbon}" stroke-width="${Math.max(2, h * 0.08).toFixed(1)}" fill="none" stroke-linecap="round" opacity=".8"/>`;
      }
    }
    if (flv.specks) {
      for (let i = 0; i < Math.round(area * 0.9 * density); i++) {
        const x = x0 + r() * w, y = y0 + r() * h;
        s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2.4" ry="1.6" fill="${flv.specks}" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
      }
    }
    return s;
  }
  // Mix a colour towards white (amt 0..1).
  const tint = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    return "#" + [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * amt).toString(16).padStart(2, "0")).join("");
  };

  // ---------- desserts ----------
  // Each returns { svg, surface: {cx, cy, rx, ry} } where toppings like to land.

  // The cake starts as bare sponge so you can see each flavour. Frosting goes on afterwards
  // and wraps the whole tier: a smooth coat, piped shell borders, drips or rosettes.
  // "Cut a slice" takes the front-right quarter out so you can see the layers inside.
  function cake(st, anim) {
    const c = st.cake;
    const widths = [300, 230, 164], heights = [104, 86, 72];
    const frosted = c.frosted !== false && c.style !== "naked";
    const cream = byId(P.creams, c.frosting).color;
    const fill = byId(P.fillings, c.filling).color;
    const sauce = byId(P.sauces, st.sauce).color;
    const style = c.style;
    const semi = style === "seminaked";
    let y = 424, out = "", top = null;
    for (let i = 0; i < c.tiers; i++) {
      const w = widths[i], h = heights[i], rx = w / 2, ry = 16 + (2 - i) * 2;
      const x0 = 250 - rx, x1 = 250 + rx, yb = y, yt = y - h;
      const flv = byId(P.flavors, c.flavors[i] || c.flavors[0]);
      const body = `M${x0} ${yt} V${yb} A${rx} ${ry} 0 0 0 ${x1} ${yb} V${yt} Z`;
      const band = (h - 14) / 3;
      // sponge layers with filling between them, drawn into any box
      const layers = (bx, bw, seed, wavy) => {
        let L = "";
        for (let k = 0; k < 3; k++) {
          const ty = yt + k * (band + 7);
          L += `<rect x="${bx}" y="${ty}" width="${bw}" height="${band + ry + 2}" fill="${k % 2 ? flv.color : shade(flv.color, -0.025)}"/>`;
          L += texture(flv, bx, ty + 1, bw, band - 1, seed + k);
          if (k < 2) {
            const fy = ty + band;
            if (wavy) { let d = `M${bx} ${fy + 1}`; for (let q = 0; q <= bw; q += 14) d += ` Q${bx + q + 7} ${fy + (q / 14) % 2 * 3} ${bx + q + 14} ${fy + 1}`; L += `<path d="${d} V${fy + 7} H${bx}Z" fill="${fill}"/>`; }
            else L += `<rect x="${bx}" y="${fy}" width="${bw}" height="7" fill="${fill}"/>`;
          }
        }
        return L;
      };
      const cut = !!c.cut;
      // the visible outside of the tier (with the front-right quarter removed when cut)
      const keep = cut ? `M${x0 - 4} ${yt - ry - 30} H${x1 + 4} V${yt} H250 V${yb + ry + 6} H${x0 - 4}Z` : null;
      let tier = `<clipPath id="tc${i}"><path d="${body}"/></clipPath>`;
      if (keep) tier += `<clipPath id="tk${i}"><path d="${keep}"/></clipPath>`;
      let outside = `<g clip-path="url(#tc${i})">` + layers(x0, w, 30 + i * 7, false);
      // sponge edge crumb so naked cakes look baked
      if (!frosted || semi) outside += `<rect x="${x0}" y="${yt}" width="${w}" height="${h + ry}" fill="${flv.dark}" opacity=".12"/>`;
      outside += `</g><path d="${body}" fill="none" stroke="${OUT}" stroke-width="3"/>`;
      // the frosting coat is its own layer so it can be poured on afterwards
      let coat = "";
      if (frosted) {
        const gid = `cg${i}`;
        coat += `<defs><linearGradient id="${gid}" x1="0" x2="1"><stop offset="0" stop-color="${shade(cream, -0.05)}"/><stop offset=".25" stop-color="${tint(cream, 0.35)}"/><stop offset=".7" stop-color="${cream}"/><stop offset="1" stop-color="${shade(cream, -0.1)}"/></linearGradient></defs><g clip-path="url(#tc${i})">`;
        if (semi) {
          // scraped: cream only fills the gaps, sponge peeks through in streaks
          coat += `<path d="${body}" fill="url(#${gid})" opacity=".62"/>`;
          const r = rng(80 + i);
          for (let k = 0; k < 7; k++) { const sy = yt + 8 + r() * (h - 10); coat += `<rect x="${x0 + r() * w * 0.5}" y="${sy}" width="${w * (0.2 + r() * 0.4)}" height="${2 + r() * 3}" rx="2" fill="${flv.color}" opacity=".7"/>`; }
        } else coat += `<path d="${body}" fill="url(#${gid})"/>`;
        coat += `<rect x="${x0}" y="${yt}" width="${w * 0.1}" height="${h + ry}" fill="#fff" opacity=".16"/></g><path d="${body}" fill="none" stroke="${OUT}" stroke-width="3"/>`;
      }
      // top of the tier
      const topFill = frosted && !semi ? cream : semi ? tint(cream, 0.1) : shade(flv.color, -0.06);
      let topPart = `<ellipse cx="250" cy="${yt}" rx="${rx}" ry="${ry}" fill="${style === "drip" && frosted ? sauce || shade(cream, -0.14) : topFill}" stroke="${OUT}" stroke-width="3"/>`;
      if (!frosted) topPart += `<clipPath id="tt${i}"><ellipse cx="250" cy="${yt}" rx="${rx - 2}" ry="${ry - 2}"/></clipPath><g clip-path="url(#tt${i})">${texture(flv, x0, yt - ry, w, ry * 2, 90 + i, 0.6)}</g>`;
      const clipKeep = (x) => (keep ? `<g clip-path="url(#tk${i})">${x}</g>` : x);
      if (frosted) { tier += clipKeep(outside); coat = clipKeep(coat + topPart); }
      else tier += clipKeep(outside + topPart);
      // the cut face: layers inside, a rim of frosting around it
      if (cut) {
        const coat = frosted ? (semi ? 3 : 6) : 0;
        let face = `<g clip-path="url(#tf${i})"><clipPath id="tf${i}"><rect x="250" y="${yt}" width="${rx}" height="${h}"/></clipPath>${layers(250, rx, 50 + i * 7, true)}`;
        if (coat) face += `<rect x="250" y="${yt}" width="${rx}" height="${coat}" fill="${cream}"/><rect x="${x1 - coat}" y="${yt}" width="${coat}" height="${h}" fill="${shade(cream, -0.05)}"/>`;
        face += `<rect x="250" y="${yt}" width="8" height="${h}" fill="#000" opacity=".06"/></g>`;
        face += `<rect x="250" y="${yt}" width="${rx}" height="${h}" fill="none" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`;
        tier += face;
      }
      let deco = "";
      if (frosted && style === "drip") {
        const dr = drips(sauce || shade(cream, -0.14), 250, yt, rx, ry, 11 + i, 34);
        deco += cut ? `<g clip-path="url(#tk${i})">${dr}</g>` : dr;
      }
      if (frosted) {
        // piped shell border along the bottom edge, and pearls along the top edge
        const shells = (cy, size, count, col, front) => {
          let sh = "";
          for (let k = 0; k <= count; k++) {
            const x = x0 + 4 + (k / count) * (w - 8), tt = (x - 250) / rx;
            if (cut && x > 250) continue;
            const ey = cy + (front ? 1 : -1) * ry * Math.sqrt(Math.max(0, 1 - tt * tt));
            sh += `<g transform="translate(${x.toFixed(1)},${ey.toFixed(1)})"><path d="M${-size} 1 Q${-size} ${-size * 1.1} 0 ${-size} Q${size * 1.2} ${-size * 0.6} ${size} 1 Q0 ${size * 0.7} ${-size} 1Z" fill="${col}" stroke="${OUT}" stroke-width="1.6"/><path d="M${-size * 0.4} ${-size * 0.5} q${size * 0.4} ${size * 0.5} ${size * 0.9} 0" stroke="${shade(col, -0.12)}" stroke-width="1.4" fill="none"/></g>`;
          }
          return sh;
        };
        if (!semi) deco += shells(yb, 7, Math.round(w / 15), cream, true);
        if (style === "smooth") deco += shells(yt, 4.5, Math.round(w / 12), tint(cream, 0.15), true);
      }
      if (frosted && style === "rosette") {
        const n = Math.round(w / 30);
        for (let k = 0; k <= n; k++) {
          const x = x0 + 10 + (k / n) * (w - 20), tt = (x - 250) / rx;
          if (cut && x > 250) continue;
          const ey = yt + ry * Math.sqrt(Math.max(0, 1 - tt * tt));
          deco += `<g transform="translate(${x},${ey})"><circle r="12" fill="${cream}" stroke="${OUT}" stroke-width="2"/><path d="M-5 -2 a5 5 0 1 1 5 5 a3 3 0 1 1 -3 -3" stroke="${shade(cream, -0.15)}" stroke-width="2" fill="none"/></g>`;
        }
      }
      out += g("tier" + i, tier, anim, `style="--d:${i * 0.12}s"`);
      deco = coat + deco;
      if (deco) out += g("frost", deco, anim === "frost" ? "frost" : anim === "all" || anim === "tier" + i ? "frost" : null, `style="--d:${i * 0.12}s"`);
      top = { cx: 250, cy: yt, rx, ry };
      y = yt + 4;
    }
    let extra = "";
    if (sauce && !(frosted && style === "drip")) extra += drizzle(sauce, top.cx, top.cy, top.rx, top.ry, 5);
    extra += sprinkleField(st, top.cx, top.cy, top.rx, top.ry, 46, 9);
    return { svg: out + g("sauce", extra, anim), surface: top };
  }

  function cupcake(st, anim) {
    const c = st.cupcake;
    const liner = byId(P.liners, c.liner);
    const flv = byId(P.flavors, c.flavor);
    const cream = byId(P.creams, c.frosting).color;
    const sauce = byId(P.sauces, st.sauce).color;
    let s = `<defs><clipPath id="lc"><path d="M140 300 L172 424 H328 L360 300Z"/></clipPath></defs>`;
    let lin = `<g clip-path="url(#lc)"><rect x="130" y="296" width="240" height="140" fill="${liner.a}"/>`;
    for (let i = 0; i < 12; i++) lin += `<path d="M${142 + i * 19} 300 L${172 + i * 13.2} 424" stroke="${liner.b}" stroke-width="8"/>`;
    lin += `</g><path d="M140 300 L172 424 H328 L360 300Z" fill="none" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`;
    const dome = `<clipPath id="dm"><path d="M132 302 Q132 246 250 240 Q368 246 368 302 Z"/></clipPath><path d="M132 302 Q132 246 250 240 Q368 246 368 302 Z" fill="${flv.color}"/><g clip-path="url(#dm)">${texture(flv, 132, 240, 236, 62, 4)}<rect x="132" y="240" width="236" height="62" fill="${flv.dark}" opacity=".1"/></g><path d="M132 302 Q132 246 250 240 Q368 246 368 302 Z" fill="none" stroke="${OUT}" stroke-width="3"/>`;
    s += g("base", lin + dome, anim);
    let fr = "", surface;
    if (c.style === "swirl") {
      const tiers = [[250, 268, 124, 30], [250, 232, 102, 28], [250, 198, 80, 26], [250, 168, 54, 22]];
      tiers.forEach(([x, y, rx, ry], i) => {
        fr += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${i % 2 ? cream : shade(cream, -0.03)}" stroke="${OUT}" stroke-width="3"/>
               <path d="M${x - rx * 0.7} ${y - ry * 0.2} Q${x} ${y + ry * 0.6} ${x + rx * 0.7} ${y - ry * 0.2}" stroke="${shade(cream, -0.12)}" stroke-width="2.5" fill="none"/>`;
      });
      fr += `<path d="M236 150 Q248 112 262 150 Z" fill="${cream}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`;
      surface = { cx: 250, cy: 176, rx: 56, ry: 22 };
    } else if (c.style === "dome") {
      fr = `<path d="M124 292 Q118 214 250 196 Q382 214 376 292 Q330 280 250 286 Q170 280 124 292Z" fill="${cream}" stroke="${OUT}" stroke-width="3"/>
            <path d="M160 240 Q200 214 240 212" stroke="#fff" stroke-width="6" opacity=".5" fill="none" stroke-linecap="round"/>`;
      surface = { cx: 250, cy: 232, rx: 100, ry: 26 };
    } else if (c.style === "rosettes") {
      const spots = [[180, 270], [220, 262], [262, 262], [304, 266], [336, 276], [200, 236], [245, 228], [290, 234], [222, 204], [268, 204], [246, 178]];
      spots.forEach(([x, y]) => {
        fr += `<g transform="translate(${x},${y})"><circle r="26" fill="${cream}" stroke="${OUT}" stroke-width="2.5"/><path d="M-10 -3 a10 10 0 1 1 10 10 a6 6 0 1 1 -6 -6" stroke="${shade(cream, -0.15)}" stroke-width="2.5" fill="none"/></g>`;
      });
      surface = { cx: 250, cy: 206, rx: 70, ry: 30 };
    } else {
      surface = { cx: 250, cy: 252, rx: 90, ry: 16 };
    }
    let extra = "";
    if (sauce) extra += drizzle(sauce, surface.cx, surface.cy + 10, surface.rx, surface.ry + 6, 3);
    extra += sprinkleField(st, surface.cx, surface.cy + 8, surface.rx * 1.2, surface.ry + 22, 40, 12);
    return { svg: s + g("frost", fr, anim) + g("sauce", extra, anim), surface };
  }

  function icecream(st, anim) {
    const c = st.icecream;
    const sauce = byId(P.sauces, st.sauce).color;
    let s = "";
    let baseTop;
    if (c.cone === "cup") {
      s += `<path d="M160 330 L180 430 H320 L340 330Z" fill="#ffc2d6" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
            <path d="M166 360 H334 M172 392 H328" stroke="#fff" stroke-width="6"/>
            <rect x="150" y="318" width="200" height="18" rx="6" fill="#ff9ab8" stroke="${OUT}" stroke-width="3"/>`;
      baseTop = 300;
    } else {
      const col = c.cone === "choccone" ? "#7b4a2e" : "#e7b26a", line = c.cone === "choccone" ? "#5c3520" : "#c48a42";
      s += `<defs><clipPath id="cc"><path d="M176 296 L250 446 L324 296Z"/></clipPath></defs>
            <path d="M176 296 L250 446 L324 296Z" fill="${col}"/>
            <g clip-path="url(#cc)">${Array.from({ length: 9 }, (_, i) => `<path d="M${130 + i * 24} 290 l110 160 M${370 - i * 24} 290 l-110 160" stroke="${line}" stroke-width="3"/>`).join("")}</g>
            <path d="M176 296 L250 446 L324 296Z" fill="none" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`;
      if (c.cone === "choccone") s += `<path d="M178 300 L190 324 Q250 340 310 324 L322 300Z" fill="#4a2a18"/>`;
      baseTop = 290;
    }
    let out = g("base", s, anim);
    const n = c.scoops.length;
    const R = 64;
    let cy = baseTop - 22, surface;
    for (let i = 0; i < n; i++) {
      const flv = byId(P.flavors, c.scoops[i]);
      const r = R - i * 4;
      // wavy skirt at the bottom of each scoop
      let skirt = `M${250 - r - 4} ${cy + 6}`;
      for (let k = 0; k <= 8; k++) {
        const x = 250 - r - 4 + ((2 * r + 8) * k) / 8;
        skirt += ` Q${x - (r + 4) / 8} ${cy + 26 + (k % 2) * 6} ${x} ${cy + 18}`;
      }
      skirt += ` L${250 + r + 4} ${cy + 6}Z`;
      const scoop = `<path d="${skirt}" fill="${flv.dark}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
        <clipPath id="sc${i}"><circle cx="250" cy="${cy - 4}" r="${r}"/></clipPath>
        <circle cx="250" cy="${cy - 4}" r="${r}" fill="${flv.color}"/>
        <g clip-path="url(#sc${i})">${texture(flv, 250 - r, cy - 4 - r, r * 2, r * 2, 40 + i, 0.55)}<circle cx="${250 + r * 0.35}" cy="${cy + r * 0.3}" r="${r}" fill="${flv.dark}" opacity=".18"/></g>
        <circle cx="250" cy="${cy - 4}" r="${r}" fill="none" stroke="${OUT}" stroke-width="3"/>
        <ellipse cx="${250 - r * 0.4}" cy="${cy - r * 0.5}" rx="${r * 0.22}" ry="${r * 0.14}" fill="#fff" opacity=".45" transform="rotate(-30 ${250 - r * 0.4} ${cy - r * 0.5})"/>`;
      out += g("scoop" + i, scoop, anim, `style="--d:${i * 0.12}s"`);
      surface = { cx: 250, cy: cy - r * 0.75, rx: r * 0.7, ry: r * 0.25 };
      cy -= r * 1.05;
    }
    let extra = "";
    if (sauce) extra += drips(sauce, 250, surface.cy + 8, surface.rx * 1.1, surface.ry + 6, 21, 26);
    extra += sprinkleField(st, surface.cx, surface.cy + 12, surface.rx * 1.25, surface.ry + 26, 34, 17);
    return { svg: out + g("sauce", extra, anim), surface };
  }

  function pudding(st, anim) {
    const c = st.pudding;
    const flv = byId(P.flavors, c.flavor);
    const sauce = byId(P.sauces, st.sauce).color;
    const body = "M168 262 Q170 250 186 250 H314 Q330 250 332 262 L360 410 Q362 424 346 424 H154 Q138 424 140 410 Z";
    let s = "";
    if (c.kind === "jelly") {
      s += `<path d="${body}" fill="${flv.color}" fill-opacity=".8" stroke="${OUT}" stroke-width="3"/>
            ${[200, 250, 300].map((x) => `<path d="M${x} 256 Q${x + (x - 250) * 0.18} 340 ${x + (x - 250) * 0.3} 420" stroke="${shade(flv.color, -0.1)}" stroke-width="5" fill="none" opacity=".7"/>`).join("")}
            <clipPath id="pj"><path d="${body}"/></clipPath><g clip-path="url(#pj)" opacity=".85">${flv.bits ? texture({ ...flv, dark: shade(flv.color, -0.05) }, 150, 270, 200, 150, 36, 0.4) : ""}</g>
            <path d="M176 280 Q172 340 160 400" stroke="#fff" stroke-width="8" opacity=".55" fill="none" stroke-linecap="round"/>
            <ellipse cx="250" cy="254" rx="80" ry="10" fill="${shade(flv.color, 0.08)}" stroke="${OUT}" stroke-width="3"/>`;
    } else {
      const baseCol = c.kind === "pannacotta" ? tint(flv.color, 0.55) : flv.color;
      const topCol = sauce || (c.kind === "flan" ? "#a8541c" : flv.color);
      s += `<path d="${body}" fill="${baseCol}" stroke="${OUT}" stroke-width="3"/>
            <clipPath id="pb"><path d="${body}"/></clipPath><g clip-path="url(#pb)">${texture({ ...flv, dark: shade(baseCol, -0.08) }, 140, 250, 222, 174, 35, 0.35)}<path d="M300 250 L360 424 H330 L280 250Z" fill="${flv.dark}" opacity=".12"/></g>
            <path d="M178 290 Q174 350 162 404" stroke="#fff" stroke-width="7" opacity=".5" fill="none" stroke-linecap="round"/>
            ${drips(topCol, 250, 256, 82, 12, 31, 30)}`;
    }
    const surface = { cx: 250, cy: 252, rx: 70, ry: 10 };
    let extra = sprinkleField(st, 250, 256, 76, 10, 24, 33);
    if (sauce && c.kind === "jelly") extra = drizzle(sauce, 250, 254, 70, 9, 2) + extra;
    return { svg: g("base", `<g class="wobble">${s}</g>`, anim) + g("sauce", extra, anim), surface };
  }

  function donut(st, anim) {
    const c = st.donut;
    const flv = byId(P.flavors, c.dough);
    const glaze = byId(P.creams, c.glaze).color;
    const sauce = byId(P.sauces, st.sauce).color;
    const cx = 250, cy = 300;
    let wavy = "";
    for (let i = 0; i <= 36; i++) {
      const a = (i / 36) * Math.PI * 2, r = 128 + Math.sin(i * 2.3) * 7 + (i % 3 === 0 ? 10 : 0);
      wavy += (i ? " L" : "M") + (cx + Math.cos(a) * r).toFixed(1) + " " + (cy + Math.sin(a) * r * 0.62).toFixed(1);
    }
    const p = byId(P.plates, st.plate);
    const dough = `<ellipse cx="${cx}" cy="${cy + 12}" rx="152" ry="98" fill="${flv.dark}" stroke="${OUT}" stroke-width="3"/>
      <ellipse cx="${cx}" cy="${cy}" rx="150" ry="94" fill="${flv.color}" stroke="${OUT}" stroke-width="3"/>
      <clipPath id="dn"><ellipse cx="${cx}" cy="${cy}" rx="148" ry="92"/></clipPath><g clip-path="url(#dn)">${texture(flv, cx - 150, cy - 94, 300, 188, 42, 0.4)}</g>`;
    const gl = `<path d="${wavy}Z" fill="${glaze}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M160 260 Q200 228 252 224" stroke="#fff" stroke-width="7" opacity=".45" fill="none" stroke-linecap="round"/>
      <ellipse cx="${cx}" cy="${cy}" rx="48" ry="28" fill="${shade(glaze, -0.08)}" stroke="${OUT}" stroke-width="3"/>
      <ellipse cx="${cx}" cy="${cy + 6}" rx="40" ry="22" fill="${p.color}" stroke="${OUT}" stroke-width="2"/>`;
    let extra = "";
    if (sauce) {
      let d = "";
      for (let i = 0; i < 9; i++) d += `${i ? " L" : "M"}${150 + i * 25} ${cy + (i % 2 ? 60 : -60) * (1 - Math.abs(i - 4) / 6)}`;
      extra += `<path d="${d}" stroke="${sauce}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    extra += sprinkleField(st, cx, cy, 120, 74, 70, 41, 0.45);
    return { svg: g("base", dough, anim) + g("frost", gl, anim) + g("sauce", extra, anim), surface: { cx, cy: cy - 50, rx: 100, ry: 22 } };
  }

  function parfait(st, anim) {
    const c = st.parfait;
    const sauce = byId(P.sauces, st.sauce).color;
    const glass = "M140 130 L170 400 Q172 410 182 410 H318 Q328 410 330 400 L360 130 Z";
    let s = `<defs><clipPath id="pg"><path d="M143 132 L172 398 Q174 406 182 406 H318 Q326 406 328 398 L357 132 Z"/></clipPath></defs>
      <path d="M232 410 V448 M268 410 V448" stroke="${OUT}" stroke-width="3"/><rect x="232" y="410" width="36" height="38" fill="#e9f6ff"/>
      <ellipse cx="250" cy="450" rx="70" ry="12" fill="#e9f6ff" stroke="${OUT}" stroke-width="3"/>`;
    let layers = "";
    const h = 44;
    let y = 406;
    c.layers.forEach((id, i) => {
      const L = byId(P.parfaitLayers, id);
      const r = rng(60 + i);
      let tex = "";
      if (L.texture === "granola") for (let k = 0; k < 26; k++) tex += `<circle cx="${150 + r() * 200}" cy="${y - h + 6 + r() * (h - 8)}" r="${3 + r() * 3}" fill="${shade(L.color, r() > .5 ? -0.12 : 0.1)}"/>`;
      if (L.texture === "berries") for (let k = 0; k < 12; k++) tex += `<circle cx="${150 + r() * 200}" cy="${y - h + 10 + r() * (h - 16)}" r="${7 + r() * 4}" fill="${["#c7334f", "#5b5fc7", "#e0344f"][k % 3]}" stroke="${OUT}" stroke-width="1.5"/>`;
      if (L.texture === "cubes") for (let k = 0; k < 12; k++) tex += `<rect x="${150 + r() * 190}" y="${y - h + 6 + r() * (h - 20)}" width="13" height="13" rx="2" fill="${shade(L.color, r() * 0.1)}" stroke="${shade(L.color, -0.2)}" stroke-width="1.5" transform="rotate(${r() * 40} ${200} ${y})"/>`;
      if (L.texture === "crumbs") for (let k = 0; k < 30; k++) tex += `<circle cx="${150 + r() * 200}" cy="${y - h + 4 + r() * (h - 6)}" r="${1.5 + r() * 3}" fill="${shade(L.color, r() > .5 ? -0.1 : 0.15)}"/>`;
      const wave = `M120 ${y - h + 6} Q160 ${y - h - 4} 200 ${y - h + 4} T280 ${y - h + 4} T380 ${y - h + 2} V${y + 4} H120Z`;
      layers += g("layer" + i, `<path d="${wave}" fill="${L.color}"/>${tex}`, anim, `style="--d:${i * 0.1}s"`);
      y -= h;
    });
    const topY = y + 4;
    let extra = "";
    if (sauce) extra += drips(sauce, 250, topY, 96, 10, 71, 22);
    extra += sprinkleField(st, 250, topY, 96, 10, 26, 72);
    s += `<g clip-path="url(#pg)">${layers}${g("sauce", extra, anim)}</g>
      <path d="${glass}" fill="#dff1ff" fill-opacity=".25" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M160 150 L184 380" stroke="#fff" stroke-width="9" opacity=".6" stroke-linecap="round"/>
      <ellipse cx="250" cy="130" rx="110" ry="12" fill="none" stroke="${OUT}" stroke-width="3"/>`;
    return { svg: s, surface: { cx: 250, cy: topY - 4, rx: 80, ry: 8 } };
  }

  // ---------- toppings (each drawn around 0,0, roughly 44px tall) ----------
  const T = {
    strawberry: `<path d="M0 22 C-22 6 -20 -14 0 -12 C20 -14 22 6 0 22Z" fill="#ff4d6d" stroke="${OUT}" stroke-width="2.5"/>${[[-8, -4], [0, 2], [8, -4], [-4, 10], [4, 10], [0, -6]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry="2" fill="#ffe27a"/>`).join("")}<path d="M-10 -13 L-4 -10 L0 -18 L4 -10 L10 -13 L6 -8 H-6Z" fill="#4fae4f" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/>`,
    cherry: `<path d="M0 -4 Q4 -22 16 -26" stroke="#4f8a2b" stroke-width="3" fill="none"/><circle cx="0" cy="6" r="14" fill="#d81e3a" stroke="${OUT}" stroke-width="2.5"/><circle cx="-5" cy="1" r="4" fill="#fff" opacity=".6"/>`,
    blueberry: [[-10, 4], [8, 6], [-1, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#4a55b8" stroke="${OUT}" stroke-width="2"/><path d="M${x - 3} ${y - 6} l3 3 l3 -3" stroke="#2d3577" stroke-width="2" fill="none"/>`).join(""),
    raspberry: `<g>${[[-6, -8], [6, -8], [-10, 2], [0, 0], [10, 2], [-5, 11], [5, 11], [0, -14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#e8476b" stroke="${OUT}" stroke-width="1.5"/>`).join("")}</g>`,
    kiwi: `<circle r="20" fill="#8a6a3a" stroke="${OUT}" stroke-width="2.5"/><circle r="17" fill="#8fd14f"/><circle r="6" fill="#f4ffd6"/>${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${Math.cos(i * 0.63) * 10}" cy="${Math.sin(i * 0.63) * 10}" rx="1.4" ry="2.4" fill="#2a2a1a" transform="rotate(${i * 36} ${Math.cos(i * 0.63) * 10} ${Math.sin(i * 0.63) * 10})"/>`).join("")}`,
    orange: `<circle r="20" fill="#ff9a1f" stroke="${OUT}" stroke-width="2.5"/><circle r="16" fill="#ffc35e"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 0 L${Math.cos(i * 0.785) * 16} ${Math.sin(i * 0.785) * 16}" stroke="#fff3d6" stroke-width="2"/>`).join("")}`,
    banana: `<circle r="17" fill="#fff4c2" stroke="${OUT}" stroke-width="2.5"/><circle r="12" fill="#fff9de"/>${[0, 120, 240].map((a) => `<circle cx="${Math.cos((a * Math.PI) / 180) * 4}" cy="${Math.sin((a * Math.PI) / 180) * 4}" r="1.6" fill="#b08a4a"/>`).join("")}`,
    mint: `<path d="M0 14 C-18 0 -12 -18 0 -20 C12 -18 18 0 0 14Z" fill="#5cc97a" stroke="${OUT}" stroke-width="2.5"/><path d="M0 12 V-16" stroke="#3a9a55" stroke-width="2"/>`,
    macaron: `<ellipse cx="0" cy="-8" rx="20" ry="9" fill="#ffb3d1" stroke="${OUT}" stroke-width="2.5"/><rect x="-18" y="-4" width="36" height="7" rx="3" fill="#fffaf0" stroke="${OUT}" stroke-width="2"/><ellipse cx="0" cy="8" rx="20" ry="8" fill="#ffb3d1" stroke="${OUT}" stroke-width="2.5"/>`,
    chocbar: `<rect x="-16" y="-16" width="32" height="32" rx="3" fill="#5c3520" stroke="${OUT}" stroke-width="2.5" transform="rotate(12)"/><path d="M-6 -15 V15 M6 -15 V15 M-15 0 H15" stroke="#7b4a2e" stroke-width="2" transform="rotate(12)"/>`,
    cookie: `<circle r="18" fill="#d9a066" stroke="${OUT}" stroke-width="2.5"/>${[[-7, -6], [6, -8], [0, 4], [-8, 8], [9, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#4a2a18"/>`).join("")}`,
    wafer: `<rect x="-5" y="-30" width="10" height="56" rx="4" fill="#e7b26a" stroke="${OUT}" stroke-width="2.5" transform="rotate(14)"/><path d="M-4 -20 l8 4 M-4 -8 l8 4 M-4 4 l8 4" stroke="#b87e3c" stroke-width="2" transform="rotate(14)"/>`,
    candle: `<rect x="-5" y="-26" width="10" height="38" rx="2" fill="#7fd1ff" stroke="${OUT}" stroke-width="2.5"/><path d="M-5 -18 l10 -6 M-5 -6 l10 -6 M-5 6 l10 -6" stroke="#fff" stroke-width="2.5"/><path d="M0 -26 V-30" stroke="${OUT}" stroke-width="2"/><path class="flame" d="M0 -46 Q8 -36 0 -30 Q-8 -36 0 -46Z" fill="#ffb347" stroke="#ff7b1f" stroke-width="1.5"/>`,
    dollop: `<path d="M-20 14 Q-24 0 -10 -2 Q-12 -16 0 -18 Q4 -30 8 -16 Q22 -14 16 0 Q26 4 20 14Z" fill="#fffdf6" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-10 6 Q0 0 10 6 M-4 -8 Q2 -10 6 -6" stroke="#e8dfcf" stroke-width="2" fill="none"/>`,
    marshmallow: `<rect x="-14" y="-12" width="28" height="24" rx="9" fill="#fff4fb" stroke="${OUT}" stroke-width="2.5"/><ellipse cx="0" cy="-12" rx="14" ry="5" fill="#ffe0f0" stroke="${OUT}" stroke-width="2"/>`,
    gummy: `<g fill="#ff6b6b" stroke="${OUT}" stroke-width="2"><circle cx="-9" cy="-18" r="5"/><circle cx="9" cy="-18" r="5"/><circle cx="0" cy="-10" r="10"/><ellipse cx="0" cy="8" rx="12" ry="14"/><circle cx="-13" cy="2" r="5"/><circle cx="13" cy="2" r="5"/><circle cx="-8" cy="20" r="5"/><circle cx="8" cy="20" r="5"/></g><circle cx="-3" cy="-12" r="1.6" fill="${OUT}"/><circle cx="3" cy="-12" r="1.6" fill="${OUT}"/><ellipse cx="-4" cy="4" rx="3" ry="5" fill="#fff" opacity=".4"/>`,
    heart: `<path d="M0 16 C-26 -2 -18 -24 0 -10 C18 -24 26 -2 0 16Z" fill="#ff5d8f" stroke="${OUT}" stroke-width="2.5"/><path d="M-10 -8 Q-6 -12 -2 -8" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7"/>`,
    star: `<path d="M0 -20 L6 -6 L20 -6 L9 3 L13 18 L0 9 L-13 18 L-9 3 L-20 -6 L-6 -6Z" fill="#ffd84d" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>`,
    flower: `${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-11" rx="7" ry="11" fill="#ffb3d1" stroke="${OUT}" stroke-width="2" transform="rotate(${a})"/>`).join("")}<circle r="6" fill="#ffd84d" stroke="${OUT}" stroke-width="2"/>`,
    candycane: `<path d="M-2 26 V-10 A10 10 0 0 1 18 -10" stroke="${OUT}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-2 26 V-10 A10 10 0 0 1 18 -10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-2 26 V-10 A10 10 0 0 1 18 -10" stroke="#e8476b" stroke-width="6" fill="none" stroke-dasharray="5 5"/>`,
    lollipop: `<path d="M0 6 V34" stroke="#fff" stroke-width="4"/><path d="M0 6 V34" stroke="${OUT}" stroke-width="1" fill="none" opacity=".4"/><circle cy="-8" r="16" fill="#ff9ab8" stroke="${OUT}" stroke-width="2.5"/><path d="M0 -8 m-10 0 a10 10 0 1 1 10 10 a6 6 0 1 1 -6 -6" stroke="#fff" stroke-width="3" fill="none"/>`,
    crown: `<path d="M-20 12 L-22 -12 L-10 0 L0 -18 L10 0 L22 -12 L20 12Z" fill="#ffd84d" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="4" r="3" fill="#ff5d8f"/><circle cx="-11" cy="6" r="2.4" fill="#5dbbe8"/><circle cx="11" cy="6" r="2.4" fill="#7bd36b"/>`,
    bunny: `<ellipse cx="-8" cy="-20" rx="5" ry="12" fill="#f3d3a8" stroke="${OUT}" stroke-width="2"/><ellipse cx="8" cy="-20" rx="5" ry="12" fill="#f3d3a8" stroke="${OUT}" stroke-width="2"/><circle r="16" fill="#f3d3a8" stroke="${OUT}" stroke-width="2.5"/><circle cx="-5" cy="-2" r="2" fill="${OUT}"/><circle cx="5" cy="-2" r="2" fill="${OUT}"/><ellipse cx="-9" cy="5" rx="3" ry="2" fill="#ff9ab8"/><ellipse cx="9" cy="5" rx="3" ry="2" fill="#ff9ab8"/><path d="M-2 4 q2 2 4 0" stroke="${OUT}" stroke-width="1.5" fill="none"/>`,
    flag: `<path d="M-12 30 V-30" stroke="#a86b3c" stroke-width="3"/><path d="M-12 -30 L22 -20 L-12 -10Z" fill="#ff5d8f" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/><circle cx="-2" cy="-20" r="2.5" fill="#fff"/>`,
  };

  function toppingsSvg(st, anim, selected) {
    return st.toppings.map((t, i) => {
      const sel = selected === i ? `<circle r="32" fill="none" stroke="#5dbbe8" stroke-width="2.5" stroke-dasharray="6 5"/>` : "";
      const drop = anim === "top" + i || anim === "all" ? "drop" : "";
      return `<g data-top="${i}" class="topping" transform="translate(${t.x.toFixed(1)},${t.y.toFixed(1)})"><g class="${drop}" style="--d:${anim === "all" ? 0.5 + i * 0.05 : 0}s">
        <g transform="rotate(${t.r || 0}) scale(${t.s || 1})">${T[t.id] || ""}</g>${sel}</g></g>`;
    }).join("");
  }

  const DRAW = { cake, cupcake, icecream, pudding, donut, parfait };

  window.DessertRender = {
    render(st, opts = {}) {
      const d = DRAW[st.type](st, opts.anim);
      const plateFirst = st.type !== "parfait";
      return {
        svg: background(st) + (plateFirst ? plate(st, opts.anim) : "") +
          `<g id="dessertBody">${d.svg}</g>` + `<g id="toppingLayer">${toppingsSvg(st, opts.anim, opts.selected)}</g>`,
        surface: d.surface,
      };
    },
    topping: (id) => T[id] || "",
    shade,
  };
})();

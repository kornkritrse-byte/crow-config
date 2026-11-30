// Habit tracker: press the plum blossom → a full-screen page of his habits (his ask, 30 Nov).
// It asks for nothing; it reads tracker-data.json, which bin/tracker.py rebuilds from the
// logs every turn. Top: a pixel pond at the real Bangkok hour, a willow swaying on the left,
// ripples, the willow and moon mirrored in the water, and a plum branch whose blossoms are
// this month's days (full bloom = everything done, bud = some, bare = missed, outline =
// never logged). Closed days drop their petals onto the pond, where they drift for a week.
// Below: the charts on the Room's calm slate, so the numbers stay readable.
// Honesty rule: a goal left "open" when its day closed is UNLOGGED, never a miss.
(function (root) {
  "use strict";
  const { PX, C, mix, unpack, bayer, rng } = root.PXL;
  const COLORS = { "Wake early": "#d9b46c", "Morning creative writing": "#6fc2a8", "Moving": "#e0714f", "Daily journal": "#c4ccd8", "Reading": "#5fa8d3", "Bed by 23:30": "#c86a7a" };
  const SHORT = { "Wake early": "Wake", "Morning creative writing": "Writing", "Moving": "Moving", "Daily journal": "Journal", "Reading": "Reading", "Bed by 23:30": "Bed 23:30" };
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const NS = "http://www.w3.org/2000/svg";

  let wrap, cv, ctx, hot, tip, body, data, byDate, month, raf = 0, last = 0, buf, W = 0, H = 0;
  let blossoms = [], ripples = [], petals = [], hidden = new Set();

  // ------------------------------------------------------------------ data helpers
  const iso = (d) => d.toISOString().slice(0, 10);
  const addDays = (s, n) => { const d = new Date(s + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dow = (s) => (new Date(s + "T00:00:00Z").getUTCDay() + 6) % 7;
  const status = (date, h) => byDate.get(date)?.habits[h] || "absent";
  const recorded = (s) => s === "done" || s === "missed" || s === "unknown";
  function dayScore(date) {
    const d = byDate.get(date);
    if (!d) return null;
    const present = data.habits.filter((h) => d.habits[h]);
    if (!present.length) return null;
    const done = present.filter((h) => d.habits[h] === "done").length;
    return { done, total: present.length, any: present.some((h) => recorded(d.habits[h])) };
  }
  function streaks(h) {
    let cur = 0, best = 0, run = 0;
    for (const d of data.days) {
      if (d.habits[h] === "done") { run++; best = Math.max(best, run); } else if (d.date !== data.today) run = 0;
    }
    // the current streak counts back from today (today still open doesn't break it)
    for (let i = data.days.length - 1; i >= 0; i--) {
      const s = data.days[i].habits[h];
      if (s === "done") cur++;
      else if (data.days[i].date === data.today) continue;
      else break;
    }
    return { cur, best };
  }

  // ------------------------------------------------------------------ the scene
  function palette() {
    const h = new Date(Date.now() + 7 * 3600e3).getUTCHours();
    const night = h >= 19 || h < 5, dusk = (h >= 17 && h < 19) || (h >= 5 && h < 7);
    if (night) return { night: true, top: C("#0d1626"), hor: C("#22304a"), water: C("#0e1a2a"), ridge: C("#0b1320"), leaf: C("#24402f"), leaf2: C("#30553c"), trunk: C("#1c1712"), branch: C("#2e2018"), glint: C("#9fb4d0") };
    if (dusk) return { night: false, top: C("#3a4f80"), hor: C("#e0906a"), water: C("#2c3a5a"), ridge: C("#2a2a3e"), leaf: C("#3d5a34"), leaf2: C("#52733f"), trunk: C("#2b2119"), branch: C("#3a2a20"), glint: C("#f4c9a0") };
    return { night: false, top: C("#6c9fcc"), hor: C("#cfe0e6"), water: C("#4f7f98"), ridge: C("#5f7f76"), leaf: C("#4f7a3c"), leaf2: C("#6c9447"), trunk: C("#3b2c20"), branch: C("#4a3426"), glint: C("#ffffff") };
  }

  function layoutBranch() {
    // the branch reaches in from the top right; one blossom per day of the shown month
    const [y, m] = month, n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    const pts = [[W + 2, 4], [W * 0.86, 14], [W * 0.74, 22], [W * 0.62, 34], [W * 0.55, 46]];
    const twig = [[W * 0.86, 14], [W * 0.8, 6], [W * 0.7, 3]];
    const along = (path, t) => {
      const seg = path.length - 1, k = Math.min(seg - 1, Math.floor(t * seg)), u = t * seg - k;
      return [path[k][0] + (path[k + 1][0] - path[k][0]) * u, path[k][1] + (path[k + 1][1] - path[k][1]) * u];
    };
    blossoms = [];
    const onTwig = Math.floor(n / 3);
    for (let i = 0; i < n; i++) {
      const date = `${y}-${String(m + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
      const tw = i < onTwig, t = tw ? (i + 0.5) / onTwig : (i - onTwig + 0.5) / (n - onTwig);
      const [bx, by] = along(tw ? twig : pts, t);
      const side = i % 2 ? 1 : -1;
      blossoms.push({ date, x: Math.round(bx + side * 1.5), y: Math.round(by + side * 3) });
    }
    return { pts, twig };
  }

  function seedPetals() {
    petals = [];
    const r = rng(77);
    for (let k = 1; k <= 7; k++) {
      const date = addDays(data.today, -k), s = dayScore(date);
      if (!s || !byDate.get(date)?.closed) continue;
      for (let p = 0; p < Math.max(1, s.done); p++) petals.push({ x: r() * W, y: 0, yr: r(), age: k, speed: 0.6 + r() * 0.8 });
    }
  }

  function size() {
    const rect = cv.getBoundingClientRect();
    H = 128; W = Math.max(220, Math.round(H * rect.width / Math.max(1, rect.height)));
    buf = new PX(W, H); cv.width = W; cv.height = H; ctx = cv.getContext("2d");
    placeHotspots();
    seedPetals();
  }

  function paint(now) {
    const s = now / 1000, P = palette(), HZ = Math.round(H * 0.56), d = buf.d;
    // sky
    for (let y = 0; y < HZ; y++) {
      const g = y / HZ;
      for (let x = 0; x < W; x++) d[y * W + x] = mix(P.top, P.hor, Math.round(g * 8 + bayer(x, y) - 0.5) / 8);
    }
    const rnd = rng(5);
    if (P.night) {
      for (let i = 0; i < W * 0.3; i++) {
        const x = Math.floor(rnd() * W), y = Math.floor(rnd() * HZ * 0.8), tw = Math.sin(s * 1.1 + i) > 0.4;
        if (tw) d[y * W + x] = mix(d[y * W + x], C("#e8ecf4"), 0.7);
      }
      buf.glow(W * 0.42, 16, 20, C("#c8d4e8"), 0.25, 4);
      buf.ellipse(W * 0.42, 16, 4.5, 4.5, C("#eef2f8"));
    }
    // the far treeline
    for (let x = 0; x < W; x++) {
      const h = Math.round(4 + 4 * Math.sin(x * 0.07) + 3 * Math.sin(x * 0.19 + 2) + 2 * Math.sin(x * 0.41));
      for (let y = HZ - h; y < HZ; y++) d[y * W + x] = P.ridge;
    }
    // the willow, left: a trunk leaning out over the water, a few arching boughs, and long
    // strands hanging from them (sparse and uneven, so it reads as a tree, not a jellyfish)
    const tx = Math.round(W * 0.1), crown = HZ - 46;
    const top = [tx + 16, crown + 6];
    buf.poly([[tx - 4, HZ + 3], [tx + 3, HZ + 3], [top[0] + 2, top[1] + 1], [top[0] - 1, top[1] - 1]], P.trunk);
    const boughs = [
      [top, [top[0] + 14, crown - 2], [top[0] + 30, crown + 4], [top[0] + 40, crown + 12]],
      [top, [top[0] + 4, crown - 6], [top[0] - 8, crown - 4], [top[0] - 16, crown + 4]],
      [[top[0] - 4, top[1] + 8], [top[0] - 14, top[1] + 4], [top[0] - 22, top[1] + 10]],
      [[top[0] + 2, top[1] + 2], [top[0] + 20, top[1] - 2], [top[0] + 26, top[1] + 6]],
    ];
    const hang = [];
    for (const b of boughs) {
      for (let k = 0; k + 1 < b.length; k++) {
        buf.line(b[k][0], b[k][1], b[k + 1][0], b[k + 1][1], P.trunk);
        const n = Math.round(Math.hypot(b[k + 1][0] - b[k][0], b[k + 1][1] - b[k][1]) / 1.6);
        for (let q = 0; q < n; q++) { const u = q / n; hang.push([b[k][0] + (b[k + 1][0] - b[k][0]) * u, b[k][1] + (b[k + 1][1] - b[k][1]) * u]); }
      }
    }
    hang.forEach(([hx, hy], i) => {
      if (i % 3 === 1) return;                                   // gaps between the strands
      const len = 10 + Math.abs(Math.sin(i * 2.31)) * 26 + (hx > top[0] ? (hx - top[0]) * 0.35 : 0);
      const col = i % 4 ? P.leaf : P.leaf2;
      for (let j = 0; j < len && hy + j < HZ + 2; j++) {
        const k = j / len, sway = Math.sin(s * 0.9 + i * 0.3 - j * 0.07) * 2.6 * k * k + Math.sin(s * 0.33 + i * 0.7) * 1.1 * k;
        buf.set(hx + sway + k * 2.5, hy + j, j % 5 === 4 ? P.leaf2 : col);   // the strands trail with the lean
      }
    });
    // the plum branch and its blossoms (this month's days)
    const { pts, twig } = layoutBranch();
    const bark = mix(P.branch, C("#7a5a44"), 0.35);
    for (const [path, wide] of [[pts, 3], [twig, 2]]) for (let i = 0; i + 1 < path.length; i++) {
      const taper = wide - (i >= path.length - 2 ? 1 : 0);
      for (let o = 0; o < taper; o++) buf.line(path[i][0], path[i][1] + o, path[i + 1][0], path[i + 1][1] + o, o === 0 ? bark : P.branch);
    }
    const pink = C("#f2a7bd"), deep = C("#d9608a"), core = C("#f7d774"), faint = C("#6c7a8c");
    for (const b of blossoms) {
      if (b.date > data.today) { buf.set(b.x, b.y, P.branch); continue; }
      const sc = dayScore(b.date), today = b.date === data.today, pulse = today && Math.sin(s * 3) > 0;
      if (!sc || !sc.any) {            // never logged: an outline, not a miss
        for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) buf.set(b.x + dx, b.y + dy, faint);
        continue;
      }
      const f = sc.done / sc.total;
      if (f >= 0.8) { for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1], [1, -1], [-1, 1], [1, 1]]) buf.set(b.x + dx, b.y + dy, pink); buf.set(b.x, b.y, core); }
      else if (f >= 0.34) { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) buf.set(b.x + dx, b.y + dy, pink); buf.set(b.x, b.y, core); }
      else if (f > 0) { buf.set(b.x, b.y, deep); buf.set(b.x, b.y - 1, pink); }
      else buf.set(b.x, b.y, C("#5a3a2a"));
      if (pulse) buf.set(b.x, b.y - 3, core);
    }
    // fireflies
    if (P.night) for (let i = 0; i < 9; i++) {
      const fx = tx - 4 + ((i * 37 + s * 4 * (i % 2 ? 1 : -1)) % 60 + 60) % 60, fy = HZ - 18 + Math.sin(s * 0.7 + i * 2) * 10;
      if (Math.sin(s * 2.2 + i * 1.3) > 0.55) buf.set(fx, fy, C("#e8f28a"));
    }
    // the pond: the world above, mirrored and wobbling, over deep water with a shimmer
    for (let y = HZ; y < H; y++) {
      const depth = (y - HZ) / (H - HZ), src = 2 * HZ - y - 1;
      for (let x = 0; x < W; x++) {
        const wob = Math.round(Math.sin(y * 0.9 + s * 1.6) * 1.2 * (0.4 + depth));
        const sx = Math.min(W - 1, Math.max(0, x + wob));
        const refl = src >= 0 ? d[src * W + sx] : P.water;
        let c = mix(refl, P.water, 0.45 + depth * 0.35);
        const sh = Math.sin(x * 0.11 + s * 0.8 + y * 1.7) * Math.sin(x * 0.031 - s * 0.3);
        if (sh > 0.82 && (x + y) % 2) c = mix(c, P.glint, 0.25);
        d[y * W + x] = c;
      }
    }
    // the bank under the willow
    buf.poly([[0, HZ - 1], [tx + 14, HZ - 1], [tx + 8, HZ + 4], [0, HZ + 6]], mix(P.ridge, P.trunk, 0.5));
    // ripples: rings that open and fade
    if (Math.random() < 0.035) ripples.push({ x: W * (0.25 + Math.random() * 0.7), y: HZ + 6 + Math.random() * (H - HZ - 10), born: s });
    ripples = ripples.filter((r) => s - r.born < 4);
    for (const r of ripples) {
      const age = s - r.born, rad = 1 + age * 5, a = 0.45 * (1 - age / 4);
      for (let k = 0; k < 40; k++) {
        const t = (k / 40) * Math.PI * 2, x = Math.round(r.x + Math.cos(t) * rad), y = Math.round(r.y + Math.sin(t) * rad * 0.32);
        if (y > HZ && y < H && x >= 0 && x < W) d[y * W + x] = mix(d[y * W + x], P.glint, a);
      }
    }
    // a koi, now and then, under the surface
    const kc = (s % 45) / 45;
    if (kc < 0.4) {
      const kx = W * (1.05 - kc * 2.6), ky = H - 12 + Math.sin(kc * 20) * 2, koi = mix(C("#e8763a"), P.water, 0.45);
      for (let i = 0; i < 4; i++) buf.set(kx + i, ky, koi);
      buf.set(kx + 4, ky + (Math.sin(s * 8) > 0 ? -1 : 1), koi);
    }
    // the closed days' petals, drifting, older ones fainter
    for (const p of petals) {
      const py = HZ + 4 + p.yr * (H - HZ - 8), px = ((p.x + s * p.speed) % (W + 10) + W + 10) % (W + 10) - 5;
      const X = Math.round(px), Y = Math.round(py);
      if (X >= 0 && X < W && Y < H) d[Y * W + X] = mix(d[Y * W + X], C("#f2a7bd"), 0.9 - p.age * 0.1);
    }
    ctx.putImageData(new ImageData(new Uint8ClampedArray(d.buffer.slice(0)), W, H), 0, 0);
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 1000 / 12) return;
    last = now; paint(now);
  }

  function placeHotspots() {
    layoutBranch();
    hot.innerHTML = "";
    for (const b of blossoms) {
      const el = document.createElement("button");
      el.type = "button"; el.className = "tr-hot";
      el.style.left = `${(b.x / W) * 100}%`; el.style.top = `${(b.y / H) * 100}%`;
      el.addEventListener("mouseenter", (e) => showTip(e, dayTip(b.date)));
      el.addEventListener("mouseleave", hideTip);
      el.addEventListener("focus", (e) => showTip(e, dayTip(b.date)));
      el.addEventListener("blur", hideTip);
      hot.append(el);
    }
  }

  // ------------------------------------------------------------------ tooltip
  function dayTip(date) {
    const d = byDate.get(date), label = new Date(date + "T00:00:00Z").toUTCString().slice(0, 11);
    if (date > data.today) return `<b>${label}</b><br>not yet`;
    if (!d) return `<b>${label}</b><br>no goals logged`;
    const rows = data.habits.filter((h) => d.habits[h]).map((h) => `<span style="color:${COLORS[h]}">${SHORT[h]}</span>: ${d.habits[h] === "open" ? "unlogged" : d.habits[h]}`);
    const own = d.own.map((g) => `${g.text}: ${g.status === "open" ? "unlogged" : g.status}`);
    const ev = data.events.filter((e) => e.date === date).map((e) => `⟡ ${e.title}`);
    return `<b>${label}</b><br>${[...ev, ...rows, ...own].join("<br>")}`;
  }
  function showTip(e, html) {
    tip.innerHTML = html; tip.hidden = false;
    const r = e.target.getBoundingClientRect(), w = tip.offsetWidth;
    tip.style.left = `${Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2))}px`;
    tip.style.top = `${r.bottom + 8 + tip.offsetHeight > innerHeight ? r.top - tip.offsetHeight - 8 : r.bottom + 8}px`;
  }
  const hideTip = () => { tip.hidden = true; };

  // ------------------------------------------------------------------ svg helpers
  function svg(w, h) { const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", `0 0 ${w} ${h}`); return s; }
  function el(parent, tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    parent.append(e); return e;
  }
  function tipOn(node, html) {
    node.addEventListener("mouseenter", (e) => showTip(e, html));
    node.addEventListener("mouseleave", hideTip);
  }
  function panel(title, note, wide) {
    const p = document.createElement("section");
    p.className = "tr-panel" + (wide ? " wide" : "");
    p.innerHTML = `<h3>${title}</h3>${note ? `<p class="tr-note">${note}</p>` : ""}`;
    body.append(p); return p;
  }

  // ------------------------------------------------------------------ the panels
  function monthMap() {
    const p = panel("Month map", "Each square is a day. Filled = done, ✕ = missed, ? = unsure, outline = never logged. Marks on top are exams, races and trips.", true);
    const [y, m] = month, n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    const nav = document.createElement("div"); nav.className = "tr-nav";
    nav.innerHTML = `<button type="button" data-d="-1">‹</button><b>${MONTHS[m]} ${y}</b><button type="button" data-d="1">›</button>`;
    nav.addEventListener("click", (e) => { const d = +e.target.dataset.d; if (d) { const t = new Date(Date.UTC(y, m + d, 1)); month = [t.getUTCFullYear(), t.getUTCMonth()]; render(); } });
    p.append(nav);
    const L = 84, cw = 22, top = 22, rows = [...data.habits, "Own goals"], s = svg(L + n * cw + 4, top + rows.length * cw + 22);
    for (let i = 0; i < n; i++) {
      const date = `${y}-${String(m + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`, x = L + i * cw;
      el(s, "text", { x: x + cw / 2 - 1, y: top + rows.length * cw + 15, "text-anchor": "middle", class: date === data.today ? "tr-today" : "tr-ax" }, String(i + 1));
      const ev = data.events.filter((e) => e.date === date);
      if (ev.length) { const mk = el(s, "rect", { x: x + 4, y: 6, width: cw - 10, height: 8, rx: 2, class: `tr-ev ${ev[0].kind}` }); tipOn(mk, ev.map((e) => e.title).join("<br>")); }
      rows.forEach((h, r) => {
        const cy = top + r * cw, g = el(s, "g", {});
        if (date > data.today) { el(g, "rect", { x: x + 2, y: cy + 2, width: cw - 6, height: cw - 6, rx: 3, class: "tr-future" }); return; }
        if (h === "Own goals") {
          const d = byDate.get(date), own = d?.own || [];
          if (!own.length) { el(g, "rect", { x: x + 2, y: cy + 2, width: cw - 6, height: cw - 6, rx: 3, class: "tr-none" }); return; }
          const done = own.filter((o) => o.status === "done").length;
          el(g, "rect", { x: x + 2, y: cy + 2, width: cw - 6, height: cw - 6, rx: 3, class: "tr-open" });
          el(g, "rect", { x: x + 2, y: cy + 2 + (cw - 6) * (1 - done / own.length), width: cw - 6, height: (cw - 6) * (done / own.length), rx: 3, fill: "#e4ded2" });
          tipOn(g, dayTip(date)); return;
        }
        const st = status(date, h), col = COLORS[h];
        if (st === "done") el(g, "rect", { x: x + 2, y: cy + 2, width: cw - 6, height: cw - 6, rx: 3, fill: col });
        else if (st === "missed") { el(g, "rect", { x: x + 2, y: cy + 2, width: cw - 6, height: cw - 6, rx: 3, class: "tr-open" }); el(g, "text", { x: x + cw / 2 - 1, y: cy + cw / 2 + 3, "text-anchor": "middle", class: "tr-x" }, "✕"); }
        else if (st === "unknown") { el(g, "rect", { x: x + 2, y: cy + 2, width: cw - 6, height: cw - 6, rx: 3, class: "tr-open" }); el(g, "text", { x: x + cw / 2 - 1, y: cy + cw / 2 + 4, "text-anchor": "middle", class: "tr-q" }, "?"); }
        else if (st === "open") el(g, "rect", { x: x + 2.5, y: cy + 2.5, width: cw - 7, height: cw - 7, rx: 3, class: "tr-open dashed" });
        else el(g, "rect", { x: x + 2, y: cy + 2, width: cw - 6, height: cw - 6, rx: 3, class: "tr-none" });
        tipOn(g, dayTip(date));
      });
    }
    rows.forEach((h, r) => el(s, "text", { x: L - 8, y: top + r * cw + cw / 2 + 3, "text-anchor": "end", fill: COLORS[h] || "#e4ded2", class: "tr-lab" }, SHORT[h] || h));
    p.append(s);
  }

  function chips(p, after) {
    const row = document.createElement("div"); row.className = "tr-chips";
    for (const h of data.habits) {
      const b = document.createElement("button"); b.type = "button"; b.textContent = SHORT[h];
      b.style.setProperty("--c", COLORS[h]); b.classList.toggle("off", hidden.has(h));
      b.addEventListener("click", () => { hidden.has(h) ? hidden.delete(h) : hidden.add(h); render(); });
      row.append(b);
    }
    p.append(row); after?.();
  }

  function consistency() {
    const p = panel("Consistency", "Days done in the last 7, for every day since 30 Sep. Strict: an unlogged day counts as not done. Shaded bands are exam days.", true);
    chips(p);
    const days = data.days, Wd = 860, Hd = 200, L = 30, R = 10, T = 10, B = 26, s = svg(Wd, Hd);
    const X = (i) => L + (i / Math.max(1, days.length - 1)) * (Wd - L - R), Y = (v) => T + (1 - v / 7) * (Hd - T - B);
    for (const v of [0, 2, 4, 6, 7]) { el(s, "line", { x1: L, x2: Wd - R, y1: Y(v), y2: Y(v), class: "tr-grid" }); el(s, "text", { x: L - 6, y: Y(v) + 4, "text-anchor": "end", class: "tr-ax" }, String(v)); }
    days.forEach((d, i) => {
      if (data.events.some((e) => e.date === d.date && e.kind === "exam")) el(s, "rect", { x: X(i) - 3, y: T, width: 6, height: Hd - T - B, class: "tr-examband" });
      if (d.date.endsWith("-01")) el(s, "text", { x: X(i), y: Hd - 8, "text-anchor": "middle", class: "tr-ax" }, MONTHS[+d.date.slice(5, 7) - 1].slice(0, 3));
    });
    for (const h of data.habits) {
      if (hidden.has(h)) continue;
      let path = "";
      days.forEach((d, i) => {
        let c = 0; for (let k = Math.max(0, i - 6); k <= i; k++) if (days[k].habits[h] === "done") c++;
        path += `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(c).toFixed(1)}`;
      });
      el(s, "path", { d: path, fill: "none", stroke: COLORS[h], "stroke-width": 2.2, "stroke-linejoin": "round" });
    }
    p.append(s);
  }

  function weeks() {
    const out = [];
    for (const d of data.days) {
      const wk = addDays(d.date, -dow(d.date));
      if (!out.length || out.at(-1).wk !== wk) out.push({ wk, days: [] });
      out.at(-1).days.push(d);
    }
    return out;
  }

  function weekly() {
    const p = panel("Week by week", "Days per week: filled = done, red = missed, outline = unlogged.", true);
    const wk = weeks(), grid = document.createElement("div"); grid.className = "tr-multi";
    for (const h of data.habits) {
      const cell = document.createElement("div"); cell.innerHTML = `<h4 style="color:${COLORS[h]}">${SHORT[h]}</h4>`;
      const bw = 14, gap = 4, Hd = 84, s = svg(wk.length * (bw + gap) + 4, Hd + 14), Y = (v) => (v / 7) * Hd;
      wk.forEach((w, i) => {
        const x = 2 + i * (bw + gap), cnt = { done: 0, missed: 0, open: 0 };
        for (const d of w.days) { const st = d.habits[h]; if (st === "done") cnt.done++; else if (st === "missed") cnt.missed++; else if (st === "open" || st === "unknown") cnt.open++; }
        let y = Hd;
        const g = el(s, "g", {});
        el(g, "rect", { x, y: 0, width: bw, height: Hd, class: "tr-col" });
        if (cnt.done) { y -= Y(cnt.done); el(g, "rect", { x, y, width: bw, height: Y(cnt.done), fill: COLORS[h], rx: 2 }); }
        if (cnt.missed) { y -= Y(cnt.missed); el(g, "rect", { x, y, width: bw, height: Y(cnt.missed), class: "tr-miss", rx: 2 }); }
        if (cnt.open) { y -= Y(cnt.open); el(g, "rect", { x: x + 0.5, y: y + 0.5, width: bw - 1, height: Y(cnt.open) - 1, class: "tr-open dashed", rx: 2 }); }
        tipOn(g, `<b>Week of ${w.wk.slice(5)}</b><br>done ${cnt.done} · missed ${cnt.missed} · unlogged ${cnt.open}`);
      });
      cell.append(s); grid.append(cell);
    }
    p.append(grid);
  }

  function streakCards() {
    const p = panel("Streaks", "Done days in a row. Today, still open, doesn't break a streak.");
    const g = document.createElement("div"); g.className = "tr-cards";
    for (const h of data.habits) {
      const { cur, best } = streaks(h), last30 = data.days.slice(-30), rate = last30.filter((d) => d.habits[h] === "done").length;
      g.insertAdjacentHTML("beforeend", `<div class="tr-card" style="--c:${COLORS[h]}"><span>${SHORT[h]}</span><b>${cur}</b><small>now · best ${best} · ${rate}/30 days</small></div>`);
    }
    p.append(g);
  }

  function weekdays() {
    const p = panel("Day of the week", "How often each habit got done on each weekday (of the days it was on the list).");
    const s = svg(7 * 46 + 80, data.habits.length * 30 + 26);
    DOW.forEach((d, i) => el(s, "text", { x: 80 + i * 46 + 20, y: 14, "text-anchor": "middle", class: "tr-ax" }, d));
    data.habits.forEach((h, r) => {
      el(s, "text", { x: 72, y: 26 + r * 30 + 17, "text-anchor": "end", fill: COLORS[h], class: "tr-lab" }, SHORT[h]);
      for (let i = 0; i < 7; i++) {
        const ds = data.days.filter((d) => dow(d.date) === i && d.habits[h]), done = ds.filter((d) => d.habits[h] === "done").length;
        const pct = ds.length ? done / ds.length : 0, g = el(s, "g", {});
        el(g, "rect", { x: 80 + i * 46, y: 26 + r * 30, width: 40, height: 24, rx: 4, fill: COLORS[h], "fill-opacity": (0.08 + pct * 0.92).toFixed(2) });
        el(g, "text", { x: 80 + i * 46 + 20, y: 26 + r * 30 + 16, "text-anchor": "middle", class: pct > 0.55 ? "tr-in dark" : "tr-in" }, ds.length ? `${Math.round(pct * 100)}` : "–");
        tipOn(g, `<b>${SHORT[h]} on ${DOW[i]}s</b><br>${done} of ${ds.length}`);
      }
    });
    p.append(s);
  }

  function pairs() {
    const p = panel("Habit pairs", "Read across: on days the left habit got done, how often the top one did too.");
    const hs = data.habits, s = svg(hs.length * 46 + 84, hs.length * 30 + 26);
    hs.forEach((h, i) => el(s, "text", { x: 84 + i * 46 + 20, y: 14, "text-anchor": "middle", fill: COLORS[h], class: "tr-lab" }, SHORT[h].slice(0, 5)));
    hs.forEach((a, r) => {
      el(s, "text", { x: 76, y: 26 + r * 30 + 17, "text-anchor": "end", fill: COLORS[a], class: "tr-lab" }, SHORT[a]);
      const base = data.days.filter((d) => d.habits[a] === "done");
      hs.forEach((b, i) => {
        if (a === b) return;
        const both = base.filter((d) => d.habits[b] === "done").length, pct = base.length ? both / base.length : 0, g = el(s, "g", {});
        el(g, "rect", { x: 84 + i * 46, y: 26 + r * 30, width: 40, height: 24, rx: 4, fill: "#f2a7bd", "fill-opacity": (0.06 + pct * 0.85).toFixed(2) });
        el(g, "text", { x: 84 + i * 46 + 20, y: 26 + r * 30 + 16, "text-anchor": "middle", class: pct > 0.55 ? "tr-in dark" : "tr-in" }, base.length ? `${Math.round(pct * 100)}` : "–");
        tipOn(g, `<b>${SHORT[a]} done</b> (${base.length} days)<br>${SHORT[b]} also done on ${both}`);
      });
    });
    p.append(s);
  }

  function ownGoals() {
    const p = panel("Your own goals", "Last 30 days: how many you set (outline) and how many you finished (filled).");
    const ds = data.days.slice(-30), Hd = 90, bw = 12, s = svg(ds.length * 16 + 30, Hd + 20), max = Math.max(1, ...ds.map((d) => d.own.length));
    ds.forEach((d, i) => {
      const x = 26 + i * 16, set = d.own.length, done = d.own.filter((o) => o.status === "done").length, g = el(s, "g", {});
      el(g, "rect", { x, y: Hd - (set / max) * Hd, width: bw, height: (set / max) * Hd, class: "tr-open", rx: 2 });
      el(g, "rect", { x, y: Hd - (done / max) * Hd, width: bw, height: (done / max) * Hd, fill: "#e4ded2", rx: 2 });
      tipOn(g, `<b>${d.date.slice(5)}</b><br>${done} of ${set} done${d.own.length ? "<br>" + d.own.map((o) => o.text).join("<br>") : ""}`);
    });
    el(s, "text", { x: 20, y: 10, "text-anchor": "end", class: "tr-ax" }, String(max));
    p.append(s);
  }

  function honesty() {
    const p = panel("Honesty meter", "Share of days each habit was actually settled (done, missed or unsure). Low = the graphs above are guessing.");
    const s = svg(400, data.habits.length * 28 + 6);
    data.habits.forEach((h, r) => {
      const ds = data.days.filter((d) => d.habits[h]), rec = ds.filter((d) => recorded(d.habits[h])).length, pct = ds.length ? rec / ds.length : 0;
      el(s, "text", { x: 70, y: r * 28 + 18, "text-anchor": "end", fill: COLORS[h], class: "tr-lab" }, SHORT[h]);
      el(s, "rect", { x: 80, y: r * 28 + 6, width: 260, height: 16, rx: 4, class: "tr-col" });
      el(s, "rect", { x: 80, y: r * 28 + 6, width: 260 * pct, height: 16, rx: 4, fill: COLORS[h] });
      el(s, "text", { x: 348, y: r * 28 + 18, class: "tr-ax" }, `${Math.round(pct * 100)}%  (${rec}/${ds.length})`);
    });
    p.append(s);
  }

  function saidDid() {
    const p = panel("Said / did", "Your dated \"I'll do X\"s, by the week they were due. Kept, partly, broken, still open.");
    const by = new Map();
    for (const l of data.ledger) { const wk = addDays(l.due, -dow(l.due)); if (!by.has(wk)) by.set(wk, { kept: 0, partly: 0, broken: 0, open: 0 }); by.get(wk)[l.status]++; }
    const wk = [...by.keys()].sort(), Hd = 90, bw = 20, s = svg(wk.length * 28 + 30, Hd + 22), max = Math.max(1, ...[...by.values()].map((v) => v.kept + v.partly + v.broken + v.open));
    const cols = { kept: "#6fc2a8", partly: "#d9b46c", broken: "#c86a7a" };
    wk.forEach((w, i) => {
      const v = by.get(w), x = 26 + i * 28, g = el(s, "g", {}); let y = Hd;
      for (const k of ["kept", "partly", "broken"]) if (v[k]) { const h = (v[k] / max) * Hd; y -= h; el(g, "rect", { x, y, width: bw, height: h, fill: cols[k], rx: 2 }); }
      if (v.open) { const h = (v.open / max) * Hd; y -= h; el(g, "rect", { x: x + 0.5, y: y + 0.5, width: bw - 1, height: h - 1, class: "tr-open dashed", rx: 2 }); }
      const settled = v.kept + v.partly + v.broken;
      if (i % 2 === 0) el(s, "text", { x: x + bw / 2, y: Hd + 14, "text-anchor": "middle", class: "tr-ax" }, w.slice(5).replace("-", "/"));
      tipOn(g, `<b>Week of ${w.slice(5)}</b><br>kept ${v.kept} · partly ${v.partly} · broken ${v.broken} · open ${v.open}${settled ? `<br>${Math.round((100 * (v.kept + 0.5 * v.partly)) / settled)}% follow-through` : ""}`);
    });
    p.append(s);
  }

  function ghost() {
    const p = panel("Ghost deck", "Cards passed per day, last 30 days. Right: where the live deck sits.");
    const counts = new Map(); for (const w of data.water) if (w.kind === "ghost") counts.set(w.date, (counts.get(w.date) || 0) + 1);
    const ds = data.days.slice(-30), Hd = 90, s = svg(ds.length * 14 + 200, Hd + 20), max = Math.max(1, ...ds.map((d) => counts.get(d.date) || 0));
    ds.forEach((d, i) => { const c = counts.get(d.date) || 0, g = el(s, "g", {}); el(g, "rect", { x: 22 + i * 14, y: Hd - (c / max) * Hd, width: 10, height: (c / max) * Hd, fill: "#f2a7bd", rx: 2 }); tipOn(g, `<b>${d.date.slice(5)}</b><br>${c} passed`); });
    el(s, "text", { x: 18, y: 10, "text-anchor": "end", class: "tr-ax" }, String(max));
    const bx = ds.length * 14 + 40, boxes = data.deck.boxes, tot = Object.values(boxes).reduce((a, b) => a + b, 0) || 1;
    ["1", "2", "3"].forEach((b, i) => {
      const n = boxes[b] || 0;
      el(s, "text", { x: bx, y: 18 + i * 26, class: "tr-ax" }, `box ${b}`);
      el(s, "rect", { x: bx + 40, y: 8 + i * 26, width: 110 * (n / tot), height: 14, rx: 3, fill: ["#c86a7a", "#d9b46c", "#6fc2a8"][i] });
      el(s, "text", { x: bx + 44 + 110 * (n / tot), y: 19 + i * 26, class: "tr-ax" }, String(n));
    });
    p.append(s);
  }

  function mcq() {
    const p = panel("MCQ accuracy", "Rolling % correct over the last 20 graded MCQs, every one since September.");
    const rows = data.mcq, Wd = 420, Hd = 130, L = 30, s = svg(Wd, Hd + 16);
    if (!rows.length) { p.insertAdjacentHTML("beforeend", "<p class='tr-note'>No MCQs logged yet.</p>"); return; }
    const X = (i) => L + (i / Math.max(1, rows.length - 1)) * (Wd - L - 8), Y = (v) => 6 + (1 - v) * (Hd - 12);
    for (const v of [0, 0.5, 1]) { el(s, "line", { x1: L, x2: Wd - 8, y1: Y(v), y2: Y(v), class: "tr-grid" }); el(s, "text", { x: L - 6, y: Y(v) + 4, "text-anchor": "end", class: "tr-ax" }, `${v * 100}`); }
    let path = "";
    rows.forEach((r, i) => { const w = rows.slice(Math.max(0, i - 19), i + 1), v = w.filter((x) => x.ok).length / w.length; path += `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`; });
    el(s, "path", { d: path, fill: "none", stroke: "#f2a7bd", "stroke-width": 2.2 });
    const all = rows.filter((r) => r.ok).length;
    el(s, "text", { x: Wd - 8, y: Hd + 12, "text-anchor": "end", class: "tr-ax" }, `${all}/${rows.length} all-time · ${Math.round((100 * all) / rows.length)}%`);
    p.append(s);
  }

  function hours() {
    const p = panel("When you get things done", "Every finished thing (goals, cards, training, said/did) by the hour it happened.");
    const h = new Array(24).fill(0); for (const w of data.water) h[w.hour]++;
    const Hd = 90, s = svg(24 * 17 + 20, Hd + 22), max = Math.max(1, ...h);
    h.forEach((c, i) => {
      const g = el(s, "g", {});
      el(g, "rect", { x: 10 + i * 17, y: Hd - (c / max) * Hd, width: 13, height: (c / max) * Hd, rx: 2, fill: i >= 22 || i < 5 ? "#5fa8d3" : i < 12 ? "#d9b46c" : "#e0714f" });
      if (i % 3 === 0) el(s, "text", { x: 16 + i * 17, y: Hd + 14, "text-anchor": "middle", class: "tr-ax" }, String(i).padStart(2, "0"));
      tipOn(g, `<b>${String(i).padStart(2, "0")}:00</b><br>${c} done`);
    });
    p.append(s);
  }

  function render() {
    body.innerHTML = "";
    const [y, m] = month;
    wrap.querySelector(".tr-month").textContent = `${MONTHS[m]} ${y}`;
    monthMap(); consistency(); weekly(); streakCards(); weekdays(); pairs(); ownGoals(); honesty(); saidDid(); ghost(); mcq(); hours();
    if (cv.width) placeHotspots();
    seedPetals();
  }

  // ------------------------------------------------------------------ open / close
  function build() {
    wrap = document.createElement("div");
    wrap.className = "tracker"; wrap.hidden = true;
    wrap.innerHTML = `<div class="tr-scene"><canvas></canvas><div class="tr-hots"></div>
        <div class="tr-title"><b>The plum branch</b><span class="tr-month"></span><small>each blossom is a day</small></div>
        <button type="button" class="tr-close" aria-label="Close the tracker">✕</button></div>
      <div class="tr-body"></div><div class="tr-tip" hidden></div>`;
    document.body.append(wrap);
    cv = wrap.querySelector("canvas"); hot = wrap.querySelector(".tr-hots"); body = wrap.querySelector(".tr-body"); tip = wrap.querySelector(".tr-tip");
    wrap.querySelector(".tr-close").addEventListener("click", close);
    addEventListener("keydown", (e) => { if (e.key === "Escape" && !wrap.hidden) close(); });
    addEventListener("resize", () => { if (!wrap.hidden) size(); });
  }

  async function open() {
    if (!wrap) build();
    try { data = await (await fetch("/tracker-data.json", { cache: "no-store" })).json(); }
    catch { data = null; }
    wrap.hidden = false;
    if (!data) { body.innerHTML = "<p class='tr-note'>The tracker's data isn't there yet: it's written at the end of each Crow turn.</p>"; return; }
    byDate = new Map(data.days.map((d) => [d.date, d]));
    const t = new Date(data.today + "T00:00:00Z"); month = [t.getUTCFullYear(), t.getUTCMonth()];
    size(); render();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  function close() { cancelAnimationFrame(raf); wrap.hidden = true; hideTip(); }

  root.Tracker = { open, close };
})(window);

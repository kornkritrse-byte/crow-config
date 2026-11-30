// Lock-in: press the lamp → the whole room locks for 15 minutes behind a landscape (his ask, 30 Nov).
// No buttons, no way out but the clock. A grass field that runs to the horizon, real clouds on a
// plane overhead with their shadows sliding over the grass beneath them, wind moving through it,
// far hills, one lone tree and one old hoop out in the field. The sun is the loading bar: it sets
// across the 15 minutes, the sky goes gold → dusk → blue hour, and the stars are out when it's done.
// The end time lives in localStorage, so a reload doesn't get him out.
(function (root) {
  "use strict";
  const { PX, C, mix, pack, unpack, bayer } = root.PXL;
  const LEN = 15 * 60 * 1000, KEY = "lockin:end";
  const store = { get: () => { try { return +localStorage.getItem(KEY) || 0; } catch { return 0; } }, set: (v) => { try { v ? localStorage.setItem(KEY, String(v)) : localStorage.removeItem(KEY); } catch { /* private window */ } } };

  // value noise, smooth, tileable enough for a field that never ends
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  function noise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  const fbm = (x, y) => noise(x, y) * 0.55 + noise(x * 2.1 + 17, y * 2.1 + 9) * 0.3 + noise(x * 4.3 + 41, y * 4.3 + 3) * 0.15;
  // the cloud field, in world units on the ground plane: 0 = clear sky, 1 = a cloud's heart
  const CLOUD = 0.6;
  const cloudAt = (wx, wz, drift) => Math.min(1, Math.max(0, (fbm(wx / 7 + drift, wz / 7) - CLOUD) * 7));

  // the light over 15 minutes: keyframes at p = 0 … 1 (sky top, sky at the horizon, sun, grass lit, grass in shade)
  const KEYS = [
    { p: 0.0, top: "#5b8fc4", hor: "#f3d9a4", sun: "#fff3c8", lit: "#8fbf4e", shade: "#4f7a3a", cloud: "#fbf3e2", cdark: "#c9b9a6", hill: "#9fb6c4" },
    { p: 0.45, top: "#4f7fb6", hor: "#f6c27a", sun: "#ffe2a0", lit: "#a3b84a", shade: "#56703a", cloud: "#fde6c4", cdark: "#c59c86", hill: "#a6a9b8" },
    { p: 0.75, top: "#3d5f96", hor: "#f08a52", sun: "#ff9a4a", lit: "#9a8f44", shade: "#4c5a3a", cloud: "#f7b98a", cdark: "#9a6f78", hill: "#8b7f96" },
    { p: 0.9, top: "#25365e", hor: "#c0636a", sun: "#ff7040", lit: "#5e6a3e", shade: "#363f38", cloud: "#c98794", cdark: "#5e4d66", hill: "#5a5470" },
    { p: 1.0, top: "#141c38", hor: "#4a3f66", sun: "#ff6a3a", lit: "#2f3c34", shade: "#222b2c", cloud: "#5a5878", cdark: "#33334c", hill: "#2f3048" },
  ].map((k) => { const o = { p: k.p }; for (const n in k) if (n !== "p") o[n] = C(k[n]); return o; });
  function light(p) {
    let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
    const a = KEYS[i], b = KEYS[i + 1], t = Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p)));
    const o = {}; for (const n in a) if (n !== "p") o[n] = mix(a[n], b[n], t);
    return o;
  }

  let wrap, cv, ctx, bar, left, done, buf, W = 0, H = 0, raf = 0, end = 0, last = 0, hills, stars;
  const FPS = 12;

  function size() {
    H = 180; W = Math.max(240, Math.round(H * innerWidth / innerHeight));
    buf = new PX(W, H); cv.width = W; cv.height = H;
    const rnd = root.PXL.rng(1130);
    // two ridgelines, drawn once per size: far and hazy, then nearer
    hills = [0, 1].map((k) => Array.from({ length: W }, (_, x) => Math.round(fbm(x / (k ? 38 : 70) + k * 50, k * 7) * (k ? 9 : 14) + (k ? 2 : 5))));
    stars = Array.from({ length: Math.round(W * 0.25) }, () => ({ x: Math.floor(rnd() * W), y: Math.floor(rnd() * 80), t: rnd() }));
  }

  function paint(now) {
    const remain = Math.max(0, end - now), p = 1 - remain / LEN, s = now / 1000, L = light(p);
    const HY = 104, CX = W / 2, F = 120;                // horizon row, centre, focal length
    const drift = s / 70;                                // clouds and their shadows drift together
    // the sun: sinks toward the horizon a little right of centre, touches the hills ~14 min, gone at 15
    const sunX = W * 0.6 - (1 - p) * W * 0.08, sunY = HY + 8 - 80 * Math.pow(1 - p, 0.6);
    const sky = buf.d;
    for (let y = 0; y < HY; y++) {
      const g = Math.pow(y / HY, 1.6);
      for (let x = 0; x < W; x++) {
        // sky gradient in dithered bands
        const t = Math.min(1, Math.max(0, Math.round(g * 10 + bayer(x, y) - 0.5) / 10));
        let c = mix(L.top, L.hor, t);
        // the cloud plane: a ray up from the eye hits it at distance z
        const z = 260 / (HY - y + 0.5), wx = (x - CX) * z / F;
        const cover = cloudAt(wx, z, drift) * (1 - Math.min(1, z / 75));   // far clouds thin into the haze
        if (cover > 0) {
          // the belly and the side away from the sun sit darker
          const away = cloudAt(wx - 1.2, z - 1.6, drift) < cover;
          const k = Math.round(Math.min(1, cover * 1.6) * 2 + bayer(x, y) - 0.5) / 2;
          if (k > 0) c = mix(c, away ? mix(L.cloud, L.cdark, 0.6) : L.cloud, k);
        }
        sky[y * W + x] = c;
      }
    }
    if (p > 0.72) for (const st of stars) {
      const a = Math.min(1, (p - 0.72) / 0.22) * (0.6 + 0.4 * Math.sin(s * 1.3 + st.t * 40));
      if (st.y < HY - 18 && a > st.t) { const i = st.y * W + st.x, pc = unpack(sky[i]); if (pc[0] + pc[1] + pc[2] < 420) sky[i] = mix(sky[i], C("#f4f0e0"), a * 0.8); }
    }
    // the sun with a soft halo; it clips behind the hills as it goes down
    buf.glow(sunX, sunY, 34, L.sun, 0.35 * (1 - p * 0.6), 5);
    buf.ellipse(sunX, sunY, 6, 6, L.sun);
    // ridges: far haze, then the nearer line
    for (let k = 0; k < 2; k++) {
      const col = k ? mix(L.hill, L.shade, 0.45) : mix(L.hill, L.hor, 0.35);
      for (let x = 0; x < W; x++) for (let y = HY - hills[k][x]; y < HY; y++) sky[y * W + x] = col;
    }
    // the field: a ray down from the eye meets the ground at distance z
    for (let y = HY; y < H; y++) {
      const z = 900 / (y - HY + 0.6), fade = Math.min(1, z / 140);
      for (let x = 0; x < W; x++) {
        const wx = (x - CX) * z / F;
        // shadow: the same clouds, cast on this patch of grass and pushed toward us by the sun ahead
        const shadow = cloudAt(wx, z + 3 + p * 6, drift) * (1 - fade) * (1 - p * 0.8);
        // wind: long gusts rolling through, plus the grain of the blades up close
        const gust = noise(wx / 26 - s * 0.55, z / 22);
        const blade = hash(Math.floor(wx * 2.5), Math.floor(z * 3));
        let t = 0.55 + (gust - 0.5) * 0.9 + (blade - 0.5) * 0.35 * (1 - fade);
        t = Math.round(t * 4 + bayer(x, y) - 0.5) / 4;
        let c = mix(L.shade, L.lit, Math.min(1, Math.max(0, t)));
        const patch = noise(wx / 18 + 90, z / 18);
        if (patch > 0.62) c = mix(c, mix(L.lit, L.sun, 0.35), Math.round((patch - 0.62) * 6 + bayer(x, y) - 0.5) / 4);
        if (shadow > 0) c = mix(c, mix(L.shade, C("#1d2a2c"), 0.35), Math.round(Math.min(1, shadow * 1.5) * 2 + bayer(x, y) - 0.5) / 2 * 0.7);
        c = mix(c, L.hor, fade * 0.55);                  // the field melts into the haze at the horizon
        sky[y * W + x] = c;
      }
    }
    // tall blades in the foreground, swaying
    for (let x = 0; x < W; x += 2) {
      const h = 4 + Math.floor(hash(x, 7) * 9), sway = Math.sin(s * 1.4 + x * 0.09) * 1.6 + (noise(x / 30 - s * 0.55, 0) - 0.5) * 3;
      const col = mix(L.shade, L.lit, 0.25 + hash(x, 3) * 0.5);
      for (let j = 0; j < h; j++) buf.set(x + sway * (j / h), H - 1 - j, col);
    }
    // the lone tree, far off to the left, and the old hoop out in the field to the right
    const tx = Math.round(W * 0.24), ty = HY + 3, ink = mix(L.shade, C("#101418"), 0.55);
    buf.vline(tx, ty - 7, ty, ink);
    buf.ellipse(tx, ty - 10, 6, 4.2, ink); buf.ellipse(tx - 3, ty - 8, 3.5, 2.6, ink); buf.ellipse(tx + 3, ty - 8.5, 4, 2.8, ink);
    const hx = Math.round(W * 0.72), hy = HY + 14, board = mix(C("#d8d4c8"), L.shade, 0.25 + p * 0.6);
    buf.line(hx + 1, hy + 1, hx + 4 + Math.round(p * 10), hy + 2, mix(L.shade, ink, 0.5));   // its shadow stretches as the sun drops
    buf.vline(hx, hy - 20, hy, ink); buf.vline(hx + 1, hy - 20, hy, ink);
    buf.rect(hx - 6, hy - 26, 13, 9, ink); buf.rect(hx - 5, hy - 25, 11, 7, board);
    buf.rect(hx - 2, hy - 23, 5, 3, ink); buf.rect(hx - 1, hy - 22, 3, 1, board);
    const rim = mix(C("#d0642c"), ink, p * 0.6);
    buf.hline(hx - 2, hx + 3, hy - 18, rim);
    for (let i = 0; i < 3; i++) { buf.set(hx - 1 + i * 2, hy - 17, mix(board, L.shade, 0.3)); buf.set(hx + i * 2 - (i === 2 ? 1 : 0), hy - 16, mix(board, L.shade, 0.45)); }
    // now and then a crow crosses, slow
    const cyc = (s % 140) / 140;
    if (cyc < 0.5) {
      const bx = W * (1.05 - cyc * 2.3), by = 30 + Math.sin(cyc * 9) * 6, up = Math.sin(s * 5) > 0;
      buf.hline(bx - 2, bx + 2, by, ink);
      buf.set(bx - 3, by + (up ? -1 : 1), ink); buf.set(bx + 3, by + (up ? -1 : 1), ink);
    }
    ctx.putImageData(new ImageData(new Uint8ClampedArray(buf.d.buffer.slice(0)), W, H), 0, 0);

    bar.style.transform = `scaleX(${p.toFixed(4)})`;
    if (!wrap.classList.contains("locked")) return remain;
    const m = Math.floor(remain / 60000), sec = Math.floor((remain % 60000) / 1000);
    left.textContent = `${m}:${String(sec).padStart(2, "0")}`;
    return remain;
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 1000 / FPS) return;
    last = now;
    if (paint(Date.now()) <= 0 && wrap.classList.contains("locked")) finish();
  }

  // everything but the lock goes inert: no clicks, no focus, no typing
  function setInert(on) {
    for (const el of document.body.children) if (el !== wrap && el.tagName !== "SCRIPT") el.inert = on;
  }
  const swallow = (e) => { if (wrap.classList.contains("locked")) { e.preventDefault(); e.stopPropagation(); } };

  function build() {
    wrap = document.createElement("div");
    wrap.className = "lockin"; wrap.hidden = true;
    wrap.innerHTML = `<canvas></canvas>
      <div class="lockin-foot"><span class="lockin-word">locking in</span><span class="lockin-left"></span></div>
      <div class="lockin-bar"><i></i></div>
      <button type="button" class="lockin-done" hidden>Locked in. Back to the room</button>`;
    document.body.append(wrap);
    cv = wrap.querySelector("canvas"); ctx = cv.getContext("2d");
    bar = wrap.querySelector(".lockin-bar i"); left = wrap.querySelector(".lockin-left"); done = wrap.querySelector(".lockin-done");
    done.addEventListener("click", release);
    for (const t of ["keydown", "keyup", "keypress", "wheel", "contextmenu"]) addEventListener(t, swallow, { capture: true, passive: false });
    addEventListener("resize", () => { if (!wrap.hidden) size(); });
  }

  function lock(until) {
    if (!wrap) build();
    end = until; store.set(end);
    document.activeElement?.blur?.();
    wrap.hidden = false; wrap.classList.add("locked"); done.hidden = true;
    document.body.classList.add("lockin-on");
    setInert(true); size();
    cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(frame);
  }
  function finish() {
    wrap.classList.remove("locked"); store.set(0);
    left.textContent = ""; wrap.querySelector(".lockin-word").textContent = "";
    done.hidden = false; done.focus();
  }
  function release() {
    cancelAnimationFrame(raf);
    wrap.hidden = true; document.body.classList.remove("lockin-on");
    wrap.querySelector(".lockin-word").textContent = "locking in";
    setInert(false);
  }

  const start = () => { if (!wrap || wrap.hidden) lock(Date.now() + LEN); };
  // a lock that was running when the page went away picks up where it was
  function init() { const e = store.get(); if (e > Date.now()) lock(e); else store.set(0); }

  root.LockIn = { start, init };
})(window);

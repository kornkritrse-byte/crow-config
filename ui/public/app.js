// Crow Room client. Talks to server.mjs over one WebSocket; the server owns the
// Claude Code session, this file only draws it.

const CREW = [
  { key: 'sol',   name: 'Sol',   tag: 'long game',    role: 'The long game: direction, meaning' },
  { key: 'persi', name: 'Persi', tag: 'executor',     role: 'The executor: what are we doing today' },
  { key: 'artis', name: 'Artis', tag: 'taste',        role: 'Taste: music, writing, content' },
  { key: 'vera',  name: 'Vera',  tag: 'mirror',       role: 'The mirror: what you are actually doing' },
  { key: 'vex',   name: 'Vex',   tag: 'devil’s adv.', role: 'Devil’s advocate: beat the plan up' },
];

// Shown when the room is empty, so the common openers are one click away.
const STARTERS = [
  'Read the sitrep',
  'Give me a task',
  'Drill me on BA202, one question at a time',
  'What’s the one thing that matters today?',
];

const $ = id => document.getElementById(id);
const stream = $('stream'), input = $('input'), sendBtn = $('send'), stopBtn = $('stop'), jump = $('jump');

let ws;
let busy = false;
let reply = null;          // { el, md } for the reply block being streamed
let thinkingEl = null;
let stepGroup = null;      // the <div class="steps"> collecting this run of tool steps
const steps = new Map();   // tool_use id → step element
let models = [];
let commands = [];
let pending = [];          // attachments waiting to be sent: { name, type, data, url }
let cawed = false;         // the nest crow caws once when a reply starts

marked.setOptions({ gfm: true, breaks: false });

// Links open in a new tab; clicking one must never navigate the Room away.
DOMPurify.addHook('afterSanitizeAttributes', node => {
  if (node.tagName === 'A') { node.setAttribute('target', '_blank'); node.setAttribute('rel', 'noopener noreferrer'); }
});

// ---------------------------------------------------------------- crew rail

const crewList = $('crew');
for (const c of CREW) {
  const li = document.createElement('li');
  li.dataset.voice = c.key;
  li.style.setProperty('--c', `var(--${c.key})`);
  li.innerHTML = `<button type="button" title="${c.role}">${c.name}<small>${c.tag}</small></button>`;
  li.querySelector('button').onclick = () => callCrew(c.name);
  crewList.append(li);
}

function callCrew(name) {
  const text = input.value.replace(/^(Sol|Persi|Artis|Vera|Vex), /, '');
  input.value = `${name}, ${text}`;
  input.focus();
  autosize();
}

function lightUp(voice) {
  const li = crewList.querySelector(`[data-voice="${voice}"]`);
  if (!li) return;
  li.classList.add('speaking');
  clearTimeout(li._t);
  li._t = setTimeout(() => li.classList.remove('speaking'), 2400);
}

// ---------------------------------------------------------------- rendering helpers

function atBottom() { return stream.scrollHeight - stream.scrollTop - stream.clientHeight < 80; }
// Instant, not the stream's CSS smooth scroll: a glide in flight swallows his wheel.
function toBottom(behavior = 'instant') { follow = true; stream.scrollTo({ top: stream.scrollHeight, behavior }); }
function add(el) {
  if (stream.querySelector('.empty')) { stream.querySelector('.empty').remove(); Room.setEmpty(false); }
  stream.append(el);
  if (!follow) jump.hidden = false;
  return el;
}
function div(cls, text) {
  const el = document.createElement('div');
  el.className = cls;
  if (text != null) el.textContent = text;
  return el;
}
function button(label, cls, onclick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = cls || '';
  b.textContent = label;
  b.onclick = onclick;
  return b;
}

// Following = the view stays pinned to the newest line. Any move UP lets go at once
// (wheel, keys, touch, scrollbar); getting back near the bottom re-pins.
let follow = true, lastTop = 0, touchY = 0;
const letGo = () => { follow = false; };
stream.addEventListener('wheel', e => { if (e.deltaY < 0) letGo(); }, { passive: true });
stream.addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
stream.addEventListener('touchmove', e => { if (e.touches[0].clientY > touchY) letGo(); }, { passive: true });
stream.addEventListener('keydown', e => { if (['ArrowUp', 'PageUp', 'Home'].includes(e.key)) letGo(); });
stream.addEventListener('scroll', () => {
  const top = stream.scrollTop, gap = stream.scrollHeight - top - stream.clientHeight;
  if (top < lastTop - 2 && gap > 2) letGo();        // dragged up (a shrink that clamps at the bottom isn't)
  else if (atBottom()) follow = true;
  lastTop = top;
  if (follow) jump.hidden = true;
  else if (gap > 80) jump.hidden = false;
});
// Anything that grows the stream (text, steps, outputs, the final paint) keeps it pinned.
let pinQueued = false;
new MutationObserver(() => {
  if (pinQueued) return;
  pinQueued = true;
  requestAnimationFrame(() => { pinQueued = false; if (follow) toBottom(); });
}).observe(stream, { childList: true, subtree: true, characterData: true });
jump.onclick = () => { toBottom('smooth'); jump.hidden = true; };

function renderMarkdown(md) {
  return DOMPurify.sanitize(marked.parse(md.replace(/\[\[([^\]]+)\]\]/g, '$1')));
}

// Paragraphs that open with "Name:" become voices. Handles **Vera:** and plain Vera:.
const VOICE_RE = /^(Crow|Sol|Persi|Artis|Vera|Vex)\s*:\s*/;
function markVoices(root, live) {
  for (const block of root.querySelectorAll(':scope > p, :scope > blockquote > p, :scope > ul > li, :scope > ol > li')) {
    const first = block.firstChild;
    let name = null;
    if (first?.nodeType === 1 && first.tagName === 'STRONG' && VOICE_RE.test(first.textContent + ' ')) {
      name = first.textContent.match(VOICE_RE)[1];
      const rest = first.textContent.replace(VOICE_RE, '');
      first.replaceWith(...(rest ? [document.createTextNode(rest)] : []));
      // "**Vera**: text": the colon may have landed outside the <strong>
      const next = block.firstChild;
      if (next?.nodeType === 3) next.textContent = next.textContent.replace(/^\s*:?\s*/, '');
    } else if (first?.nodeType === 3 && VOICE_RE.test(first.textContent)) {
      name = first.textContent.match(VOICE_RE)[1];
      first.textContent = first.textContent.replace(VOICE_RE, '');
    }
    if (!name) continue;
    const key = name.toLowerCase();
    block.classList.add('voice', `voice-${key}`);
    const tag = document.createElement('span');
    tag.className = 'speaker';
    tag.textContent = name;
    block.prepend(tag);
    if (live) lightUp(key);
  }
}

function paintReply(live) {
  if (!reply) return;
  reply.el.innerHTML = renderMarkdown(reply.md);
  markVoices(reply.el, live);
  cardAnchor = reply.anchor || '';
  mountMcq(reply.el, live && busy);
  mountEntries(reply.el, live && busy);
  mountMatches(reply.el, live && busy);
  reply.el.classList.toggle('cursor', live && busy);
}

// ---------------------------------------------------------------- MCQ cards

// Crow writes a ```mcq fence holding {"q", "options", "multi"?}; it becomes a card
// he ticks, adds a note to, and locks in. The pick goes back as an ordinary message,
// so Crow grades it in the conversation. Locked picks are kept per question in
// localStorage so a reload shows them locked (Korn's ask, 29 Sep).
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
// Saved state is per card, not per question: the same question asked again (a recall
// re-run) must come up blank, not pre-filled with the last answer (his bug, 30 Nov).
// So every key carries the id of the message the card answered.
let lastUserId = '', cardAnchor = '';
const anchored = k => cardAnchor ? `${k}@${cardAnchor}` : k;
function mcqKey(data) {
  let h = 0;
  for (const ch of data.q + '|' + data.options.join('|')) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return anchored('mcq:' + (h >>> 0).toString(36));
}
function mcqSaved(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }
function mcqSave(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }
const inlineMd = s => DOMPurify.sanitize(marked.parseInline(String(s)));

function mountMcq(root, streaming) {
  for (const code of root.querySelectorAll('pre > code.language-mcq')) {
    const pre = code.parentElement;
    let data = null;
    try { data = JSON.parse(code.textContent); } catch {}
    if (data && (typeof data.q !== 'string' || !Array.isArray(data.options) || data.options.length < 2)) data = null;
    if (!data) {
      // Half-streamed JSON: a placeholder. Broken JSON in a finished reply stays as code.
      if (streaming) pre.replaceWith(div('mcq pending', 'question coming…'));
      continue;
    }
    if (!streaming) { window.FgBoard?.reveal(); }
    pre.replaceWith(streaming ? div('mcq pending', 'question coming…') : mcqCard(data));
  }
}

function mcqCard(data) {
  const key = mcqKey(data), saved = mcqSaved(key);
  const el = div('mcq');
  const q = div('q'); q.innerHTML = renderMarkdown(data.q); el.append(q);
  if (data.multi) el.append(div('hint', 'Tick every one that applies'));
  const opts = document.createElement('div');
  opts.className = 'opts';
  const picked = new Set(saved?.picks || []);
  const rows = data.options.map((text, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt';
    b.innerHTML = `<span class="box"></span><span class="letter">${LETTERS[i]}</span><span class="text">${inlineMd(text)}</span>`;
    b.onclick = () => {
      if (el.classList.contains('locked')) return;
      if (!data.multi) picked.clear();
      picked.has(i) ? picked.delete(i) : picked.add(i);
      paint();
    };
    opts.append(b);
    return b;
  });
  el.append(opts);
  const note = document.createElement('textarea');
  note.className = 'note';
  note.rows = 2;
  note.placeholder = 'Why this one? (optional, but it’s where the learning is)';
  note.value = saved?.note || '';
  const submit = button('Lock it in', 'submit', () => {
    if (!picked.size || ws?.readyState !== 1) return;
    const picks = [...picked].sort((a, b) => a - b);
    const lines = picks.map(i => `${LETTERS[i]}) ${data.options[i]}`);
    let text = `[MCQ] ${data.q.replace(/\s+/g, ' ').slice(0, 90)}${data.q.length > 90 ? '…' : ''}\nMy pick: ${lines.join(' · ')}`;
    if (note.value.trim()) text += `\nMy reasoning: ${note.value.trim()}`;
    if (!sendMessage(text, [])) return;
    mcqSave(key, { picks, note: note.value.trim() });
    lock();
  });
  const foot = div('foot');
  foot.append(note, submit);
  el.append(foot);

  function paint() {
    rows.forEach((b, i) => b.classList.toggle('on', picked.has(i)));
    submit.disabled = !picked.size;
  }
  function lock() {
    el.classList.add('locked');
    note.readOnly = true;
    submit.textContent = 'Locked in';
    submit.disabled = true;
    rows.forEach(b => { b.disabled = true; });
    if (!note.value.trim()) note.hidden = true;
  }
  paint();
  if (saved) lock();
  return el;
}

// ---------------------------------------------------------------- matching cards

// Crow writes a ```match fence holding {"q", "terms", "defs"}; terms sit on the left,
// definitions on the right, and he drags from one to the other (or taps one, then the
// other) to join them with a line, like the matching section on the paper (Korn's ask,
// 26 Nov). One definition per term and one term per definition: joining a taken
// definition moves it. Tapping a joined node undoes its line. Goes back as "[MATCH]".
const lowerLetter = i => String.fromCharCode(97 + i);
function matchKey(data) {
  let h = 0;
  for (const ch of 'match|' + data.q + '|' + data.terms.join('|') + '|' + data.defs.join('|')) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return anchored('mcq:' + (h >>> 0).toString(36));
}

function mountMatches(root, streaming) {
  for (const code of root.querySelectorAll('pre > code.language-match')) {
    const pre = code.parentElement;
    let data = null;
    try { data = JSON.parse(code.textContent); } catch {}
    if (data && (typeof data.q !== 'string' || !Array.isArray(data.terms) || !Array.isArray(data.defs)
      || !data.terms.length || data.defs.length < 2 || data.defs.length > 26)) data = null;
    if (!data) {
      if (streaming) pre.replaceWith(div('mcq pending', 'matching set coming…'));
      continue;
    }
    if (!streaming) { window.FgBoard?.reveal(); }
    pre.replaceWith(streaming ? div('mcq pending', 'matching set coming…') : matchCard(data));
  }
}

function matchCard(data) {
  const key = matchKey(data), saved = mcqSaved(key);
  const el = div('mcq match');
  const q = div('q'); q.innerHTML = renderMarkdown(data.q); el.append(q);
  el.append(div('hint', 'Drag a term onto its definition, or tap one then the other. Tap a joined one to undo.'));
  const board = div('mboard');
  const left = div('mcol terms'), right = div('mcol defs');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('mlines');
  board.append(left, right, svg);
  el.append(board);

  const pairs = new Map(saved?.pairs || []);   // term index → def index
  let sel = null;                                // { side: 't' | 'd', i }
  let drag = null;                               // { side, i, x, y, moved }

  const node = (side, i, text) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `mnode ${side}`;
    b.dataset.side = side; b.dataset.i = i;
    b.innerHTML = side === 't'
      ? `<span class="letter">${i + 1}</span><span class="text">${inlineMd(text)}</span><span class="tag"></span>`
      : `<span class="tag"></span><span class="letter">${lowerLetter(i)}</span><span class="text">${inlineMd(text)}</span>`;
    b.addEventListener('pointerdown', down);
    return b;
  };
  const terms = data.terms.map((t, i) => node('t', i, t));
  const defs = data.defs.map((d, i) => node('d', i, d));
  left.append(...terms); right.append(...defs);

  function join(t, d) {
    for (const [k, v] of pairs) if (v === d) pairs.delete(k);
    pairs.set(t, d);
  }
  function unjoin(side, i) {
    if (side === 't') return pairs.delete(i);
    for (const [k, v] of pairs) if (v === i) { pairs.delete(k); return true; }
    return false;
  }
  function tap(side, i) {
    if (sel && sel.side !== side) {
      side === 't' ? join(i, sel.i) : join(sel.i, i);
      sel = null;
    } else if (sel && sel.side === side && sel.i === i) {
      sel = null;
    } else if (!sel && unjoin(side, i)) {
      sel = null;
    } else {
      sel = { side, i };
    }
    paint();
  }

  function down(e) {
    if (el.classList.contains('locked') || e.button > 0) return;
    e.preventDefault();
    const n = e.currentTarget;
    drag = { side: n.dataset.side, i: +n.dataset.i, x: e.clientX, y: e.clientY, moved: false };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up, { once: true });
  }
  function move(e) {
    if (!drag) return;
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5) drag.moved = true;
    drag.cx = e.clientX; drag.cy = e.clientY;
    if (drag.moved) draw();
  }
  function up(e) {
    window.removeEventListener('pointermove', move);
    const d = drag; drag = null;
    if (!d) return;
    if (!d.moved) { tap(d.side, d.i); return; }
    const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('.mnode');
    if (target && board.contains(target) && target.dataset.side !== d.side) {
      const j = +target.dataset.i;
      d.side === 't' ? join(d.i, j) : join(j, d.i);
      sel = null;
    }
    paint();
  }

  // Line ends: the right edge of a term, the left edge of a definition, in board coordinates.
  function anchor(n, side) {
    const r = n.getBoundingClientRect(), b = board.getBoundingClientRect();
    return { x: (side === 't' ? r.right : r.left) - b.left, y: r.top + r.height / 2 - b.top };
  }
  function curve(a, z) {
    const dx = Math.max(24, Math.abs(z.x - a.x) / 2);
    return `M${a.x},${a.y} C${a.x + dx},${a.y} ${z.x - dx},${z.y} ${z.x},${z.y}`;
  }
  function draw() {
    const b = board.getBoundingClientRect();
    svg.setAttribute('width', b.width); svg.setAttribute('height', b.height);
    let html = '';
    for (const [t, d] of pairs) html += `<path class="link" d="${curve(anchor(terms[t], 't'), anchor(defs[d], 'd'))}"/>`;
    if (drag?.moved) {
      const from = anchor((drag.side === 't' ? terms : defs)[drag.i], drag.side);
      const to = { x: drag.cx - b.left, y: drag.cy - b.top };
      html += `<path class="link live" d="${drag.side === 't' ? curve(from, to) : curve(to, from)}"/>`;
    }
    svg.innerHTML = html;
  }

  function paint() {
    const owner = new Map([...pairs].map(([t, d]) => [d, t]));
    terms.forEach((n, i) => {
      n.classList.toggle('on', pairs.has(i));
      n.classList.toggle('sel', sel?.side === 't' && sel.i === i);
      n.querySelector('.tag').textContent = pairs.has(i) ? lowerLetter(pairs.get(i)) : '';
    });
    defs.forEach((n, i) => {
      n.classList.toggle('on', owner.has(i));
      n.classList.toggle('sel', sel?.side === 'd' && sel.i === i);
      n.querySelector('.tag').textContent = owner.has(i) ? owner.get(i) + 1 : '';
    });
    submit.textContent = el.classList.contains('locked') ? 'Locked in' : `Lock it in (${pairs.size}/${terms.length})`;
    submit.disabled = el.classList.contains('locked') || !pairs.size;
    draw();
  }

  const note = document.createElement('textarea');
  note.className = 'note'; note.rows = 2;
  note.placeholder = 'Any you guessed? (optional)';
  note.value = saved?.note || '';
  const submit = button('Lock it in', 'submit', () => {
    if (!pairs.size || ws?.readyState !== 1) return;
    let text = `[MATCH] ${data.q.replace(/\s+/g, ' ').slice(0, 90)}${data.q.length > 90 ? '…' : ''}`;
    data.terms.forEach((t, i) => {
      text += `\n${i + 1}. ${t} → ${pairs.has(i) ? `${lowerLetter(pairs.get(i))}) ${data.defs[pairs.get(i)]}` : '(left blank)'}`;
    });
    if (note.value.trim()) text += `\nMy reasoning: ${note.value.trim()}`;
    if (!sendMessage(text, [])) return;
    mcqSave(key, { pairs: [...pairs], note: note.value.trim() });
    lock();
  });
  const foot = div('foot');
  foot.append(note, submit);
  el.append(foot);

  function lock() {
    el.classList.add('locked');
    note.readOnly = true;
    if (!note.value.trim()) note.hidden = true;
    sel = null;
    paint();
  }
  new ResizeObserver(draw).observe(board);
  if (saved) lock(); else paint();
  return el;
}

// ---------------------------------------------------------------- journal-entry cards

// Crow writes a ```entry fence holding {"q", "entries"?}; it becomes a blank entry form
// laid out the way it's written on paper: debits first, credits indented under them
// (Korn's ask, 24 Nov). Amounts take 4.6m / 600k / 1,500,000. It goes back as an
// ordinary "[ENTRY]" message; locked entries are kept in localStorage like MCQ picks.
function jeKey(data) {
  let h = 0;
  for (const ch of 'je|' + data.q) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return anchored('je:' + (h >>> 0).toString(36));
}
function jeAmount(s) {
  const m = String(s).replace(/[,\s฿]/g, '').toLowerCase().match(/^(\d*\.?\d+)(k|m|mil|million)?$/);
  if (!m) return null;
  return Math.round(parseFloat(m[1]) * ({ k: 1e3, m: 1e6, mil: 1e6, million: 1e6 }[m[2]] || 1));
}
const jeFmt = n => n.toLocaleString('en-US');

function mountEntries(root, streaming) {
  for (const code of root.querySelectorAll('pre > code.language-entry')) {
    const pre = code.parentElement;
    let data = null;
    try { data = JSON.parse(code.textContent); } catch {}
    if (data && typeof data.q !== 'string') data = null;
    if (!data) {
      if (streaming) pre.replaceWith(div('mcq pending', 'entry form coming…'));
      continue;
    }
    pre.replaceWith(streaming ? div('mcq pending', 'entry form coming…') : entryCard(data));
  }
}

function entryCard(data) {
  const key = jeKey(data), saved = mcqSaved(key);
  const el = div('mcq je');
  const q = div('q'); q.innerHTML = renderMarkdown(data.q); el.append(q);
  const books = div('books');
  el.append(books);
  const entries = [];

  function row(side, acct = '', amt = '') {
    const r = div(`je-row ${side}`);
    const a = document.createElement('input');
    a.className = 'acct'; a.placeholder = side === 'dr' ? 'account debited' : 'account credited'; a.value = acct;
    const n = document.createElement('input');
    n.className = 'amt'; n.placeholder = 'amount'; n.inputMode = 'decimal'; n.value = amt;
    n.onblur = () => { const v = jeAmount(n.value); if (v != null) n.value = jeFmt(v); totals(); };
    n.oninput = totals;
    const x = button('×', 'del', () => { r.remove(); totals(); });
    x.title = 'remove this line';
    r.append(div('side', side === 'dr' ? 'Dr' : 'Cr'), a, n, x);
    return r;
  }
  function addEntry(s = null) {
    const box = div('je-entry');
    const label = document.createElement('input');
    label.className = 'label'; label.placeholder = 'date / note (optional)'; label.value = s?.label || '';
    const dr = div('lines'), cr = div('lines');
    (s?.dr?.length ? s.dr : [{}, {}]).forEach(l => dr.append(row('dr', l.acct, l.amt)));
    (s?.cr?.length ? s.cr : [{}, {}]).forEach(l => cr.append(row('cr', l.acct, l.amt)));
    const tools = div('tools');
    tools.append(button('+ Dr line', 'add', () => { dr.append(row('dr')); dr.lastChild.querySelector('.acct').focus(); }),
                 button('+ Cr line', 'add', () => { cr.append(row('cr')); cr.lastChild.querySelector('.acct').focus(); }));
    const sum = div('sum');
    box.append(label, dr, cr, tools, sum);
    books.append(box);
    entries.push({ label, dr, cr, sum });
  }
  const read = lines => [...lines.children].map(r => ({ acct: r.querySelector('.acct').value.trim(), amt: r.querySelector('.amt').value.trim() }))
    .filter(l => l.acct || l.amt);
  function totals() {
    for (const e of entries) {
      const t = lines => read(lines).reduce((s, l) => s + (jeAmount(l.amt) || 0), 0);
      const d = t(e.dr), c = t(e.cr);
      e.sum.textContent = d || c ? `Dr ${jeFmt(d)} · Cr ${jeFmt(c)}${d === c ? ' · balances' : ` · off by ${jeFmt(Math.abs(d - c))}`}` : '';
      e.sum.classList.toggle('off', d !== c);
    }
  }

  (saved?.entries?.length ? saved.entries : Array.from({ length: Math.max(1, Math.min(6, data.entries | 0)) }, () => null)).forEach(addEntry);
  const more = button('+ another entry', 'add', () => { addEntry(); totals(); });
  const note = document.createElement('textarea');
  note.className = 'note'; note.rows = 2;
  note.placeholder = 'Why these accounts? (optional)';
  note.value = saved?.note || '';
  const submit = button('Post it', 'submit', () => {
    const state = entries.map(e => ({ label: e.label.value.trim(), dr: read(e.dr), cr: read(e.cr) })).filter(e => e.dr.length || e.cr.length);
    if (!state.length || ws?.readyState !== 1) return;
    const amt = s => { const v = jeAmount(s); return v != null ? jeFmt(v) : s; };
    let text = `[ENTRY] ${data.q.replace(/\s+/g, ' ').slice(0, 90)}${data.q.length > 90 ? '…' : ''}`;
    for (const e of state) {
      if (e.label) text += `\n${e.label}`;
      for (const l of e.dr) text += `\nDr ${l.acct} ${amt(l.amt)}`;
      for (const l of e.cr) text += `\n      Cr ${l.acct} ${amt(l.amt)}`;
    }
    if (note.value.trim()) text += `\nMy reasoning: ${note.value.trim()}`;
    if (!sendMessage(text, [])) return;
    mcqSave(key, { entries: state, note: note.value.trim() });
    lock();
  });
  const foot = div('foot');
  foot.append(note, submit);
  el.append(more, foot);

  function lock() {
    el.classList.add('locked');
    el.querySelectorAll('input, textarea').forEach(i => { i.readOnly = true; });
    el.querySelectorAll('button').forEach(b => { b.disabled = true; });
    submit.textContent = 'Posted';
    if (!note.value.trim()) note.hidden = true;
  }
  // Enter jumps to the next box instead of doing nothing
  el.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
    e.preventDefault();
    const all = [...el.querySelectorAll('input')];
    all[all.indexOf(e.target) + 1]?.focus();
  });
  totals();
  if (saved) lock();
  return el;
}

let paintQueued = false;
function schedulePaint() {
  if (paintQueued) return;
  paintQueued = true;
  requestAnimationFrame(() => { paintQueued = false; paintReply(true); });
}

function endReply() {
  if (!reply) return;
  paintReply(false);          // a pending animation-frame paint may not have run yet
  reply = null;
}

function clearThinking() { thinkingEl?.remove(); thinkingEl = null; }
function showThinking() {
  if (!thinkingEl && !reply) thinkingEl = add(div('thinking', 'thinking…'));
}

// ---------------------------------------------------------------- tool steps

// A run of tool steps is one group. While Crow works every step shows; once the
// turn moves on, a run of more than three folds into one line you can open.
function endSteps() {
  if (!stepGroup) return;
  const n = stepGroup.querySelectorAll(':scope > .list > .step').length;
  if (n > 3) {
    stepGroup.classList.add('folded');
    stepGroup.querySelector('.fold').textContent = `${n} steps`;
  }
  stepGroup = null;
}

const VERBS = {
  Read: 'reading', Write: 'writing', Edit: 'editing', MultiEdit: 'editing', NotebookEdit: 'editing',
  Bash: 'running', Grep: 'searching', Glob: 'looking for', WebFetch: 'fetching',
  WebSearch: 'searching the web for', Skill: 'loading skill', Agent: 'briefing', Task: 'briefing',
  ToolSearch: 'loading tools', TodoWrite: 'updating the plan', TaskCreate: 'adding task',
  TaskUpdate: 'updating task', ExitPlanMode: 'presenting the plan',
};
function verbFor(name) {
  if (VERBS[name]) return VERBS[name];
  const mcp = name.match(/^mcp__(.+?)__(.+)$/);
  if (mcp) return `${mcp[2].replace(/_/g, ' ')} (${mcp[1].replace(/^claude_ai_/, '').replace(/_/g, ' ')})`;
  return name;
}
function shortPath(s) { return String(s).replace(/\/Users\/[^/\s]+/g, '~'); }

// Before/after for an edit: removed lines, then added lines.
function renderDiff(diff) {
  const box = div('diff');
  const lines = (text, cls, sign) => {
    for (const line of text.split('\n')) box.append(Object.assign(div(`ln ${cls}`), { textContent: `${sign} ${line}` }));
  };
  if (diff.old != null) lines(diff.old, 'del', '−');
  lines(diff.new, 'ins', '+');
  return box;
}

function makeStep(ev) {
  const el = document.createElement('details');
  el.className = 'step running';
  el.innerHTML = `<summary><span class="verb"></span><span class="what"></span></summary><div class="body"></div>`;
  el.querySelector('.verb').textContent = verbFor(ev.name);
  el.querySelector('.what').textContent = shortPath(ev.input || '');
  el.querySelector('summary').title = ev.input || '';
  if (ev.diff) {
    el.classList.add('has-diff');
    el.querySelector('.body').append(renderDiff(ev.diff));
  }
  if (ev.name === 'Agent' || ev.name === 'Task') el.querySelector('.body').append(div('sub'));
  steps.set(ev.id, el);
  return el;
}

function addStep(ev) {
  const el = makeStep(ev);
  // A subagent's own tool calls go inside the step that launched it.
  const parent = ev.parent && steps.get(ev.parent);
  if (parent) {
    (parent.querySelector(':scope > .body > .sub') || parent.querySelector(':scope > .body')).append(el);
    return;
  }
  if (!stepGroup) {
    stepGroup = div('steps');
    const group = stepGroup;
    stepGroup.append(button('', 'fold', () => group.classList.toggle('open')), div('list'));
    add(stepGroup);
  }
  stepGroup.querySelector('.list').append(el);
}

function finishStep(ev) {
  const el = steps.get(ev.id);
  if (!el) return;
  el.classList.remove('running');
  if (ev.error) el.classList.add('failed');
  const body = el.querySelector(':scope > .body');
  if (ev.output && ev.output.trim()) {
    const out = document.createElement('pre');
    out.className = 'output';
    out.textContent = shortPath(ev.output);
    // An edit's diff says it all unless it failed; a subagent's report goes after its steps.
    if (el.classList.contains('has-diff')) { if (ev.error) body.append(out); }
    else if (body.querySelector(':scope > .sub')) body.append(out);
    else body.prepend(out);
  }
  if (!body.children.length) el.classList.add('empty-body');
}

// ---------------------------------------------------------------- events

function handle(ev, live = true) {
  switch (ev.type) {
    case 'session':
      if (ev.state === 'new' && live) { stream.innerHTML = ''; Room.newSession(); showEmpty(); }
      break;
    case 'user':
      endReply(); endSteps(); clearThinking();
      lastUserId = ev.uuid || String(ev.ts || '');
      add(userMessage(ev));
      if (live) { toBottom(); exitHome(); Nest.react(ev.text); cawed = false; Voice.heard(ev.text); }
      break;
    case 'busy':
      setBusy(ev.busy, live);
      break;
    case 'thinking':
      if (live) showThinking();
      break;
    case 'text_start':
      if (live && !cawed) { Nest.play('caw'); cawed = true; }
      clearThinking(); endSteps();
      if (!reply) reply = { el: add(div('reply')), md: '', anchor: lastUserId };
      else reply.md += '\n\n';
      if (live) Voice.feed('\n\n');
      break;
    case 'text':
      clearThinking(); endSteps();
      if (!reply) reply = { el: add(div('reply')), md: '', anchor: lastUserId };
      reply.md += ev.text;
      if (live) { schedulePaint(); Voice.feed(ev.text); }
      break;
    case 'tool':
      endReply(); clearThinking();
      addStep(ev);
      break;
    case 'tool_done':
      finishStep(ev);
      if (live && busy && !stream.querySelector('.step.running')) showThinking();
      break;
    case 'command_output': {
      endReply(); endSteps(); clearThinking();
      const pre = document.createElement('pre');
      pre.className = 'command-output';
      pre.textContent = ev.text;
      add(pre);
      break;
    }
    case 'permission':
      endReply(); endSteps(); clearThinking();
      add(permissionCard(ev, live));
      if (live) Room.setMode('waiting');
      break;
    case 'permission_done': {
      const el = stream.querySelector(`.permission[data-id="${ev.id}"]`);
      if (el && !el.classList.contains('done')) {
        el.classList.add('done');
        el.querySelector('.ask').textContent += ev.allow ? (ev.always ? ': always allowed' : ': allowed') : ': declined';
      }
      Room.setMode(busy ? 'thinking' : 'idle');
      break;
    }
    case 'rewind_preview':
    case 'rewound':
      if (ev.type === 'rewound') stream.querySelector(`.rewind-card[data-uuid="${ev.uuid}"]:not(.done)`)?.remove();
      add(rewindCard(ev));
      break;
    case 'result':
      if (live) Voice.end();
      endReply(); endSteps(); clearThinking();
      for (const el of stream.querySelectorAll('.step.running')) el.classList.remove('running');
      if (ev.interrupted) add(div('meta', 'Stopped.'));
      else if (!ev.ok) add(div('error', `The turn ended early (${ev.error || 'error'}).`));
      break;
    case 'error':
      endReply(); endSteps(); clearThinking();
      add(div('error', ev.text));
      if (live) Nest.play('startle');
      break;
    case 'board': paintBoard(ev.board); break;
    case 'model': paintModel(ev); break;
    case 'mode': paintMode(ev.value); break;
    case 'todos': paintTodos(ev.todos); break;
    case 'commands': commands = ev.commands || []; break;
    case 'files': showFileMatches(ev); break;
    case 'voice': Voice.status(ev); break;
  }
}

function userMessage(ev) {
  const el = div('you');
  if (ev.ts) el.append(div('ts', clockTime(ev.ts)));
  if (ev.files?.length) {
    const row = div('files');
    for (const f of ev.files) {
      if (f.preview) row.append(Object.assign(document.createElement('img'), { src: f.preview, alt: f.name, title: f.name }));
      else row.append(div(`file-chip ${f.kind}`, f.name));
    }
    el.append(row);
  }
  const spoken = ev.text?.startsWith('[voice] ');
  if (spoken) el.querySelector('.ts')?.append(' · said');
  if (ev.text) el.append(document.createTextNode(spoken ? ev.text.slice(8) : ev.text));
  if (ev.uuid) {
    el.dataset.uuid = ev.uuid;
    el.append(button('Rewind files to here', 'rewind', () => ws.send(JSON.stringify({ type: 'rewind', uuid: ev.uuid }))));
  }
  return el;
}

function permissionCard(ev, live) {
  const el = div('permission');
  el.dataset.id = ev.id;
  if (ev.plan) {
    el.classList.add('plan');
    el.append(div('ask', 'Crow’s plan. Build it?'));
    const plan = div('plan-body');
    plan.innerHTML = renderMarkdown(ev.plan);
    el.append(plan);
  } else {
    el.append(div('ask', `Crow wants to use ${ev.tool}`), div('what', shortPath(ev.input || '')));
  }
  const actions = div('actions');
  const say = (allow, always) => ws.send(JSON.stringify({ type: 'permission', id: ev.id, allow, always }));
  actions.append(button(ev.plan ? 'Build it' : 'Allow', 'allow', () => say(true, false)));
  if (ev.canAlways && !ev.plan) actions.append(button('Always allow this', '', () => say(true, true)));
  actions.append(button(ev.plan ? 'Keep planning' : 'Deny', '', () => say(false, false)));
  el.append(actions);
  if (live) setTimeout(() => actions.querySelector('.allow')?.focus(), 0);
  return el;
}

function rewindCard(ev) {
  const el = div('permission rewind-card');
  el.dataset.uuid = ev.uuid;
  if (!ev.canRewind) {
    el.append(div('ask', ev.error ? `Can’t rewind: ${ev.error}` : 'Nothing to rewind: no files changed after that message.'));
    return el;
  }
  const files = ev.files.length ? ev.files.join('\n') : '(no files)';
  if (ev.type === 'rewound') {
    el.classList.add('done');
    el.append(div('ask', `Rewound ${ev.files.length} file${ev.files.length === 1 ? '' : 's'}.`), div('what', files));
    return el;
  }
  el.append(
    div('ask', `Rewind ${ev.files.length} file${ev.files.length === 1 ? '' : 's'} to how they were at that message? (+${ev.insertions} / −${ev.deletions} lines undone)`),
    div('what', files),
  );
  const actions = div('actions');
  actions.append(
    button('Rewind', 'allow', () => { ws.send(JSON.stringify({ type: 'rewind', uuid: ev.uuid, confirm: true })); el.remove(); }),
    button('Cancel', '', () => el.remove()),
  );
  el.append(actions);
  el.append(div('note', 'Only files change. The conversation stays as it is.'));
  return el;
}

function setBusy(b, live = true) {
  busy = b;
  sendBtn.hidden = b;
  stopBtn.hidden = !b;
  Room.setMode(b ? (stream.querySelector('.permission:not(.done)') ? 'waiting' : 'thinking') : 'idle');
  if (!b) { if (reply && live) paintReply(false); clearThinking(); }
  else if (live) showThinking();
}

// An empty room shows the room itself: Korn's desk at night, drawn in pixels.
function roomScene(before) {
  return Room.emptyScene({
    starters: STARTERS,
    onStarter: s => { before?.(); sendMessage(s, []); },
    onLamp: () => LockIn.start(),
    onFlower: () => Tracker.open(),   // the habit tracker (30 Nov); the Done buttons stay in the side panel
    onMonitor: () => $('new-session').click(),
    onCrew: name => { before?.(); callCrew(name); },
  });
}
function showEmpty() {
  if (stream.children.length) { Room.setEmpty(false); return; }
  stream.append(roomScene());
  Room.setEmpty(true);
}

// Home: the room over the top of the conversation, which stays where it is.
let homeEl = null;
function goHome() {
  if (homeEl) return exitHome();
  if (stream.querySelector(':scope > .empty')) return;          // already looking at the room
  homeEl = div('home-view');
  homeEl.style.height = stream.clientHeight + 'px';
  document.querySelector('.talk').append(homeEl);
  homeEl.append(roomScene(exitHome));
  Room.setEmpty(true);
  $('home').setAttribute('aria-pressed', 'true');
  $('home').title = 'Back to the conversation';
}
function exitHome() {
  if (!homeEl) return;
  homeEl.remove();
  homeEl = null;
  Room.setEmpty(!!stream.querySelector(':scope > .empty'));
  $('home').setAttribute('aria-pressed', 'false');
  $('home').title = 'Home: back to the room (the conversation stays)';
}
$('home').onclick = goHome;

// ---------------------------------------------------------------- task list

function paintTodos(list = []) {
  const box = $('todos');
  const open = list.filter(t => t.status !== 'completed');
  if (!list.length || !open.length) { box.hidden = true; box.innerHTML = ''; return; }
  box.hidden = false;
  box.innerHTML = '';
  const done = list.length - open.length;
  box.append(div('todos-head', `Crow’s list: ${done} of ${list.length} done`));
  const ul = document.createElement('ul');
  for (const t of list) {
    const li = document.createElement('li');
    li.className = t.status;
    li.textContent = t.text;
    ul.append(li);
  }
  box.append(ul);
}

// ---------------------------------------------------------------- board

const bkk = { timeZone: 'Asia/Bangkok' };
function clockTime(ts) { return new Date(ts).toLocaleTimeString('en-GB', { ...bkk, hour: '2-digit', minute: '2-digit' }); }
function shortDay(date) {
  return new Date(date + 'T00:00:00+07:00').toLocaleDateString('en-GB', { ...bkk, weekday: 'short', day: 'numeric', month: 'short' });
}
function tick() {
  const now = new Date();
  $('time').textContent = clockTime(now);
  $('date').textContent = now.toLocaleDateString('en-GB', { ...bkk, weekday: 'long', day: 'numeric', month: 'long' });
}
tick();
setInterval(tick, 15000);

// "MIDTERM 5: AC311 Intermediate Accounting 09:00–12:00 (flood-postponed…)" →
// title "Midterm: AC311 Intermediate Accounting", time "09:00–12:00"
function splitEvent(t) {
  const time = t.match(/\b\d{2}:\d{2}\s*[–-]\s*\d{2}:\d{2}\b/)?.[0] || '';
  const title = t.replace(time, '')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s+([.,])/g, '$1')
    .replace(/^MIDTERM \d+:\s*/i, 'Midterm: ')
    .replace(/\s{2,}/g, ' ')
    .split(/\s+[—·→]\s+|[.;,]\s+/)[0]  // heading only; the details stay in the tooltip
    .trim();
  return { title, time: time.replace(/\s/g, '') };
}

function paintBoard(board) {
  if (!board) return;
  const events = $('events');
  events.innerHTML = '';
  for (const e of board.events) {
    const li = document.createElement('li');
    if (e.days <= 3) li.classList.add('near');
    if (e.samneang) li.classList.add('samneang');
    const { title, time } = splitEvent(e.title);
    const days = e.days === 0 ? 'today' : e.days === 1 ? '1<small>day</small>' : `${e.days}<small>days</small>`;
    li.innerHTML = `<span class="title"></span><span class="days">${days}</span><span class="when"></span>`;
    li.querySelector('.title').textContent = title;
    li.title = e.title;
    li.querySelector('.when').textContent = time ? `${shortDay(e.date)}, ${time}` : shortDay(e.date);
    events.append(li);
  }

  const status = $('status');
  status.innerHTML = board.status ? renderMarkdown(board.status) : '<p>Nothing logged.</p>';
  requestAnimationFrame(() => {
    const clamped = status.classList.contains('clamped');
    status.classList.add('clamped');
    const overflows = status.scrollHeight > status.clientHeight + 4;
    if (!clamped) status.classList.remove('clamped');
    $('status-more').hidden = !overflows;
  });

  paintWater(board);
  window.FgBoard?.setStats(board.mcqAll);
}

// Water the flower: today's tasks. A ghost card passed, a training session done, a
// said/did kept: each one waters the plum blossom (server + bin/water.py).
function paintWater(board) {
  if (goalAnims) { heldBoard = board; return; }   // a goal card is mid-animation: repaint after
  const w = board.water || { week: 0, tasks: [] }, g = board.ghost;
  Room.setWater(w);
  const gl = w.goals;
  $('water-count').textContent = !gl ? `${w.week} this week` : gl.closed ? 'day closed' : gl.total ? `${gl.done} of ${gl.total} today` : 'no goals yet';
  const box = $('water-tasks');
  box.innerHTML = '';
  const card = (label, text, action) => {
    const el = div('task');
    el.append(div('task-label', label), div('task-text', text));
    if (action) el.append(action);
    box.append(el);
  };
  // today's goals first: one blossom each
  if (gl && !gl.closed) for (const goal of gl.list) box.append(goalCard(goal));
  for (const t of w.tasks) {
    if (t.kind === 'ghost' && g?.next) {
      card(`Task · ${g.next.subject}`, g.next.q, button('Answer it', 'quiet', () => {
        exitHome(); input.value = `Task #${g.next.line}, my answer: `; input.focus(); autosize();
      }));
    } else if (t.kind === 'training') {
      const b = button(t.done ? 'Done ✓' : 'Done', t.done ? 'quiet done' : 'quiet', () => { b.disabled = true; ws.send(JSON.stringify({ type: 'water', kind: 'training', id: t.id })); });
      b.disabled = !!t.done;
      card('Training · today', t.text, b);
    } else if (t.kind === 'ledger') {
      const b = button('Kept it', 'quiet', () => { b.disabled = true; ws.send(JSON.stringify({ type: 'water', kind: 'ledger', id: t.id })); });
      card(`Said/did · due ${shortDay(t.due)}`, t.text, b);
    }
  }
  if (!box.children.length) {
    const next = g?.next ? `Next task: ${shortDay(g.next.date)}.` : '';
    box.append(div('task-empty', `Nothing due right now. ${next}`.trim()));
  }
}

// Goal cards. Tap Done: a water ripple from the middle, then it completes.
// Drag the grip on the right edge (or hold anywhere, then swipe): left = dismissed (the card disintegrates), right = unknown (it
// fogs over). Both stay on the board for the day as a quiet remnant. Never "failed":
// his call, 7 Oct, no negative reinforcement.
let goalAnims = 0, heldBoard = null;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const GOAL_END = { done: 'Done ✓', missed: 'Dismissed', unknown: 'Unknown' };

function goalCard(goal) {
  const wrap = div('task-swipe'), el = div('task goal');
  wrap.append(div('swipe-hint unknown', 'Unknown'), div('swipe-hint dismiss', 'Dismiss'), el);
  el.append(div('task-label', goal.slot ? 'Goal · today' : 'Goal · checked tomorrow'), div('task-text', goal.text));
  if (goal.status !== 'open') { settleLook(el, goal.status); return wrap; }
  if (!goal.slot) return wrap;   // Bed by 23:30 is settled at the next session
  const b = button('Done', 'quiet', () => {
    b.disabled = true;
    ws.send(JSON.stringify({ type: 'water', kind: 'goal', id: goal.n }));
    animateGoal(ripple(el), el, 'done');
  });
  el.append(b, Object.assign(div('grip'), { title: 'Drag: ← dismiss · unknown →' }));
  swipeable(wrap, el, status => {
    ws.send(JSON.stringify({ type: 'goal', id: goal.n, status }));
    animateGoal(status === 'missed' ? disintegrate(el) : fog(el), el, status);
  });
  return wrap;
}

function settleLook(el, status) {
  el.classList.add(`is-${status}`);
  el.style.transform = '';
  el.querySelector('.task-label').textContent = GOAL_END[status];
  el.querySelector('button')?.remove();
  el.querySelector('.grip')?.remove();
  if (status === 'done') el.append(Object.assign(button('Done ✓', 'quiet done'), { disabled: true }));
}

// Hold the board still while a card animates, then land the card and let any repaint through.
async function animateGoal(anim, el, status) {
  goalAnims++;
  try { await anim; } catch {}
  settleLook(el, status);
  el.style.visibility = '';
  if (status !== 'done' && !calm()) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'steps(4, end)' });
  if (--goalAnims === 0 && heldBoard) { const b = heldBoard; heldBoard = null; paintWater(b); }
}

function swipeable(wrap, el, commit) {
  let id = null, x0 = 0, y0 = 0, dx = 0, armed = false, timer;
  const limit = () => Math.min(110, el.offsetWidth * 0.35);
  const reset = () => { clearTimeout(timer); id = null; armed = false; wrap.classList.remove('held', 'past'); delete wrap.dataset.dir; };
  el.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('button') || el.classList.contains('settling')) return;
    id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dx = 0;
    const arm = () => { armed = true; el.setPointerCapture(id); wrap.classList.add('held'); };
    if (e.target.closest('.grip')) arm();   // the grip drags at once; the rest of the card needs a hold
    else timer = setTimeout(arm, 220);
  });
  el.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    if (!armed) { if (Math.hypot(e.clientX - x0, e.clientY - y0) > 8) reset(); return; }
    dx = e.clientX - x0;
    el.style.transform = `translateX(${dx}px)`;
    wrap.dataset.dir = dx < -12 ? 'left' : dx > 12 ? 'right' : '';
    wrap.classList.toggle('past', Math.abs(dx) > limit());
  });
  const end = e => {
    if (e.pointerId !== id) return;
    const go = armed && e.type === 'pointerup' && Math.abs(dx) > limit();
    reset();
    if (go) { el.classList.add('settling'); commit(dx < 0 ? 'missed' : 'unknown'); return; }
    if (dx && !calm()) el.animate([{ transform: el.style.transform }, { transform: 'translateX(0)' }], { duration: 220, easing: 'cubic-bezier(.3,1.4,.5,1)' });
    el.style.transform = '';
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

// The effects are pixel art, like the rest of the Room: everything moves on a
// PX grid, in stepped frames, with no blur.
const PX = 4;

// Water ripple: pixel rings out from the middle of the card, drawn on a canvas at
// 1/PX scale and blown up with image-rendering: pixelated.
function ripple(el) {
  if (calm()) return Promise.resolve();
  const W = Math.ceil(el.offsetWidth / PX), H = Math.ceil(el.offsetHeight / PX);
  const c = document.createElement('canvas');
  c.className = 'ripple';
  c.width = W; c.height = H;
  el.append(c);
  const g = c.getContext('2d'), cx = (W - 1) / 2, cy = (H - 1) / 2, R = Math.hypot(cx, cy) + 2;
  const [r0, g0, b0] = [95, 168, 211];   // --vex
  const RINGS = [0, 160, 320], LIFE = 900, FRAME = 1000 / 24;   // 24fps, sprite-like
  return new Promise(resolve => {
    const t0 = performance.now();
    let last = -1;
    const tick = now => {
      const t = now - t0, frame = Math.floor(t / FRAME);
      if (frame !== last) {
        last = frame;
        const img = g.createImageData(W, H);
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const d = Math.hypot(x - cx, y - cy);
          let a = 0;
          RINGS.forEach((delay, i) => {
            const p = (frame * FRAME - delay) / LIFE;
            if (p < 0 || p > 1) return;
            const r = p * R, fade = 1 - p;
            if (Math.abs(d - r) < 0.75) a = Math.max(a, fade);                  // the ring
            else if (i === 0 && d < r) a = Math.max(a, fade * 0.3);           // the wash inside the first
          });
          a = Math.round(a * 4) / 4;   // four alpha steps, no smooth gradients
          if (a) { const o = (y * W + x) * 4; img.data.set([r0, g0, b0, a * 200], o); }
        }
        g.putImageData(img, 0, 0);
      }
      if (t < RINGS.at(-1) + LIFE) requestAnimationFrame(tick);
      else { c.remove(); resolve(); }
    };
    requestAnimationFrame(tick);
  });
}

// Disintegrate: the card is cut into PX-sized pixels spread over a stack of masked
// copies; each copy crumbles a beat after the last, left side first, in stepped
// frames. The pixels stay inside the card's own box (clipped), so nothing drifts
// over the rest of the Room. drift: false = a dither fade in place (Unknown).
async function disintegrate(el, drift = true) {
  if (calm()) return;
  if (el.style.transform) {   // slide home from the drag first, then crumble where it lived
    await el.animate([{ transform: el.style.transform }, { transform: 'translateX(0)' }], { duration: 160, easing: 'ease-out' }).finished;
    el.style.transform = '';
  }
  const wrap = el.parentElement, rect = el.getBoundingClientRect(), home = wrap.getBoundingClientRect();
  const W = Math.ceil(rect.width), H = Math.ceil(rect.height);
  const LAYERS = drift ? 20 : 12;
  const masks = Array.from({ length: LAYERS }, () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; });
  const ctx = masks.map(c => c.getContext('2d'));
  for (let x = 0; x < W; x += PX) for (let y = 0; y < H; y += PX) {
    const t = Math.min(0.999, drift ? (x / W) * 0.65 + Math.random() * 0.35 : Math.random());
    ctx[Math.floor(t * LAYERS)].fillRect(x, y, PX, PX);
  }
  const dust = div('dust');
  wrap.append(dust);
  const anims = masks.map((c, i) => {
    const copy = el.cloneNode(true), url = `url(${c.toDataURL()})`;
    Object.assign(copy.style, {
      position: 'absolute', left: `${rect.left - home.left}px`, top: `${rect.top - home.top}px`, width: `${W}px`, height: `${H}px`,
      margin: 0, transform: 'none', pointerEvents: 'none',
      maskImage: url, webkitMaskImage: url, maskSize: `${W}px ${H}px`, webkitMaskSize: `${W}px ${H}px`,
    });
    dust.append(copy);
    if (!drift) return copy.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1, delay: 60 + i * 45, fill: 'forwards' }).finished;
    const dx = PX * (2 + Math.floor(Math.random() * 5)), dy = -PX * (1 + Math.floor(Math.random() * 4));
    return copy.animate([
      { transform: 'translate(0,0)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 },
    ], { duration: 600 + Math.random() * 300, delay: i * 40, easing: 'steps(5, end)', fill: 'forwards' }).finished;
  });
  el.style.visibility = 'hidden';
  return Promise.all(anims).finally(() => dust.remove());
}

// Unknown: no drama, it dithers away in place.
const fog = el => disintegrate(el, false);

$('status-more').onclick = () => {
  const open = $('status').classList.toggle('clamped');
  $('status-more').textContent = open ? 'Show all' : 'Show less';
};

function paintModel(ev) {
  if (ev.models) models = ev.models;
  const sel = $('model');
  sel.innerHTML = '';
  for (const m of models) sel.append(new Option(m.label, m.value, false, m.value === ev.value));
  $('model-note').textContent = models.find(m => m.value === ev.value)?.note || '';
}
$('model').onchange = e => {
  ws.send(JSON.stringify({ type: 'model', value: e.target.value }));
  $('model-note').textContent = 'Switching… the next reply uses it.';
};

function paintMode(value) {
  for (const b of document.querySelectorAll('.segmented button')) {
    const on = (b.dataset.mode === 'plan') === (value === 'plan');
    b.classList.toggle('on', on);
    b.setAttribute('aria-checked', on);
  }
  document.body.classList.toggle('planning', value === 'plan');
  input.placeholder = value === 'plan'
    ? 'Plan first: nothing changes until you approve'
    : 'Talk to Crow. Type / for commands, @ for files';
}
for (const b of document.querySelectorAll('.segmented button')) {
  b.onclick = () => ws.send(JSON.stringify({ type: 'mode', value: b.dataset.mode }));
}

// ---------------------------------------------------------------- attachments

const IMAGE = /^image\/(png|jpeg|gif|webp)$/;
function addFiles(fileList) {
  for (const file of fileList) {
    const reader = new FileReader();
    reader.onload = () => {
      const data = String(reader.result).split(',')[1] || '';
      pending.push({ name: file.name || 'pasted image', type: file.type, data, url: IMAGE.test(file.type) ? reader.result : null });
      paintPending();
    };
    reader.readAsDataURL(file);
  }
}
function paintPending() {
  const box = $('attachments');
  box.hidden = !pending.length;
  box.innerHTML = '';
  pending.forEach((f, i) => {
    const chip = div('attached');
    if (f.url) chip.append(Object.assign(document.createElement('img'), { src: f.url, alt: '' }));
    chip.append(div('name', f.name));
    chip.append(button('×', 'remove', () => { pending.splice(i, 1); paintPending(); }));
    chip.lastChild.setAttribute('aria-label', `Remove ${f.name}`);
    box.append(chip);
  });
}
$('attach').onclick = () => $('file-input').click();
$('file-input').onchange = e => { addFiles(e.target.files); e.target.value = ''; };
input.addEventListener('paste', e => {
  const files = [...(e.clipboardData?.files || [])];
  if (files.length) { e.preventDefault(); addFiles(files); }
});
const talk = document.querySelector('.talk');
talk.addEventListener('dragover', e => { e.preventDefault(); talk.classList.add('dropping'); });
talk.addEventListener('dragleave', e => { if (!talk.contains(e.relatedTarget)) talk.classList.remove('dropping'); });
talk.addEventListener('drop', e => {
  e.preventDefault();
  talk.classList.remove('dropping');
  if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
});

// ---------------------------------------------------------------- / and @ menus

const popup = $('popup');
let menu = null;           // { kind: 'command' | 'file', items, index, start }

function currentToken() {
  const upto = input.value.slice(0, input.selectionStart);
  const cmd = upto.match(/^\/([\w:-]*)$/);
  if (cmd) return { kind: 'command', q: cmd[1], start: 0 };
  const at = upto.match(/(^|\s)@([^\s@]*)$/);
  if (at) return { kind: 'file', q: at[2], start: upto.length - at[2].length - 1 };
  return null;
}

function updateMenu() {
  const tok = currentToken();
  if (!tok) return closeMenu();
  if (tok.kind === 'command') {
    const q = tok.q.toLowerCase();
    const items = commands.filter(c => c.name.toLowerCase().includes(q))
      .sort((a, b) => (b.name.startsWith(q) - a.name.startsWith(q)))
      .slice(0, 10)
      .map(c => ({ value: `/${c.name} `, label: `/${c.name}`, note: c.description }));
    openMenu('command', items, tok.start);
  } else {
    ws.send(JSON.stringify({ type: 'files', q: tok.q }));
    menu = { ...(menu || {}), kind: 'file', start: tok.start, waiting: tok.q };
  }
}
function showFileMatches(ev) {
  if (menu?.kind !== 'file' || menu.waiting !== ev.q) return;
  openMenu('file', ev.files.map(f => ({ value: `@${f.path} `, label: f.label })), menu.start);
}
function openMenu(kind, items, start) {
  if (!items.length) return closeMenu();
  menu = { kind, items, index: 0, start };
  popup.innerHTML = '';
  items.forEach((it, i) => {
    const row = div(`opt${i === 0 ? ' active' : ''}`);
    row.setAttribute('role', 'option');
    row.append(div('label', it.label));
    if (it.note) row.append(div('note', it.note));
    row.onmousedown = e => { e.preventDefault(); pick(i); };
    popup.append(row);
  });
  popup.hidden = false;
}
function closeMenu() { menu = null; popup.hidden = true; }
function moveMenu(d) {
  if (!menu?.items) return;
  menu.index = (menu.index + d + menu.items.length) % menu.items.length;
  [...popup.children].forEach((r, i) => r.classList.toggle('active', i === menu.index));
  popup.children[menu.index]?.scrollIntoView({ block: 'nearest' });
}
function pick(i) {
  const it = menu.items[i];
  const end = input.selectionStart;
  input.value = input.value.slice(0, menu.start) + it.value + input.value.slice(end);
  const pos = menu.start + it.value.length;
  input.setSelectionRange(pos, pos);
  closeMenu();
  input.focus();
  autosize();
}

// ---------------------------------------------------------------- composer

function autosize() {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, innerHeight * 0.4) + 'px';
}
function sendMessage(text, files) {
  if ((!text.trim() && !files.length) || ws?.readyState !== 1) return false;
  ws.send(JSON.stringify({ type: 'send', text: text.trim(), files: files.map(({ name, type, data }) => ({ name, type, data })) }));
  return true;
}
input.addEventListener('input', () => { autosize(); updateMenu(); });
input.addEventListener('click', updateMenu);
input.addEventListener('blur', () => setTimeout(closeMenu, 100));
input.addEventListener('keydown', e => {
  if (menu?.items && !popup.hidden) {
    if (e.key === 'ArrowDown') { e.preventDefault(); return moveMenu(1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); return moveMenu(-1); }
    if (e.key === 'Tab' || (e.key === 'Enter' && !e.shiftKey)) { e.preventDefault(); return pick(menu.index); }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return closeMenu(); }
  }
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('composer').requestSubmit(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && busy && popup.hidden) ws.send(JSON.stringify({ type: 'interrupt' }));
  else if (e.key === 'Escape' && homeEl) exitHome();
});
$('composer').addEventListener('submit', e => {
  e.preventDefault();
  if (sendMessage(input.value, pending)) {
    input.value = '';
    pending = [];
    paintPending();
    autosize();
  }
});
stopBtn.onclick = () => ws.send(JSON.stringify({ type: 'interrupt' }));
$('new-session').onclick = () => {
  if (confirm('Start a fresh session? This one stays saved and can be resumed from the terminal.')) {
    ws.send(JSON.stringify({ type: 'new' }));
  }
};

// ---------------------------------------------------------------- voice
// Say it instead of typing it. The mic records a clip, the server transcribes it
// with whisper (offline, on this Mac) and sends it in tagged [voice]. A reply to a
// spoken message is read aloud sentence by sentence while it streams: English by
// Kokoro (a local neural voice), Thai by the browser's Kanya. Fenced blocks
// (code, MCQ cards) are for the screen and are skipped.
const Voice = (() => {
  const mic = $('mic'), hint = document.querySelector('.composer .hint'), hintText = hint.textContent;
  const MAX_MS = 60000;
  const synth = window.speechSynthesis;
  let rec = null, micStream = null, chunks = [], started = 0, timer = null, cancelled = false;
  let armed = false, buf = '', voices = {};

  // The English voice: whatever name is saved under crow-voice in localStorage,
  // else the best-sounding one installed (Premium/Enhanced downloads beat the defaults).
  function pickVoices() {
    const all = synth?.getVoices() || [];
    let saved = null;
    try { saved = localStorage.getItem('crow-voice'); } catch {}
    const en = all.filter(v => v.lang.startsWith('en'));
    voices = {
      th: all.find(v => v.lang === 'th-TH'),
      en: en.find(v => v.name === saved) || en.find(v => /premium/i.test(v.name)) || en.find(v => /enhanced/i.test(v.name))
        || en.find(v => v.name === 'Daniel') || en.find(v => v.lang === 'en-GB') || en[0],
    };
  }
  if (synth) { pickVoices(); synth.addEventListener('voiceschanged', pickVoices); }

  function setHint(text, cls = '') {
    hint.textContent = text || hintText;
    hint.classList.toggle('voice', cls === 'voice');
    hint.classList.toggle('voice-error', cls === 'error');
  }

  // Markdown → something a speech voice can read.
  function clean(t) {
    return t
      .replace(/\*\*Crow:\*\*|^\s*Crow:/g, '')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/`([^`]*)`/g, '$1')
      .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
      .replace(/[*_~]+/g, '')
      .replace(/\s*[→⇒←]\s*/g, ', ')
      .replace(/\s*[—–|]\s*/g, ', ')
      .replace(/\p{Extended_Pictographic}️?/gu, '')
      .replace(/\s+/g, ' ').replace(/^[\s,]+|[\s,]+$/g, '');
  }
  // English goes to Kokoro (ui/tts.py, through POST /tts); Thai goes to the
  // browser's Kanya, since Kokoro has no Thai. Sentences play in order, and each
  // one's audio is fetched as soon as the one before it has arrived, so the next
  // is ready while the current one plays. If Kokoro fails, that sentence (and
  // the next 30 seconds') quietly uses the browser voice instead.
  let queue = [], playing = false, gen = 0, abort = new AbortController(), lastFetch = Promise.resolve();
  let audioEl = null, kokoroOffUntil = 0, lastEnd = 0;
  // Safari only lets an audio element play outside a click if it already played
  // inside one, and a reply arrives seconds after the mic click. So there is one
  // element, unlocked on the mic click with a few ms of silence, and every
  // sentence plays through it. (A fresh new Audio() per sentence was refused, and
  // each refusal fell back to the robot browser voice. Chromium never minded.)
  const player = new Audio();
  const SILENCE = 'data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
  // Gapless, his ask 24 Oct: with only 20 ms of silence left in the files the pause
  // after a full stop still dragged, because the element takes a beat to switch
  // clips. Web Audio schedules each sentence to start the instant the one before
  // it ends. Its context is made and resumed on the mic click (Safari wants a
  // click for that too); while it isn't running, sentences use the element.
  let ctx = null, nextAt = 0, aheadWords = 0;
  const sources = new Set();
  function unlock() {
    try {
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume().catch(() => {});
    } catch { ctx = null; }
    if (audioEl) return;
    player.src = SILENCE;
    player.play().catch(() => {});
  }
  const timings = [];   // per sentence: ms from complete to sounding (idle = nothing was playing)
  const DEFAULT_KOKORO = 'bm_fable';   // his pick, 24 Oct
  // Talking speed, his ask 24 Oct: "lets try 50% faster". Kokoro takes it natively
  // (0.5–2), so it's faster speech rather than sped-up audio. crow-voice-speed in
  // localStorage overrides it.
  const DEFAULT_SPEED = 1.2;   // tried 1.5 first, settled on 1.2 (his call, 16:02)
  function speed() {
    let s = NaN;
    try { s = parseFloat(localStorage.getItem('crow-voice-speed')); } catch {}
    return s >= 0.5 && s <= 2 ? s : DEFAULT_SPEED;
  }
  // The stop-speaking button shows from a spoken message until its reply has
  // finished playing, so it can also mute a reply before the first word.
  const hushBtn = $('hush');
  const showHush = () => { hushBtn.hidden = !(armed || playing); };

  // crow-voice in localStorage can hold a Kokoro voice ("am_onyx") or a browser voice name.
  function kokoroVoice() {
    let saved = null;
    try { saved = localStorage.getItem('crow-voice'); } catch {}
    return /^[a-z][fm]_[a-z]+$/.test(saved || '') ? saved : DEFAULT_KOKORO;
  }
  function fetchAudio(text) {
    const g = gen, signal = abort.signal;
    const p = lastFetch.catch(() => {}).then(() => {
      if (g !== gen) throw new Error('hushed');
      // 6 s and it's not coming (Kokoro crashed and the server is restarting it, ~4 s):
      // this sentence goes to the browser voice instead. (3 s was too tight: with the
      // Mac busy a sentence took 2.6 s, and one miss sends 30 s to the robot, 24 Oct.)
      return fetch('/tts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, voice: kokoroVoice(), speed: speed() }),
        signal: AbortSignal.any([signal, AbortSignal.timeout(6000)]) });
    }).then(r => { if (!r.ok) throw new Error(`tts ${r.status}`); return r.blob(); });
    lastFetch = p;
    return p;
  }
  function say(raw) {
    const t = clean(raw);
    if (!t || !/[\p{L}\p{N}]/u.test(t)) return;
    const thai = /[฀-๿]/.test(t);
    const item = { text: t, thai, at: performance.now(), idle: !playing && !queue.length };
    if (!thai && Date.now() >= kokoroOffUntil) {
      item.audio = fetchAudio(t).then(b => { item.made = performance.now(); return b; });
      item.audio.catch(() => {});   // a hushed or failed fetch is handled in play(), not an error
    }
    queue.push(item);
    if (!playing) play();
  }
  function mark(item, engine) {
    const now = performance.now();
    timings.push({
      text: item.text.slice(0, 40), engine, idle: item.idle, ms: Math.round(now - item.at),
      made: item.made ? Math.round(item.made - item.at) : null, gap: item.idle ? null : Math.round(now - lastEnd),
    });
  }
  async function play() {
    playing = true;
    showHush();
    const g = gen;
    while (queue.length && g === gen) {
      const item = queue[0];
      let blob = null;
      if (item.audio) {
        try { blob = await item.audio; } catch {
          if (g !== gen) return;
          // Kokoro is down: everything still waiting on it switches to the browser voice now.
          kokoroOffUntil = Date.now() + 30000;
          abort.abort(); abort = new AbortController(); lastFetch = Promise.resolve();
          for (const rest of queue) rest.audio = null;
        }
      }
      if (g !== gen) return;
      const scheduled = blob && ctx?.state === 'running' && await scheduleBlob(blob, item, g).then(() => true, () => false);
      if (g !== gen) return;
      if (!scheduled) {
        await untilQuiet(g);   // scheduled sentences finish before the element or the browser voice speaks
        if (g !== gen) return;
        await (blob ? playBlob(blob, item) : speakSynth(item));
        if (g !== gen) return;
        lastEnd = performance.now();
      }
      queue.shift();
    }
    await untilQuiet(g);
    if (g !== gen) return;
    playing = false;
    showHush();
  }
  async function scheduleBlob(blob, item, g) {
    const buffer = await ctx.decodeAudioData(await blob.arrayBuffer());
    if (g !== gen) return;
    const src = ctx.createBufferSource(), words = wordsOf(item.text);
    src.buffer = buffer;
    src.connect(ctx.destination);
    const at = Math.max(ctx.currentTime + 0.01, nextAt);
    src.start(at);
    nextAt = at + buffer.duration;
    sources.add(src); aheadWords += words;
    src.onended = () => { if (sources.delete(src)) aheadWords -= words; };
    setTimeout(() => {
      if (g !== gen) return;
      mark(item, 'kokoro');
      lastEnd = performance.now() + buffer.duration * 1000;
    }, (at - ctx.currentTime) * 1000);
  }
  // Resolves once everything scheduled has played (or the context stopped running).
  function untilQuiet(g) {
    return new Promise(resolve => {
      const check = () => {
        const left = ctx && ctx.state === 'running' ? nextAt - ctx.currentTime : 0;
        if (g !== gen || left <= 0.005) resolve(); else setTimeout(check, Math.max(10, left * 1000));
      };
      check();
    });
  }
  function playBlob(blob, item) {
    return new Promise(resolve => {
      const url = URL.createObjectURL(blob), a = player;
      let over = false;
      const done = () => {
        if (over) return; over = true;
        a.onplaying = a.onended = a.onerror = null;
        URL.revokeObjectURL(url); if (audioEl === a) audioEl = null; resolve();
      };
      a.done = done;
      a.onplaying = () => mark(item, 'kokoro');
      a.onended = done;
      a.onerror = done;
      audioEl = a;
      a.src = url;
      a.play().catch(err => {
        if (over) return; over = true;
        a.onplaying = a.onended = a.onerror = null;
        console.warn('Kokoro audio refused, using the browser voice:', err?.name);
        URL.revokeObjectURL(url); audioEl = null; speakSynth(item).then(resolve);
      });
    });
  }
  function speakSynth(item) {
    return new Promise(resolve => {
      if (!synth) return resolve();
      const u = new SpeechSynthesisUtterance(item.text), v = item.thai ? voices.th : voices.en;
      if (v) u.voice = v;
      u.lang = v?.lang || (item.thai ? 'th-TH' : 'en-GB');
      u.rate = speed();
      const safety = setTimeout(resolve, 3000 + item.text.length * 150);   // onend doesn't always fire
      u.onstart = () => mark(item, 'browser');
      u.onend = u.onerror = () => { clearTimeout(safety); resolve(); };
      synth.speak(u);
    });
  }
  // The first sentence of a reply is the one he waits for, and Kokoro's time grows
  // with length (~0.4 s for one word, ~1.5 s for twenty), so a long opener is cut
  // at its first comma once it's at least three words in. The same goes for the
  // next one while little audio is queued ahead of it: a 3-word opener plays for
  // ~1 s, and a 17-word sentence after it takes ~1.5 s to make (a gap, measured).
  const wordsOf = s => s.trim().split(/\s+/).length;
  const queuedWords = () => aheadWords + queue.reduce((n, i) => n + wordsOf(i.text), 0);
  function leadCut(s) {
    if (s.trim().split(/\s+/).length <= 10) return -1;
    const from = s.match(/^\s*(\*\*)?Crow:(\*\*)?\s*/)?.[0].length || 0;
    const re = /[,;:]\s/g;
    re.lastIndex = from;
    for (let m; (m = re.exec(s));) if (s.slice(from, m.index).trim().split(/\s+/).length >= 3) return m.index + m[0].length;
    return -1;
  }
  // Where the next sentence ends: after . ! ? followed by a space, or at a line
  // break. Long Thai runs have no punctuation, so past ~220 characters a space will do.
  function sentenceEnd(s) {
    const m = s.match(/[.!?…]+["')\]]*\s|\n/);
    if (m) return m.index + m[0].length;
    if (s.length > 220) { const sp = s.lastIndexOf(' ', 220); if (sp > 40) return sp + 1; }
    return -1;
  }
  function drain(final) {
    for (;;) {
      const fence = buf.indexOf('```'), end = sentenceEnd(buf);
      if (fence !== -1 && (end === -1 || fence < end)) {
        say(buf.slice(0, fence));
        const close = buf.indexOf('```', fence + 3);
        if (close === -1) { buf = final ? '' : buf.slice(fence); return; }   // wait for the block to close
        buf = buf.slice(close + 3);
        continue;
      }
      if (end === -1) { if (final) { say(buf); buf = ''; } return; }
      const lead = queuedWords() < 12 ? leadCut(buf.slice(0, end)) : -1;
      const cut = lead > 0 ? lead : end;
      say(buf.slice(0, cut));
      buf = buf.slice(cut);
    }
  }
  function hush() {
    armed = false; buf = '';
    gen++; queue = []; playing = false;
    abort.abort(); abort = new AbortController(); lastFetch = Promise.resolve();
    if (audioEl) { audioEl.pause(); audioEl.done(); }
    for (const src of sources) { try { src.stop(); } catch {} }
    sources.clear(); aheadWords = 0; nextAt = 0;
    synth?.cancel();
    showHush();
  }
  hushBtn.onclick = hush;

  async function start() {
    hush();
    unlock();   // still inside the click, so Safari counts it
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return setHint('This browser can’t record audio.', 'error');
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch (err) {
      return setHint(`No mic: ${err.message}. Allow the microphone for localhost in the browser’s site settings.`, 'error');
    }
    if (ws?.readyState === 1) ws.send(JSON.stringify({ type: 'voice_warm' }));
    const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find(t => MediaRecorder.isTypeSupported(t));
    rec = new MediaRecorder(micStream, type ? { mimeType: type } : undefined);
    chunks = []; cancelled = false; started = Date.now();
    rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = finish;
    rec.start();
    mic.classList.add('live'); mic.setAttribute('aria-pressed', 'true');
    const tick = () => {
      const s = Math.floor((Date.now() - started) / 1000);
      setHint(`Listening ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}. Click the mic or press Enter to send, Esc to cancel`, 'voice');
      if (Date.now() - started >= MAX_MS) stop();
    };
    tick(); timer = setInterval(tick, 250);
  }
  function stop(cancel = false) {
    if (!rec || rec.state === 'inactive') return;
    cancelled = cancel;
    rec.stop();
  }
  async function finish() {
    clearInterval(timer);
    micStream?.getTracks().forEach(t => t.stop());
    const ms = Date.now() - started, mime = rec.mimeType || 'audio/webm';
    rec = null; micStream = null;
    mic.classList.remove('live'); mic.setAttribute('aria-pressed', 'false');
    if (cancelled) return setHint();
    if (ws?.readyState !== 1) return setHint('Not connected to the Room, so that clip was dropped.', 'error');
    const audio = await new Promise(resolve => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result).split(',')[1] || '');
      r.readAsDataURL(new Blob(chunks, { type: mime }));
    });
    ws.send(JSON.stringify({ type: 'voice', audio, mime, ms }));
    mic.classList.add('working');
    setHint('Transcribing…', 'voice');
  }

  mic.onclick = () => (rec ? stop() : start());
  document.addEventListener('keydown', e => {
    if (rec && (e.key === 'Enter' || e.key === 'Escape')) {
      e.preventDefault(); e.stopPropagation();
      stop(e.key === 'Escape');
    } else if (e.key === 'Escape' && (playing || synth?.speaking)) hush();
  }, true);

  return {
    // A spoken message arms the reply to be read aloud; a typed one silences it.
    heard(text) { hush(); armed = !!text?.startsWith('[voice] '); showHush(); },
    feed(t) { if (armed) { buf += t; drain(false); } },
    end() { if (armed) drain(true); armed = false; showHush(); },
    timings,   // for checking latency from the console: Voice.timings
    status(ev) {
      mic.classList.toggle('working', ev.state === 'transcribing');
      if (ev.state === 'transcribing') setHint('Transcribing…', 'voice');
      else if (ev.state === 'done') setHint();
      else if (ev.state === 'empty') { setHint('Didn’t catch anything. Try again?', 'error'); setTimeout(() => setHint(), 3000); }
      else if (ev.state === 'error') setHint(ev.text, 'error');
    },
  };
})();

// ---------------------------------------------------------------- connection

function connect() {
  ws = new WebSocket(`ws://${location.host}`);
  ws.onmessage = m => {
    const ev = JSON.parse(m.data);
    if (ev.type === 'replay') {
      stream.innerHTML = '';
      reply = null; thinkingEl = null; stepGroup = null; steps.clear();
      for (const e of ev.events) handle(e, false);
      endReply();
      if (!ev.busy) endSteps();
      setBusy(ev.busy, true);
      if (ev.board) paintBoard(ev.board);
      if (ev.model) paintModel(ev.model);
      paintMode(ev.mode);
      paintTodos(ev.todos);
      commands = ev.commands || [];
      showEmpty();
      toBottom();
      return;
    }
    handle(ev, true);
  };
  ws.onclose = () => setTimeout(connect, 1500);
}
// one-off escape hatch: visiting ?clearmcq=1 wipes stale/leftover MCQ picks from
// localStorage (e.g. dev/test data bleeding into a real card) without needing DevTools
if (new URLSearchParams(location.search).get('clearmcq')) {
  Object.keys(localStorage).filter(k => k.startsWith('mcq:')).forEach(k => localStorage.removeItem(k));
  history.replaceState(null, '', location.pathname);
}
Room.init();
LockIn.init();
// the side panel's flower opens the habit tracker too
$('water-flower')?.addEventListener('click', () => Tracker.open());
connect();
setInterval(() => ws?.readyState === 1 && ws.send(JSON.stringify({ type: 'board' })), 5 * 60000);
input.focus();

// Crow Room: a local web interface for Crow, built on the Claude Agent SDK.
// One long-lived Claude Code session runs in ~/crow-config, the same way the CLI does:
// same CLAUDE.md, same hooks (session start, clock stamp, stop), same output style,
// same memory folder. The browser is just a different window onto it.
//
//   node server.mjs            → http://localhost:4711
//   node server.mjs --resume   → continue the last session instead of starting fresh

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFile, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { query, getSessionMessages } from '@anthropic-ai/claude-agent-sdk';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..');                       // ~/crow-config
const HOME = os.homedir();
const PORT = Number(process.env.CROW_PORT || 4711);
const MEMORY = path.join(HOME, '.claude/projects', REPO.replaceAll('/', '-'), 'memory');
const LAST_SESSION_FILE = path.join(HERE, '.last-session');
const MODEL_FILE = path.join(HERE, '.model');                 // the model picked in the Room, kept across restarts
const DEFAULT_MODE = process.env.CROW_PERMISSION_MODE || 'auto';   // override only for testing the Allow/Deny card

// The short list the Room offers. Values are what setModel() takes; the SDK
// resolves each to the current version (supportedModels() confirmed these on 27 Sep).
const MODELS = [
  { value: 'opus', label: 'Opus 5.5', note: 'default, best all-round' },
  { value: 'claude-fable-5-1', label: 'Fable 5.1', note: 'most capable, slowest' },
  { value: 'sonnet', label: 'Sonnet 5', note: 'faster, a step down' },
  { value: 'haiku', label: 'Haiku 4.5', note: 'fastest, for quick stuff' },
];

// Appended to the system prompt so Crow knows which window he's talking through,
// and says so when a task belongs in VS Code instead (Korn's ask, 27 Sep).
const ROOM_NOTE = `
# Where this conversation is happening
You are running inside the Crow Room: Korn's own browser interface (localhost:4711), built on the Claude Agent SDK. It is not VS Code and not the terminal.

In the Room, Korn calls ghost cards "tasks": "Task #N, my answer: …" means ghost deck line N (grade it, then bin/ghost.py pass|fail N), and "Give me a task" means serve the next due ghost card.
What the Room can do: Korn can attach images, PDFs and text files; he sees each tool call and can expand its output; he sees the before and after of every file edit; he can rewind file changes to an earlier message; he can switch plan mode and the model; he can @-mention files in the repo and in memory.

What the Room cannot do, and belongs in VS Code (or the terminal):
- anything that depends on the file he has open or the text he has selected in the editor
- a long multi-file code build where he'll want to review each diff side by side in the editor's diff view
- debugging with the IDE: its diagnostics, breakpoints, a terminal he's watching
- signing in to connectors (/mcp, OAuth for Canva, Microsoft 365 and the like) and interactive settings (/config, /login, /output-style, /fast)

Multiple-choice cards: AskUserQuestion is off in the Room. ALWAYS put a multiple-choice question — any time you're giving Korn options to pick from, not just structured drills: an MCQ drill question, BA202-style exam practice, or a quick check — in the mcq card format below. Never write lettered options as plain text/markdown; that's a format violation, his standing ask. Write a fenced block with the language "mcq" holding strict JSON:
\`\`\`mcq
{"q": "The question (markdown allowed)", "options": ["first", "second", "third", "fourth"], "multi": false}
\`\`\`
The Room turns it into a card: lettered options A, B, C… (do not put letters in the option text), tick boxes, a note box for his reasoning, and a "Lock it in" button. Set "multi": true only when more than one option can be right. Rules: one card per message, never batch; put the card last and never reveal or hint at the answer in that message. His answer arrives as a message starting "[MCQ]" with "My pick:" and maybe "My reasoning:". Grade it in the first line (right or wrong, then the right answer), then say why, and read his reasoning: a right pick with wrong reasoning is a miss worth naming. A miss becomes a ghost card that turn, as usual. MCQ trains recognition, and his gap is recall ([[feedback-drill-format]]), so use cards where the exam itself is MCQ (BA202) or for quick checks, and keep open questions for everything else.
Right after grading any MCQ card, log it that turn: \`python3 bin/mcq.py add correct|wrong "<short topic>"\`. This fills the pixel tube beside the basketball hoop (green fluid = rolling % correct over the last 20 graded MCQs); it only shows once an MCQ card has been posted this session.
Journal-entry cards (his ask, 24 Nov): any time a drill asks Korn to WRITE a journal entry, give him a blank entry form instead of the chat box. Givens still go in their own on-screen block; then a fenced block with the language "entry" holding strict JSON:
\`\`\`entry
{"q": "Record the entry on 1 Oct (markdown allowed)", "entries": 1}
\`\`\`
"entries" = how many separate entries the answer needs (dates/steps), default 1; he can add more. The form is debit lines with credit lines indented under them, amounts accept 4.6m / 600k / 1,500,000, and it shows whether his Dr and Cr totals balance (never which accounts are right). Same rules as MCQ: one card per message, last, no hints. His answer arrives as a message starting "[ENTRY]" with lines "Dr <account> <amount>" and indented "Cr <account> <amount>". Grade it like any written entry; no mcq.py logging.
Matching cards (his ask, 26 Nov): for a term-to-definition matching section, put the whole set in one card instead of one MCQ per term. A fenced block with the language "match" holding strict JSON:
\`\`\`match
{"q": "Match each term to its definition (markdown allowed)", "terms": ["Relevance", "Timeliness"], "defs": ["Pertinent to the decision at hand.", "Information is available prior to the decision.", "A decoy"]}
\`\`\`
Terms show numbered 1, 2, 3… on the left, definitions lettered a, b, c… on the right (no numbers or letters in the text; up to 26 defs, decoys welcome). He drags or taps to join them with lines. His answer arrives as "[MATCH]" with one line per term, "N. <term> → x) <definition>" or "(left blank)". Mark all of it in one go, then log each term with mcq.py (correct|wrong, one line per term).

Today's goals (the plum blossom): the flower on the board has one blossom per goal he lists for the day. When the session-start hook prints 🌸 GOALS, ask "goals today?" (max 7 of his own) and record them with python3 bin/goals.py set "<goal>" … (the standing ones are added on their own: Wake early, Morning creative writing, Moving (or the day's training session instead), Daily journal, Reading, Bed by 23:30). When he says a goal is done, run goals.py done <n> that turn (it waters the flower). He can also press Done on the board. Ask "Bed by 23:30" about the previous night at the next session. When he logs off for the day the stop hook runs goals.py close and the petals fall.

Voice: a message starting "[voice]" was spoken into the Room's mic and transcribed by whisper (Thai/English mixed, so expect odd spellings of terms: "TAS40", "in way sat" = investment; read for meaning, don't correct his transcription). Your reply to it is read aloud by a speech voice, sentence by sentence. So for a voice message: still open with **Crow:** (the Room drops it before speaking), then talk like a person on a call. Two to five short spoken sentences. No tables, headings, bullet lists, code, emoji or arrows; say numbers the way you'd say them. One question at a time, and end on the question when there is one. Anything that truly needs to be seen (a journal entry, a table) can go on screen in a fenced block, which isn't read aloud; say "it's on screen". Drills by voice work as usual: grade, correct, ghost card on a miss.

When what he's asking for is clearly better done in VS Code, open your reply with one line saying so and why ("This one's better in VS Code: ..."), then still do whatever part the Room can do. Don't flag small edits, study work, drills or conversation: those belong here. Say it once per task, not on every message.`;

// ---------------------------------------------------------------- session

// Streaming-input mode: the SDK pulls user messages from this async iterable,
// so one query() stays alive across the whole conversation.
class Inbox {
  #queue = [];
  #waiting = null;
  #closed = false;
  push(msg) {
    if (this.#waiting) { this.#waiting(msg); this.#waiting = null; }
    else this.#queue.push(msg);
  }
  close() { this.#closed = true; this.#waiting?.(null); }
  async *[Symbol.asyncIterator]() {
    while (!this.#closed) {
      const msg = this.#queue.length ? this.#queue.shift()
        : await new Promise(r => { this.#waiting = r; });
      if (msg === null) return;
      yield msg;
    }
  }
}

let session = null;          // { inbox, q, id, busy, interrupted, mode, tools }
const history = [];          // UI events, replayed to a reloaded tab
const pendingPermissions = new Map();
let permissionSeq = 0;
let todos = [];              // Crow's live task list, from TodoWrite / TaskCreate / TaskUpdate
let commands = [];           // slash commands that work in the Room

function emit(event) {
  // Text arrives in many small deltas; fold them into one history entry so a
  // long session doesn't push the start of the conversation out of the replay.
  const last = history[history.length - 1];
  if (event.type === 'text' && last?.type === 'text' && last.parent === event.parent) last.text += event.text;
  else history.push({ ...event });
  if (history.length > 4000) history.splice(0, history.length - 4000);
  broadcast(event);
}
function broadcast(event) {
  const data = JSON.stringify(event);
  for (const ws of wss.clients) if (ws.readyState === 1) ws.send(data);
}

function startSession({ resume } = {}) {
  if (session) { session.inbox.close(); session.q.close(); }
  history.length = 0;
  todos = [];
  for (const [, p] of pendingPermissions) p.resolve({ behavior: 'deny', message: 'Session restarted.' });
  pendingPermissions.clear();

  const inbox = new Inbox();
  const model = readSafe(MODEL_FILE).trim() || undefined;
  const q = query({
    prompt: inbox,
    options: {
      cwd: REPO,
      settingSources: ['user', 'project', 'local'],   // CLAUDE.md, hooks, output style, permissions
      systemPrompt: { type: 'preset', preset: 'claude_code', append: ROOM_NOTE },
      includePartialMessages: true,
      permissionMode: DEFAULT_MODE,
      enableFileCheckpointing: true,                  // what makes "rewind files to here" possible
      // The Room has no question picker, so Crow asks in plain text instead.
      disallowedTools: ['AskUserQuestion'],
      ...(model ? { model } : {}),
      ...(resume ? { resume } : {}),
      canUseTool: askInBrowser,
    },
  });
  const s = { inbox, q, id: resume || null, busy: false, interrupted: false, mode: DEFAULT_MODE, tools: new Map() };
  session = s;
  emit({ type: 'session', state: resume ? 'resumed' : 'new', id: resume || null });
  emit({ type: 'todos', todos });
  if (resume) loadTranscript(resume, s);

  // Warm the Claude Code process now, not on the first message, and learn
  // what it offers so the pickers start right.
  q.initializationResult().then(async () => {
    if (s !== session) return;
    emit(modelEvent(model || 'opus'));
    emit({ type: 'mode', value: s.mode });
    const list = await q.supportedCommands().catch(() => []);
    commands = list
      .filter(c => !TERMINAL_ONLY.has(c.name))
      .map(c => ({ name: c.name, description: c.description, hint: c.argumentHint || '' }))
      .sort((a, b) => a.name.localeCompare(b.name));
    broadcast({ type: 'commands', commands });
  }).catch(() => {});

  // However the loop ends (crash or a clean exit), if this is still the live
  // session the next message has to start a new process on the same conversation.
  pump(s).catch(err => err).then(err => {
    if (s !== session) return;
    emit({ type: 'error', text: `Crow's process stopped${err ? `: ${err.message || err}` : ''}. Your next message restarts it where you left off.` });
    session = null;
    lastDeadSession = s.id;
    emit({ type: 'busy', busy: false });
  });
}
let lastDeadSession = null;

// Commands that need the terminal's own UI. The init message names some of
// these; the rest are the ones the Room has its own control for or can't show.
const TERMINAL_ONLY = new Set(['exit', 'quit', 'statusline', 'terminal-setup', 'vim', 'theme', 'login', 'logout',
  'config', 'settings', 'output-style', 'fast', 'mcp', 'ide', 'doctor', 'keybindings', 'resume', 'model', 'permissions', 'help']);

// A resumed conversation should look like one: rebuild the Room's history from
// the saved transcript, then send every open tab a fresh replay.
async function loadTranscript(id, s) {
  const msgs = await getSessionMessages(id, { dir: REPO }).catch(() => []);
  if (s !== session || !msgs.length) return;
  const past = [];
  for (const m of msgs) {
    if (m.parent_tool_use_id) continue;
    const content = m.message?.content;
    if (m.type === 'user' && typeof content === 'string' && !content.trimStart().startsWith('<')) {
      past.push({ type: 'user', text: content, uuid: m.uuid, ts: m.timestamp ? Date.parse(m.timestamp) : undefined });
    } else if (m.type === 'user' && Array.isArray(content)) {
      const text = content.filter(b => b.type === 'text').map(b => b.text).join('\n');
      const files = content.filter(b => b.type === 'image' || b.type === 'document').map(b => ({ name: b.type === 'image' ? 'image' : 'document', kind: b.type }));
      if (text && !text.trimStart().startsWith('<')) past.push({ type: 'user', text, uuid: m.uuid, files });
      for (const b of content) if (b.type === 'tool_result') past.push(toolDone(b, null));
    } else if (m.type === 'assistant' && Array.isArray(content)) {
      for (const b of content) {
        if (b.type === 'text' && b.text.trim()) past.push({ type: 'text_start' }, { type: 'text', text: b.text });
        if (b.type === 'tool_use') past.push(toolEvent(b, null));
      }
    }
  }
  past.push({ type: 'result', ok: true });
  history.unshift(...past);
  broadcast(replayEvent());
}

function replayEvent() {
  return {
    type: 'replay', events: history, busy: !!session?.busy, board, todos, commands,
    mode: session?.mode || DEFAULT_MODE,
    model: modelEvent(readSafe(MODEL_FILE).trim() || 'opus'),
  };
}

function modelEvent(value) {
  return { type: 'model', value, models: MODELS };
}

async function setModel(value) {
  if (!MODELS.some(m => m.value === value)) return;
  fs.writeFileSync(MODEL_FILE, value);
  if (session) await session.q.setModel(value).catch(err => emit({ type: 'error', text: `Couldn't switch model: ${err.message}` }));
  emit(modelEvent(value));
}

async function setMode(value) {
  if (!session) return;
  value = value === 'plan' ? 'plan' : DEFAULT_MODE;          // the Room's two modes: plan first, or normal
  await session.q.setPermissionMode(value).catch(err => emit({ type: 'error', text: `Couldn't switch mode: ${err.message}` }));
  session.mode = value;
  emit({ type: 'mode', value });
}

// The permission prompt the terminal would show, shown in the browser instead.
function askInBrowser(toolName, input, { signal, suggestions }) {
  const id = String(++permissionSeq);
  return new Promise(resolve => {
    pendingPermissions.set(id, { resolve, suggestions, toolName });
    signal?.addEventListener('abort', () => {
      pendingPermissions.delete(id);
      resolve({ behavior: 'deny', message: 'Aborted.' });
    });
    emit({
      type: 'permission', id, tool: toolName,
      input: summarizeInput(toolName, input),
      plan: toolName === 'ExitPlanMode' && typeof input.plan === 'string' ? input.plan : null,
      canAlways: Array.isArray(suggestions) && suggestions.length > 0,
    });
  });
}

async function answerPermission({ id, allow, always }) {
  const p = pendingPermissions.get(id);
  if (!p) return;
  pendingPermissions.delete(id);
  if (!allow) p.resolve({ behavior: 'deny', message: p.toolName === 'ExitPlanMode' ? 'Korn wants to keep planning.' : 'Korn said no in the Crow Room.' });
  else p.resolve({ behavior: 'allow', ...(always && p.suggestions ? { updatedPermissions: p.suggestions } : {}) });
  emit({ type: 'permission_done', id, allow: !!allow, always: !!always });
  // Approving a plan means "go build it": leave plan mode like the CLI does.
  if (allow && p.toolName === 'ExitPlanMode' && session) {
    session.mode = DEFAULT_MODE;
    await session.q.setPermissionMode(DEFAULT_MODE).catch(() => {});
    emit({ type: 'mode', value: DEFAULT_MODE });
  }
}

function summarizeInput(tool, input = {}) {
  if (input.command) return String(input.command);
  if (input.file_path) return String(input.file_path);
  if (input.pattern) return `${input.pattern}${input.path ? `  in ${input.path}` : ''}`;
  if (input.url) return String(input.url);
  if (input.query) return String(input.query);
  if (input.skill) return String(input.skill);
  if (input.subject) return String(input.subject);
  if (input.description) return String(input.description);
  if (input.prompt) return String(input.prompt).slice(0, 200);
  const s = JSON.stringify(input);
  return s.length > 240 ? s.slice(0, 240) + '…' : s;
}

const clip = (s, n) => (s.length > n ? s.slice(0, n) + `\n… (${s.length - n} more characters)` : s);

function toolEvent(block, parent) {
  const ev = { type: 'tool', id: block.id, name: block.name, input: summarizeInput(block.name, block.input), parent };
  const i = block.input || {};
  if (block.name === 'Edit' && typeof i.old_string === 'string') ev.diff = { old: clip(i.old_string, 6000), new: clip(i.new_string ?? '', 6000) };
  if (block.name === 'Write' && typeof i.content === 'string') ev.diff = { old: null, new: clip(i.content, 6000) };
  if (block.name === 'MultiEdit' && Array.isArray(i.edits)) {
    ev.diff = { old: clip(i.edits.map(e => e.old_string).join('\n⋯\n'), 6000), new: clip(i.edits.map(e => e.new_string).join('\n⋯\n'), 6000) };
  }
  return ev;
}

function resultText(block) {
  const c = block.content;
  if (typeof c === 'string') return c;
  if (Array.isArray(c)) return c.map(x => (x.type === 'text' ? x.text : x.type === 'image' ? '[image]' : '')).join('\n');
  return '';
}
function toolDone(block, parent) {
  return { type: 'tool_done', id: block.tool_use_id, error: !!block.is_error, output: clip(resultText(block), 8000), parent };
}

// Crow's task list, however this Claude Code version keeps it.
function trackTodos(block, s) {
  const i = block.input || {};
  if (block.name === 'TodoWrite' && Array.isArray(i.todos)) {
    todos = i.todos.map(t => ({ text: t.content, status: t.status }));
  } else if (block.name === 'TaskCreate') {
    s.tools.set(block.id, { kind: 'create', subject: i.subject });
    todos.push({ text: i.subject, status: 'pending' });
  } else if (block.name === 'TaskUpdate' && i.taskId) {
    const t = todos.find(t => t.taskId === String(i.taskId));
    if (t) {
      if (i.status === 'deleted') todos = todos.filter(x => x !== t);
      else { if (i.status) t.status = i.status; if (i.subject) t.text = i.subject; }
    }
  } else return;
  emit({ type: 'todos', todos });
}
function linkTaskId(block, s) {
  const pending = s.tools.get(block.tool_use_id);
  if (pending?.kind !== 'create') return;
  const n = resultText(block).match(/#?(\d+)/)?.[1];
  const t = todos.find(t => t.text === pending.subject && !t.taskId);
  if (t && n) t.taskId = n;
}

async function pump(s) {
  for await (const msg of s.q) {
    if (s !== session) return;                                   // superseded by a new session
    switch (msg.type) {
      case 'system':
        if (msg.subtype === 'init') {
          s.id = msg.session_id;
          fs.writeFileSync(LAST_SESSION_FILE, msg.session_id);
          emit({ type: 'init', id: msg.session_id, model: msg.model, style: msg.output_style });
        }
        if (msg.subtype === 'local_command_output') emit({ type: 'command_output', text: clip(msg.content, 12000) });
        break;
      case 'stream_event': {
        if (msg.parent_tool_use_id) break;                        // a subagent's words stay inside its step
        const ev = msg.event;
        if (ev.type === 'content_block_start' && ev.content_block?.type === 'text') emit({ type: 'text_start' });
        if (ev.type === 'content_block_start' && ev.content_block?.type === 'thinking') emit({ type: 'thinking' });
        if (ev.type === 'content_block_delta' && ev.delta?.type === 'text_delta') {
          s.streamedText = true;
          emit({ type: 'text', text: ev.delta.text });
        }
        break;
      }
      case 'assistant':
        for (const block of msg.message.content || []) {
          // Replies stream in as deltas above. Slash commands like /context answer
          // in one whole block with no stream, so show those from here.
          if (block.type === 'text' && !msg.parent_tool_use_id) {
            if (!s.streamedText && block.text.trim()) {
              emit({ type: 'text_start' });
              emit({ type: 'text', text: block.text });
            }
            s.streamedText = false;
          }
          if (block.type === 'tool_use') {
            emit(toolEvent(block, msg.parent_tool_use_id));
            if (!msg.parent_tool_use_id) trackTodos(block, s);
          }
        }
        break;
      case 'user': {
        const content = Array.isArray(msg.message?.content) ? msg.message.content : [];
        for (const block of content) {
          if (block.type !== 'tool_result') continue;
          emit(toolDone(block, msg.parent_tool_use_id));
          if (!msg.parent_tool_use_id) linkTaskId(block, s);
        }
        break;
      }
      case 'result':
        s.busy = false;
        emit({
          type: 'result',
          ok: s.interrupted || (msg.subtype === 'success' && !msg.is_error),
          interrupted: s.interrupted,
          ms: msg.duration_ms,
          error: msg.subtype !== 'success' ? msg.subtype : null,
        });
        s.interrupted = false;
        emit({ type: 'busy', busy: false });
        refreshBoard();
        break;
    }
  }
}

// ---------------------------------------------------------------- sending

const MAX_ATTACHMENT_BYTES = 20 * 1024 * 1024;
const IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp']);

// Attachments arrive as base64 from the browser and become content blocks:
// images → image, PDFs → document, anything textual → a text block with its contents.
function attachmentBlocks(files = []) {
  const blocks = [], shown = [], problems = [];
  let total = 0;
  for (const f of files) {
    const bytes = Math.floor((f.data?.length || 0) * 3 / 4);
    total += bytes;
    if (total > MAX_ATTACHMENT_BYTES) { problems.push(`${f.name}: over the 20 MB limit`); continue; }
    if (IMAGE_TYPES.has(f.type)) {
      blocks.push({ type: 'image', source: { type: 'base64', media_type: f.type, data: f.data } });
      shown.push({ name: f.name, kind: 'image', preview: bytes < 1_500_000 ? `data:${f.type};base64,${f.data}` : null });
    } else if (f.type === 'application/pdf') {
      blocks.push({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: f.data }, title: f.name });
      shown.push({ name: f.name, kind: 'document' });
    } else if (f.type.startsWith('text/') || /\.(md|txt|csv|json|js|mjs|ts|py|sh|html|css|ya?ml)$/i.test(f.name)) {
      const text = Buffer.from(f.data, 'base64').toString('utf8');
      blocks.push({ type: 'text', text: `<attached file: ${f.name}>\n${text}\n</attached file>` });
      shown.push({ name: f.name, kind: 'text' });
    } else problems.push(`${f.name}: can't attach this type (${f.type || 'unknown'})`);
  }
  return { blocks, shown, problems };
}

function send({ text = '', files = [] }) {
  const { blocks, shown, problems } = attachmentBlocks(files);
  for (const p of problems) emit({ type: 'error', text: p });
  if (!text.trim() && !blocks.length) return;
  if (!session) startSession(lastDeadSession ? { resume: lastDeadSession } : {});
  const uuid = crypto.randomUUID();
  session.busy = true;
  emit({ type: 'user', text, uuid, ts: Date.now(), files: shown });
  emit({ type: 'busy', busy: true });
  const content = blocks.length ? [...blocks, ...(text.trim() ? [{ type: 'text', text }] : [])] : text;
  session.inbox.push({
    type: 'user',
    uuid,
    message: { role: 'user', content },
    parent_tool_use_id: null,
  });
}

// "Rewind files to here": first a dry run so Korn sees what would change.
// A real rewind doesn't list its files, so the confirmation reuses the preview's.
const rewindPreviews = new Map();
async function rewind({ uuid, confirm }) {
  if (!session || !uuid) return;
  try {
    const r = await session.q.rewindFiles(uuid, { dryRun: !confirm });
    let files = (r.filesChanged || []).map(f => f.replace(HOME, '~'));
    if (!confirm) rewindPreviews.set(uuid, files);
    else if (!files.length) files = rewindPreviews.get(uuid) || [];
    emit({
      type: confirm ? 'rewound' : 'rewind_preview', uuid,
      canRewind: r.canRewind, error: r.error || null,
      files, insertions: r.insertions || 0, deletions: r.deletions || 0,
    });
  } catch (err) {
    emit({ type: 'rewind_preview', uuid, canRewind: false, error: err.message, files: [] });
  }
}

// ---------------------------------------------------------------- voice
// The mic button records in the browser; the clip arrives here as base64 and
// whisper (on this Mac, offline) turns it into text, which goes in as a normal
// message tagged [voice]. whisper-server keeps the model loaded between clips,
// and its short audio window (-ac 768, about 15 s) is what makes a clip take
// ~2 s instead of ~5 s. A longer clip would be cut off there, so it goes
// through whisper-cli with the full window instead.
const WHISPER_MODEL = path.join(HOME, 'ggml-large-v3-turbo.bin');
const WHISPER_PORT = PORT + 1;
const SHORT_CLIP_MS = 14000;
// The words whisper should expect, so "TAS 40" doesn't come out as "tasks forty".
const WHISPER_PROMPT = 'Crow, Korn. AC311, BA202, TAS 16, TAS 40, TAS 36, PPE, investment property, impairment, revaluation surplus, OCI, depreciation, carrying amount, fair value.';
// What whisper "hears" in silence or a cough.
const NOT_SPEECH = /^(\[.*\]|\(.*\)|thank you\.?|thanks for watching!?|you|ขอบคุณ(ครับ|ค่ะ)?)$/i;
// A helper process on its own port (whisper for hearing, Kokoro for speaking):
// started on first use, kept running so its model stays loaded, killed with the Room.
// start() resolves once the port answers; if the process dies, the next start() respawns it.
const services = [];
function localService(name, port, cmd, args, opts = {}) {
  const url = `http://127.0.0.1:${port}/`;
  const svc = { name, url, proc: null, ready: null };
  svc.start = () => {
    if (svc.ready) return svc.ready;
    const ready = svc.ready = (async () => {
      try { await fetch(url); return; } catch {}       // one left running from before: reuse it
      const proc = svc.proc = spawn(cmd, args, { stdio: 'ignore', ...opts });
      proc.on('exit', () => { if (svc.ready === ready) svc.ready = null; });
      for (let i = 0; i < 60; i++) {
        if (proc.exitCode !== null) throw new Error(`${name} stopped while starting`);
        try { await fetch(url); return; } catch {}
        await new Promise(r => setTimeout(r, 500));
      }
      proc.kill();
      throw new Error(`${name} took too long to start`);
    })();
    ready.catch(() => { if (svc.ready === ready) svc.ready = null; });
    return ready;
  };
  services.push(svc);
  return svc;
}
const whisper = localService('whisper-server', WHISPER_PORT, 'whisper-server', ['-m', WHISPER_MODEL, '--host', '127.0.0.1',
  '--port', String(WHISPER_PORT), '-l', 'auto', '-nt', '--convert', '-bo', '1', '-ac', '768'], { cwd: os.tmpdir() });
const startWhisper = whisper.start;

// The speaking voice: Kokoro (ui/tts.py, its own venv). A sentence of up to ~9
// words comes back in under a second. If it can't run, /tts answers 503 and the
// browser falls back to its built-in voice.
const TTS_PORT = PORT + 2;
const TTS_PYTHON = path.join(HOME, '.kokoro-venv/bin/python');
const tts = localService('Kokoro', TTS_PORT, TTS_PYTHON, [path.join(HERE, 'tts.py'), String(TTS_PORT)]);

async function speakProxy(req, res) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    if ((size += c.length) > 64 * 1024) { res.writeHead(413).end(); return; }   // a sentence, not a book
    chunks.push(c);
  }
  try {
    await tts.start();
    const r = await fetch(`${tts.url}tts`, { method: 'POST', body: Buffer.concat(chunks), headers: { 'content-type': 'application/json' } });
    const buf = Buffer.from(await r.arrayBuffer());
    res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'audio/wav' }).end(buf);
  } catch (err) {
    res.writeHead(503, { 'content-type': 'text/plain' }).end(`voice unavailable: ${err.message}`);
  }
}
// Toggles macOS's own Accessibility > Display > Color Filters, system-wide (not just this page).
// Uses System Events UI scripting — the sanctioned Apple automation surface, gated behind a
// one-time Accessibility permission grant to this node process (Terminal, if run via crow-room.sh).
// That permission wall is a feature, not friction: it's why this is more trustworthy than a tool
// like `nightlight`, which flips the same setting through an undocumented private framework with
// no permission prompt at all.
const NIGHTSHIFT_SCRIPT = `
try
  do shell script "open 'x-apple.systempreferences:com.apple.Accessibility-Settings.extension?Display'"
  delay 1.2
  tell application "System Events"
    tell process "System Settings"
      set frontmost to true
      delay 0.3
      -- "Color Filters" lives in the Display pane as a checkbox or toggle; find it by name
      -- wherever it sits in the current pane's UI tree, since the exact nesting shifts between
      -- macOS versions.
      set hits to (every checkbox of (entire contents of front window) whose name contains "Color Filters")
      if (count of hits) is 0 then
        set hits to (every UI element of (entire contents of front window) whose name contains "Color Filters" and role is "AXCheckBox")
      end if
      if (count of hits) > 0 then
        click item 1 of hits
        return "ok"
      else
        return "not_found"
      end if
    end tell
  end tell
on error errMsg
  return "error: " & errMsg
end try
`;
async function toggleSystemNightshift(res) {
  try {
    const out = await run('osascript', ['-e', NIGHTSHIFT_SCRIPT]);
    const result = out.toString().trim();
    const ok = result === 'ok';
    res.writeHead(ok ? 200 : 502, { 'content-type': 'application/json' }).end(JSON.stringify({ ok, result }));
  } catch (err) {
    res.writeHead(502, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, result: err.message }));
  }
}

// They're separate processes; they must not outlive the Room.
process.on('exit', () => { for (const s of services) s.proc?.kill(); });
// (Not SIGHUP: crow-room.sh starts the Room under nohup, and a handler would undo that.)
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit());

function run(cmd, args) {
  return new Promise((resolve, reject) => execFile(cmd, args, { timeout: 120000, maxBuffer: 8 << 20 },
    (err, out) => (err ? reject(err) : resolve(out))));
}

async function transcribe(buf, mime, ms) {
  const ext = mime.includes('mp4') ? 'mp4' : mime.includes('ogg') ? 'ogg' : 'webm';
  if (ms <= SHORT_CLIP_MS) {
    await startWhisper();
    const form = new FormData();
    form.append('file', new Blob([buf], { type: mime }), `clip.${ext}`);
    form.append('response_format', 'json');
    form.append('prompt', WHISPER_PROMPT);
    const r = await fetch(`http://127.0.0.1:${WHISPER_PORT}/inference`, { method: 'POST', body: form });
    if (!r.ok) throw new Error(`whisper answered ${r.status}`);
    return (await r.json()).text || '';
  }
  const base = path.join(os.tmpdir(), `crow-voice-${crypto.randomUUID()}`);
  fs.writeFileSync(`${base}.${ext}`, buf);
  try {
    await run('ffmpeg', ['-loglevel', 'error', '-y', '-i', `${base}.${ext}`, '-ac', '1', '-ar', '16000', '-c:a', 'pcm_s16le', `${base}.wav`]);
    return await run('whisper-cli', ['-m', WHISPER_MODEL, '-f', `${base}.wav`, '-l', 'auto', '-nt', '-np', '--prompt', WHISPER_PROMPT]);
  } finally {
    for (const e of [ext, 'wav']) fs.rmSync(`${base}.${e}`, { force: true });
  }
}

async function voice(m) {
  if (typeof m.audio !== 'string' || !m.audio) return;
  const ms = Number(m.ms) || 0, mime = typeof m.mime === 'string' ? m.mime : 'audio/webm';
  if (ms < 400) return broadcast({ type: 'voice', state: 'empty' });
  broadcast({ type: 'voice', state: 'transcribing' });
  let text;
  try {
    text = (await transcribe(Buffer.from(m.audio, 'base64'), mime, ms)).replace(/\s+/g, ' ').trim();
  } catch (err) {
    return broadcast({ type: 'voice', state: 'error', text: `Couldn't transcribe that: ${err.message}` });
  }
  if (!text || NOT_SPEECH.test(text)) return broadcast({ type: 'voice', state: 'empty' });
  broadcast({ type: 'voice', state: 'done' });
  send({ text: `[voice] ${text}` });
}

// ---------------------------------------------------------------- @-mentions
// The repo's tracked files (minus its memory mirror) plus the live memory folder.

let fileIndex = { at: 0, list: [] };
function listFiles() {
  if (Date.now() - fileIndex.at < 60000) return Promise.resolve(fileIndex.list);
  return new Promise(resolve => {
    execFile('git', ['-C', REPO, 'ls-files'], { timeout: 5000, maxBuffer: 8 << 20 }, (err, out) => {
      const repoFiles = err ? [] : out.split('\n').filter(f => f && !f.startsWith('memory/'));
      let mem = [];
      try { mem = fs.readdirSync(MEMORY).filter(f => f.endsWith('.md')).map(f => path.join(MEMORY, f).replace(HOME, '~')); } catch {}
      fileIndex = { at: Date.now(), list: [...mem, ...repoFiles] };
      resolve(fileIndex.list);
    });
  });
}
async function findFiles(q) {
  const needle = (q || '').toLowerCase();
  const list = await listFiles();
  const scored = [];
  for (const f of list) {
    const lower = f.toLowerCase(), base = path.basename(lower);
    const score = !needle ? 1 : base.startsWith(needle) ? 3 : base.includes(needle) ? 2 : lower.includes(needle) ? 1 : 0;
    if (score) scored.push([score, f]);
  }
  return scored.sort((a, b) => b[0] - a[0] || a[1].length - b[1].length).slice(0, 12).map(([, f]) => ({
    path: f, label: f.startsWith('~/.claude/') ? `memory/${path.basename(f)}` : f,
  }));
}

// ---------------------------------------------------------------- the board
// Everything on the right-hand panel comes from files Crow already maintains.

function readSafe(p) { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } }

function bangkokToday() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Bangkok' });  // YYYY-MM-DD
}

function upcomingEvents() {
  const today = bangkokToday();
  const t0 = Date.parse(today);
  return readSafe(path.join(MEMORY, 'reference_upcoming_events.md'))
    .split('\n')
    .map(l => l.match(/^(\d{4}-\d{2}-\d{2}) \| (.+)$/))
    .filter(Boolean)
    .map(([, date, title]) => ({ date, title, days: Math.round((Date.parse(date) - t0) / 86400000), samneang: /samneang/i.test(title) }))
    .filter(e => e.days >= 0)
    .sort((a, b) => a.date.localeCompare(b.date))
    // the next five, plus every Samneang deadline past them (his ask, 9 Dec)
    .filter((e, i) => i < 5 || e.samneang);
}

function sitrepStatus() {
  const text = readSafe(path.join(MEMORY, 'sitrep.md'));
  const m = text.match(/## 🚪 Current status\n([\s\S]*?)(?=\n## )/);
  return m ? m[1].trim() : '';
}

function ghostCards() {
  return new Promise(resolve => {
    execFile('python3', [path.join(REPO, 'bin/ghost.py'), 'list'], { timeout: 5000 }, (err, out) => {
      if (err) return resolve({ due: 0, next: null, passed: 0, deckTotal: 0 });
      const today = bangkokToday();
      const cards = out.split('\n')
        .map(l => l.match(/^\s*(\d+)\s+(\d{4}-\d{2}-\d{2})\s+box (\d)\s+\[([^\]]+)\]\s+(.+)$/))
        .filter(Boolean)
        .map(([, line, date, box, subject, q]) => ({ line: +line, date, box: +box, subject, q }));
      const due = cards.filter(c => c.date <= today);
      const upcoming = cards.filter(c => c.date > today).sort((a, b) => a.date.localeCompare(b.date));
      // for the plum blossom: how much of the whole deck (retired cards included) has been passed at least once
      const deck = readSafe(path.join(MEMORY, 'ghost_deck.md')).split('\n').map(l => l.match(/^- \d{4}-\d{2}-\d{2} \| box (\d) \|/)).filter(Boolean);
      const passed = deck.filter(([, box]) => +box >= 2).length;
      resolve({ due: due.length, total: cards.length, next: due[0] || upcoming[0] || null, passed, deckTotal: deck.length });
    });
  });
}

// ---------------------------------------------------------------- the MCQ log (the pixel tube)
// Every MCQ Crow grades in chat gets logged (bin/mcq.py add correct|wrong <topic>).
// The tube between the hoop and the book pile fills to the rolling % correct
// over the last MCQ_WINDOW answers (or however many exist, if fewer).
const MCQ_LOG = path.join(MEMORY, 'mcq_log.md');
const MCQ_WINDOW = 20;
function mcqStats() {
  const rows = readSafe(MCQ_LOG).split('\n').map(l => l.match(/^- \d{4}-\d{2}-\d{2} \d{2}:\d{2} \| (correct|wrong) \| (.+)$/)).filter(Boolean);
  const last = rows.slice(-MCQ_WINDOW);
  if (!last.length) return { pct: null, correct: 0, total: 0 };
  const correct = last.filter(([, r]) => r === 'correct').length;
  return { pct: Math.round((100 * correct) / last.length), correct, total: last.length };
}

// Same log, but EVERY row ever graded (no rolling window) — Korn's ask 22 Nov:
// a basketball-practice-style scoreboard (made/attempted + a horizontal FG% bar)
// that doesn't "forget" early misses the way the rolling tube does. Parked v1,
// built alongside the existing tube (not replacing it) — see pixel/fgboard.js.
function mcqAllStats() {
  const rows = readSafe(MCQ_LOG).split('\n').map(l => l.match(/^- \d{4}-\d{2}-\d{2} \d{2}:\d{2} \| (correct|wrong) \| (.+)$/)).filter(Boolean);
  if (!rows.length) return { pct: null, correct: 0, total: 0 };
  const correct = rows.filter(([, r]) => r === 'correct').length;
  return { pct: Math.round((100 * correct) / rows.length), correct, total: rows.length };
}

// ---------------------------------------------------------------- the water log (the plum blossom)
// Every finished task waters the flower: a ghost card passed, a training session
// done, a said/did item kept. One blossom per watering this week (Mon–Sun, Bangkok).
const WATER_LOG = path.join(MEMORY, 'water_log.md');
const LEDGER = path.join(MEMORY, 'ledger_said_did.md');
const LEDGER_ROW = /^- \[(.)\] (\d{4}-\d{2}-\d{2}) → (\d{4}-\d{2}-\d{2}) \| (.+)$/;
const TRAINING_FROM = '2026-10-05';   // training tasks start the Monday after the last midterm

function waterRows() {
  return readSafe(WATER_LOG).split('\n').map(l => l.match(/^- (\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}) \| (\w+) \| (.+)$/)).filter(Boolean)
    .map(([, date, time, kind, what]) => ({ date, time, kind, what }));
}
function weekStart(today) {
  const d = new Date(today + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}
function trainingToday(today) {
  if (today < TRAINING_FROM) return null;
  try { return JSON.parse(readSafe(path.join(HERE, 'road-plan.json'))).sessions.find(s => s.date === today) || null; } catch { return null; }
}
function ledgerDue(today) {
  return readSafe(LEDGER).split('\n').map((l, i) => ({ line: i + 1, m: l.match(LEDGER_ROW) }))
    .filter(({ m }) => m && m[1] === ' ' && m[3] <= today)
    .map(({ line, m }) => ({ kind: 'ledger', id: line, text: m[4], due: m[3] }));
}
function water(ghost) {
  const today = bangkokToday(), rows = waterRows(), from = weekStart(today);
  const tasks = [];
  if (ghost?.next && ghost.due > 0) tasks.push({ kind: 'ghost' });
  const t = trainingToday(today);
  if (t) tasks.push({ kind: 'training', id: today, text: t.title, done: rows.some(r => r.kind === 'training' && r.date === today) });
  tasks.push(...ledgerDue(today));
  return { week: rows.filter(r => r.date >= from).length, tasks, last: rows.at(-1) || null, goals: goals() };
}
// Today's goals (bin/goals.py → goals_today.md): one blossom slot per goal on the
// flower. "Bed by 23:30" is settled at the next session, so it gets no slot today.
// A day runs 05:00 → 05:00 Bangkok, like goals.py.
const GOALS_LOG = path.join(MEMORY, 'goals_today.md');
function goalDay() {
  return new Date(Date.now() + (7 - 5) * 3600e3).toISOString().slice(0, 10);
}
function goals() {
  const day = goalDay(), rows = readSafe(GOALS_LOG).split('\n')
    .map(l => l.match(/^- (\d{4}-\d{2}-\d{2}) \| (.+?) \| (open|done|missed|unknown|closed)$/)).filter(m => m && m[1] === day);
  const list = rows.filter(m => m[3] !== 'closed').map((m, i) => ({ n: i + 1, text: m[2], status: m[3], slot: m[2] !== 'Bed by 23:30' }));
  const slots = list.filter(g => g.slot);
  return { day, list, closed: rows.some(m => m[3] === 'closed'), total: slots.length, done: slots.filter(g => g.status === 'done').length };
}
function addWater(kind, what) {
  return new Promise(resolve => execFile('python3', [path.join(REPO, 'bin/water.py'), 'add', kind, what], { timeout: 5000 }, () => resolve()));
}
// A swipe on a goal card: dismissed (goals.py miss) or unknown. No blossom either way.
async function settleGoal(m) {
  const cmd = { missed: 'miss', unknown: 'unknown' }[m.status], g = goals();
  if (!cmd || !Number.isInteger(m.id) || g.closed || g.list[m.id - 1]?.status !== 'open') return false;
  await new Promise(resolve => execFile('python3', [path.join(REPO, 'bin/goals.py'), cmd, String(m.id)], { timeout: 5000 }, () => resolve()));
  return true;
}
// A Done button on the board: training for today, or a said/did line kept.
async function markDone(m) {
  const today = bangkokToday();
  if (m.kind === 'goal' && Number.isInteger(m.id)) {
    const g = goals();
    if (g.closed || g.list[m.id - 1]?.status !== 'open') return false;
    await new Promise(resolve => execFile('python3', [path.join(REPO, 'bin/goals.py'), 'done', String(m.id)], { timeout: 5000 }, () => resolve()));
    return true;
  }
  if (m.kind === 'training') {
    const t = trainingToday(today);
    if (!t || m.id !== today || waterRows().some(r => r.kind === 'training' && r.date === today)) return false;
    await addWater('training', t.title);
    return true;
  }
  if (m.kind === 'ledger' && Number.isInteger(m.id)) {
    const lines = readSafe(LEDGER).split('\n'), row = lines[m.id - 1]?.match(LEDGER_ROW);
    if (!row || row[1] !== ' ' || row[3] > today) return false;
    lines[m.id - 1] = lines[m.id - 1].replace('- [ ]', '- [x]');
    fs.writeFileSync(LEDGER, lines.join('\n'));
    await addWater('ledger', row[4].slice(0, 80));
    return true;
  }
  return false;
}

let board = null;
async function refreshBoard() {
  const ghost = await ghostCards();
  board = { events: upcomingEvents(), status: sitrepStatus(), ghost, water: water(ghost), mcq: mcqStats(), mcqAll: mcqAllStats(), at: Date.now() };
  emit({ type: 'board', board });
}

// ---------------------------------------------------------------- http + ws

const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.md': 'text/plain; charset=utf-8' };
// Served from node_modules so the page works offline and skips two CDN round trips.
const VENDOR = {
  '/vendor/marked.js': 'node_modules/marked/lib/marked.umd.js',
  '/vendor/purify.js': 'node_modules/dompurify/dist/purify.min.js',
};
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'POST' && url.pathname === '/tts') {
    // Same rule as the socket: only the Room's own page may use it.
    if (!ALLOWED_ORIGINS.has(req.headers.origin)) { res.writeHead(403).end(); return; }
    speakProxy(req, res);
    return;
  }
  if (req.method === 'POST' && url.pathname === '/nightshift') {
    if (!ALLOWED_ORIGINS.has(req.headers.origin)) { res.writeHead(403).end(); return; }
    toggleSystemNightshift(res);
    return;
  }
  const file = VENDOR[url.pathname] ? path.join(HERE, VENDOR[url.pathname])
    : path.join(HERE, 'public', url.pathname === '/' ? 'index.html' : url.pathname);
  if (!VENDOR[url.pathname] && !file.startsWith(path.join(HERE, 'public') + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  });
});

// Only this page may connect. Without the check, any website open in the
// browser could open a socket to localhost and drive Crow, tools included.
const ALLOWED_ORIGINS = new Set([`http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`]);
const wss = new WebSocketServer({
  server,
  maxPayload: 32 * 1024 * 1024,                     // room for attachments
  verifyClient: ({ origin }) => ALLOWED_ORIGINS.has(origin),
});
wss.on('connection', ws => {
  ws.send(JSON.stringify(replayEvent()));
  ws.on('message', async raw => {
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    switch (m.type) {
      case 'send':
        if (typeof m.text === 'string') send({ text: m.text, files: Array.isArray(m.files) ? m.files : [] });
        break;
      case 'interrupt':
        if (session?.busy) { session.interrupted = true; session.q.interrupt().catch(() => {}); }
        break;
      case 'new': startSession(); break;
      case 'board': refreshBoard(); break;
      case 'water':
        if (await markDone(m)) refreshBoard();
        break;
      case 'goal':
        if (await settleGoal(m)) refreshBoard();
        break;
      case 'model': setModel(m.value); break;
      case 'mode': setMode(m.value); break;
      case 'permission': answerPermission(m); break;
      case 'rewind': rewind(m); break;
      case 'voice': voice(m); break;
      case 'voice_warm':   // the mic went live: load both models while he talks
        startWhisper().catch(() => {});
        tts.start().catch(() => {});
        break;
      case 'files':
        ws.send(JSON.stringify({ type: 'files', q: m.q, files: await findFiles(m.q) }));
        break;
    }
  });
});

server.listen(PORT, '127.0.0.1', () => {
  const resume = process.argv.includes('--resume') ? readSafe(LAST_SESSION_FILE).trim() : '';
  startSession(resume ? { resume } : {});
  refreshBoard();
  console.log(`Crow Room → http://localhost:${PORT}${resume ? `  (resuming ${resume})` : ''}`);
});

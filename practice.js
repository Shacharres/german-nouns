"use strict";

/* ------------------------------------------------------------------ *
 *  Practice mode: a random mix of A1.1 exercises.
 *  Data: practice-vocab.js, practice-verbs.js, practice-sentences.js
 *  Uses helpers from app.js (esc, fold, diffHtml, buildWord) and
 *  verbs.js (splitFin, regularVerbData, conjugate).
 * ------------------------------------------------------------------ */

const P_PERSONS = ["ich", "du", "er", "wir", "ihr", "sie"];

const P_SUBJECTS = [
  { t: "ich", p: 0 }, { t: "du", p: 1 }, { t: "er", p: 2 }, { t: "sie", label: "sie (she)", p: 2 },
  { t: "wir", p: 3 }, { t: "ihr", p: 4 }, { t: "sie", label: "sie (they)", p: 5 }, { t: "Sie", label: "Sie (formal)", p: 5 },
  { t: "Eva", p: 2 }, { t: "Tom", p: 2 }, { t: "mein Bruder", p: 2 }, { t: "meine Freundin", p: 2 },
  { t: "Anna und Paul", p: 5 }, { t: "meine Eltern", p: 5 }
];
const P_TIMES = ["heute", "morgen", "jetzt", "am Samstag", "am Wochenende", "abends", "manchmal"];
const P_TIME_RE = /heute|morgen|jetzt|uhr|samstag|wochenende|abend|tag|früh|spät|mittag|lange|manchmal|immer|oft|nie/i;

const P_TYPES = [
  { key: "translate", label: "Translate a sentence (English → German)", weight: 3 },
  { key: "build", label: "Build a sentence from blocks", weight: 3 },
  { key: "perfekt", label: "Build a sentence in the Perfekt (past)", weight: 2.5 },
  { key: "conj", label: "Conjugate a verb", weight: 2 },
  { key: "gap", label: "Fill the gap (verb form in a sentence)", weight: 2 },
  { key: "vocab", label: "Vocabulary (type the meaning)", weight: 3 },
  { key: "vocabmc", label: "Vocabulary (multiple choice)", weight: 1.5 },
  { key: "article", label: "der, die or das? (nouns from the Nouns tab)", weight: 1 },
  { key: "numbers", label: "Numbers (0–100, sometimes higher)", weight: 1 }
];

function pCap(s) { s = String(s).trim(); return s ? s[0].toUpperCase() + s.slice(1) : s; }
function pPick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pShuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function pLines(text) {
  return String(text || "").split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith("#"));
}

/* ---------- parsing the editable files ---------- */

function parseVocab(text) {
  const out = [];
  for (const line of pLines(text)) {
    const i = line.indexOf("=");
    if (i < 0) continue;
    const de = line.slice(0, i).trim();
    const en = line.slice(i + 1).split("/").map(s => s.trim()).filter(Boolean);
    if (de && en.length) out.push({ de, en });
  }
  return out;
}

function parseVerbs(text) {
  const verbs = [], problems = [];
  for (const line of pLines(text)) {
    const i = line.indexOf("=");
    if (i < 0) { problems.push(line); continue; }
    const inf = line.slice(0, i).trim();
    const parts = line.slice(i + 1).split("|");
    const en = (parts[0] || "").trim();
    const formsTxt = (parts[1] || "").trim();
    const ppm = (parts[3] || "").trim().match(/^(hat|ist)\s+(\S.*)$/i);
    const pp = ppm ? { aux: ppm[1].toLowerCase() === "ist" ? "sein" : "haben", part: ppm[2].trim() } : null;
    const comps = (parts[2] || "").split("/").map(s => s.trim()).filter(Boolean);
    let forms = null;
    if (formsTxt) {
      const f = formsTxt.split(",").map(s => s.trim().replace(/\s+/g, " "));
      if (f.length === 6 && f.every(Boolean)) forms = f;
    } else if (typeof regularVerbData === "function") {
      const info = regularVerbData(inf.toLowerCase());
      if (info) {
        const c = conjugate(info, inf.toLowerCase(), false);
        forms = P_PERSONS.map(p => c.pres[p]);
      }
    }
    if (!forms) { problems.push(inf); continue; }
    verbs.push({ inf, en, forms, comps, pp });
  }
  return { verbs, problems };
}

// "Ich möchte einen Tee[, bitte]."  ->  both versions
function expandOptional(s) {
  const m = s.match(/\[([^\]]*)\]/);
  if (!m) return [s];
  const a = s.slice(0, m.index), b = s.slice(m.index + m[0].length);
  return expandOptional(a + m[1] + b).concat(expandOptional(a + b));
}
function tidySentence(s) {
  return pCap(s.replace(/\s+/g, " ").replace(/\s+([,.!?])/g, "$1").replace(/^[,\s]+/, "").trim());
}

function parseSentences(text) {
  const trans = [], build = [], perf = [];
  for (const line of pLines(text)) {
    const isB = /^B:/i.test(line), isP = /^P:/i.test(line);
    if (isP) {
      const f = line.slice(2).split("=").map(x => x.trim());
      if (f.length < 3) continue;
      const answers = [];
      for (const a of f.slice(2).join("=").split("|").map(x => x.trim()).filter(Boolean))
        for (const x of expandOptional(a)) { const t = tidySentence(x); if (t && !answers.includes(t)) answers.push(t); }
      const blocks = f[1].split(";").map(x => x.trim()).filter(Boolean);
      if (f[0] && blocks.length && answers.length) perf.push({ en: f[0], blocks, answers });
      continue;
    }
    const body = isB ? line.slice(2).trim() : line;
    const i = body.indexOf("=");
    if (i < 0) continue;
    const left = body.slice(0, i).trim();
    const answers = [];
    for (const a of body.slice(i + 1).split("|").map(s => s.trim()).filter(Boolean))
      for (const x of expandOptional(a)) { const t = tidySentence(x); if (t && !answers.includes(t)) answers.push(t); }
    if (!left || !answers.length) continue;
    if (isB) build.push({ blocks: left.split(";").map(s => s.trim()).filter(Boolean), answers });
    else trans.push({ en: left, answers });
  }
  return { trans, build, perf };
}

/* ---------- checking answers ---------- */

function normDe(s) {
  return String(s).replace(/[’`´]/g, "'").replace(/[„“”"«»]/g, "")
    .replace(/\.{2,}|…|_+/g, " ").replace(/[.,!?;:¡¿–—]+/g, " ").replace(/\s+/g, " ").trim();
}

// -> { ok, exact, best }   exact=false means accepted but capitals/umlauts differ
function checkDe(input, answers) {
  const u = normDe(input);
  if (u) {
    for (const a of answers) if (normDe(a) === u) return { ok: true, exact: true, best: a };
    for (const a of answers) if (fold(normDe(a)) === fold(u)) return { ok: true, exact: false, best: a };
  }
  let best = answers[0], score = -1;
  for (const a of answers) {
    const s = diffHtml(String(input).trim(), a).lcs;
    if (s > score) { score = s; best = a; }
  }
  return { ok: false, best };
}

function normEn(s) {
  let t = String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:]/g, " ").replace(/\s+/g, " ").trim();
  for (let k = 0; k < 2; k++) t = t.replace(/^(to|the|a|an) /, "");
  return t;
}
// "in the morning(s)" -> ["in the morning", "in the mornings"]
function enVariants(s) {
  const without = normEn(s.replace(/\([^)]*\)/g, " "));
  const inline = normEn(s.replace(/[()]/g, ""));
  return without === inline ? [without] : [without, inline];
}
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function checkEn(input, meanings) {
  const u = normEn(input);
  if (!u) return { ok: false };
  for (const m of meanings) if (enVariants(m).includes(u)) return { ok: true, exact: true, best: m };
  if (u.length >= 5)
    for (const m of meanings) if (enVariants(m).some(v => lev(v, u) <= 1)) return { ok: true, exact: false, typo: true, best: m };
  return { ok: false };
}

const NUM_ONES = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const NUM_TENS = { 2: "zwanzig", 3: "dreißig", 4: "vierzig", 5: "fünfzig", 6: "sechzig", 7: "siebzig", 8: "achtzig", 9: "neunzig" };
function numWords(n) {
  if (n < 13) return [NUM_ONES[n]];
  if (n < 20) return [({ 16: "sechzehn", 17: "siebzehn" })[n] || NUM_ONES[n % 10] + "zehn"];
  if (n < 100) {
    const o = n % 10, t = NUM_TENS[Math.floor(n / 10)];
    return [o ? (o === 1 ? "ein" : NUM_ONES[o]) + "und" + t : t];
  }
  const h = Math.floor(n / 100), r = n % 100, rest = r ? numWords(r)[0] : "";
  return h === 1 ? ["hundert" + rest, "einhundert" + rest] : [NUM_ONES[h] + "hundert" + rest];
}
function normNum(s) { return fold(String(s).replace(/[\s\-.]/g, "")); }

/* ---------- sentence making from the verb list ---------- */

// kind: "statement" | "question" | "inversion"
function makeSentence(subj, form, comp, kind, time) {
  const { fin, part } = splitFin(form);
  let words;
  if (kind === "question") words = [fin, subj.t, comp, part];
  else if (kind === "inversion") words = [time, fin, subj.t, comp, part];
  else words = [subj.t, fin, comp, part];
  return pCap(words.filter(Boolean).join(" ")) + (kind === "question" ? "?" : ".");
}

function chooseKind(comp) {
  const r = Math.random();
  if (r < 0.25) return "question";
  if (r < 0.5 && !P_TIME_RE.test(comp)) return "inversion";
  return "statement";
}

/* ---------- exercise generators ---------- */
// Each returns { type, key, intro, promptHtml, blocks?, mode: "text"|"choice", placeholder, answers?,
//                check(input) -> {ok, exact, best, note}, answer, extraHtml, choices? }

function genTranslate(data, pickItem) {
  const s = pickItem(data.sentences.trans, x => "t:" + x.en);
  if (!s) return null;
  return {
    type: "translate", key: "t:" + s.en, intro: "Translate into German",
    promptHtml: esc(s.en), mode: "text", placeholder: "German sentence", long: true,
    answer: s.answers[0], others: s.answers,
    check: input => checkDe(input, s.answers)
  };
}

function genBuild(data, pickItem) {
  const fromFile = data.sentences.build;
  const verbs = data.verbs.filter(v => v.comps.length);
  const useFile = fromFile.length && (!verbs.length || Math.random() < 0.4);
  if (useFile) {
    const b = pickItem(fromFile, x => "b:" + x.answers[0]);
    return {
      type: "build", key: "b:" + b.answers[0], intro: "Make a German sentence from the blocks",
      blocks: b.blocks, mode: "text", placeholder: "German sentence", long: true,
      answer: b.answers[0], others: b.answers,
      check: input => checkDe(input, b.answers)
    };
  }
  if (!verbs.length) return null;
  const v = pickItem(verbs, x => "ba:" + x.inf);
  const subj = pPick(P_SUBJECTS), comp = pPick(v.comps), kind = chooseKind(comp), time = pPick(P_TIMES);
  const answer = makeSentence(subj, v.forms[subj.p], comp, kind, time);
  const lab = subj.label || subj.t;
  const blocks = kind === "inversion" ? [time, lab, v.inf, comp] : kind === "question" ? [lab, v.inf, comp, "?"] : [lab, v.inf, comp];
  return {
    type: "build", key: "ba:" + v.inf, intro: "Make a German sentence from the blocks",
    blocks, mode: "text", placeholder: "German sentence", long: true,
    answer, others: [answer], verb: v,
    check: input => checkDe(input, [answer])
  };
}

function conjTable(v) {
  return `<table class="ptable">${P_PERSONS.map((p, i) =>
    `<tr><td>${p === "er" ? "er / sie / es" : p === "sie" ? "sie / Sie" : p}</td><td>${esc(v.forms[i])}</td></tr>`).join("")}</table>`;
}

const P_PAST_TIMES = ["gestern", "vorgestern", "gestern Abend", "letzte Woche", "am Samstag", "am Wochenende"];
const P_NOT_PAST_RE = /\b(heute|morgen|jetzt)\b/i;

function perfektSentence(subj, v, comp, kind, time) {
  const aux = AUX_FORMS[v.pp.aux][P_PERSONS[subj.p]];
  const words = kind === "question" ? [aux, subj.t, comp, v.pp.part]
    : kind === "inversion" ? [time, aux, subj.t, comp, v.pp.part] : [subj.t, aux, comp, v.pp.part];
  return pCap(words.filter(Boolean).join(" ")) + (kind === "question" ? "?" : ".");
}

function genPerfekt(data, pickItem) {
  const file = data.sentences.perf;
  const verbs = data.verbs.filter(v => v.pp && v.comps.some(c => !P_NOT_PAST_RE.test(c)));
  if (file.length && (!verbs.length || Math.random() < 0.45)) {
    const b = pickItem(file, x => "p:" + x.answers[0]);
    return {
      type: "perfekt", key: "p:" + b.answers[0], intro: "Say it in the Perfekt (past)",
      promptHtml: esc(b.en), blocks: b.blocks, mode: "text", placeholder: "German sentence", long: true,
      answer: b.answers[0], others: b.answers, check: input => checkDe(input, b.answers)
    };
  }
  if (!verbs.length) return null;
  const v = pickItem(verbs, x => "pa:" + x.inf);
  const subj = pPick(P_SUBJECTS), comp = pPick(v.comps.filter(c => !P_NOT_PAST_RE.test(c)));
  const kind = chooseKind(comp), time = pPick(P_PAST_TIMES);
  const answer = perfektSentence(subj, v, comp, kind, time);
  const answers = [answer];
  if (kind === "inversion") {            // "Ich habe gestern gekauft" is just as correct
    const alt = pCap([subj.t, AUX_FORMS[v.pp.aux][P_PERSONS[subj.p]], time, comp, v.pp.part].filter(Boolean).join(" ")) + ".";
    answers.push(alt);
  }
  const lab = subj.label || subj.t;
  const blocks = kind === "inversion" ? [time, lab, v.inf, comp] : kind === "question" ? [lab, v.inf, comp, "?"] : [lab, v.inf, comp];
  return {
    type: "perfekt", key: "pa:" + v.inf, intro: "Say it in the Perfekt (past)",
    blocks, sub: v.en, mode: "text", placeholder: "German sentence", long: true,
    answer, others: answers, check: input => checkDe(input, answers)
  };
}

function genConj(data, pickItem) {
  if (!data.verbs.length) return null;
  const all = [];
  for (const v of data.verbs) for (let i = 0; i < 6; i++) all.push({ v, i });
  const it = pickItem(all, x => "c:" + x.v.inf + ":" + x.i);
  const subjs = P_SUBJECTS.filter(s => s.p === it.i && s.t.split(" ").length === 1);
  const subj = pPick(subjs.length ? subjs : P_SUBJECTS.filter(s => s.p === it.i));
  const form = it.v.forms[it.i];
  return {
    type: "conj", key: "c:" + it.v.inf + ":" + it.i, intro: "Conjugate (Präsens)",
    promptHtml: `${esc(subj.label || subj.t)} <span class="plus">+</span> ${esc(it.v.inf)}`,
    sub: it.v.en, mode: "text", placeholder: "verb form", answer: form,
    hint: form.includes(" ") ? "Separable verb: type both parts, e.g. “stehe auf”." : "",
    extraHtml: conjTable(it.v),
    check: input => {
      let u = normDe(input);
      const lead = new RegExp("^" + subj.t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s+", "i");
      u = u.replace(lead, "");
      return checkDe(u, [form]);
    }
  };
}

function genGap(data, pickItem) {
  const verbs = data.verbs.filter(v => v.comps.length);
  if (!verbs.length) return null;
  const v = pickItem(verbs, x => "g:" + x.inf);
  const subj = pPick(P_SUBJECTS), comp = pPick(v.comps);
  const kind = Math.random() < 0.3 ? "question" : "statement";
  const form = v.forms[subj.p], { part } = splitFin(form);
  const full = makeSentence(subj, form, comp, kind);
  // "Sie ___ Pizza." could be she, they or formal you: accept every form that fits
  const forms = subj.t.toLowerCase() === "sie" ? [...new Set([v.forms[2], v.forms[5]])].sort((a, b) => (a === form ? -1 : b === form ? 1 : 0)) : [form];
  const fulls = forms.map(f => makeSentence(subj, f, comp, kind));
  const words = kind === "question" ? ["___", subj.t, comp, part ? "___" : ""] : [pCap(subj.t), "___", comp, part ? "___" : ""];
  const gapped = words.filter(Boolean).join(" ") + (kind === "question" ? "?" : ".");
  return {
    type: "gap", key: "g:" + v.inf, intro: `Fill the gap with the right form of <b>${esc(v.inf)}</b>`,
    promptHtml: esc(gapped).replace(/___/g, '<span class="gap">___</span>'), sub: v.en, mode: "text", long: true,
    placeholder: part ? "both parts, e.g. stehe auf" : "verb form",
    hint: part ? "Two gaps: type both parts, e.g. “stehe auf”." : "",
    answer: form, others: forms, fullSentence: full,
    check: input => {
      const r = checkDe(input, forms);
      if (r.ok) return r;
      const s = checkDe(input, fulls);
      return s.ok ? Object.assign(s, { best: forms[fulls.indexOf(s.best)] }) : r;
    }
  };
}

function genVocab(data, pickItem) {
  if (!data.vocab.length) return null;
  const w = pickItem(data.vocab, x => "v:" + x.de);
  const toEn = Math.random() < 0.55;
  if (toEn) {
    return {
      type: "vocab", key: "v:" + w.de, intro: "What does this mean in English?",
      promptHtml: esc(w.de), mode: "text", placeholder: "English meaning",
      answer: w.en.join(" / "),
      check: input => {
        // several meanings typed at once ("good / well") are fine too
        const parts = String(input).replace(/\([^)]*\)/g, " ").split(/[\/,;]| or /).map(x => x.trim()).filter(Boolean);
        const r = parts.map(x => checkEn(x, w.en)).find(x => x.ok) || checkEn(input, w.en);
        return { ok: r.ok, exact: r.exact, typo: r.typo, best: w.en.join(" / ") };
      }
    };
  }
  // English -> German: any German word that shares a meaning counts
  const meanings = w.en.map(m => enVariants(m)[0]);
  const accepted = data.vocab.filter(o => o.en.some(m => meanings.includes(enVariants(m)[0]))).map(o => o.de);
  return {
    type: "vocab", key: "v:" + w.de, intro: "How do you say this in German?",
    promptHtml: esc(w.en.join(" / ")), mode: "text", placeholder: "German word",
    answer: w.de, others: accepted,
    check: input => checkDe(input, [w.de].concat(accepted.filter(a => a !== w.de)))
  };
}

function genVocabMC(data, pickItem) {
  if (data.vocab.length < 4) return null;
  const w = pickItem(data.vocab, x => "v:" + x.de);
  const toEn = Math.random() < 0.5;
  const label = o => toEn ? o.en[0] : o.de;
  const mine = new Set(w.en.map(m => enVariants(m)[0]));
  const wrong = pShuffle(data.vocab.filter(o => o !== w && !o.en.some(m => mine.has(enVariants(m)[0]))));
  const opts = [w];
  for (const o of wrong) { if (opts.length >= 4) break; if (!opts.some(x => label(x) === label(o))) opts.push(o); }
  return {
    type: "vocabmc", key: "v:" + w.de, intro: toEn ? "What does this mean?" : "Which German word is it?",
    promptHtml: esc(toEn ? w.de : w.en.join(" / ")), mode: "choice",
    choices: pShuffle(opts).map(o => ({ label: label(o), correct: o === w })),
    answer: toEn ? w.en.join(" / ") : w.de
  };
}

function genArticle(data, pickItem) {
  if (!data.nouns.length) return null;
  const n = pickItem(data.nouns, x => "a:" + x.key);
  return {
    type: "article", key: "a:" + n.key, intro: "der, die or das?",
    promptHtml: `${n.emoji ? `<span class="pemoji">${esc(n.emoji)}</span>` : ""}___ ${esc(n.noun)}`, sub: n.english,
    mode: "choice", choices: ["der", "die", "das"].map(a => ({ label: a, correct: a === n.art, cls: "art-" + a })),
    answer: n.art + " " + n.noun + " → die " + n.plurals.join(" / ")
  };
}

function genNumber() {
  const n = Math.random() < 0.85 ? Math.floor(Math.random() * 101) : 100 + Math.floor(Math.random() * 900);
  const words = numWords(n);
  if (Math.random() < 0.6) {
    return {
      type: "numbers", key: "n:" + n, intro: "Write the number as a German word",
      promptHtml: String(n), mode: "text", placeholder: "e.g. dreiundzwanzig", answer: words[0],
      check: input => {
        const ok = words.some(w => normNum(w) === normNum(input));
        const exact = ok && words.some(w => w === String(input).trim().toLowerCase().replace(/[\s-]/g, ""));
        return { ok, exact, best: words[0] };
      }
    };
  }
  return {
    type: "numbers", key: "n:" + n, intro: "Write this number in digits",
    promptHtml: esc(words[0]), mode: "text", placeholder: "e.g. 23", answer: String(n), inputmode: "numeric",
    check: input => ({ ok: String(input).replace(/\D/g, "") === String(n) && /\d/.test(input), exact: true, best: String(n) })
  };
}

const P_GENERATORS = {
  translate: genTranslate, build: genBuild, perfekt: genPerfekt, conj: genConj, gap: genGap,
  vocab: genVocab, vocabmc: genVocabMC, article: genArticle, numbers: genNumber
};

function loadPracticeData() {
  const v = parseVerbs(typeof PRACTICE_VERBS !== "undefined" ? PRACTICE_VERBS : "");
  const nouns = typeof BUILTIN_WORDS !== "undefined" && typeof buildWord === "function"
    ? BUILTIN_WORDS.map(r => buildWord(r[0], r[1], r[2], r[3], r[4])).filter(Boolean) : [];
  return {
    vocab: parseVocab(typeof PRACTICE_VOCAB !== "undefined" ? PRACTICE_VOCAB : ""),
    verbs: v.verbs, verbProblems: v.problems,
    sentences: parseSentences(typeof PRACTICE_SENTENCES !== "undefined" ? PRACTICE_SENTENCES : ""),
    nouns
  };
}

if (typeof module !== "undefined") {
  module.exports = { parseVocab, parseVerbs, parseSentences, expandOptional, checkDe, checkEn, numWords, makeSentence, P_GENERATORS, loadPracticeData };
}

/* ------------------------------------------------------------------ *
 *  Browser UI
 * ------------------------------------------------------------------ */
if (typeof document !== "undefined" && document.getElementById("tab-practice")) (function () {
  const $ = s => document.querySelector(s);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } }
  };

  const data = loadPracticeData();
  const enabled = Object.assign(Object.fromEntries(P_TYPES.map(t => [t.key, true])), store.get("ptypes", {}));
  const st = { ex: null, phase: "ask", attempts: 0, lastType: null, lastKey: null, session: { n: 0, ok: 0, streak: 0 } };

  // weighted choice: unseen items a bit more often, mastered items fade, mistakes come back
  function pickItem(items, keyFn) {
    if (!items.length) return null;
    const prog = store.get("pprog", {});
    let cands = items.length > 1 ? items.filter(x => keyFn(x) !== st.lastKey) : items;
    if (!cands.length) cands = items;
    const w = cands.map(x => { const p = prog[keyFn(x)]; return p ? Math.pow(0.55, p.s || 0) + 0.05 : 1.5; });
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < cands.length; i++) { r -= w[i]; if (r <= 0) return cands[i]; }
    return cands[cands.length - 1];
  }

  function generate() {
    let types = P_TYPES.filter(t => enabled[t.key]);
    if (!types.length) types = P_TYPES;
    for (let tries = 0; tries < 20; tries++) {
      const pool = types.length > 1 ? types.filter(t => t.key !== st.lastType) : types;
      let r = Math.random() * pool.reduce((a, t) => a + t.weight, 0), type = pool[pool.length - 1];
      for (const t of pool) { r -= t.weight; if (r <= 0) { type = t; break; } }
      const ex = P_GENERATORS[type.key](data, pickItem);
      if (ex) return ex;
    }
    return null;
  }

  const typeLabel = { translate: "Translate", build: "Build a sentence", perfekt: "Perfekt", conj: "Conjugate", gap: "Fill the gap",
    vocab: "Vocabulary", vocabmc: "Vocabulary", article: "Article", numbers: "Numbers" };

  function next() {
    const ex = generate();
    st.ex = ex; st.phase = "ask"; st.attempts = 0;
    $("#presult").hidden = true; $("#presult").innerHTML = "";
    $("#pnext").hidden = true;
    $("#pin").value = "";
    if (!ex) { $("#pprompt").textContent = "No exercises available — check the practice files."; return; }
    st.lastType = ex.type; st.lastKey = ex.key;
    $("#ptype").textContent = typeLabel[ex.type];
    $("#pintro").innerHTML = ex.intro + (ex.type === "build"
      ? `<div class="hint">Keep the other blocks in this order. Conjugate the verb and put it in the right place.${ex.blocks.includes("?") ? " <b>?</b> means: make a question." : ""}</div>`
      : ex.type === "perfekt"
      ? `<div class="hint">Use <b>haben</b> or <b>sein</b> + Partizip II (at the end). The verb comes second in a statement.${ex.blocks.includes("?") ? " <b>?</b> means: make a question." : ""}</div>` : "");
    $("#pprompt").innerHTML = ex.promptHtml || "";
    $("#pprompt").className = ex.long ? "long" : "";
    $("#pprompt").hidden = !ex.promptHtml;
    $("#pblocks").innerHTML = ex.blocks ? ex.blocks.map(b => `<span class="block${b === "?" ? " q" : ""}">${esc(b)}</span>`).join("") : "";
    $("#pblocks").hidden = !ex.blocks;
    $("#psub").textContent = ex.sub || "";
    $("#phint").textContent = ex.hint || "";
    const text = ex.mode === "text";
    $("#pform").hidden = !text;
    $("#pchoices").hidden = text;
    $("#pcheck").disabled = false; $("#pcheck").textContent = "Check";
    $("#pskip").disabled = false; $("#pskip").hidden = false; $("#pskip").textContent = "Show answer";
    if (text) {
      $("#pin").placeholder = ex.placeholder || "";
      $("#pin").setAttribute("inputmode", ex.inputmode || "text");
      $("#pin").disabled = false;
      $("#pin").focus({ preventScroll: true });
    } else {
      $("#pchoices").className = ex.type === "article" ? "three" : "";
      $("#pchoices").innerHTML = ex.choices.map((c, i) =>
        `<button type="button" data-i="${i}" class="${c.cls || ""}"><span class="k">${i + 1}</span>${esc(c.label)}</button>`).join("");
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    }
    renderStats();
  }

  function settle(points) {
    st.phase = "checked";
    const s = st.session;
    s.n++; s.ok += points;
    if (points === 1) s.streak++; else s.streak = 0;
    const ex = st.ex;
    if (ex.type !== "numbers") {
      const prog = store.get("pprog", {});
      const p = prog[ex.key] || { s: 0, c: 0, w: 0 };
      if (points === 1) { p.s++; p.c++; } else if (points === 0.5) p.c += 0.5; else { p.s = 0; p.w++; }
      prog[ex.key] = p;
      store.set("pprog", prog);
    }
    const tot = store.get("ptotals", { n: 0, ok: 0 });
    tot.n++; tot.ok += points;
    store.set("ptotals", tot);
    renderStats();
  }

  function renderStats() {
    const fmt = n => String(Math.round(n * 2) / 2);
    const s = st.session, t = store.get("ptotals", { n: 0, ok: 0 });
    const pct = t.n ? Math.round(100 * t.ok / t.n) : 0;
    $("#pstats").textContent = `${fmt(s.ok)}/${s.n} · 🔥 ${s.streak} · all-time ${pct}%`;
  }

  function extras(ex, best) {
    let html = "";
    const others = (ex.others || []).filter(a => a !== best && a !== ex.answer);
    if (others.length) html += `<div class="fb"><span class="note">Also correct: ${others.slice(0, 3).map(esc).join(" · ")}</span></div>`;
    if (ex.type === "gap" && ex.fullSentence) html += `<div class="fb"><span class="note">${esc(ex.fullSentence)}</span></div>`;
    if (ex.extraHtml) html += ex.extraHtml;
    return html;
  }

  // status: first | retry | wrong | skipped
  function renderResult(status, ev) {
    const ex = st.ex, good = status === "first" || status === "retry";
    const shown = good && ev && ev.best && ex.type !== "vocab" ? ev.best : ex.answer;
    let html = status === "wrong" ? "" : `<div class="answer ${good ? "ok" : "bad"}${ex.long || shown.length > 22 ? " long" : ""}">${esc(shown)}</div>`;
    if (status === "first") html += `<div class="pts ok">+1 point</div>`;
    else if (status === "retry") html += `<div class="pts ok">+½ point (correct on retry)</div>`;
    else if (status === "wrong") html += `<div class="pts">Fix it and press <b>Check again</b> for ½ point, or give up and move on.</div>`;
    if (good && ev && ev.typo) html += `<div class="fb"><span class="note">Accepted, but check the spelling.</span></div>`;
    else if (good && ev && ev.exact === false) html += `<div class="fb"><span class="note">Accepted, but watch capital letters and umlauts (ä, ö, ü, ß).</span></div>`;
    if (status === "wrong" && ev) {
      const target = ex.type === "vocab" && ex.intro.includes("English") ? null : ev.best;
      if (target) {
        const d = diffHtml($("#pin").value.trim(), target);
        html += `<div class="fb bad"><div class="you">You wrote: ${d.user || "<i>nothing</i>"}</div><div class="corr">Correct: ${d.target}</div></div>`;
      } else {
        html += `<div class="fb bad"><div class="you">You wrote: ${esc($("#pin").value.trim()) || "<i>nothing</i>"}</div></div>`;
      }
    }
    if (status !== "wrong") html += extras(ex, shown);
    $("#presult").innerHTML = html;
    $("#presult").hidden = false;
  }

  function lock() {
    $("#pcheck").disabled = true; $("#pskip").disabled = true;
    $("#pnext").textContent = "Next →"; $("#pnext").hidden = false;
    $("#pnext").focus({ preventScroll: true });
  }

  function check(skipped) {
    const ex = st.ex;
    if (!ex || st.phase !== "ask") return;
    if (skipped) { settle(0); renderResult("skipped"); lock(); return; }
    if (!$("#pin").value.trim()) { $("#pin").focus(); return; }
    const ev = ex.check($("#pin").value);
    st.attempts++;
    if (ev.ok) {
      const pts = st.attempts === 1 ? 1 : 0.5;
      settle(pts);
      renderResult(pts === 1 ? "first" : "retry", ev);
      lock();
    } else {
      renderResult("wrong", ev);
      $("#pcheck").textContent = "Check again";
      $("#pskip").textContent = "Give up";      // shows the answer; Next appears afterwards
      $("#pin").focus({ preventScroll: true });
      $("#pin").select();
    }
  }

  function choose(i) {
    const ex = st.ex;
    if (!ex || st.phase !== "ask" || ex.mode !== "choice") return;
    const c = ex.choices[i];
    if (!c) return;
    const btns = document.querySelectorAll("#pchoices button");
    btns.forEach((b, k) => {
      b.disabled = true;
      if (ex.choices[k].correct) b.classList.add("right");
      else if (k === i) b.classList.add("wrong");
    });
    settle(c.correct ? 1 : 0);
    renderResult(c.correct ? "first" : "skipped");
    lock();
  }

  function onNext() {
    if (st.phase === "ask" && st.ex) settle(0);
    next();
  }

  /* ---------- wiring ---------- */
  $("#pform").addEventListener("submit", e => { e.preventDefault(); check(false); });
  $("#pskip").addEventListener("click", () => check(true));
  $("#pnext").addEventListener("click", onNext);
  $("#pchoices").addEventListener("click", e => {
    const b = e.target.closest("button[data-i]");
    if (b) choose(+b.dataset.i);
  });
  document.addEventListener("keydown", e => {
    if ($("#tab-practice").hidden || e.repeat) return;
    const tgt = e.target;
    const typing = tgt instanceof HTMLInputElement || tgt instanceof HTMLTextAreaElement || tgt instanceof HTMLSelectElement;
    if (st.phase === "ask" && st.ex && st.ex.mode === "choice" && !typing && /^[1-9]$/.test(e.key)) {
      e.preventDefault(); choose(+e.key - 1);
    } else if (e.key === "Enter" && st.phase === "checked" && !(tgt instanceof HTMLButtonElement) && !typing) {
      e.preventDefault(); next();
    } else if (e.key === "Enter" && st.phase === "checked" && tgt === $("#pin")) {
      e.preventDefault(); next();
    }
  });

  // settings: exercise types
  $("#ptypes").innerHTML = P_TYPES.map(t =>
    `<label class="chk"><input type="checkbox" data-t="${t.key}"${enabled[t.key] ? " checked" : ""}> ${esc(t.label)}</label>`).join("");
  $("#ptypes").addEventListener("change", e => {
    const k = e.target.dataset.t;
    if (!k) return;
    enabled[k] = e.target.checked;
    store.set("ptypes", enabled);
  });
  $("#presetProg").addEventListener("click", () => {
    if (confirm("Reset practice progress and statistics?")) {
      store.set("pprog", {}); store.set("ptotals", { n: 0, ok: 0 });
      st.session = { n: 0, ok: 0, streak: 0 }; renderStats();
    }
  });
  const info = [`${data.vocab.length} words, ${data.verbs.length} verbs, ${data.sentences.trans.length} sentences to translate, ` +
    `${data.sentences.build.length} sentence-building exercises and ${data.sentences.perf.length} Perfekt exercises (plus ones made from the verbs).`];
  if (data.verbProblems.length) info.push(`Skipped verbs (add the six forms in practice-verbs.js): ${data.verbProblems.join(", ")}.`);
  $("#pinfo").textContent = info.join(" ");

  window.Practice = {
    show() {
      if (!st.ex) next();
      else if (st.phase === "ask" && st.ex.mode === "text") $("#pin").focus({ preventScroll: true });
      renderStats();
    }
  };
  if (!$("#tab-practice").hidden) window.Practice.show();
})();

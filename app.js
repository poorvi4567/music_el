const $ = id => document.getElementById(id);
const NAMES = "Kanakangi Ratnangi Ganamurti Vanaspati Manavati Tanarupi Senavati Hanumatodi Dhenuka Natakapriya Kokilapriya Rupavati Gayakapriya Vakulabharanam Mayamalavagowla Chakravakam Suryakantam Hatakambari Jhankaradhwani Natabhairavi Keeravani Kharaharapriya Gaurimanohari Varunapriya Mararanjani Charukesi Sarasangi Harikambhoji Dheerasankarabharanam Naganandini Yagapriya Ragavardhini Gangeyabhushani Vagadheeswari Shulini Chalanata Salagam Jalarnavam Jhalavarali Navaneetam Pavani Raghupriya Gavambodhi Bhavapriya Shubhapantuvarali Shadvidamargini Suvarnangi Divyamani Dhavalambari Namanarayani Kamavardhini Ramapriya Gamanashrama Vishwambari Shamalangi Shanmukhapriya Simhendramadhyamam Hemavati Dharmavati Neetimati Kantamani Rishabhapriya Latangi Vachaspati Mechakalyani Chitrambari Sucharitra Jyotiswarupini Dhatuvardhini Nasikabhushani Kosalam Rasikapriya".split(" ");
const ALIAS = {
  karaharapriya: 22, kharaharapriya: 22, karaharapriyaa: 22, kharaharapriyaa: 22, harapriya: 22,
  sankarabharanam: 29, shankarabharanam: 29, dheerashankarabharanam: 29, dheerasankarabharanam: 29, dhirasankarabharanam: 29, dhirashankarabharanam: 29, deerasankarabharanam: 29, deerashankarabharanam: 29,
  kalyani: 65, mechakalyani: 65, mechalyani: 65,
  harikambhoji: 28, harikambodhi: 28, harikambodi: 28, kambhoji: 28, kambodhi: 28,
  todi: 8, hanumatodi: 8, hanumattodi: 8, hanumathodi: 8,
  mayamalavagowla: 15, mayamalavagaula: 15, mayamalavagoula: 15, malavagowla: 15, malavagaula: 15,
  keeravani: 21, kiravani: 21,
  natabhairavi: 20, nadabhairavi: 20, bhairavi: 20,
  chakravakam: 16, cakravakam: 16, chakravaka: 16, cakravaka: 16,
  suryakantam: 17, suryakanta: 17, sooryakantam: 17, sooryakanta: 17,
  hatakambari: 18, hadakambari: 18,
  jhankaradhwani: 19, jhankaradhvani: 19, jankaradhwani: 19, jankaradhvani: 19,
  gaurimanohari: 23, gowrimanohari: 23,
  charukesi: 26, carukesi: 26, charukeshi: 26, carukeshi: 26,
  gangeyabhushani: 33, gangeyabhusani: 33, gangeyabhushini: 33,
  vagadheeswari: 34, vagadhiswari: 34, vagadheesvari: 34, vagadeeswari: 34, vagadeesvari: 34,
  shulini: 35, sulini: 35,
  chalanata: 36, calanata: 36, chalanatha: 36,
  jhalavarali: 39, varali: 39, zalavarali: 39,
  navaneetam: 40, navaneetham: 40,
  raghupriya: 42, ragupriya: 42,
  gavambodhi: 43, gavambhodi: 43, gavambodi: 43,
  shubhapantuvarali: 45, subhapantuvarali: 45,
  shadvidamargini: 46, shadvidhamargini: 46, sadvidamargini: 46,
  kamavardhini: 51, kamavardhani: 51, pantuvarali: 51,
  gamanashrama: 53, gamanasrama: 53,
  vishwambari: 54, viswambari: 54,
  shamalangi: 55, samalangi: 55,
  shanmukhapriya: 56, sanmukhapriya: 56, shanmugapriya: 56, sanmugapriya: 56,
  simhendramadhyamam: 57, simhendramadhyama: 57, shimhendramadhyamam: 57,
  hemavati: 58, hemavathi: 58,
  dharmavati: 59, dharmavathi: 59,
  neetimati: 60, neethimathi: 60, nitimati: 60,
  kantamani: 61, kanthamani: 61,
  rishabhapriya: 62, risabhapriya: 62,
  vachaspati: 64, vacaspati: 64,
  chitrambari: 66, chithrambari: 66,
  jyotiswarupini: 68, jyotisvarupini: 68, jyothiswarupini: 68, jyothisvarupini: 68,
  dhatuvardhini: 69, dhatuvardhani: 69, datuvardhini: 69,
  nasikabhushani: 70, nasikabhusani: 70,
  kosalam: 71, kosala: 71
};

function lev(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, () => new Uint8Array(n + 1));
  for (let i = 0; i <= m; i++)d[i][0] = i;
  for (let j = 0; j <= n; j++)d[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    }
  }
  return d[m][n];
}

function findClosestRaga(k) {
  if (k.length < 5) return null;
  let bestDist = Infinity, bestIdx = -1;
  NAMES.forEach((nm, idx) => {
    const target = nm.toLowerCase();
    const d = lev(k, target);
    if (d < bestDist) { bestDist = d; bestIdx = idx; }
  });
  const threshold = Math.max(2, Math.floor(k.length * 0.2));
  if (bestDist <= threshold) {
    return { n: bestIdx + 1, name: NAMES[bestIdx], dist: bestDist };
  }
  return null;
}
const LET = ["ña · na", "ka · ṭa · pa · ya", "kha · ṭha · pha · ra", "ga · ḍa · ba · la", "gha · ḍha · bha · va", "ṅa · ṇa · ma · śa", "ca · ta · ṣa", "cha · tha · sa", "ja · da · ha", "jha · dha"];
const CONS = { kh: [2], gh: [4], chh: [7], ch: [6], jh: [9], th: [2, 7], dh: [4, 9], ph: [2], bh: [4], sh: [5, 6], k: [1], g: [3], j: [8], t: [1, 6], d: [3, 8], n: [0, 5], p: [1], b: [3], m: [5], y: [1], r: [2], l: [3], v: [4], w: [4], s: [7, 5, 6], h: [8] };
const CK = Object.keys(CONS).sort((a, b) => b.length - a.length).join("|");
const RI = [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]], RIL = [["R1", "G1"], ["R1", "G2"], ["R1", "G3"], ["R2", "G2"], ["R2", "G3"], ["R3", "G3"]];
const DN = [[8, 9], [8, 10], [8, 11], [9, 10], [9, 11], [10, 11]], DNL = [["D1", "N1"], ["D1", "N2"], ["D1", "N3"], ["D2", "N2"], ["D2", "N3"], ["D3", "N3"]];
const JI = [1, 16 / 15, 9 / 8, 6 / 5, 5 / 4, 4 / 3, 45 / 32, 3 / 2, 8 / 5, 5 / 3, 9 / 5, 15 / 8];
const CHAKRA = ["Indu", "Netra", "Agni", "Veda", "Bana", "Rutu", "Rishi", "Vasu", "Brahma", "Disi", "Rudra", "Aditya"];
const COLX = [8, 48, 89, 129, 170, 210, 251, 291, 332, 372, 420], CX = 918, CY = 750;

let cur = 0, ctx, wave, live = [], timers = [], st = { rg: 4, ma: 0, dn: 4 };

const stripDiacritics = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");

function matchLetter(letText, con) {
  if (!con) return false;
  const norm = stripDiacritics(letText).replace(/a$/, "");
  const c = stripDiacritics(con);
  if (norm === c) return true;
  if (c.length === 1 && norm.startsWith(c)) return true;
  if (c.startsWith(norm)) return true;
  return false;
}

/* katapayadi decoding */
function syls(k) {
  const re = new RegExp(`((?:${CK})+)?([aeiou]+)`, "g"), out = []; let m;
  while ((m = re.exec(k)) && out.length < 2) out.push({ txt: m[0], c: m[1] ? m[1].match(new RegExp(CK, "g")) : [] });
  return out;
}

function combos(k) {
  const s = syls(k); if (s.length < 2) return [];
  const o = s.map(y => {
    const c = y.c, r = [];
    if (!c.length) r.push({ d: 0, l: "", alt: false });
    else {
      CONS[c.at(-1)].forEach(d => r.push({ d, l: c.at(-1), alt: false }));
      if (c.length > 1) CONS[c[0]].forEach(d => r.push({ d, l: c[0], alt: true }));
    }
    return r;
  }), res = [];
  o[0].forEach(a => o[1].forEach(b => {
    let n = b.d * 10 + a.d; if (n > 72) n -= 72; if (n >= 1) res.push({ n, a, b, alt: a.alt || b.alt });
  }));
  res.sort((x, y) => x.alt - y.alt);
  const seen = new Set();
  return res.filter(r => !seen.has(r.n) && seen.add(r.n)).map(r => ({ ...r, s }));
}

function getRagaKatapayadi(n, k) {
  let c = k ? combos(k).find(r => r.n === n) : null;
  if (!c) {
    const defaultName = NAMES[n - 1];
    if (defaultName) {
      const match = combos(defaultName.toLowerCase()).find(r => r.n === n);
      if (match) c = match;
    }
  }
  const u = n % 10, t = n / 10 | 0;
  if (c && c.s && c.s.length >= 2) {
    return {
      syl1: { txt: c.s[0].txt, con: c.a.l || "", digit: c.a.d },
      syl2: { txt: c.s[1].txt, con: c.b.l || "", digit: c.b.d },
      ragaName: NAMES[n - 1]
    };
  }
  if (n === 20) {
    return {
      syl1: { txt: "na", con: "n", digit: 0 },
      syl2: { txt: "rī (trad.)", con: "r", digit: 2 },
      ragaName: NAMES[n - 1]
    };
  }
  return {
    syl1: { txt: `syllable worth ${u}`, con: "", digit: u },
    syl2: { txt: `syllable worth ${t}`, con: "", digit: t },
    ragaName: NAMES[n - 1]
  };
}

function renderKatTable(tableEl, syl1, syl2) {
  if (!tableEl || !tableEl.tBodies || !tableEl.tBodies[0]) return;
  const tbody = tableEl.tBodies[0];
  tbody.innerHTML = "";
  const order = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  order.forEach(d => {
    const isSyl1 = syl1 && syl1.digit === d;
    const isSyl2 = syl2 && syl2.digit === d;
    let rowClass = "";
    if (isSyl1 && isSyl2) rowClass = "row-syl1 row-syl2";
    else if (isSyl1) rowClass = "row-syl1";
    else if (isSyl2) rowClass = "row-syl2";

    const letters = LET[d].split(" · ");
    const lettersHtml = letters.map(letText => {
      const m1 = isSyl1 && syl1.con && matchLetter(letText, syl1.con);
      const m2 = isSyl2 && syl2.con && matchLetter(letText, syl2.con);
      let cls = "let-badge", tag = "";
      if (m1 && m2) { cls += " hl-both"; tag = '<span class="let-tag">1st &amp; 2nd syl</span>' }
      else if (m1) { cls += " hl-syl1"; tag = '<span class="let-tag">1st syl</span>' }
      else if (m2) { cls += " hl-syl2"; tag = '<span class="let-tag">2nd syl</span>' }
      return `<span class="${cls}">${letText}${tag ? " " + tag : ""}</span>`;
    }).join(" · ");

    let dTag = "";
    if (isSyl1 && isSyl2) dTag = '<span class="key-tag k-both">1st &amp; 2nd</span>';
    else if (isSyl1) dTag = '<span class="key-tag k1-tag">1st syl</span>';
    else if (isSyl2) dTag = '<span class="key-tag k2-tag">2nd syl</span>';

    const tr = document.createElement("tr");
    if (rowClass) tr.className = rowClass;
    tr.innerHTML = `<td><strong>${d}</strong>${dTag}</td><td>${lettersHtml}</td>`;
    tbody.appendChild(tr);
  });
}

/* scale and pitch */
function scale(n) {
  const c = ((n - 1) % 36) / 6 | 0, i = (n - 1) % 6, m = n > 36;
  return [{ l: "S", s: 0 }, { l: RIL[c][0], s: RI[c][0] }, { l: RIL[c][1], s: RI[c][1] }, { l: m ? "M2" : "M1", s: m ? 6 : 5 }, { l: "P", s: 7 }, { l: DNL[i][0], s: DN[i][0] }, { l: DNL[i][1], s: DN[i][1] }, { l: "S\u2019", s: 12 }];
}

function freq(s) {
  const sa = +$("sa").value;
  return $("tuning").value === "just" ? sa * (s === 12 ? 2 : JI[s]) : sa * 2 ** (s / 12);
}

["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].forEach((nm, k) => {
  $("sa").insertAdjacentHTML("beforeend", `<option value="${(261.63 * 2 ** (k / 12)).toFixed(2)}">${nm}</option>`);
});

/* audio */
function audio() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    wave = ctx.createPeriodicWave(new Float32Array(8), Float32Array.from([0, 1, .5, .33, .2, .12, .07, .04]));
  }
  ctx.resume();
}

function tone(f, t0, d) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.setPeriodicWave(wave);
  o.frequency.value = f;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(.3, t0 + .04);
  g.gain.setValueAtTime(.3, t0 + d * .7);
  g.gain.linearRampToValueAtTime(0, t0 + d + .12);
  o.connect(g);
  g.connect(ctx.destination);
  o.start(t0);
  o.stop(t0 + d + .15);
  live.push(o);
}

function mark(k) { document.querySelectorAll(".sw").forEach((e, i) => e.classList.toggle("on", i === k)) }
function stop() { timers.forEach(clearTimeout); timers = []; live.forEach(o => { try { o.stop() } catch (e) { } }); live = []; mark(-1) }
function seq(idx) {
  stop(); audio();
  const sc = scale(cur), d = idx.length === 1 ? .9 : +$("tempo").value, t = ctx.currentTime + .05;
  idx.forEach((k, j) => {
    tone(freq(sc[k].s), t + j * d, d * .95);
    timers.push(setTimeout(() => mark(k), (.05 + j * d) * 1000));
  });
  timers.push(setTimeout(() => mark(-1), (.05 + idx.length * d) * 1000));
}

/* result */
const onResTab = () => ["pName", "pScale"].some(id => !$(id).hidden);

function explain(n, k) {
  const u = n % 10, t = n / 10 | 0, sc = scale(n), ch = (n - 1) / 6 | 0, c = k ? combos(k).find(r => r.n === n) : null;
  let h = '<ol class="steps">';
  if (c) h += `<li><b>Split</b> the name: ${c.s[0].txt} · ${c.s[1].txt}</li><li><b>Look up</b> the consonants: ${c.a.l || "vowel only"} = ${c.a.d}, ${c.b.l || "vowel only"} = ${c.b.d}</li><li><b>Reverse</b> the digits ${c.a.d}, ${c.b.d} to get ${n}</li>`;
  else if (k) h += `<li>This name was matched from the list of 72 rather than decoded from its spelling. Its number is ${n}.</li>`;
  else h += `<li><b>Reverse</b> ${n}: the first syllable’s consonant is worth ${u} (${LET[u]}), the second’s is worth ${t} (${LET[t]}).</li>`;
  return h + `<li><b>Read the wheel:</b> chakra ${ch + 1} (${CHAKRA[ch]}), raga ${(n - 1) % 6 + 1} of 6 in it, ${n > 36 ? "Prati" : "Shuddha"} Madhyama half. The chakra gives ${sc[1].l} ${sc[2].l}, the position gives ${sc[5].l} ${sc[6].l}, and Madhyama is ${sc[3].l}.</li></ol>`;
}

function col(el, d) {
  if (!el) return;
  const i = d ? d - 1 : 9;
  el.hidden = false;
  el.style.left = COLX[i] / 428 * 100 + "%";
  el.style.width = (COLX[i + 1] - COLX[i]) / 428 * 100 + "%";
}

function wedge(a0, a1, r0, r1, cls) {
  const p = (r, a) => `${(CX + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(CY - r * Math.cos(a * Math.PI / 180)).toFixed(1)}`;
  return `<path class="${cls}" d="M${p(r1, a0)}A${r1} ${r1} 0 0 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 0 0 ${p(r0, a0)}Z"/>`;
}

function highlightWheel(svgEl, n) {
  if (!svgEl) return;
  const c = ((n - 1) / 6 | 0) * 30;
  const a0 = (n - 1) * 5;
  const a1 = n * 5;
  const midA = (n - 0.5) * 5;
  const rad = midA * Math.PI / 180;

  // 1. Chakra wedge in light crimson
  let svg = wedge(c, c + 30, 183, 553, "wc");
  // 2. Full raga slice extending from inner circle out to outer rim (covers notes, numbers, and raga name)
  svg += wedge(a0, a1, 183, 708, "wr");
  // 3. Highlighted rim sector specifically outlining the raga name text on the wheel perimeter
  svg += wedge(a0, a1, 550, 708, "wn");

  // 4. Pointer line and indicator dot directly over the active raga's outer position
  const tx = CX + 705 * Math.sin(rad);
  const ty = CY - 705 * Math.cos(rad);
  const ix = CX + 550 * Math.sin(rad);
  const iy = CY - 550 * Math.cos(rad);

  svg += `<line x1="${ix.toFixed(1)}" y1="${iy.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" class="w-pointer" />`;
  svg += `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="10" class="w-dot" />`;

  svgEl.innerHTML = svg;
}

function highlight(n, k) {
  const kat = getRagaKatapayadi(n, k);
  const ch = ((n - 1) / 6) | 0;
  const posInChakra = ((n - 1) % 6) + 1;
  const madh = n > 36 ? "Prati Madhyama (M2)" : "Shuddha Madhyama (M1)";

  // Update raga meta tag
  const metaEl = $("raga-meta");
  if (metaEl) {
    metaEl.innerHTML = `<span class="meta-tag">Chakra ${ch + 1}: ${CHAKRA[ch]} (raga ${posInChakra} of 6)</span> <span class="meta-tag">${madh}</span>`;
  }

  // Update Katapayadi decoder chip
  const decEl = $("kat-decoder");
  if (decEl) {
    const s1 = kat.syl1, s2 = kat.syl2;
    decEl.innerHTML = `
      <div class="kat-chip c1">
        <span class="kat-tag">1st syl</span>
        <span class="kat-syl">${s1.txt}</span>
        <span>➔</span>
        <span><strong>${s1.con || "letter"}</strong></span>
        <span>=</span>
        <span class="kat-dig">${s1.digit}</span>
      </div>
      <span class="kat-swap">⇄ reversed</span>
      <div class="kat-chip c2">
        <span class="kat-tag">2nd syl</span>
        <span class="kat-syl">${s2.txt}</span>
        <span>➔</span>
        <span><strong>${s2.con || "letter"}</strong></span>
        <span>=</span>
        <span class="kat-dig">${s2.digit}</span>
      </div>
      <div class="kat-res-box">
        <span class="kat-tag">Melakarta</span>
        <span class="kat-res-num">#${n}</span>
      </div>
    `;
  }

  // Highlight column boxes on all Katapayadi chart images
  document.querySelectorAll(".hl1, .hl-syl1-box").forEach(el => col(el, kat.syl1.digit));
  document.querySelectorAll(".hl2, .hl-syl2-box").forEach(el => col(el, kat.syl2.digit));

  // Render Katapayadi consonant tables with highlighted letters
  ["chart", "res-chart"].forEach(id => {
    const t = $(id);
    if (t) renderKatTable(t, kat.syl1, kat.syl2);
  });

  // Update Wheel callout banner
  const wcEl = $("wheel-callout");
  if (wcEl) {
    wcEl.innerHTML = `
      <span class="wheel-badge">Raga #${n}</span>
      <strong>${NAMES[n - 1]}</strong> &bull;
      <span>Chakra ${ch + 1}: ${CHAKRA[ch]} (raga ${posInChakra} of 6)</span> &bull;
      <span>${madh}</span>
    `;
  }

  // Update wheel guide items
  const rGuide = $("wheel-guide-raga");
  if (rGuide) rGuide.textContent = `#${n} ${NAMES[n - 1]} (slice & rim name highlighted in gold/red)`;
  const cGuide = $("wheel-guide-chakra");
  if (cGuide) cGuide.textContent = `Chakra ${ch + 1}: ${CHAKRA[ch]} (ragas ${ch * 6 + 1}–${ch * 6 + 6} in light red)`;

  // Update all wheel SVGs
  document.querySelectorAll(".wheelhl, #wheelhl").forEach(el => highlightWheel(el, n));
}

function show(n, k) {
  cur = n; stop();
  const sc = scale(n);
  $("res").hidden = !onResTab();
  $("title").textContent = `${n}. ${NAMES[n - 1]}`;
  $("sw").innerHTML = sc.map((x, i) => `<button class="sw" data-i="${i}"><b>${x.l}</b><span>${freq(x.s).toFixed(1)} Hz</span></button>`).join("");
  const h = explain(n, k);
  $("work").innerHTML = h;
  const walkEl = $("walk");
  if (walkEl) walkEl.innerHTML = h;
  highlight(n, k);
}

function refresh() { if (cur) show(cur, null) }
$("sw").onclick = e => { const b = e.target.closest(".sw"); if (b) seq([+b.dataset.i]) };
$("play").onclick = () => seq([0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0]);
$("stop").onclick = stop;
["sa", "tuning"].forEach(id => $(id).onchange = refresh);

/* name tab */
function decode() {
  const q = $("q").value.trim(), cd = $("cands");
  cd.innerHTML = "";
  if (!q) return;
  if (/^\d+$/.test(q)) {
    const n = +q;
    return n >= 1 && n <= 72 ? show(n, null) : ($("res").hidden = true);
  }
  const k = q.toLowerCase().replace(/[^a-z]/g, "");
  const i = NAMES.findIndex(x => x.toLowerCase() === k);
  if (i >= 0) return show(i + 1, k);

  // 1. Check aliases (e.g. karaharapriya -> 22, todi -> 8, kalyani -> 65)
  if (ALIAS[k]) {
    const n = ALIAS[k];
    show(n, NAMES[n - 1].toLowerCase());
    const c = combos(k);
    const altReadings = c.filter(r => r.n !== n);
    if (altReadings.length > 0) {
      const note = document.createElement("span");
      note.className = "mute";
      if (k === "karaharapriya" || k === "karaharapriyaa") {
        note.innerHTML = `Matched <b>Kharaharapriya</b> (#22, traditionally spelled with <b>Kh</b>: kha=2, ra=2 ➔ 22). Literal spelling with "ka" (= 1) gives #21 Keeravani: `;
      } else {
        note.innerHTML = `Matched <b>${NAMES[n - 1]}</b> (#${n}). Alternate literal reading: `;
      }
      cd.appendChild(note);
      altReadings.forEach(r => {
        const b = document.createElement("button");
        b.textContent = `${r.n} ${NAMES[r.n - 1]}`;
        b.onclick = () => show(r.n, k);
        cd.appendChild(b);
      });
    }
    return;
  }

  // 2. Check fuzzy matching for close misspellings/transliterations
  const close = findClosestRaga(k);
  if (close) {
    const n = close.n;
    show(n, NAMES[n - 1].toLowerCase());
    const note = document.createElement("span");
    note.className = "mute";
    note.innerHTML = `Matched <b>${NAMES[n - 1]}</b> (#${n}). `;
    cd.appendChild(note);
    const c = combos(k);
    c.filter(r => r.n !== n).forEach(r => {
      const b = document.createElement("button");
      b.textContent = `${r.n} ${NAMES[r.n - 1]}`;
      b.onclick = () => show(r.n, k);
      cd.appendChild(b);
    });
    return;
  }

  const c = combos(k);
  if (!c.length) {
    $("res").hidden = true;
    cd.innerHTML = '<span class="mute">Type at least two syllables, or a number from 1 to 72.</span>';
    return;
  }
  show(c[0].n, k);
  if (c.length > 1) {
    cd.innerHTML = '<span class="mute">Other readings:</span>';
    c.forEach(r => {
      const b = document.createElement("button");
      b.textContent = `${r.n} ${NAMES[r.n - 1]}`;
      b.onclick = () => show(r.n, k);
      cd.appendChild(b);
    });
  }
}
$("go").onclick = decode;
$("q").onkeydown = e => { if (e.key === "Enter") decode() };

/* notes tab */
function chips(id, labels, key) {
  const g = $(id);
  g.innerHTML = "";
  labels.forEach((l, i) => {
    const b = document.createElement("button");
    b.textContent = l;
    b.className = st[key] === i ? "on" : "";
    b.onclick = () => {
      st[key] = i;
      build();
      show(st.ma * 36 + st.rg * 6 + st.dn + 1, null);
    };
    g.appendChild(b);
  });
}

function build() {
  chips("g0", RIL.map(x => x.join(" ")), "rg");
  chips("g1", ["M1 (Shuddha)", "M2 (Prati)"], "ma");
  chips("g2", DNL.map(x => x.join(" ")), "dn");
}
build();

/* tabs */
const tabs = [...document.querySelectorAll('[role="tab"]')];
tabs.forEach(t => t.onclick = () => {
  tabs.forEach(o => {
    const on = o === t;
    o.setAttribute("aria-selected", on);
    $(o.dataset.p).hidden = !on;
  });
  stop();
  if (t.dataset.p === "pScale") {
    show(st.ma * 36 + st.rg * 6 + st.dn + 1, null);
  } else if (t.dataset.p === "pName") {
    $("res").hidden = !cur;
    if (cur) highlight(cur, null);
  } else {
    $("res").hidden = true;
    if (cur) highlight(cur, null);
  }
});

/* examples in How it works */
["Dheerasankarabharanam", "Mayamalavagowla", "Mechakalyani", "Hanumatodi"].forEach(nm => {
  const b = document.createElement("button");
  b.textContent = nm;
  b.onclick = () => {
    $("q").value = nm;
    decode();
    highlight(cur, nm.toLowerCase());
  };
  $("examples").appendChild(b);
});

/* initial state */
$("q").value = "Dheerasankarabharanam";
decode();
$("q").value = "";

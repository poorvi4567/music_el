/* Carnatic-Western bridge data & algorithmic music-theory helpers */

const PRAHARS = [
  { id: 0, name: "Pratah", period: "Early morning", label: "6–9 am", start: 6, end: 9, icon: "sunrise" },
  { id: 1, name: "Sangava", period: "Late morning", label: "9 am–12 pm", start: 9, end: 12, icon: "sun" },
  { id: 2, name: "Madhyahna", period: "Afternoon", label: "12–3 pm", start: 12, end: 15, icon: "sunhigh" },
  { id: 3, name: "Aparahna", period: "Late afternoon", label: "3–6 pm", start: 15, end: 18, icon: "sunset" },
  { id: 4, name: "Sayahna", period: "Evening", label: "6–9 pm", start: 18, end: 21, icon: "dusk" },
  { id: 5, name: "Pradosha", period: "Late evening", label: "9 pm–12 am", start: 21, end: 24, icon: "moon" },
  { id: 6, name: "Nishitha", period: "Midnight", label: "12–3 am", start: 0, end: 3, icon: "moondeep" },
  { id: 7, name: "Brahma Muhurta", period: "Pre-dawn", label: "3–6 am", start: 3, end: 6, icon: "dawn" }
];

/* Only firmly established traditional performance times are listed; all others remain "unspecified". */
const RAGA_TRADITION = {
  8: { prahar: 0, timeConfidence: "traditional", note: "Morning (Pratah); corresponds to Hindustani Bhairavi thaat." },
  15: { prahar: 0, timeConfidence: "traditional", note: "Early morning (Pratah); corresponds to Hindustani Bhairav thaat." },
  16: { prahar: 0, timeConfidence: "traditional", note: "Early morning (Ahir Bhairav lineage in Hindustani tradition)." },
  20: { prahar: 1, timeConfidence: "traditional", note: "Late morning in Hindustani Asavari thaat; often sung in evening Carnatic concerts." },
  22: { prahar: 3, timeConfidence: "traditional", note: "Afternoon / late afternoon in Carnatic tradition; corresponds to Hindustani Kafi thaat." },
  28: { prahar: 5, timeConfidence: "traditional", note: "Late evening / night (Pradosha); corresponds to Hindustani Khamaj thaat." },
  29: { prahar: 4, timeConfidence: "traditional", note: "Evening in Carnatic concert tradition (Hindustani Bilawal thaat is morning)." },
  45: { prahar: 1, timeConfidence: "traditional", note: "Late morning in Hindustani Todi thaat; also performed in evening devotional contexts." },
  51: { prahar: 3, timeConfidence: "traditional", note: "Late afternoon / dusk (sandhiprakash); corresponds to Hindustani Purvi thaat." },
  53: { prahar: 3, timeConfidence: "traditional", note: "Late afternoon / sunset (sandhiprakash); corresponds to Hindustani Marwa thaat." },
  65: { prahar: 4, timeConfidence: "traditional", note: "Evening (Sayahna); corresponds to Hindustani Kalyan (Yaman) thaat." }
};

const THAAT_MAP = {
  8: "Bhairavi",
  15: "Bhairav",
  20: "Asavari",
  22: "Kafi",
  28: "Khamaj",
  29: "Bilawal",
  45: "Todi",
  51: "Purvi",
  53: "Marwa",
  65: "Kalyan"
};

const WESTERN_MODES = [
  { id: "ionian", name: "Ionian (Major)", semitones: [0, 2, 4, 5, 7, 9, 11], common: true },
  { id: "dorian", name: "Dorian", semitones: [0, 2, 3, 5, 7, 9, 10], common: true },
  { id: "phrygian", name: "Phrygian", semitones: [0, 1, 3, 5, 7, 8, 10], common: true },
  { id: "lydian", name: "Lydian", semitones: [0, 2, 4, 6, 7, 9, 11], common: true },
  { id: "mixolydian", name: "Mixolydian", semitones: [0, 2, 4, 5, 7, 9, 10], common: true },
  { id: "aeolian", name: "Aeolian (Natural Minor)", semitones: [0, 2, 3, 5, 7, 8, 10], common: true },
  { id: "locrian", name: "Locrian", semitones: [0, 1, 3, 5, 6, 8, 10], common: true },
  { id: "harmonic_minor", name: "Harmonic Minor", semitones: [0, 2, 3, 5, 7, 8, 11], common: false },
  { id: "melodic_minor", name: "Melodic Minor (Ascending)", semitones: [0, 2, 3, 5, 7, 9, 11], common: false },
  { id: "double_harmonic", name: "Double Harmonic Major", semitones: [0, 1, 4, 5, 7, 8, 11], common: false }
];

const CHROMATIC_FLAT = ["C", "D♭", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];
const CHROMATIC_SHARP = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const DIATONIC_LETTERS = [
  { letter: "C", pc: 0 },
  { letter: "D", pc: 2 },
  { letter: "E", pc: 4 },
  { letter: "F", pc: 5 },
  { letter: "G", pc: 7 },
  { letter: "A", pc: 9 },
  { letter: "B", pc: 11 }
];
const SA_LETTER_INDEX = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];

function getCurrentPrahar(date = new Date()) {
  const h = date.getHours();
  return PRAHARS.find(p => h >= p.start && h < p.end) || PRAHARS[0];
}

function getRagaTime(n) {
  const entry = RAGA_TRADITION[n];
  if (entry && entry.timeConfidence === "traditional") {
    return {
      timeConfidence: "traditional",
      prahar: entry.prahar,
      praharInfo: PRAHARS[entry.prahar],
      note: entry.note
    };
  }
  return {
    timeConfidence: "unspecified",
    prahar: null,
    praharInfo: null,
    note: ""
  };
}

function getRagasForPrahar(praharId) {
  return Object.keys(RAGA_TRADITION)
    .map(Number)
    .filter(n => RAGA_TRADITION[n].timeConfidence === "traditional" && RAGA_TRADITION[n].prahar === praharId)
    .sort((a, b) => a - b);
}

function getHindustaniThaat(n) {
  return THAAT_MAP[n] || null;
}

function matchWesternMode(semitones) {
  const key = semitones.slice(0, 7).join(",");
  const commonModes = WESTERN_MODES.filter(m => m.common);
  const exact = commonModes.find(m => m.semitones.join(",") === key) || null;
  const related = exact ? null : (WESTERN_MODES.find(m => !m.common && m.semitones.join(",") === key) || null);

  let closest = commonModes[0];
  let bestOverlap = -1;
  const set = new Set(semitones.slice(0, 7));
  commonModes.forEach(m => {
    const overlap = m.semitones.filter(s => set.has(s)).length;
    if (overlap > bestOverlap) {
      bestOverlap = overlap;
      closest = m;
    }
  });

  return {
    exact,
    related,
    closest,
    overlap: bestOverlap
  };
}

function getWesternNoteName(semitoneFromSa, saIdx, degreeIdx) {
  const pc = ((saIdx + semitoneFromSa) % 12 + 12) % 12;
  if (typeof degreeIdx === "number") {
    const baseLetterIdx = SA_LETTER_INDEX[saIdx % 12];
    const target = DIATONIC_LETTERS[(baseLetterIdx + degreeIdx) % 7];
    let diff = pc - target.pc;
    if (diff > 6) diff -= 12;
    if (diff < -6) diff += 12;
    if (diff === 0) return target.letter;
    if (diff === 1) return target.letter + "♯";
    if (diff === -1) return target.letter + "♭";
  }
  const preferSharp = [2, 4, 6, 7, 9, 11].includes(saIdx % 12);
  return (preferSharp ? CHROMATIC_SHARP : CHROMATIC_FLAT)[pc];
}

function semitonesToNoteNames(semitones, saIdx) {
  return semitones.map((s, idx) => getWesternNoteName(s, saIdx, idx % 7));
}

function identifyTriad(i3, i5) {
  if (i3 === 4 && i5 === 7) return { quality: "major", suffix: "", label: "Major" };
  if (i3 === 3 && i5 === 7) return { quality: "minor", suffix: "m", label: "Minor" };
  if (i3 === 3 && i5 === 6) return { quality: "dim", suffix: "dim", label: "Diminished" };
  if (i3 === 4 && i5 === 8) return { quality: "aug", suffix: "aug", label: "Augmented" };
  if (i3 === 2 && i5 === 7) return { quality: "sus2", suffix: "sus2", label: "Sus2" };
  if (i3 === 5 && i5 === 7) return { quality: "sus4", suffix: "sus4", label: "Sus4" };
  return { quality: null, suffix: "", label: "No standard triad" };
}

function identifySeventh(i3, i5, i7, triadQuality) {
  if (!triadQuality) return null;
  if (i3 === 4 && i5 === 7 && i7 === 11) return { suffix: "maj7", label: "Major 7th" };
  if (i3 === 4 && i5 === 7 && i7 === 10) return { suffix: "7", label: "Dominant 7th" };
  if (i3 === 3 && i5 === 7 && i7 === 10) return { suffix: "m7", label: "Minor 7th" };
  if (i3 === 3 && i5 === 7 && i7 === 11) return { suffix: "m(maj7)", label: "Minor major 7th" };
  if (i3 === 3 && i5 === 6 && i7 === 10) return { suffix: "m7♭5", label: "Half-diminished" };
  if (i3 === 3 && i5 === 6 && i7 === 9) return { suffix: "dim7", label: "Diminished 7th" };
  if (i3 === 4 && i5 === 8 && i7 === 11) return { suffix: "aug(maj7)", label: "Augmented maj7" };
  if (i3 === 4 && i5 === 8 && i7 === 10) return { suffix: "aug7", label: "Augmented 7th" };
  if (i3 === 2 && i5 === 7 && i7 === 10) return { suffix: "7sus2", label: "7sus2" };
  if (i3 === 5 && i5 === 7 && i7 === 10) return { suffix: "7sus4", label: "7sus4" };
  if (i3 === 5 && i5 === 7 && i7 === 11) return { suffix: "maj7sus4", label: "maj7sus4" };
  return null;
}

const ROMAN_BASE = ["I", "II", "III", "IV", "V", "VI", "VII"];
function formatRoman(deg, quality) {
  const base = ROMAN_BASE[deg];
  if (quality === "major") return base;
  if (quality === "minor") return base.toLowerCase();
  if (quality === "dim") return base.toLowerCase() + "°";
  if (quality === "aug") return base + "+";
  if (quality === "sus2" || quality === "sus4") return base + quality;
  return base;
}

function analyzeRagaChords(sc, saIdx) {
  const base = sc.slice(0, 7);
  const pcs = base.map(x => x.s);
  const noteNames = semitonesToNoteNames(pcs, saIdx);

  const chords = base.map((sw, deg) => {
    const r = pcs[deg];
    const deg3 = (deg + 2) % 7;
    const deg5 = (deg + 4) % 7;
    const deg7 = (deg + 6) % 7;

    const s3 = pcs[deg3] + (deg + 2 >= 7 ? 12 : 0);
    const s5 = pcs[deg5] + (deg + 4 >= 7 ? 12 : 0);
    const s7 = pcs[deg7] + (deg + 6 >= 7 ? 12 : 0);

    const i3 = (pcs[deg3] - r + 12) % 12;
    const i5 = (pcs[deg5] - r + 12) % 12;
    const i7 = (pcs[deg7] - r + 12) % 12;

    const triad = identifyTriad(i3, i5);
    const seventh = identifySeventh(i3, i5, i7, triad.quality);
    const rootNote = noteNames[deg];

    return {
      degree: deg,
      swara: sw.l,
      rootSemitone: r,
      rootNote,
      triadQuality: triad.quality,
      triadLabel: triad.label,
      triadSymbol: triad.quality ? rootNote + triad.suffix : null,
      roman: triad.quality ? formatRoman(deg, triad.quality) : null,
      triadSemitones: [r, s3, s5],
      triadNotes: [rootNote, noteNames[deg3], noteNames[deg5]],
      seventhSymbol: seventh ? rootNote + seventh.suffix : null,
      seventhLabel: seventh ? seventh.label : null,
      seventhSemitones: seventh ? [r, s3, s5, s7] : null,
      seventhNotes: seventh ? [rootNote, noteNames[deg3], noteNames[deg5], noteNames[deg7]] : null,
      intervals: [0, i3, i5, i7]
    };
  });

  const hasPa = pcs.includes(7);
  const hasMa = pcs.includes(5) || pcs.includes(6);
  const maSemitone = pcs.includes(5) ? 5 : 6;
  const drone = hasPa
    ? { label: `Sa + Pa (${noteNames[0]} + ${getWesternNoteName(7, saIdx, 4)})`, semitones: [0, 7] }
    : hasMa
      ? { label: `Sa + Ma (${noteNames[0]} + ${getWesternNoteName(maSemitone, saIdx, 3)})`, semitones: [0, maSemitone] }
      : { label: `Sa (${noteNames[0]})`, semitones: [0] };

  return { chords, drone, noteNames };
}

function suggestProgressions(chords) {
  const templates = [
    { name: "Authentic cadence", steps: [0, 3, 4, 0] },
    { name: "Classic four-chord", steps: [0, 4, 5, 3] },
    {
      name: chs => (chs[1].triadQuality === "major" && chs[0].triadQuality === "minor") ? "Phrygian i–II–i" : (chs[1].triadQuality === "major" ? "I–II–I motion" : "Stepwise I–ii–I"),
      steps: [0, 1, 0]
    },
    { name: "Modal cadence", steps: [0, 6, 5, 6], requireNonDim: true },
    { name: "Plagal motion", steps: [0, 3, 0] },
    { name: "Subdominant–Mediant", steps: [0, 2, 3, 0] },
    { name: "Tonic–Seventh", steps: [0, 6, 0] },
    { name: "Tonic–Dominant", steps: [0, 4, 0] },
    { name: "Tonic–Submediant", steps: [0, 5, 0] }
  ];

  const valid = [];
  const seen = new Set();
  for (const tpl of templates) {
    const ok = tpl.steps.every(d => chords[d] && chords[d].triadQuality && (!tpl.requireNonDim || chords[d].triadQuality !== "dim"));
    if (ok) {
      const key = tpl.steps.join("-");
      if (!seen.has(key)) {
        seen.add(key);
        const name = typeof tpl.name === "function" ? tpl.name(chords) : tpl.name;
        valid.push({
          name,
          steps: tpl.steps,
          chords: tpl.steps.map(d => chords[d])
        });
      }
      if (valid.length >= 3) break;
    }
  }

  if (valid.length < 2) {
    const avail = chords.filter(c => c.triadQuality);
    if (avail.length >= 2) {
      const candidates = [
        { name: "Two-chord oscillation", steps: [avail[0].degree, avail[1].degree, avail[0].degree] },
        avail.length >= 3
          ? { name: "Stepwise triad cycle", steps: [avail[0].degree, avail[1].degree, avail[2].degree, avail[0].degree] }
          : { name: "Alternate return", steps: [avail[1].degree, avail[0].degree] }
      ];
      for (const c of candidates) {
        const key = c.steps.join("-");
        if (!seen.has(key)) {
          seen.add(key);
          valid.push({ name: c.name, steps: c.steps, chords: c.steps.map(d => chords[d]) });
        }
        if (valid.length >= 3) break;
      }
    }
  }

  return valid;
}


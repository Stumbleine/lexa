import { auxiliaryCandidates, lookupVerb, type VerbReading } from "../../shared/verbDictionary";
import { tokenize } from "./tokenizer";

export const formulas = {
  "present-simple": "Base verb or third-person singular. Also am, is and are.",
  "past-simple": "Past form or did + base verb. Also was and were.",
  "present-continuous": "Am, is or are + verb-ing.",
  "future-will": "Will + base verb.",
  "present-perfect": "Have or has + past participle.",
  "past-perfect": "Had + past participle.",
  "future-perfect": "Will have + past participle.",
  "present-perfect-continuous": "Have or has been + verb-ing.",
  "past-perfect-continuous": "Had been + verb-ing.",
  "future-perfect-continuous": "Will have been + verb-ing.",
};
type Tense = keyof typeof formulas;
const pronouns = new Set("i you he she it we they who".split(" "));
const adverbs = new Set("not never already just still always often only probably ever also usually sometimes recently really".split(" "));
const auxiliaries = new Set("am is are was were do does did have has had will".split(" "));
const blocked = new Set("to can could should would may might must a an the my your his her its our their of for in on at from with by".split(" "));
const determiners = new Set("a an the my your his her its our their".split(" "));
const pluralNouns = new Set("children people men women mice feet teeth".split(" "));
const timeUnits = new Set("day week month year night morning afternoon evening weekend".split(" "));

function expandAuxiliary(word: string, beforeParticiple: boolean) {
  if (word === "'s") return beforeParticiple ? "has" : "is";
  if (word === "'d") return beforeParticiple ? "had" : "would";
  return auxiliaryCandidates(word)[0] ?? word;
}

export function analyzeText(text: string, activeRules: string[], onDetected?: (types: readonly Tense[]) => void) {
  const tokens = tokenize(text).filter(t => t.kind !== "space");
  const words = tokens.map(t => t.normalized);
  const readings = words.map(lookupVerb);
  const has = (i: number, form: VerbReading["form"]) =>
    readings[i]?.some(r => r.form === form) ?? false;
  const skip = (i: number) => {
    while (adverbs.has(words[i]) || (words[i]?.endsWith("ly") && !readings[i].length)) i++;
    return i;
  };
  const subject = (i: number) => tokens[i]?.kind === "word" &&
    !blocked.has(words[i]) && !adverbs.has(words[i]) && !auxiliaries.has(words[i]) &&
    !auxiliaryCandidates(words[i]).length;
  const range = (a: number, b: number) => ({ start: tokens[a].start, end: tokens[b].end });
  // In inversion, locate the verb licensed by the auxiliary. Keep modifiers
  // following the subject in the second highlight, not in the subject.
  function questionSubject(start: number, aux: string) {
    const first = start + 1;
    const be = ["am", "is", "are", "was", "were"].includes(aux);
    const have = ["have", "has", "had"].includes(aux);
    const minimum = determiners.has(words[first]) ? 2 : 1;
    if (minimum === 1 && !subject(first)) return 0;
    for (let k = first + minimum; k < words.length && k <= first + 12; k++) {
      if (tokens[k].kind !== "word" && words[k] !== "'s") break;
      if (["and", "or", "in", "of", "with", "'s"].includes(words[k - 1]) ||
          determiners.has(words[k - 1])) continue;
      const v = skip(k);
      const fits = be ? has(v, "ing") || has(v, "participle")
        : have ? has(v, "participle") : has(v, "base");
      if (fits) return k - first;
      if (pronouns.has(words[first]) && words[k] !== "and") break;
    }
    return be ? minimum : 0;
  }

  function possessiveModifier(i: number, modifier: number) {
    if (words[i] !== "'s" || pronouns.has(words[i - 1]) || modifier !== i + 1) return false;
    if (!has(modifier, "ing") && !has(modifier, "participle")) return false;
    const noun = modifier + 1;
    if (!subject(noun) || pronouns.has(words[noun]) || /^(today|tomorrow|yesterday|now|here|there|home|outside|again)$/.test(words[noun])) return false;
    return auxiliaries.has(words[noun + 1]) || has(noun + 1, "third") ||
      (!readings[noun].length && words[noun].endsWith("s") && !tokens[noun + 2]);
  }
  const groups = [];

  let previousGroupEnd = -1;
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidates = auxiliaryCandidates(word);
    if (!candidates.length && !auxiliaries.has(word) && !readings[i].length) continue;
    const aux = expandAuxiliary(word, has(skip(i + 1), "participle"));
    const initial = !i || tokens[i - 1].kind === "punctuation" ||
      ["why", "when", "where", "how", "what"].includes(words[i - 1]);
    const subjectLength = initial && auxiliaries.has(aux) ? questionSubject(i, aux) : 0;
    const inverted = subjectLength > 0;
    let prev = i - 1;
    while (adverbs.has(words[prev])) prev--;
    if (!inverted && !subject(prev)) continue;
    // A verb immediately after a predicate is often its object ("read books").
    if (prev >= 0 && prev === previousGroupEnd) continue;
    if (["last","next","this"].includes(word) && timeUnits.has(words[i + 1])) continue;
    if (has(i, "participle") && words[prev]?.endsWith("ly") && determiners.has(words[prev - 1])) continue;
    const j = skip(i + 1 + subjectLength);
    if (possessiveModifier(i, j)) {
      i = j;
      previousGroupEnd = j;
      continue;
    }
    const types: Tense[] = [];
    let end = i;
    let passive = false;
    const includePassive = (part: number) => {
      end = part;
      passive = true;
    };
    const simple = (past: boolean) => types.push(past ? "past-simple" : "present-simple");
    const perfect = (time: "present" | "past" | "future", part: number) => {
      end = part;
      const after = skip(part + 1);
      if (words[part] === "been" && has(after, "ing")) {
        types.push(`${time}-perfect-continuous`);
        end = after;
      } else {
        types.push(`${time}-perfect`);
        if (words[part] === "been" && has(after, "participle")) includePassive(after);
        // "She's gone" can expand to "she has gone" or "she is gone".
        if (word === "'s" && words[part] === "gone" &&
            (!tokens[part + 1] || tokens[part + 1].kind === "punctuation")) simple(false);
      }
    };

    if (aux === "will") {
      if (!has(j, "base")) continue;
      const k = skip(j + 1);
      if (words[j] === "have" && has(k, "participle")) perfect("future", k);
      else if (words[j] === "be" && has(k, "ing")) end = k;
      else if (words[j] === "be" && has(k, "participle")) {
        types.push("future-will");
        includePassive(k);
      }
      else {
        types.push("future-will");
        end = j;
      }
    } else if (["have", "has", "had"].includes(aux)) {
      if (has(j, "participle")) perfect(aux === "had" ? "past" : "present", j);
      else if (has(j, "past") || has(j, "ing")) end = j;
      else if (!candidates.length) simple(aux === "had");
    } else if (["am", "is", "are", "was", "were"].includes(aux)) {
      const past = aux === "was" || aux === "were";
      if (has(j, "ing")) {
        if (!past) types.push("present-continuous");
        end = j;
      } else if (has(j, "participle") && (words[j] !== "tired" || words[j + 1] === "by")) {
        simple(past);
        includePassive(j);
      } else if (word !== "'s" || pronouns.has(words[i - 1])) simple(past);
    } else if (["do", "does", "did"].includes(aux)) {
      if (has(j, "base")) end = j;
      else if (inverted || candidates.length || words[i + 1] === "not") continue;
      simple(aux === "did");
    } else {
      const singular = ["he", "she", "it"].includes(words[prev]);
      const plural = ["i", "you", "we", "they"].includes(words[prev]);
      // A determiner and a modifier before a bare verb often form a noun phrase.
      const nominal = determiners.has(words[prev - 1]) && !words[prev].endsWith("s") &&
        !pluralNouns.has(words[prev]);
      const present = (has(i, "base") && !singular && !nominal) || (has(i, "third") && !plural);
      const past = has(i, "past");
      // Restrict time cues to this clause, not neighbouring predicates.
      const cues = [words[prev - 1]];
      for (let k = i + 1; k <= i + 6 && tokens[k]?.kind === "word"; k++) {
        if (["and", "but", "or", "when", "because", "that"].includes(words[k])) break;
        cues.push(words[k]);
      }
      const timePhrase = (prefix: string) => cues.some((cue, n) =>
        cue === prefix && timeUnits.has(cues[n + 1]));
      const pastCue = cues.includes("yesterday") || cues.includes("ago") || timePhrase("last");
      const presentCue = cues.includes("now") || cues.includes("nowadays") || timePhrase("every");
      if (present && !(past && pastCue && !presentCue)) simple(false);
      if (past && !(present && presentCue && !pastCue)) simple(true);
    }

    if (words[end] === "being") {
      const part = skip(end + 1);
      if (has(part, "participle")) includePassive(part);
    }
    if (!inverted && end === i && words[i + 1] === "not") end++;
    if (types.length) onDetected?.(types);
    const visible = types.filter(type => activeRules.includes(type));
    if (visible.length) {
      const parts = inverted && end > i
        ? [range(i, i), range(i + 1 + subjectLength, end)]
        : [range(i, end)];
      groups.push({
        type: visible[0], types: visible, parts, passive,
        explanation: visible.map(type => formulas[type]).join(" ") +
          (passive ? " Passive voice: be + past participle." : ""),
      });
    }
    // Consume the entire group even if hidden or outside the supported tenses.
    if (types.length || end > i) previousGroupEnd = end;
    i = end;
  }
  return groups;
}


import { expect, it } from "vitest";
import { tokenize } from "../src/content/grammar/tokenizer";
import { auxiliaryCandidates, lookupVerb } from "../src/shared/verbDictionary";
import { verbCount } from "../src/shared/verbDictionary";

it.each(["", "🌍  She’s\tread 42!\r\n", "O’Connor’s café, e\u0301…", "‘I've’   won't."])(
  "preserves original offsets in %j", source => {
    let offset = 0;
    for (const token of tokenize(source)) {
      expect(token.start).toBe(offset);
      expect(source.slice(offset, token.end)).toBe(token.text);
      offset = token.end;
    }
    expect(offset).toBe(source.length);
  },
);

it("distinguishes spaces, symbols, numbers and punctuation", () => {
  expect(tokenize("🌍  She’s 42!").map(t => t.kind)).toEqual([
    "symbol", "space", "word", "contraction", "space", "number", "punctuation",
  ]);
});

it("keeps names intact and splits stacked endings", () => {
  expect(tokenize("O’Connor I’d've WON’T").map(t => t.normalized))
    .toEqual(["o'connor", " ", "i", "'d", "'ve", " ", "won't"]);
});

it.each([
  ["She’s", ["is", "has"]], ["I'd", ["had", "would"]], ["I’ll", ["will"]],
  ["I'm", ["am"]], ["we're", ["are"]], ["I've", ["have"]],
  ["won’t", ["will"]], ["didn't", ["did"]], ["hasn't", ["has"]],
])("retains auxiliary candidates for %s", (source, expected) => {
  const token = tokenize(source).at(-1)!;
  expect(token.kind).toBe("contraction");
  expect(auxiliaryCandidates(token.text)).toEqual(expected);
});

it.each(["read", "cut", "put", "hit", "set", "hurt", "cost"])(
  "keeps all three readings of %s", word => {
    expect(lookupVerb(word).map(r => r.form)).toEqual(["base", "past", "participle"]);
  },
);

it.each([
  ["studied", "study", "past"], ["planned", "plan", "participle"],
  ["running", "run", "ing"], ["went", "go", "past"], ["WRITTEN", "write", "participle"],
  ["travelled", "travel", "past"], ["traveling", "travel", "ing"],
  ["has", "have", "third"], ["are", "be", "present"], ["lay", "lie", "past"],
  ["lay", "lay", "base"], ["worked", "work", "participle"],
])("indexes %s as %s (%s)", (word, lemma, form) => {
  expect(lookupVerb(word)).toContainEqual({ lemma, form });
});

it("indexes the documented distinct bases", () => expect(verbCount).toBe(1028));

it.each([
  ["organised","organise"],["organized","organize"],["practised","practise"],["practiced","practice"],
  ["learnt","learn"],["learned","learn"],["modelled","model"],["modeled","model"],
  ["dreamt","dream"],["dreamed","dream"],["studied","study"],["committed","commit"],
  ["panicked","panic"],["analysed","analyse"],["analyzed","analyze"]
])("recognizes %s", (word, lemma) => {
  expect(lookupVerb(word)).toContainEqual({lemma,form:"participle"});
});

it.each(["red", "bed", "goed", "writed", "studing", "hundred", "thing"])(
  "does not infer a verb from %s", word => expect(lookupVerb(word)).toEqual([]),
);

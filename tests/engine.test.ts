import { expect, it } from "vitest";
import { analyzeText } from "../src/content/grammar";

it.each([
  ["We don’t travel.", "present-simple", ["don’t travel"]],
  ["Did the children eat?", "past-simple", ["Did", "eat"]],
  ["Is Maria still running?", "present-continuous", ["Is", "still running"]],
  ["They’ll probably arrive.", "future-will", ["’ll probably arrive"]],
  ["Has your friend ever flown?", "present-perfect", ["Has", "ever flown"]],
  ["She’d already written.", "past-perfect", ["’d already written"]],
  ["Will he have gone?", "future-perfect", ["Will", "have gone"]],
  ["🌍 We’ve been\ttraveling.", "present-perfect-continuous", ["’ve been\ttraveling"]],
  ["Had he been sleeping?", "past-perfect-continuous", ["Had", "been sleeping"]],
  ["We will not have been waiting long.", "future-perfect-continuous", ["will not have been waiting"]],
])("recognizes %s", (text, type, expected) => {
  const groups = analyzeText(text, [type]);
  expect(groups).toHaveLength(1);
  expect(groups[0].types).toEqual([type]);
  expect(groups[0].parts.map(p => text.slice(p.start, p.end))).toEqual(expected);
});

const simple = ["present-simple", "past-simple"];
it("keeps time cues local", () => {
  expect(analyzeText("They cut paper yesterday. We read books.", simple)
    .map(g => g.types)).toEqual([["past-simple"], simple]);
});
it("does not extract a verb from a descriptive noun phrase", () => {
  expect(analyzeText("A short run.", simple)).toEqual([]);
});
it("does not reinterpret disabled groups", () => {
  expect(analyzeText("They will have been running.", ["future-will", ...simple])).toEqual([]);
});

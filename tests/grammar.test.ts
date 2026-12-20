// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { clearHighlights, highlightDocument } from "../src/content/dom/highlighter";

const spec = readFileSync("GRAMMAR.md", "utf8");
const block = spec.split("```cases")[1].split("```")[0].trim();
const cases = block.split(/\r?\n/).map(line => {
  const [labels, annotated] = line.split(" | ");
  const text = annotated.replace(/[\[\]]/g, "");
  const parts = Array.from(annotated.matchAll(/\[([^\]]+)\]/g), (m, i) => ({
    start: m.index - 2 * i,
    value: m[1],
  }));
  return { text, parts, labels: labels === "-" ? [] : labels.split(",") };
});
const rules = [...new Set(cases.flatMap(c => c.labels.flatMap(l => l.split("/"))))];

function render(text: string, activeRules = rules) {
  document.body.textContent = text;
  const counts = highlightDocument({ enabled: true, activeRules });
  const spans = Array.from(document.querySelectorAll<HTMLElement>(".lexa-highlight"));
  const parts = spans.map(span => {
    const range = document.createRange();
    range.setStart(document.body, 0);
    range.setEndBefore(span);
    return { start: range.toString().length, value: span.textContent };
  });
  return { ...counts, spans, parts };
}

it("covers ten tenses", () => expect(rules).toHaveLength(10));

for (const { text, labels, parts } of cases) {
  describe(text, () => {
    it("classification", () => {
      const { total, stats, spans } = render(text);
      expect(total).toBe(labels.length);
      if (labels[0]?.includes("/")) {
        spans[0].dispatchEvent(new MouseEvent("mouseenter"));
        const title = document.querySelector(".lexa-tooltip-title")?.textContent;
        for (const type of labels[0].split("/")) {
          expect(title?.toLowerCase()).toContain(type.replaceAll("-", " "));
        }
      } else {
        const expected: Record<string, number> = {};
        for (const label of labels) expected[label] = (expected[label] ?? 0) + 1;
        expect(stats).toEqual(expected);
        if (labels.length > 1) {
          expect(spans.map(s => s.classList[1])).toEqual(labels.map(l => "lexa-" + l));
        }
      }
    });
    it("exact ranges", () => expect(render(text).parts).toEqual(parts));
    it("preserves text", () => {
      render(text);
      expect(document.body.textContent).toBe(text);
      clearHighlights();
      expect(document.body.textContent).toBe(text);
      expect(document.querySelector(".lexa-highlight")).toBeNull();
    });
  });
}

describe("filters", () => {
  it.each([
    ["I have been working all day.", "present-perfect"],
    ["I will have worked here for a year by May.", "present-perfect"],
    ["She has worked here.", "past-simple"],
    ["They will have been working for hours.", "future-will"],
    ["She had been studying.", "past-perfect"],
  ])("hides fragments in %s with %s", (text, rule) => {
    const result = render(text, [rule]);
    expect(result.total).toBe(0);
    expect(result.parts).toEqual([]);
  });
  it("shows the selected tense", () => {
    expect(render("I have worked here.", ["present-perfect"]).stats)
      .toEqual({ "present-perfect": 1 });
  });
  it("hides everything when no rule is selected", () => {
    expect(render("I have worked here.", []).parts).toEqual([]);
  });
});

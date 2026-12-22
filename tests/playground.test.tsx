// @vitest-environment jsdom
import { render } from "preact";
import { act } from "preact/test-utils";
import { expect, it } from "vitest";
import { Playground, guide } from "../src/playground/Playground";
import { analyzeText } from "../src/content/grammar";

const rules = guide.map(row => row[0]);
for (const [id, , ...examples] of guide) {
  it.each(examples)(id + " — %s", text => {
    expect(analyzeText(text, rules).map(group => group.types)).toEqual([[id]]);
  });
}

it("supports live input, clearing, changing samples and trying a guide entry", () => {
  const root = document.createElement("div");
  act(() => render(<Playground />, root));
  const input = root.querySelector("textarea")!;
  const result = root.querySelector(".result")!;
  const sample = root.querySelector("select")!;
  expect(result.querySelectorAll("mark")).toHaveLength(4);
  input.value = "Have you eaten? <img>";
  act(() => input.dispatchEvent(new Event("input")));
  expect(result.querySelectorAll("mark")).toHaveLength(2);
  expect(result.querySelector("img")).toBeNull();
  expect(root.querySelector("[role=status]")?.textContent).toBe("1 group");
  act(() => root.querySelector("button")!.click());
  expect(input.value).toBe("");
  sample.selectedIndex = 4;
  act(() => sample.dispatchEvent(new Event("change")));
  expect(input.value).toContain("Yesterday");
  act(() => root.querySelector<HTMLAnchorElement>("details a")!.click());
  expect(input.value).toContain("She works");
  act(() => render(null, root));
});

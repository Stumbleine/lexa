// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { render } from "preact";
import { act } from "preact/test-utils";
import App from "../src/popup/App";
import { clearHighlights, highlightDocument } from "../src/content/dom/highlighter";

afterEach(() => {
  clearHighlights();
  document.body.replaceChildren();
  vi.unstubAllGlobals();
});

it("describes both parts of a question and closes on Escape", () => {
  document.body.textContent = "Have you eaten?";
  highlightDocument({ enabled: true, activeRules: ["present-perfect"] });
  document.querySelectorAll<HTMLElement>(".lexa-highlight")[1].focus();
  const tip = document.querySelector('[role="tooltip"]')!;
  expect(tip.textContent).toContain("Have … eaten");
  expect(tip.textContent).toContain("past participle");
  expect(tip.textContent).toContain("Past events connected to now");
  expect(tip.textContent).toContain("Example");
  document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
  expect(tip.isConnected).toBe(false);
});

it("presents separate examples for ambiguous readings", () => {
  document.body.textContent = "They read books.";
  highlightDocument({ enabled: true, activeRules: ["present-simple", "past-simple"] });
  document.querySelector(".lexa-highlight")!.dispatchEvent(new MouseEvent("mouseenter"));
  expect(document.querySelectorAll(".lexa-tooltip-example")).toHaveLength(2);
  clearHighlights();
  expect(document.querySelector('[role="tooltip"]')).toBeNull();
});

it("injects only on activation and saves only the filters", async () => {
  const set = vi.fn(), executeScript = vi.fn(), insertCSS = vi.fn();
  const sendMessage = vi.fn().mockRejectedValueOnce(Error("No receiver"))
    .mockRejectedValueOnce(Error("No receiver"))
    .mockResolvedValue({page:{total:1,stats:{"present-simple":1,"past-simple":1}}});
  vi.stubGlobal("chrome", {
    runtime:{getManifest:()=>({version:"1"})}, scripting:{executeScript,insertCSS},
    storage:{local:{set,get: (_:unknown, cb:Function) => cb({activeRules:["past-perfect"]})}},
    tabs:{sendMessage, query: async () => [{id:5}]},
  });
  const root = document.createElement("div");
  await act(async () => { render(<App />, root); await new Promise(resolve => setTimeout(resolve, 0)); });
  expect(executeScript).not.toHaveBeenCalled();
  expect(root.querySelectorAll("input:checked")).toHaveLength(1);
  const toggle = root.querySelector<HTMLButtonElement>("[role=switch]")!;
  await act(async () => { toggle.click(); await new Promise(resolve => setTimeout(resolve, 0)); });
  expect(executeScript).toHaveBeenCalledWith({target:{tabId:5},files:["content.js"]});
  expect(root.querySelector(".page-stats")?.textContent).toContain("1 group · 2 tenses");
  expect(root.querySelectorAll(".zero")).toHaveLength(8);
  const all = root.querySelector<HTMLButtonElement>(".link")!;
  await act(async () => { all.click(); await new Promise(resolve => setTimeout(resolve, 0)); });
  expect(root.querySelectorAll("input:checked")).toHaveLength(10);
  await act(async () => { all.click(); await new Promise(resolve => setTimeout(resolve, 0)); });
  expect(set).toHaveBeenLastCalledWith({activeRules:[]});
  await act(async () => { toggle.click(); await new Promise(resolve => setTimeout(resolve, 0)); });
  expect(root.querySelectorAll(".count")).toHaveLength(0);
  expect(root.querySelector("a")?.getAttribute("href")).toBe("playground.html");
  act(() => render(null, root));
  vi.unstubAllGlobals();
});

it("keeps forms, editors and hidden content untouched", () => {
  document.body.innerHTML = '<form>I work.</form><div contenteditable>I work.</div><p hidden>I work.</p><p>I work.</p>';
  const {total} = highlightDocument({enabled:true,activeRules:["present-simple"]});
  expect(total).toBe(1);
  expect(document.querySelectorAll(".lexa-highlight")).toHaveLength(1);
});

it("does not modify lookalike elements created by a page", () => {
  document.body.innerHTML = '<span data-lexa-owned="true" class="lexa-highlight"><b>Original</b></span>';
  clearHighlights();
  expect(document.querySelector("b")?.textContent).toBe("Original");
});

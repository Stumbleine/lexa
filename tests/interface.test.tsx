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

it("loads saved choices and updates both storage and the active tab", () => {
  const set = vi.fn(), sendMessage = vi.fn();
  vi.stubGlobal("chrome", {
    runtime: {getManifest: () => ({version: "1"})},
    storage: {sync: {set, get: (_: unknown, cb: Function) => cb({enabled:true, activeRules:["past-perfect "]})}},
    tabs: {sendMessage, query: (_: unknown, cb: Function) => cb([{id: 5}])},
  });
  const root = document.createElement("div");
  act(() => render(<App />, root));
  expect(root.querySelectorAll("input:checked")).toHaveLength(1);
  const toggle = root.querySelector<HTMLButtonElement>(".link")!;
  act(() => toggle.click());
  expect(root.querySelectorAll("input:checked")).toHaveLength(10);
  act(() => toggle.click());
  expect(set).toHaveBeenLastCalledWith({enabled:true, activeRules:[]});
  act(() => root.querySelector<HTMLButtonElement>("[role=switch]")!.click());
  expect(sendMessage).toHaveBeenLastCalledWith(5, {type:"STATE_UPDATED", payload:{enabled:false,activeRules:[]}});
  expect(root.querySelector("a")?.getAttribute("href")).toBe("playground.html");
  act(() => render(null, root));
});

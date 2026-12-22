import { guide, tenseName } from "../../shared/guide";
import { formulas, type analyzeText } from "../grammar";

type Group = ReturnType<typeof analyzeText>[number];
let active: { target: HTMLElement; tip: HTMLElement } | undefined;

function dismiss(event: KeyboardEvent) {
  if (event.key === "Escape") hideTooltip();
}

export function hideTooltip() {
  if (!active) return;
  active.target.removeAttribute("aria-describedby");
  active.tip.remove();
  active = undefined;
  document.removeEventListener("keydown", dismiss);
  window.removeEventListener("scroll", hideTooltip, true);
  window.removeEventListener("resize", hideTooltip);
}

export function showTooltip(target: HTMLElement, group: Group, text: string) {
  hideTooltip();
  const tip = document.createElement("div");
  tip.id = "lexa-grammar-tip";
  tip.className = "lexa-tooltip";
  tip.setAttribute("role", "tooltip");
  function line(style: string, value: string) {
    const el = document.createElement("div");
    el.className = "lexa-tooltip-" + style;
    el.textContent = value;
    tip.append(el);
  }
  line("title", group.types.map(tenseName).join(" / "));
  line("phrase", group.parts.map(p => text.slice(p.start, p.end)).join(" … "));
  if (group.types.length > 1) line("hint", "Two possible readings. Check the surrounding context.");
  for (const type of group.types) {
    const entry = guide.find(row => row[0] === type)!;
    if (group.types.length > 1) line("reading", tenseName(type));
    line("use", entry[1]);
    line("formula", formulas[type]);
    if (group.passive) line("formula", "Passive voice · be + past participle");
    line("example", "Example · " + entry[2]);
  }
  document.documentElement.append(tip);
  active = { target, tip };
  target.setAttribute("aria-describedby", tip.id);
  const rect = target.getBoundingClientRect();
  const { width, height } = tip.getBoundingClientRect();
  const left = Math.min(rect.left, window.innerWidth - width - 10);
  const top = rect.bottom + height + 18 <= window.innerHeight
    ? rect.bottom + 8 : rect.top - height - 8;
  tip.style.left = Math.max(10, left) + "px";
  tip.style.top = Math.max(10, top) + "px";
  document.addEventListener("keydown", dismiss);
  window.addEventListener("scroll", hideTooltip, true);
  window.addEventListener("resize", hideTooltip);
}

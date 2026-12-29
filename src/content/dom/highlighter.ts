import { showTooltip, hideTooltip } from "./tooltip";
import type { ExtensionState } from "../../shared/types";
import { analyzeText } from "../grammar";
import { countGroup, type PageStats } from "../../shared/stats";

const owned = new WeakSet<HTMLElement>();
const HIGHLIGHT_CLASS = "lexa-highlight";

export function highlightDocument(state: ExtensionState) {
  const page: PageStats = { total: 0, stats: {} };
  const visible: PageStats = { total: 0, stats: {} };

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node: Node): number {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;

        if (parent.isContentEditable || parent.closest(
          ".lexa-highlight, [contenteditable], [role=textbox], [hidden], [inert], [aria-hidden=true], form, select, button, code, pre, script, style, noscript, textarea, input, svg"
        ))
          return NodeFilter.FILTER_REJECT;

        if (!node.nodeValue?.trim()) {
          return NodeFilter.FILTER_REJECT;
        }

        return NodeFilter.FILTER_ACCEPT;
      },
    },
  );

  const textNodes: Text[] = [];
  let current;

  while ((current = walker.nextNode())) {
    textNodes.push(current as Text);
  }

  textNodes.forEach((node) => {
    const matches = analyzeText(node.data, state.activeRules, types => countGroup(page, types));
    for (const group of matches) countGroup(visible, group.types);
    if (matches.length) processTextNode(node, matches);
  });

  return { ...visible, page };
}

function processTextNode(textNode: Text, matches: ReturnType<typeof analyzeText>) {
  const text = textNode.data;

  const fragment = document.createDocumentFragment();
  let lastIndex = 0;

  for (const group of matches) {
    for (const part of group.parts) {
      appendHighlight(group, part);
    }
  }

  function appendHighlight(match: (typeof matches)[number], part: { start: number; end: number }) {
    const before = text.slice(lastIndex, part.start);
    const matchedText = text.slice(part.start, part.end);

    if (before) {
      fragment.appendChild(document.createTextNode(before));
    }

    const span = document.createElement("span");
    owned.add(span);
    span.dataset.lexaOwned = "true";
    span.className = `${HIGHLIGHT_CLASS} lexa-${match.type}`;
    span.textContent = matchedText;

    const show = () => showTooltip(span, match, text);
    span.tabIndex = 0;
    span.addEventListener("mouseenter", show);
    span.addEventListener("focus", show);
    span.addEventListener("mouseleave", hideTooltip);
    span.addEventListener("blur", hideTooltip);
    fragment.appendChild(span);
    lastIndex = part.end;
  }

  const after = text.slice(lastIndex);
  if (after) {
    fragment.appendChild(document.createTextNode(after));
  }

  textNode.parentNode?.replaceChild(fragment, textNode);
}

export function clearHighlights() {
  hideTooltip();
  const highlights = document.querySelectorAll<HTMLElement>(`span.${HIGHLIGHT_CLASS}[data-lexa-owned=true]`);

  highlights.forEach((el) => {
    if (!owned.has(el)) return;
    const parent = el.parentNode;
    if (!parent) return;

    parent.replaceChild(document.createTextNode(el.textContent || ""), el);

    parent.normalize();
  });
}

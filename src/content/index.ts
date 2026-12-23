import type { ExtensionState, Message } from "../shared/types";
import type { PageStats } from "../shared/stats";
import { guide } from "../shared/guide";
import { highlightDocument, clearHighlights } from "./dom/highlighter";
import "../styles/highlight.scss";

// document_idle runs once per page. Keep only counts here, never page text.
let state: ExtensionState | undefined;
let page: PageStats | null = null;

function apply(next: ExtensionState) {
  state = next;
  clearHighlights();
  page = next.enabled ? highlightDocument(next).page : null;
}

chrome.storage.sync.get(["enabled", "activeRules"], (saved: Partial<ExtensionState>) => {
  if (state) return;
  apply({
    enabled: saved.enabled ?? false,
    activeRules: saved.activeRules?.map(id => id.trim()) ?? guide.map(([id]) => id),
  });
});

chrome.runtime.onMessage.addListener((message: Message, _sender, respond) => {
  switch (message.type) {
    case "GET_STATS":
      // Preferences may have changed while a different tab was active.
      if (state?.enabled !== message.payload.enabled ||
          state.activeRules.join(",") !== message.payload.activeRules.join(",")) {
        apply(message.payload);
      }
      break;
    case "STATE_UPDATED":
      apply(message.payload);
      break;
    case "RUN_ANALYSIS":
      if (state?.enabled) apply(state);
      break;
    case "CLEAR_HIGHLIGHTS":
      clearHighlights();
      break;
    default:
      return;
  }
  respond(page);
});

import type { ExtensionState, Message } from "../shared/types";
import type { PageStats } from "../shared/stats";
import { highlightDocument, clearHighlights } from "./dom/highlighter";
import "../styles/highlight.scss";

let state: ExtensionState = {enabled:false, activeRules:[]};
let page: PageStats | null = null;

function apply(next: ExtensionState) {
  state = next;
  clearHighlights();
  page = next.enabled ? highlightDocument(next).page : null;
}

chrome.runtime.onMessage.addListener((message: Message, _sender, respond) => {
  switch (message.type) {
    case "GET_STATS":
      break;
    case "STATE_UPDATED":
      apply(message.payload);
      break;
    case "RUN_ANALYSIS":
      if (state.enabled) apply(state);
      break;
    case "CLEAR_HIGHLIGHTS":
      clearHighlights();
      break;
    default:
      return;
  }
  respond({ state, page });
});

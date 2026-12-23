import { useEffect, useRef, useState } from "preact/hooks";
import "../styles/popup.scss"
import type { ExtensionState, Message } from "../shared/types";
import type { PageStats } from "../shared/stats";

const ALL_RULES = [
  { id: "present-simple", label: "Present Simple" },
  { id: "past-simple", label: "Past Simple" },
  { id: "present-continuous", label: "Present Continuous" },
  { id: "future-will", label: "Future (Will)" },
  { id: "present-perfect", label: "Present Perfect" },
  { id: "past-perfect", label: "Past Perfect" },
  { id: "future-perfect", label: "Future Perfect" },
  { id: "present-perfect-continuous", label: "Present Perfect Continuous" },
  { id: "past-perfect-continuous", label: "Past Perfect Continuous" },
  { id: "future-perfect-continuous", label: "Future Perfect Continuous" },

];

export default function App() {
  const [state, setState] = useState<ExtensionState>({
    enabled: false,
    activeRules: ALL_RULES.map((r) => r.id),
  });


  const [page, setPage] = useState<PageStats | null>();
  const latest = useRef(0);
  const request = (message: Message) => {
    const id = ++latest.current;
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      if (id !== latest.current) return;
      if (!tab?.id) return setPage(null);
      chrome.tabs.sendMessage(tab.id, message, (response?: PageStats) => {
        const unavailable = chrome.runtime.lastError || !response;
        if (id === latest.current) setPage(unavailable ? null : response);
      });
    });
  };
  useEffect(() => {
    chrome.storage.sync.get(
      ["enabled", "activeRules"],
      (result: { enabled?: boolean; activeRules?: string[] }) => {
        if (latest.current) return;
        const saved = {
          enabled: result.enabled ?? false,
          activeRules:
            result.activeRules?.map(id => id.trim()) ?? ALL_RULES.map((r) => r.id),
        };
        setState(saved);
        request({type: "GET_STATS", payload: saved});
      }
    );
  }, []);

  const updateStorageAndNotify = (newState: ExtensionState) => {
    chrome.storage.sync.set(newState);

    request({type: "STATE_UPDATED", payload: newState});
  };

  const toggleEnabled = () => {
    const newState = { ...state, enabled: !state.enabled };
    setState(newState);
    updateStorageAndNotify(newState);
  };

  const toggleRule = (ruleId: string) => {
    const activeRules = state.activeRules.includes(ruleId)
      ? state.activeRules.filter((r) => r !== ruleId)
      : [...state.activeRules, ruleId];

    const newState = { ...state, activeRules };
    setState(newState);
    updateStorageAndNotify(newState);
  };

  const all = ALL_RULES.every(rule => state.activeRules.includes(rule.id));
  const toggleAll = () => {
    const next = { ...state, activeRules: all ? [] : ALL_RULES.map(r => r.id) };
    setState(next);
    updateStorageAndNotify(next);
  };
  const send = (type: "RUN_ANALYSIS" | "CLEAR_HIGHLIGHTS") => {
    request({ type });
  };
  const distinct = Object.keys(page?.stats ?? {}).length;
  const ambiguous = page && Object.values(page.stats).reduce((a,b) => a+b, 0) > page.total;

  return <div class="popup">
    <header>
      <strong><img src="/icons/icon32.png" width="28" height="28" alt="" />LEXA</strong>
      <button role="switch" aria-checked={state.enabled} aria-label="Highlight grammar" onClick={toggleEnabled}>
        {state.enabled ? "On" : "Off"}<i />
      </button>
    </header>
    <main>
      <div class="page-stats" role="status">
        {!state.enabled ? "Turn on Lexa to see page counts" :
          page === undefined ? "Analyzing this page…" : !page ? "Analysis unavailable on this page" :
          <>This page · {page.total} {page.total === 1 ? "group" : "groups"} · {distinct} {distinct === 1 ? "tense" : "tenses"}
            {ambiguous && <div>Ambiguous groups count in both tenses.</div>}
          </>}
      </div>
      <section>
        <h1>Verb tenses <small>{state.activeRules.length} / {ALL_RULES.length}</small></h1>
        <button class="link" onClick={toggleAll}>{all ? "Deselect all" : "Select all"}</button>
      </section>
      <div class="rules">
        {ALL_RULES.map(({id, label}) => <label key={id}>
          <i class={"lexa-" + id} />{label}
          {state.enabled && page && <span class={page.stats[id] ? "count" : "count zero"}>{page.stats[id] ?? 0}</span>}
          <input type="checkbox" checked={state.activeRules.includes(id)} onChange={() => toggleRule(id)} />
        </label>)}
      </div>
      <section class="actions">
        <button disabled={!state.enabled} onClick={() => send("RUN_ANALYSIS")}>Re-analyze</button>
        <button onClick={() => send("CLEAR_HIGHLIGHTS")}>Clear highlights</button>
      </section>
      <a href="playground.html" target="_blank" rel="noopener">Open Playground <span aria-hidden="true">↗</span></a>
    </main>
    <footer>Processed locally · v{chrome.runtime.getManifest().version}</footer>
  </div>;
}

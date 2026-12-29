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
  const request = async (message: Message) => {
    const id = ++latest.current;
    if (message.type === "STATE_UPDATED" && message.payload.enabled && !state.enabled) setPage(undefined);
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (id !== latest.current) return;
      if (!tab?.id) return setPage(null);
      const tabId = tab.id;
      const send = () => chrome.tabs.sendMessage(tabId, message);
      let response;
      try {
        response = await send();
      } catch (error) {
        // Opening the menu alone must never inject code or start analysis.
        if (message.type === "GET_STATS") return;
        if (message.type !== "STATE_UPDATED" || !message.payload.enabled) throw error;
        const target = {tabId};
        await chrome.scripting.insertCSS({target, files:["content.css"]});
        await chrome.scripting.executeScript({target, files:["content.js"]});
        if (id !== latest.current) return;
        response = await send();
      }
      if (id !== latest.current) return;
      if (response?.state?.enabled) setState(response.state);
      setPage(response?.page ?? null);
    } catch {
      if (id === latest.current) setPage(null);
    }
  };
  useEffect(() => {
    chrome.storage.local.get("activeRules", saved => {
      if (latest.current) return;
      if (Array.isArray(saved.activeRules)) {
        setState({enabled:false, activeRules: saved.activeRules});
      }
      void request({type:"GET_STATS"});
    });
  }, []);

  const updateStorageAndNotify = (newState: ExtensionState) => {
    chrome.storage.local.set({activeRules: newState.activeRules});
    if (newState.enabled || state.enabled) void request({type:"STATE_UPDATED", payload:newState});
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
      <button role="switch" aria-checked={state.enabled} aria-label="Highlight grammar on this page" onClick={toggleEnabled}>
        {state.enabled ? "On" : "Off"}<i />
      </button>
    </header>
    <main>
      <div class="page-stats" role="status">
        {!state.enabled ? "Turn on Lexa for this page only" :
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
        <button disabled={!state.enabled} onClick={() => send("CLEAR_HIGHLIGHTS")}>Clear highlights</button>
      </section>
      <a href="playground.html" target="_blank" rel="noopener">Open Playground <span aria-hidden="true">↗</span></a>
    </main>
    <footer>Processed locally · v{chrome.runtime.getManifest().version}</footer>
  </div>;
}

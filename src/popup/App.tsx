import { useEffect, useState } from "preact/hooks";
import "../styles/popup.scss"
import type { ExtensionState } from "../shared/types";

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


  useEffect(() => {
    chrome.storage.sync.get(
      ["enabled", "activeRules"],
      (result: { enabled?: boolean; activeRules?: string[] }) => {
        setState({
          enabled: result.enabled ?? false,
          activeRules:
            result.activeRules?.map(id => id.trim()) ?? ALL_RULES.map((r) => r.id),
        });
      }
    );
  }, []);

  const updateStorageAndNotify = (newState: ExtensionState) => {
    chrome.storage.sync.set(newState);

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tabId = tabs[0]?.id;
      if (!tabId) return;

      chrome.tabs.sendMessage(tabId, {
        type: "STATE_UPDATED",
        payload: newState,
      });
    });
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
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      if (tab?.id) chrome.tabs.sendMessage(tab.id, { type });
    });
  };

  return <div class="popup">
    <header>
      <strong>LEXA</strong>
      <button role="switch" aria-checked={state.enabled} aria-label="Highlight grammar" onClick={toggleEnabled}>
        {state.enabled ? "On" : "Off"}<i />
      </button>
    </header>
    <main>
      <section>
        <h1>Verb tenses <small>{state.activeRules.length} / {ALL_RULES.length}</small></h1>
        <button class="link" onClick={toggleAll}>{all ? "Deselect all" : "Select all"}</button>
      </section>
      <div class="rules">
        {ALL_RULES.map(({id, label}) => <label key={id}>
          <i class={"lexa-" + id} />{label}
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

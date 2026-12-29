import { useMemo, useState } from "preact/hooks";
import { analyzeText } from "../content/grammar";
import { countGroup, type PageStats } from "../shared/stats";

import { guide, tenseName as name } from "../shared/guide";
export { guide };
import { showTooltip, hideTooltip } from "../content/dom/tooltip";
const rules = guide.map(([id]) => id);
const samples = [
  ["Travel journal", "We arrived in Lisbon yesterday. I’ve been walking for hours, and now I’m reading by the river. Tomorrow we’ll visit the coast."],
  ["Team update", "We have finished the project. We are planning a call. Will you come tomorrow?"],
  ["Conversation", "Have you eaten yet? I haven’t eaten since noon. I’ll cook tonight."],
  ["Two readings", "They read books. Yesterday they read books."],
];
type Groups = ReturnType<typeof analyzeText>;

function Highlighted({ text, groups }: { text: string; groups: Groups }) {
  let cursor = 0;
  const nodes = [];
  for (const group of groups) {
    const show = (e: { currentTarget: HTMLElement }) => showTooltip(e.currentTarget, group, text);
    for (const { start, end } of group.parts) {
      nodes.push(text.slice(cursor, start),
        <mark key={start} tabIndex={0} class={`lexa-highlight lexa-${group.type}`}
          onMouseEnter={show} onFocus={show} onMouseLeave={hideTooltip} onBlur={hideTooltip}>
          {text.slice(start, end)}
        </mark>);
      cursor = end;
    }
  }
  return <>{nodes}{text.slice(cursor)}</>;
}

export function Playground() {
  const [text, setText] = useState(samples[0][1]);
  const [choice, setChoice] = useState(samples[0][0]);
  const groups = useMemo(() => analyzeText(text, rules), [text]);
  const page: PageStats = { total: 0, stats: {} };
  for (const group of groups) countGroup(page, group.types);
  function load(label: string, value: string) {
    setChoice(label);
    setText(value);
  }
  return <>
    <header><nav>
      <a class="brand" href="#top"><img src="/icons/icon32.png" width="28" height="28" alt="" />LEXA</a>
      <a href="#editor">Playground</a><a href="#guide">Grammar guide</a><a href="#about">About</a>
    </nav></header>
    <main id="top">
      <section class="intro">
        <div><small>English grammar · Interactive demo</small>
          <h1>Lexa Playground</h1>
          <p>See English tenses in context. Edit a passage, then hover over or focus a highlight to see how it works.</p>
        </div>
        <img src="/reading.svg" alt="" />
      </section>
      <section id="editor" aria-label="Try Lexa">
        <div class="toolbar">
          <label for="sample">Try an example</label>
          <select id="sample" value={choice} onChange={e => {
            const sample = samples.find(([label]) => label === e.currentTarget.value);
            if (sample) load(sample[0], sample[1]);
          }}>
            <option value="" disabled>Custom text</option>
            {samples.map(([label]) => <option key={label}>{label}</option>)}
          </select>
          <button onClick={() => load("", "")}>Clear</button>
        </div>
        <div class="columns">
          <div><label for="source">Your text</label>
            <textarea id="source" placeholder="Type or paste English text here…" value={text}
              spellcheck={false} onInput={e => load("", e.currentTarget.value)} />
          </div>
          <div><div class="summary"><b>Live analysis</b>
            <span role="status">{groups.length} {groups.length === 1 ? "group" : "groups"}</span></div>
            <div class="result">{text ? <Highlighted text={text} groups={groups}/> : "Highlights will appear here."}</div>
          </div>
        </div>
        <div class="legend">
          {Object.entries(page.stats).map(([key, count]) => <span key={key}>
            <i class={`lexa-${key}`}/>{name(key)} · {count}
          </span>)}
          {!groups.length && "No supported verb groups detected."}
        </div>
      </section>
      <section id="guide">
        <small>Reference</small><h2>Explore the ten tenses</h2>
        {guide.map(([id, usage, ...examples]) => <details key={id}>
          <summary><i class={`lexa-${id}`}/>{name(id)}<span>{usage}</span></summary>
          {examples.map(example => <p key={example}><Highlighted text={example} groups={analyzeText(example, rules)}/></p>)}
          <a href="#editor" onClick={() => load("", examples.join(" "))}>Try these examples ↑</a>
        </details>)}
      </section>
      <section id="about">
        <small>About Lexa</small><h2>Learn while you browse</h2>
        <p>Open the extension on a reading page, switch Lexa on for that page and choose the tenses you want to notice.
          This playground always uses all ten, independently of your browsing settings.</p>
        <p>Lexa uses local rules and a limited verb dictionary. It can miss unfamiliar verbs,
          suggest multiple readings or misinterpret complex sentences. It doesn’t check your writing for errors.</p>
        <p>Your text stays on this page. Lexa works offline and doesn’t save your practice text.</p>
      </section>
    </main>
    <footer>LEXA · {(typeof chrome !== "undefined" && chrome.runtime?.getManifest?.().version) || "Playground"} · By Cristhian Mercado Cespedes</footer>
  </>;
}

export interface Token {
  kind: "word" | "contraction" | "space" | "number" | "punctuation" | "symbol";
  text: string;
  normalized: string;
  // UTF-16 offsets into the original DOM text node, end exclusive.
  start: number;
  end: number;
}

const pieces = /\p{L}[\p{L}\p{M}]*(?:['’][\p{L}\p{M}]+)*|\p{N}+|\s+|./gsu;

export function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  function push(kind: Token["kind"], text: string, start: number) {
    const normalized = text.toLowerCase().replaceAll("’", "'");
    tokens.push({ kind, text, normalized, start, end: start + text.length });
  }

  for (const match of source.matchAll(pieces)) {
    const text = match[0];
    const start = match.index;
    if (/^\p{L}/u.test(text)) {
      // Keep negatives intact (won't, can't). Split auxiliary endings
      // from their hosts, including stacked endings such as I'd've.
      const suffix = /(?:['’](?:s|m|re|ve|d|ll))+$/i.exec(text);
      const host = text.slice(0, suffix?.index ?? text.length);
      push(/n['’]t$/i.test(host) ? "contraction" : "word", host, start);
      if (suffix) {
        for (const part of suffix[0].matchAll(/['’][a-z]+/gi)) {
          push("contraction", part[0], start + suffix.index + part.index);
        }
      }
    } else if (/^\s/.test(text)) push("space", text, start);
    else if (/^\p{N}/u.test(text)) push("number", text, start);
    else if (/^\p{P}/u.test(text)) push("punctuation", text, start);
    else push("symbol", text, start);
  }
  return tokens;
}

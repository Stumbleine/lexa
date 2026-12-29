export type ExtensionState = {
  enabled: boolean;
  activeRules: string[]
};

export type Message =
  | { type: "GET_STATS" }
  | { type: "STATE_UPDATED"; payload: ExtensionState }
  | { type: "RUN_ANALYSIS" }
  | { type: "CLEAR_HIGHLIGHTS" }

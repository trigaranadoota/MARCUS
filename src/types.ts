export interface ActiveContext {
  type: "browser_tab" | "desktop_app";
  name: string;
  title: string;
  url?: string;
}

export type MarcusState = "IDLE" | "DETECTING" | "ANALYZING" | "INTERVENING" | "LISTENING";

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: "info" | "success" | "warning" | "error" | "neural" | "system";
}

export interface ContextShiftLog {
  id: string;
  timestamp: string;
  previousContext: ActiveContext;
  newContext: ActiveContext;
  isDistracting: boolean;
  relevanceScore: number;
  reasoning: string;
  action: string;
}

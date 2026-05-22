import { MarcusState, LogEntry } from "../types";
import { Terminal, Clock, ShieldAlert, Sparkles, AlertCircle, RefreshCcw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface WorkflowConsoleProps {
  state: MarcusState;
  countdown: number;
  logs: LogEntry[];
  lastEvaluation: {
    isDistracting?: boolean;
    relevanceScore?: number;
    reasoning?: string;
    voiceResponse?: string;
    engine?: string;
  } | null;
  onSkipWait: () => void;
  onClearLogs: () => void;
}

export default function WorkflowConsole({
  state,
  countdown,
  logs,
  lastEvaluation,
  onSkipWait,
  onClearLogs,
}: WorkflowConsoleProps) {
  // Determine highlight classes for the 4-stage workflow
  const getStepClass = (stepName: MarcusState) => {
    switch (stepName) {
      case "DETECTING":
        return state === "DETECTING"
          ? "border-amber-500 bg-amber-500/10 text-amber-400 font-bold"
          : "border-white/5 text-white/30";
      case "ANALYZING":
        return state === "ANALYZING"
          ? "border-cyan-400 bg-cyan-500/10 text-cyan-400 font-bold shadow-[0_0_10px_rgba(34,211,238,0.2)]"
          : "border-white/5 text-white/30";
      case "INTERVENING":
        return state === "INTERVENING"
          ? "border-red-500 bg-red-500/10 text-red-400 font-bold"
          : "border-white/5 text-white/30";
      case "IDLE":
      default:
        return state === "IDLE"
          ? "border-cyan-500/30 bg-white/5 text-cyan-400 font-semibold"
          : "border-white/5 text-white/30";
    }
  };

  return (
    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col gap-4 relative overflow-hidden h-full">
      {/* Visual background grids */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full"></div>

      <div className="flex items-center justify-between">
        <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#e0e0e0] font-bold flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span>Neural Analysis Engine</span>
        </h3>
        <button
          onClick={onClearLogs}
          className="text-[9px] font-mono font-medium text-white/30 hover:text-white transition-colors"
        >
          [PURGE SHELL LOGS]
        </button>
      </div>

      {/* Workflow Stage Visualizer: Detect -> Wait -> Analyze -> Act */}
      <div className="grid grid-cols-4 gap-2 text-center text-[9px] font-mono uppercase tracking-[0.15em]">
        <div className={`p-2.5 rounded border transition-all duration-300 ${getStepClass("IDLE")}`}>
          <span>1. DETECT</span>
        </div>
        <div className={`p-2.5 rounded border relative overflow-hidden transition-all duration-300 ${getStepClass("DETECTING")}`}>
          <span>2. WAIT</span>
          {state === "DETECTING" && (
            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-amber-500 animate-[pulse_1s_infinite]"></div>
          )}
        </div>
        <div className={`p-2.5 rounded border relative overflow-hidden transition-all duration-300 ${getStepClass("ANALYZING")}`}>
          <span>3. ANALYZE</span>
          {state === "ANALYZING" && (
            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-cyan-400 animate-[pulse_1s_infinite]"></div>
          )}
        </div>
        <div className={`p-2.5 rounded border relative overflow-hidden transition-all duration-300 ${getStepClass("INTERVENING")}`}>
          <span>4. ACT</span>
          {state === "INTERVENING" && (
            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-red-500 animate-[pulse_0.4s_infinite]"></div>
          )}
        </div>
      </div>

      {/* Active Phase Countdown or Dynamic State Message Alert */}
      <AnimatePresence mode="wait">
        {state === "DETECTING" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-amber-500/50 border-t-transparent animate-spin flex items-center justify-center relative bg-white/5">
                <span className="text-amber-400 font-bold text-xs absolute">{countdown}s</span>
              </div>
              <div>
                <p className="text-xs font-semibold text-amber-400 font-mono tracking-wider">
                  TEMPORARY STATE INTENT DELAY
                </p>
                <p className="text-[10px] text-white/50">
                  Allowing 2-5 seconds to confirm task alignment before querying AI cognitive criteria.
                </p>
              </div>
            </div>
            <button
              onClick={onSkipWait}
              className="text-[10px] font-mono px-3 py-1.5 bg-white hover:bg-cyan-400 text-black font-semibold rounded transition-colors inline-block"
            >
              SKIP INTENT DELAY ➔
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audit Result Display (Latest Analysis Details) */}
      {lastEvaluation && (
        <div className={`rounded-xl p-4 border transition-colors ${
          lastEvaluation.isDistracting
            ? "bg-red-500/10 border-red-500/20"
            : "bg-cyan-500/10 border-cyan-500/20"
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">
              Audit Report ({lastEvaluation.engine || "Analyzer"})
            </span>
            <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
              lastEvaluation.isDistracting ? "text-red-400 bg-red-500/10" : "text-cyan-400 bg-cyan-500/10"
            }`}>
              {lastEvaluation.isDistracting ? `DISTRACTED (${lastEvaluation.relevanceScore}%)` : `CONGRUENT (${lastEvaluation.relevanceScore}%)`}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-2.5">
            <div className="md:col-span-2 space-y-1">
              <p className="text-[10px] uppercase font-mono tracking-widest text-white/40">Reasoning Brief</p>
              <p className="text-xs text-white/80 italic font-sans">
                "{lastEvaluation.reasoning || "Analyzing shift event..."}"
              </p>
            </div>
            <div className="space-y-1 bg-white/5 p-2.5 rounded-lg border border-white/5">
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#e0e0e0]/40">Marcus Voice Response</p>
              <p className="text-[11px] text-cyan-400 font-mono tracking-tight leading-4">
                "{lastEvaluation.voiceResponse || "System in idle evaluation state."}"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Terminal Live Output logs view */}
      <div className="flex-1 bg-[#030305]/60 border border-white/5 rounded-xl p-4 font-mono text-xs text-white/80 flex flex-col h-56 min-h-[160px]">
        <div className="flex items-center gap-2 text-[#e0e0e0]/30 border-b border-white/5 pb-2 mb-2">
          <Clock className="w-3.5 h-3.5" />
          <span className="text-[9px] uppercase tracking-[0.2em]">Shell Chronology Feed</span>
        </div>

        {/* Scrollable logs area */}
        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 max-h-56 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {logs.length === 0 ? (
            <p className="text-[11px] text-[#e0e0e0]/30 italic">No output recorded. Shift context above to trigger logs.</p>
          ) : (
            logs.map((log) => {
              const getLogColor = () => {
                switch (log.type) {
                  case "success":
                    return "text-cyan-400";
                  case "warning":
                    return "text-amber-500";
                  case "error":
                    return "text-red-400";
                  case "neural":
                    return "text-cyan-400";
                  case "system":
                    return "text-white/30";
                  default:
                    return "text-white/70";
                }
              };

              return (
                <div key={log.id} className="text-[10px] leading-relaxed flex items-start gap-1">
                  <span className="text-white/20 select-none font-mono">[{log.timestamp}]</span>
                  <span className={`${getLogColor()} flex-1 break-all`}>
                    {log.message}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

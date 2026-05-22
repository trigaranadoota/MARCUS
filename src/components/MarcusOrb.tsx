import { motion } from "motion/react";
import { MarcusState } from "../types";
import { Shield, Sparkles, Radio, Zap, AlertTriangle, Eye } from "lucide-react";

interface MarcusOrbProps {
  state: MarcusState;
  score: number;
  continuousListening: boolean;
  onOrbClick: () => void;
}

export default function MarcusOrb({ state, score, continuousListening, onOrbClick }: MarcusOrbProps) {
  // Determine state-specific visual characteristics
  const getOrbTheme = () => {
    switch (state) {
      case "DETECTING":
        return {
          glow: "box-shadow-detect shadow-amber-500/50",
          border: "border-amber-500",
          bg: "from-amber-950/40 via-amber-900/40 to-slate-900/60",
          core: "bg-amber-400 shadow-[0_0_20px_#f59e0b]",
          labelText: "DETECTING SHIFT",
          labelColor: "text-amber-400 font-mono",
        };
      case "ANALYZING":
        return {
          glow: "box-shadow-analyze shadow-indigo-500/50",
          border: "border-indigo-500",
          bg: "from-indigo-950/40 via-indigo-900/40 to-slate-900/60",
          core: "bg-indigo-400 shadow-[0_0_30px_#6366f1]",
          labelText: "NEURAL AUDITING...",
          labelColor: "text-indigo-400 font-mono animate-pulse",
        };
      case "INTERVENING":
        return {
          glow: "box-shadow-warn shadow-red-500/70",
          border: "border-red-500/80 animate-ping",
          bg: "from-red-950/50 via-red-900/30 to-slate-950",
          core: "bg-red-500 shadow-[0_0_40px_#ef4444] scale-110",
          labelText: "FOCUS BREACH WARNING",
          labelColor: "text-red-500 font-bold tracking-wider animate-bounce",
        };
      case "LISTENING":
        return {
          glow: "box-shadow-listening shadow-cyan-400/50",
          border: "border-cyan-400",
          bg: "from-cyan-950/40 via-cyan-900/20 to-slate-900/60",
          core: "bg-cyan-300 shadow-[0_0_25px_#22d3ee]",
          labelText: "LISTENING ON MIC",
          labelColor: "text-cyan-400 font-mono font-medium animate-pulse",
        };
      case "IDLE":
      default:
        return {
          glow: "box-shadow-idle shadow-teal-500/35",
          border: "border-emerald-500/30",
          bg: "from-emerald-950/25 via-slate-900/60 to-slate-950",
          core: "bg-teal-400 shadow-[0_0_15px_#2dd4bf]",
          labelText: "MONITOR ACTIVE (SECURE)",
          labelColor: "text-emerald-400 font-mono text-xs opacity-80",
        };
    }
  };

  const theme = getOrbTheme();

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm relative overflow-hidden group">
      {/* Visual cyber mesh background element */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-30"></div>

      {/* Futuristic status ribbon in margins */}
      <div className="absolute top-4 left-4 flex items-center space-x-1 text-[10px] font-mono tracking-widest text-[#e0e0e0]/40">
        <Radio className={`w-3 h-3 ${continuousListening ? "text-cyan-400 animate-pulse" : ""}`} />
        <span>SYS.MON: ONLINE</span>
      </div>

      <div className="absolute top-4 right-4 flex items-center space-x-1.5 text-xs font-mono text-[#e0e0e0] bg-white/10 px-2.5 py-0.5 rounded-full border border-white/5">
        <Zap className="w-3.5 h-3.5 text-cyan-400" />
        <span>FS score: <span className="text-cyan-400 font-bold">{score}%</span></span>
      </div>

      <div className="relative w-56 h-56 flex items-center justify-center cursor-pointer mt-4" onClick={onOrbClick}>
        {/* Pulsing Backlight aura */}
        <div className={`absolute inset-0 rounded-full transition-all duration-700 blur-2xl opacity-20 ${
          state === "INTERVENING" ? "bg-red-500 scale-125" :
          state === "ANALYZING" ? "bg-indigo-600" :
          state === "DETECTING" ? "bg-amber-500" :
          state === "LISTENING" ? "bg-cyan-400 fill-cyan-400" : "bg-cyan-500"
        }`}></div>

        {/* Outer Orbit (Fast spinning) */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: state === "ANALYZING" ? 2 : 10, ease: "linear" }}
          className={`absolute w-44 h-44 rounded-full border border-dashed text-[#e0e0e0]/30 flex items-center justify-center ${
            state === "INTERVENING" ? "border-red-500/50" :
            state === "ANALYZING" ? "border-indigo-400/60" :
            state === "DETECTING" ? "border-amber-400/50" : "border-white/5"
          }`}
        >
          <div className="absolute top-0 left-1/2 -ml-1 w-2 h-2 rounded-full bg-cyan-400"></div>
          {state === "INTERVENING" && <AlertTriangle className="w-5 h-5 text-red-500 absolute -top-2.5 animate-bounce" />}
        </motion.div>

        {/* Middle Orbit (Slow counter-spinning) */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: state === "INTERVENING" ? 3 : 18, ease: "linear" }}
          className={`absolute w-36 h-36 rounded-full border flex items-center justify-center ${
            state === "INTERVENING" ? "border-red-500/30" :
            state === "ANALYZING" ? "border-indigo-400/35" :
            state === "DETECTING" ? "border-amber-500/30" : "border-white/10"
          }`}
        >
          {state === "ANALYZING" && (
            <div className="absolute left-0 top-1/2 -mt-1.5 w-3 h-3 bg-indigo-500 rounded-full animate-ping"></div>
          )}
        </motion.div>

        {/* Outer glowing pulsing shell of the orb */}
        <motion.div
          animate={{
            scale: state === "INTERVENING" ? [1, 1.08, 1] : state === "LISTENING" ? [1, 1.05, 0.98, 1.03, 1] : [1, 1.03, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: state === "INTERVENING" ? 0.6 : 3,
            ease: "easeInOut",
          }}
          className={`absolute w-28 h-28 rounded-full bg-cyan-500/10 backdrop-blur-md border border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.2)] flex items-center justify-center transition-all duration-500`}
        >
          {/* Audio voice spectrum simulation (Listening mode) */}
          {state === "LISTENING" && (
            <div className="absolute inset-x-4 flex items-center justify-between pointer-events-none opacity-60">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [12, Math.random() * 40 + 15, 12] }}
                  transition={{ repeat: Infinity, duration: 0.3 + i * 0.1, ease: "easeInOut" }}
                  className="w-1.5 bg-cyan-400 rounded-full"
                ></motion.div>
              ))}
            </div>
          )}

          {/* AI Internal Core Node */}
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.4)]">
            <div className="w-6 h-6 border-2 border-black rounded-sm flex items-center justify-center">
              {state === "IDLE" && <Eye className="w-3.5 h-3.5 text-black" />}
              {state === "ANALYZING" && <Sparkles className="w-3.5 h-3.5 text-black animate-spin" />}
              {state === "INTERVENING" && <Shield className="w-3.5 h-3.5 text-black" />}
              {state === "DETECTING" && <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />}
              {state === "LISTENING" && <Radio className="w-3.5 h-3.5 text-cyan-600 animate-pulse" />}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lower State Label Info */}
      <div className="mt-4 text-center z-10">
        <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-400 mb-1 font-bold">
          {theme.labelText}
        </p>
        <p className="text-[10px] text-white/50 font-mono mt-1">
          {state === "IDLE" && "Listening for commands & monitoring active frame"}
          {state === "DETECTING" && "Waiting brief interval to test task alignment"}
          {state === "ANALYZING" && "Engaging neural model verification..."}
          {state === "INTERVENING" && "Triggering real-time verbal re-calibration"}
          {state === "LISTENING" && `Speak now: Try "Marcus, start focus"`}
        </p>
      </div>

      {/* Continuous micro feedback display */}
      <div className="mt-4 flex space-x-2 bg-white/5 p-2 rounded-xl text-[10px] font-mono text-[#e0e0e0]/40 border border-white/5">
        <span className="text-cyan-400">● Core Node: SECURE</span>
        <span className="text-white/10">|</span>
        <span className="text-white/30">Auditor: Online</span>
      </div>
    </div>
  );
}

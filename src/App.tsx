import { useState, useEffect, useRef } from "react";
import { ActiveContext, MarcusState, LogEntry } from "./types";
import MarcusOrb from "./components/MarcusOrb";
import SimulatorNode from "./components/SimulatorNode";
import TaskGoalPanel from "./components/TaskGoalPanel";
import WorkflowConsole from "./components/WorkflowConsole";
import StatsDashboard from "./components/StatsDashboard";
import VoiceController from "./components/VoiceController";
import { Cpu, Terminal, ShieldAlert, Sparkles, Send, Eye, BrainCircuit } from "lucide-react";

export default function App() {
  // Goal State
  const [currentGoal, setCurrentGoal] = useState("Coding a React App with Tailwind CSS");

  // Context State
  const [activeContext, setActiveContext] = useState<ActiveContext>({
    type: "desktop_app",
    name: "VS Code Editor",
    title: "src/components/MarcusOrb.tsx — marcus-assistant",
  });

  // Assistant State
  const [mState, setMState] = useState<MarcusState>("IDLE");
  const [countdown, setCountdown] = useState(0);
  const [score, setScore] = useState(94);
  const [interventionsCount, setInterventionsCount] = useState(2);
  const [focusTimeMinutes, setFocusTimeMinutes] = useState(48);

  // Command Console Input bar
  const [consoleInput, setConsoleInput] = useState("");

  // History logs
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: "1", timestamp: "07:05:32", message: "System: Bootstrap MARCUS Cog-Engine nodes...", type: "system" },
    { id: "2", timestamp: "07:05:33", message: "Auditor: OS window & chrome tab binding hooks established.", type: "success" },
    { id: "3", timestamp: "07:05:34", message: "Neural Engine: Standard HTTPS handshake response verified on Express proxy.", type: "neural" },
    { id: "4", timestamp: "07:05:35", message: "Marcus: Listening for shifts. Current workspace reported aligned.", type: "success" },
  ]);

  // Chart data prefilled for beautiful presentation on reload
  const [focusHistory, setFocusHistory] = useState([
    { eventNu: 1, score: 95, app: "VS Code Editor" },
    { eventNu: 2, score: 98, app: "VS Code Editor" },
    { eventNu: 3, score: 92, app: "Google Chrome (React Docs)" },
    { eventNu: 4, score: 45, app: "Google Chrome (YouTube Shorts)" },
    { eventNu: 5, score: 94, app: "VS Code Editor" },
  ]);

  const [lastEvaluation, setLastEvaluation] = useState<{
    isDistracting?: boolean;
    relevanceScore?: number;
    reasoning?: string;
    voiceResponse?: string;
    engine?: string;
  } | null>({
    isDistracting: false,
    relevanceScore: 98,
    reasoning: "Optimal working development environment focused on writing React TSX core algorithms.",
    voiceResponse: "Core focus channels stable. Maintain coding operations.",
    engine: "Local Static Core Auditor",
  });

  // Pomodoro timer states
  const [timerMinutes, setTimerMinutes] = useState(25);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  // Speech settings
  const [continuousListening, setContinuousListening] = useState(false);
  const [selectedVoiceName, setSelectedVoiceName] = useState("");
  const [voiceRate, setVoiceRate] = useState(1.1);
  const [voicePitch, setVoicePitch] = useState(1.0);

  // Refs for background loops
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const pomodoroIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const speechRecognitionRef = useRef<any>(null);

  // Sound Synth Synthesizer Speech implementation
  const speak = (text: string) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel(); // kill overlapping speech
      const utterance = new SpeechSynthesisUtterance(text);
      if (selectedVoiceName) {
        const voiceObj = window.speechSynthesis.getVoices().find(v => v.name === selectedVoiceName);
        if (voiceObj) utterance.voice = voiceObj;
      }
      utterance.rate = voiceRate;
      utterance.pitch = voicePitch;
      window.speechSynthesis.speak(utterance);
    }
  };

  const addLog = (message: string, type: LogEntry["type"] = "info") => {
    const now = new Date();
    const ts = now.toTimeString().split(" ")[0];
    setLogs((prev) => [
      {
        id: Math.random().toString(),
        timestamp: ts,
        message,
        type,
      },
      ...prev,
    ]);
  };

  // 1. Pomodoro countdown logic
  useEffect(() => {
    if (timerActive) {
      pomodoroIntervalRef.current = setInterval(() => {
        if (timerSeconds > 0) {
          setTimerSeconds((prev) => prev - 1);
        } else if (timerMinutes > 0) {
          setTimerMinutes((prev) => prev - 1);
          setTimerSeconds(59);
        } else {
          // Timer finished!
          setTimerActive(false);
          setTimerMinutes(25);
          setTimerSeconds(0);
          speak("Unit cycle completed. Take a focus rest configuration.");
          addLog("Focus Pomodoro Block completed successfully. Well done.", "success");
          setFocusTimeMinutes((prev) => prev + 25);
        }
      }, 1000);
    } else {
      if (pomodoroIntervalRef.current) clearInterval(pomodoroIntervalRef.current);
    }

    return () => {
      if (pomodoroIntervalRef.current) clearInterval(pomodoroIntervalRef.current);
    };
  }, [timerActive, timerMinutes, timerSeconds]);

  // 2. Continuous listening Speech Recognition implementation setup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onresult = (event: any) => {
        const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
        addLog(`Speech Recognition Heard: "${transcript}"`, "info");
        handleDirectCommand(transcript);
      };

      rec.onend = () => {
        if (continuousListening) {
          try {
            rec.start(); // restart listening if continuous mode was enabled
          } catch (e) {}
        }
      };

      rec.onerror = (e: any) => {
        console.error("Speech Recognition Error:", e);
        addLog(`Speech input interface warning: ${e.error || "unavailable"}`, "error");
      };

      speechRecognitionRef.current = rec;
    }

    return () => {
      if (speechRecognitionRef.current) {
        speechRecognitionRef.current.abort();
      }
    };
  }, [continuousListening]);

  const toggleContinuousListening = () => {
    if (!speechRecognitionRef.current) {
      addLog("Speech recognition is not fully supported in this framing environment.", "error");
      speak("Command listening is unavailable inside this browser context. Please use the neural CLI input block instead.");
      return;
    }

    if (continuousListening) {
      setContinuousListening(false);
      speechRecognitionRef.current.stop();
      setMState("IDLE");
      addLog("Microphone continuous analysis paused.", "system");
      speak("Microphone standby toggled.");
    } else {
      setContinuousListening(true);
      setMState("LISTENING");
      try {
        speechRecognitionRef.current.start();
        addLog("Neural mic line actively scanning. Speak now.", "success");
        speak("Marcus micro sensory nodes online.");
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Trigger Context Shift: Executes full audit sequence (DETECT -> WAIT -> ANALYZE -> ACT)
  const handleContextShift = (newContext: ActiveContext) => {
    // 1. Log transition
    addLog(`Context Shift Event: Switched active workspace focus to "${newContext.name}"`, "info");

    // Clear any pending workflow timeouts/intervals
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);

    setActiveContext(newContext);
    setMState("DETECTING");
    setCountdown(5);

    // Enter 2. WAIT state countdown representing intent evaluation delay
    countdownIntervalRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
          // Proceed to 3. ANALYZE phase
          triggerNeuralAnalysis(newContext);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const skipWaitDelay = () => {
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    setCountdown(0);
    triggerNeuralAnalysis(activeContext);
  };

  // Perform 4. ANALYZE & ACT logic calling Server-Side Secure API Endpoint
  const triggerNeuralAnalysis = async (context: ActiveContext) => {
    setMState("ANALYZING");
    addLog("Analyzing Alignment: Commencing Deep Neural congruence audit against mission target...", "neural");

    try {
      const response = await fetch("/api/analyze-context", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentGoal,
          activeContext: context,
        }),
      });

      if (!response.ok) {
        throw new Error(`API returned unhealthy code ${response.status}`);
      }

      const auditResult = await response.json();

      setLastEvaluation({
        isDistracting: auditResult.isDistracting,
        relevanceScore: auditResult.relevanceScore,
        reasoning: auditResult.reasoning,
        voiceResponse: auditResult.voiceResponse,
        engine: auditResult.engine,
      });

      // Update Productivity score using rolling index average
      setScore((prev) => Math.floor((prev * 3 + auditResult.relevanceScore) / 4));

      // Update recharts focus history log
      setFocusHistory((prev) => {
        const nextNu = prev.length + 1;
        return [...prev, { eventNu: nextNu, score: auditResult.relevanceScore, app: context.name }].slice(-12);
      });

      // If distracting, proceed to ACT phase
      if (auditResult.isDistracting && auditResult.action === "WARN") {
        setMState("INTERVENING");
        setInterventionsCount((p) => p + 1);
        addLog(`ALERT! Irrelevant Context Node Audited: "${context.title}" is divergent.`, "warning");
        addLog(`Marcus Vocals Spoken: "${auditResult.voiceResponse}"`, "error");
        speak(auditResult.voiceResponse);
      } else {
        setMState("IDLE");
        addLog(`Congruence audit accepted. State aligned at ${auditResult.relevanceScore}% security.`, "success");
        // Soft click synth speech sound confirmation (can let user choose focus voice feedback)
      }
    } catch (e: any) {
      console.error("Context evaluation failed:", e);
      addLog(`Auditor offline fallback error: ${e.message}`, "error");
      setMState("IDLE");
    }
  };

  // Command input handler (CLI Console)
  const executeCommandInput = () => {
    if (!consoleInput.trim()) return;
    const input = consoleInput.trim();
    addLog(`CLI Direct Prompt: "${input}"`, "info");
    setConsoleInput("");
    handleDirectCommand(input.toLowerCase());
  };

  // Core Natural Language / Command Parser
  const handleDirectCommand = (prompt: string) => {
    // Goal change
    if (prompt.includes("goal") || prompt.includes("set goal to") || prompt.startsWith("/goal ")) {
      const rawGoal = prompt.replace("set goal to", "").replace("goal", "").replace("/goal", "").trim();
      if (rawGoal) {
        const polished = rawGoal.charAt(0).toUpperCase() + rawGoal.slice(1);
        setCurrentGoal(polished);
        addLog(`Primary focus mission redirected to: "${polished}"`, "success");
        speak(`Acknowledge. Refocusing sensors on target: ${polished}`);
        return;
      }
    }

    // Start block
    if (prompt.includes("start focus") || prompt.includes("start block") || prompt.includes("start timer") || prompt.includes("engage focus")) {
      setTimerActive(true);
      addLog("Command execution: Focus block timer enabled.", "success");
      speak("Focus block countdown engaged. Continuous focus monitoring active.");
      return;
    }

    if (prompt.includes("pause focus") || prompt.includes("pause timer") || prompt.includes("stop timer")) {
      setTimerActive(false);
      addLog("Command execution: Focus block timer paused.", "system");
      speak("Focus blocks suspended on standby.");
      return;
    }

    if (prompt.includes("status check") || prompt.includes("check status") || prompt.includes("who are you") || prompt.includes("marcus, status")) {
      speak(`I am MARCUS, your cognitive workspace autopilot. Current Daily alignment sits at ${score} percent. I have intercepted ${interventionsCount} active focus breaches today.`);
      return;
    }

    if (prompt.includes("coding") || prompt.includes("switch to code") || prompt.includes("developer")) {
      handleContextShift({
        type: "desktop_app",
        name: "VS Code Editor",
        title: "src/App.tsx — coding workspace focus state",
      });
      speak("Switching context to development IDE. Secure alignment channel initiated.");
      return;
    }

    if (prompt.includes("lofi") || prompt.includes("youtube") || prompt.includes("music")) {
      handleContextShift({
        type: "browser_tab",
        name: "Google Chrome",
        title: "Lofi hip hop radio - beats to relax/study - YouTube",
        url: "youtube.com/watch?v=study-beats",
      });
      return;
    }

    // Default LLM dialogue interaction if it looks like a conversational prompt! Keep it responsive!
    if (prompt.length > 5) {
      speak("Analysing prompt. Please deploy the active workspace simulator nodes to trigger context analysis.");
      addLog(`Marcus prompt response: "Consult matching system parameters. Use presets or context simulator to trigger audits."`, "system");
    }
  };

  // Close distracting node simulated action
  const terminateDistractionAndRestore = () => {
    speak("Breach vector intercepted. Forcefully restoring your active task workspace.");
    addLog("Action: Distracting workspace node terminated. Restored default coding environment.", "success");
    handleContextShift({
      type: "desktop_app",
      name: "VS Code Editor",
      title: "src/App.tsx — focus-mode applet bundle",
    });
  };

  return (
    <div className="min-h-screen bg-[#030305] text-[#e0e0e0] flex flex-col font-sans select-none antialiased selection:bg-cyan-500 selection:text-slate-950 relative overflow-hidden">
      
      {/* Immersive Theme Ambient Backlights */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/15 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[45%] bg-indigo-900/15 blur-[120px] rounded-full"></div>
      </div>

      {/* Top Futuristic Header */}
      <header className="border-b border-white/5 bg-[#030305]/85 backdrop-blur-md px-8 py-5 flex flex-col md:flex-row items-center justify-between space-y-3.5 md:space-y-0 sticky top-0 z-50">
        <div className="flex items-center space-x-3.5">
          <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
          <div>
            <h1 className="text-sm font-bold tracking-[0.2em] uppercase font-mono text-white flex items-center space-x-1.5">
              <span>MARCUS</span>
              <span className="text-[10px] text-cyan-400/60 font-light">v2.5</span>
            </h1>
            <p className="text-[10px] text-white/30 font-mono tracking-wider">
              REAL-TIME AUTONOMOUS CONTEXT-AWARE INTELLIGENT PRODUCTIVITY MONITOR
            </p>
          </div>
        </div>

        {/* Global state quick ticker badges */}
        <div className="flex items-center space-x-4 text-[10px] font-mono">
          <div className="flex flex-col items-end">
            <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">SYSTEM STATUS</span>
            <span className="text-xs font-mono text-cyan-400">LISTENING / ACTIVE</span>
          </div>

          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
          </div>
        </div>
      </header>

      {/* Main Grid Content Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch z-10">
        
        {/* Left Grid: Assistant Status Center (Orb & Focus Target Configurator) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Main pulsing Assistant AI Orb Card */}
          <MarcusOrb
            state={mState}
            score={score}
            continuousListening={continuousListening}
            onOrbClick={toggleContinuousListening}
          />

          {/* Core active target focus configuration card */}
          <TaskGoalPanel
            currentGoal={currentGoal}
            onGoalChange={(newGoal) => {
              setCurrentGoal(newGoal);
              addLog(`Objective configuration updated: "${newGoal}"`, "success");
              speak(`Mission objective aligned to: ${newGoal}`);
            }}
          />
        </div>

        {/* Middle Grid: Live Active Auditing Monitor Panel & Terminal Console */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* The main core workflow countdown, latest details and log chronologies */}
          <div className="flex-1">
            <WorkflowConsole
              state={mState}
              countdown={countdown}
              logs={logs}
              lastEvaluation={lastEvaluation}
              onSkipWait={skipWaitDelay}
              onClearLogs={() => {
                setLogs([]);
                addLog("Log database purged.", "system");
              }}
            />
          </div>

          {/* Intelligent CLI Command Prompt Input bar */}
          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-sm flex flex-col gap-3.5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500"></div>
            <label className="text-[10px] uppercase font-mono text-cyan-400 tracking-[0.2em] flex items-center gap-1.5 pl-1">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>MARCUS Command Terminal</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={consoleInput}
                onChange={(e) => setConsoleInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") executeCommandInput();
                }}
                className="flex-1 bg-white/5 border border-white/15 rounded-xl p-2.5 px-4 text-xs font-mono text-white placeholder-white/20 focus:outline-none focus:border-cyan-400/50 focus:bg-white/10"
                placeholder="Type '/goal [goal]', '/switch', or chat here..."
              />
              <button
                type="button"
                onClick={executeCommandInput}
                className="p-2 px-4 bg-white hover:bg-cyan-400 text-black font-semibold rounded-xl text-xs transition-colors flex items-center justify-center shadow-[0_4px_12px_rgba(255,255,255,0.05)]"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex justify-between items-center text-[9px] font-mono text-white/30 px-1">
              <span>Try typing: "start focus" or "I am coding"</span>
              <span>Secure Command Link</span>
            </div>
          </div>
        </div>

        {/* Right Grid: Active Workspace context simulator & voice synthesizer configurations */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Real-time focus window/tab navigation simulator Cockpit */}
          <div className="flex-1">
            <SimulatorNode
              currentContext={activeContext}
              onContextShift={handleContextShift}
              isProcessing={mState === "DETECTING" || mState === "ANALYZING"}
            />
          </div>

          {/* Vocal settings customizable pitch rate simulator */}
          <div>
            <VoiceController
              continuousListening={continuousListening}
              onToggleListening={toggleContinuousListening}
              selectedVoiceName={selectedVoiceName}
              onVoiceChange={setSelectedVoiceName}
              voiceRate={voiceRate}
              onRateChange={setVoiceRate}
              voicePitch={voicePitch}
              onPitchChange={setVoicePitch}
              speakTestPhrase={speak}
            />
          </div>
        </div>
      </main>

      {/* Full-width elegant Analytics Stats & Time Tracking section at index bottom */}
      <section className="bg-[#030305]/60 px-6 py-6 border-t border-white/5 flex flex-col lg:flex-row gap-6 items-stretch max-w-7xl w-full mx-auto z-10">
        <div className="flex-1">
          <StatsDashboard
            score={score}
            interventions={interventionsCount}
            focusTimeMinutes={focusTimeMinutes}
            timerActive={timerActive}
            timerMinutes={timerMinutes}
            timerSeconds={timerSeconds}
            focusHistory={focusHistory}
            onStartTimer={() => {
              setTimerActive(true);
              addLog("Timer session engaged. Focus tracker online.", "success");
              speak("Focus block countdown engaged. Keep alignment safe.");
            }}
            onPauseTimer={() => {
              setTimerActive(false);
              addLog("Timer session suspended.", "system");
              speak("Timers on pause.");
            }}
            onResetTimer={() => {
              setTimerActive(false);
              setTimerMinutes(25);
              setTimerSeconds(0);
              addLog("Timer block reset to default 25:00.", "system");
            }}
          />
        </div>
      </section>

      {/* Interactive alarm warning block overlay during dangerous focus breach */}
      {mState === "INTERVENING" && (
        <div className="fixed inset-x-0 bottom-0 bg-[#0c0509]/95 border-t border-red-500/40 p-5 px-6 z-50 flex flex-col md:flex-row items-center justify-between gap-4 backdrop-blur-md shadow-[0_-8px_30px_rgba(239,68,68,0.15)] text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/50 animate-[pulse_1s_infinite]">
              <span className="text-red-500 text-xl font-bold">!</span>
            </div>
            <div>
              <p className="text-sm font-bold tracking-[0.15em] uppercase text-white font-mono">
                INTERVENTION STANDBY: WORKSPACE AMBIGUITY
              </p>
              <p className="text-xs text-white/60 mt-0.5 max-w-2xl">
                Detected divergent focus target: <span className="font-semibold text-white underline">{activeContext.name}</span> ("{activeContext.title.slice(0, 48)}..."). Affirm override or return cleanly.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                setMState("IDLE");
                addLog("Distraction warning dismissed by user.", "system");
                speak("Warning Override active. Continuing audit.");
              }}
              className="p-2.5 px-5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-mono rounded-xl transition-colors"
            >
              DISMISS WARNING
            </button>
            <button
              onClick={terminateDistractionAndRestore}
              className="p-2.5 px-6 bg-white hover:bg-cyan-400 text-black font-bold text-xs rounded-xl tracking-widest uppercase transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Restore Focus Mode</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

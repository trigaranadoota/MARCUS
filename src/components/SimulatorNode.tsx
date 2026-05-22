import { useState } from "react";
import { ActiveContext } from "../types";
import { Monitor, Chrome, Square, ArrowRight, AppWindow, Play, Plus } from "lucide-react";

interface SimulatorNodeProps {
  currentContext: ActiveContext;
  onContextShift: (context: ActiveContext) => void;
  isProcessing: boolean;
}

export default function SimulatorNode({ currentContext, onContextShift, isProcessing }: SimulatorNodeProps) {
  const [appName, setAppName] = useState("Google Chrome");
  const [windowTitle, setWindowTitle] = useState("YouTube - Lofi hip hop radio to study/relax");
  const [contextType, setContextType] = useState<"browser_tab" | "desktop_app">("browser_tab");
  const [customURL, setCustomURL] = useState("youtube.com/watch?v=jfKfPfyJRdk");

  // Rich prepackaged preset context events representing different work-or-distract environments
  const PRESET_EVENTS: { label: string; app: string; title: string; type: "browser_tab" | "desktop_app"; url?: string; description: string; isWork: boolean }[] = [
    {
      label: "VS Code (App)",
      app: "VS Code Editor",
      title: "src/components/MarcusOrb.tsx — marcus-assistant",
      type: "desktop_app",
      description: "Direct production coding",
      isWork: true,
    },
    {
      label: "React Docs (Tab)",
      app: "Google Chrome",
      title: "React Server Components - React Reference Docs",
      type: "browser_tab",
      url: "react.dev/reference/react",
      description: "System documentation research",
      isWork: true,
    },
    {
      label: "StackOverflow (Tab)",
      app: "Google Chrome",
      title: "How to fix vite server import timeout in express - Stack Overflow",
      type: "browser_tab",
      url: "stackoverflow.com/questions/vite-timeout",
      description: "Code debugging context",
      isWork: true,
    },
    {
      label: "Cute Cats (YouTube Tab)",
      app: "Google Chrome",
      title: "Cute Dogs & Funny Cats Compilation 2026 - YouTube",
      type: "browser_tab",
      url: "youtube.com/watch?v=animal-distractions",
      description: "Pure viral animal distraction",
      isWork: false,
    },
    {
      label: "Coding Video (YouTube Tab)",
      app: "Google Chrome",
      title: "Modern React & Tailwind Fullstack Tutorial - YouTube",
      type: "browser_tab",
      url: "youtube.com/watch?v=react-coding-tutorial",
      description: "Tutorial - potentially aligned!",
      isWork: true,
    },
    {
      label: "Reddit (Tab)",
      app: "Google Chrome",
      title: "r/gaming - Cyberpunk 2077 patch discussion - Reddit",
      type: "browser_tab",
      url: "reddit.com/r/gaming/cyberpunk",
      description: "General social gaming thread",
      isWork: false,
    },
    {
      label: "Twitter / X (Tab)",
      app: "Google Chrome",
      title: "Trending Tech Controversies today / Twitter",
      type: "browser_tab",
      url: "x.com/home",
      description: "Social media tech-politics chat",
      isWork: false,
    },
    {
      label: "Work PDF (App)",
      app: "Adobe Acrobat Reader",
      title: "Quarterly_Corporate_Productivity_Report_Draft.pdf",
      type: "desktop_app",
      description: "Corporate work brief reading",
      isWork: true,
    },
  ];

  const triggerCustomShift = () => {
    if (!appName.trim() || !windowTitle.trim()) return;
    onContextShift({
      type: contextType,
      name: appName,
      title: windowTitle,
      url: contextType === "browser_tab" ? customURL : undefined,
    });
  };

  const triggerPresetShift = (preset: typeof PRESET_EVENTS[0]) => {
    onContextShift({
      type: preset.type,
      name: preset.app,
      title: preset.title,
      url: preset.url,
    });
  };  return (
    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col gap-5 h-full relative overflow-hidden">
      {/* Cyber decorative grid */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full"></div>

      <div>
        <h3 className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold flex items-center gap-2">
          <Monitor className="w-4 h-4 text-cyan-400" />
          <span>Active Context Cockpit Simulator</span>
        </h3>
        <p className="text-xs text-white/50 mt-1 font-sans">
          Simulate real-time OS focus hooks and browser tab navigation to test MARCUS's automatic distraction triage.
        </p>
      </div>

      {/* Currently active context card - Holographic styling */}
      <div className="bg-white/5 border border-white/10 p-4 rounded-xl relative overflow-hidden">
        {/* Neon border glow depending on nature of context */}
        <div className="absolute top-0 left-0 w-1 h-full bg-cyan-400"></div>

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded bg-white/5 border border-white/10 text-cyan-400">
              {currentContext.type === "browser_tab" ? <Chrome className="w-4 h-4" /> : <AppWindow className="w-4 h-4" />}
            </span>
            <div>
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#e0e0e0]/40">
                CURRENT REPORTED FOCUS
              </p>
              <div className="flex items-center gap-1.5 mt-0.5 font-mono">
                <span className="text-xs font-semibold text-white">
                  {currentContext.name}
                </span>
                {currentContext.url && (
                  <span className="text-[10px] text-cyan-450 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-mono">
                    {currentContext.url}
                  </span>
                )}
              </div>
            </div>
          </div>
          <span className="text-[10px] text-cyan-400 font-mono flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse mr-1"></span>
            Live State
          </span>
        </div>

        <div className="mt-3 bg-[#030305]/60 p-2.5 rounded border border-white/5">
          <p className="text-xs text-white/80 font-mono line-clamp-1 italic">
            "{currentContext.title}"
          </p>
        </div>
      </div>

      {/* Quick Shift Presets Grid */}
      <div>
        <h4 className="text-[9px] uppercase font-mono tracking-widest text-white/40 mb-2.5">
          Preset OS Context Shifts
        </h4>
        <div className="grid grid-cols-2 gap-2.5">
          {PRESET_EVENTS.map((preset, index) => {
            const isCurrentlySelected = preset.title === currentContext.title;
            return (
              <button
                key={index}
                disabled={isProcessing || isCurrentlySelected}
                onClick={() => triggerPresetShift(preset)}
                className={`flex flex-col text-left p-2.5 rounded border text-xs transition-all duration-300 ${
                  isCurrentlySelected
                    ? "bg-cyan-500/10 border-cyan-400/40 text-cyan-400 font-semibold"
                    : "bg-white/5 border-white/5 text-white/40 hover:border-white/10 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-[10px] text-white/80 font-semibold truncate max-w-[120px]">
                    {preset.label}
                  </span>
                  <span className={`w-1.5 h-1.5 rounded-full ${preset.isWork ? "bg-cyan-400 shadow-[0_0_6px_#22d3ee]" : "bg-red-500 shadow-[0_0_6px_#ef4444]"}`}></span>
                </div>
                <span className="text-[9px] text-white/30 mt-1 truncate w-full italic">
                  {preset.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Window Shifter Form */}
      <div className="border-t border-white/5 pt-4">
        <h4 className="text-[9px] uppercase font-mono tracking-widest text-[#e0e0e0]/40 mb-2.5">
          Trigger Custom Context Shift
        </h4>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setContextType("browser_tab")}
              className={`p-2 rounded border text-xs font-mono transition-colors text-center ${
                contextType === "browser_tab"
                  ? "bg-cyan-500/10 border-cyan-400/30 text-cyan-400 font-bold"
                  : "bg-white/5 border-white/5 text-white/40 hover:text-white"
              }`}
            >
              Browser Tab
            </button>
            <button
              type="button"
              onClick={() => setContextType("desktop_app")}
              className={`p-2 rounded border text-xs font-mono transition-colors text-center ${
                contextType === "desktop_app"
                  ? "bg-cyan-500/10 border-cyan-400/30 text-cyan-400 font-bold"
                  : "bg-white/5 border-white/5 text-white/40 hover:text-white"
              }`}
            >
              Desktop App
            </button>
            <div className="text-[10px] text-white/30 flex items-center justify-center font-mono">
              Simulator
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[9px] font-mono text-white/40 block mb-1">APP / BROWSER NAME</label>
              <input
                type="text"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                placeholder="Google Chrome, VS Code..."
              />
            </div>
            <div>
              <label className="text-[9px] font-mono text-white/40 block mb-1">
                {contextType === "browser_tab" ? "URL (DOMAIN)" : "ADDITIONAL IDENTIFIER"}
              </label>
              <input
                type="text"
                value={customURL}
                onChange={(e) => setCustomURL(e.target.value)}
                disabled={contextType === "desktop_app"}
                className="w-full bg-white/5 border border-white/10 disabled:opacity-35 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                placeholder="youtube.com/watch?..."
              />
            </div>
          </div>

          <div>
            <label className="text-[9px] font-mono text-white/40 block mb-1">ACTIVE WINDOW / TAB TITLE</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={windowTitle}
                onChange={(e) => setWindowTitle(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                placeholder="Title e.g. Cute dog compilation..."
              />
              <button
                type="button"
                disabled={isProcessing}
                onClick={triggerCustomShift}
                className="p-2.5 px-3 bg-white hover:bg-cyan-400 text-black font-bold rounded-lg flex items-center justify-center transition-colors disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

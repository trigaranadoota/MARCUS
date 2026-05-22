import { useState } from "react";
import { Target, Check, RefreshCw } from "lucide-react";

interface TaskGoalPanelProps {
  currentGoal: string;
  onGoalChange: (newGoal: string) => void;
}

export default function TaskGoalPanel({ currentGoal, onGoalChange }: TaskGoalPanelProps) {
  const [inputText, setInputText] = useState(currentGoal);
  const [isEditing, setIsEditing] = useState(false);

  // Artistic goal presets to represent typical structured focus tasks
  const GOAL_PRESETS = [
    { text: "Coding a React App with Tailwind CSS", label: "React Dev" },
    { text: "Reading Corporate Tech Strategy PDFs", label: "Strategy Reading" },
    { text: "Writing AI Engine Documentation", label: "Technical Writing" },
    { text: "Refactoring NodeJS Express API server", label: "Backend Refactor" },
    { text: "Designing high-fidelity UI layout on Figma", label: "Figma UI Design" },
  ];

  const handleUpdate = () => {
    if (!inputText.trim()) return;
    onGoalChange(inputText.trim());
    setIsEditing(false);
  };

  const handlePresetSelect = (presetText: string) => {
    setInputText(presetText);
    onGoalChange(presetText);
    setIsEditing(false);
  };

  return (
    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col gap-4 relative overflow-hidden">
      {/* Decorative glow overlay */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent"></div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="p-2 bg-white/5 border border-white/10 rounded-lg text-cyan-400">
            <Target className="w-4 h-4" />
          </span>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-bold">
              Current Mission Objective
            </h3>
            <p className="text-[10px] text-white/30 font-mono">
              Analyzing active windows relative to this goal.
            </p>
          </div>
        </div>

        <span className="text-[10px] text-cyan-400 bg-cyan-500/10 font-mono py-1 px-2.5 rounded border border-cyan-500/20 flex items-center gap-1.5 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          ACTIVE AUDIT
        </span>
      </div>

      <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col gap-3">
        {isEditing ? (
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-sans focus:outline-none focus:border-cyan-400 focus:bg-white/10"
              placeholder="e.g., Coding machine learning algorithms in Python..."
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleUpdate();
              }}
            />
            <button
              onClick={handleUpdate}
              className="p-2 px-4 bg-white hover:bg-cyan-400 text-black font-semibold rounded-lg text-xs transition-all flex items-center justify-center gap-1"
            >
              <Check className="w-4 h-4" />
              <span>Deploy</span>
            </button>
          </div>
        ) : (
          <div className="flex items-start justify-between">
            <div className="space-y-1 pr-4">
              <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">
                Mission Target
              </span>
              <p className="text-sm font-medium text-white leading-relaxed font-sans">
                {currentGoal}
              </p>
            </div>
            <button
              onClick={() => setIsEditing(true)}
              className="p-1 px-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] text-[#e0e0e0] font-mono rounded flex items-center gap-1 transition-colors mt-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Modify</span>
            </button>
          </div>
        )}
      </div>

      <div>
        <h4 className="text-[9px] uppercase font-mono tracking-widest text-white/40 mb-2.5">
          Select Goal Preset Event
        </h4>
        <div className="flex flex-wrap gap-2">
          {GOAL_PRESETS.map((preset, index) => {
            const isSelected = preset.text === currentGoal;
            return (
              <button
                key={index}
                onClick={() => handlePresetSelect(preset.text)}
                type="button"
                className={`text-[10px] font-mono px-3 py-1.5 rounded border transition-all duration-300 ${
                  isSelected
                    ? "bg-cyan-500/10 border-cyan-400/40 text-cyan-400 font-bold"
                    : "bg-white/5 border-white/5 text-white/50 hover:border-white/10 hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

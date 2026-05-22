import { useState, useEffect } from "react";
import { Mic, Volume2, Settings, HelpCircle, AudioLines, Sparkles } from "lucide-react";

interface VoiceControllerProps {
  continuousListening: boolean;
  onToggleListening: () => void;
  selectedVoiceName: string;
  onVoiceChange: (voiceName: string) => void;
  voiceRate: number;
  onRateChange: (rate: number) => void;
  voicePitch: number;
  onPitchChange: (pitch: number) => void;
  speakTestPhrase: (phrase: string) => void;
}

export default function VoiceController({
  continuousListening,
  onToggleListening,
  selectedVoiceName,
  onVoiceChange,
  voiceRate,
  onRateChange,
  voicePitch,
  onPitchChange,
  speakTestPhrase,
}: VoiceControllerProps) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [testLine, setTestLine] = useState("Acknowledge. Marcus neural voice channels synchronized.");

  // Load available SpeechSynthesis voices
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const getVoicesList = () => {
        let list = window.speechSynthesis.getVoices();
        // Fallback for chrome/safari requiring event handler
        setVoices(list);
      };

      getVoicesList();
      window.speechSynthesis.onvoiceschanged = getVoicesList;
    }
  }, []);

  const handleTestSpeech = () => {
    if (!testLine.trim()) return;
    speakTestPhrase(testLine);
  };

  return (
    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col gap-4 relative overflow-hidden h-full">
      {/* Visual cyber gradients */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full"></div>

      <div>
        <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#e0e0e0] font-bold flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-cyan-400" />
          <span>Cognitive Vocals & Mic Input</span>
        </h3>
        <p className="text-xs text-white/50 mt-1 font-sans">
          Tune MARCUS's voice synthesizers or launch real-time continuous listening to receive direct vocal feedback.
        </p>
      </div>

      {/* Mic Input Controller Card */}
      <div className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleListening}
            className={`p-3 rounded-full border transition-all ${
              continuousListening
                ? "bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                : "bg-[#030305]/40 border-white/10 text-white/40 hover:border-white/20 hover:text-white"
            }`}
          >
            <Mic className={`w-5 h-5 ${continuousListening ? "animate-pulse" : ""}`} />
          </button>
          <div>
            <span className="text-[10px] font-mono text-white/40 uppercase block">COMMAND LISTENING STATE</span>
            <span className="text-xs font-semibold text-white font-mono">
              {continuousListening ? "SYSTEM MIC LIVE (CONTINUOUS)" : "MIC POWER STANDBY"}
            </span>
          </div>
        </div>

        <button
          onClick={onToggleListening}
          className={`p-2 px-3.5 rounded-lg text-[10px] font-mono font-bold border transition-colors ${
            continuousListening
              ? "bg-cyan-500/10 border-cyan-400/50 text-cyan-400 hover:bg-cyan-500/20"
              : "bg-white/10 border-white/10 text-white hover:bg-white/20"
          }`}
        >
          {continuousListening ? "STANDBY" : "ENGAGE MIC"}
        </button>
      </div>

      {/* Mic Command Guide */}
      <div className="bg-white/5 border border-white/5 rounded-xl p-3 space-y-1.5 font-mono">
        <span className="text-[9px] uppercase font-mono tracking-widest text-cyan-400 font-bold block">
          VOICE COMMAND STRUCTURES
        </span>
        <div className="grid grid-cols-2 gap-2 text-[10px] text-white/40">
          <div>• "Marcus, start focus"</div>
          <div>• "Marcus, set goal to [X]"</div>
          <div>• "Marcus, stats check"</div>
          <div>• "Marcus, I am coding"</div>
        </div>
        <p className="text-[9px] font-sans text-white/30 italic">
          If microphone permissions are disabled, you can use the interactive CLI console anytime.
        </p>
      </div>

      {/* TTS Customizer sliders */}
      <div className="border-t border-white/5 pt-4 space-y-3">
        <span className="text-[10px] uppercase font-mono tracking-widest text-[#e0e0e0]/40 flex items-center gap-1">
          <Settings className="w-3.5 h-3.5 text-white/30 mr-1" />
          <span>Vocal Synthesizer Tuning</span>
        </span>

        {/* Voice Selector */}
        <div>
          <label className="text-[9px] font-mono text-[#e0e0e0]/40 block mb-1">COGNITIVE SPEECH VOICE MODEL</label>
          <select
            value={selectedVoiceName}
            onChange={(e) => onVoiceChange(e.target.value)}
            className="w-full bg-[#030305]/60 border border-white/10 text-xs font-mono text-white p-2.5 rounded-lg focus:outline-none focus:border-cyan-400"
          >
            {voices.length === 0 ? (
              <option value="">Browser default system voice</option>
            ) : (
              voices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))
            )}
          </select>
        </div>

        {/* Range adjustment sliders */}
        <div className="grid grid-cols-2 gap-3.5">
          <div>
            <div className="flex justify-between text-[9px] font-mono text-[#e0e0e0]/40 mb-1">
              <span>SYNTH SPEAK RATE</span>
              <span>{voiceRate}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={voiceRate}
              onChange={(e) => onRateChange(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 bg-white/5 h-1 rounded-full text-cyan-400"
            />
          </div>

          <div>
            <div className="flex justify-between text-[9px] font-mono text-[#e0e0e0]/40 mb-1">
              <span>COGNITIVE PITCH</span>
              <span>{voicePitch}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.1"
              value={voicePitch}
              onChange={(e) => onPitchChange(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 bg-white/5 h-1 rounded-full text-cyan-400"
            />
          </div>
        </div>

        {/* Speech Test Box */}
        <div className="pt-2">
          <label className="text-[9px] font-mono text-[#e0e0e0]/40 block mb-1">SYNTHESIZE TEST PHRASE</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={testLine}
              onChange={(e) => setTestLine(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-sans text-white focus:outline-none focus:border-cyan-400 focus:bg-white/10"
              placeholder="Compile speech response..."
            />
            <button
              onClick={handleTestSpeech}
              className="p-2 px-3 bg-white hover:bg-cyan-400 text-black font-semibold rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors"
            >
              <AudioLines className="w-4 h-4 animate-pulse" />
              <span>TEST SPEAK</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { Shield, TrendingUp, Zap, Calendar, Play, Pause, Square } from "lucide-react";

interface StatsDashboardProps {
  score: number;
  interventions: number;
  focusTimeMinutes: number;
  timerActive: boolean;
  timerMinutes: number;
  timerSeconds: number;
  focusHistory: { eventNu: number; score: number; app: string }[];
  onStartTimer: () => void;
  onPauseTimer: () => void;
  onResetTimer: () => void;
}

export default function StatsDashboard({
  score,
  interventions,
  focusTimeMinutes,
  timerActive,
  timerMinutes,
  timerSeconds,
  focusHistory,
  onStartTimer,
  onPauseTimer,
  onResetTimer,
}: StatsDashboardProps) {

  const formatTimer = () => {
    const mins = timerMinutes < 10 ? `0${timerMinutes}` : timerMinutes;
    const secs = timerSeconds < 10 ? `0${timerSeconds}` : timerSeconds;
    return `${mins}:${secs}`;
  };

  return (
    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col gap-5 h-full relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full"></div>

      {/* Top statistics cards grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-center flex flex-col justify-between">
          <span className="text-[9px] font-mono text-[#e0e0e0]/40 uppercase tracking-widest block">Focus Alignment</span>
          <div className="my-1.5 flex flex-col items-center">
            <span className={`text-xl font-bold font-mono ${score > 70 ? "text-cyan-400" : score > 40 ? "text-amber-500" : "text-red-500"}`}>
              {score}%
            </span>
          </div>
          <span className="text-[8px] font-mono text-white/30">Stability target 85%</span>
        </div>

        <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-center flex flex-col justify-between">
          <span className="text-[9px] font-mono text-[#e0e0e0]/40 uppercase tracking-widest block">Blocked Distracts</span>
          <div className="my-1.5 flex flex-col items-center">
            <span className="text-xl font-bold font-mono text-cyan-400">
              {interventions}
            </span>
          </div>
          <span className="text-[8px] font-mono text-white/30">Voice interceptions today</span>
        </div>

        <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-center flex flex-col justify-between">
          <span className="text-[9px] font-mono text-[#e0e0e0]/40 uppercase tracking-widest block">Goal Focus Time</span>
          <div className="my-1.5 flex flex-col items-center">
            <span className="text-xl font-bold font-mono text-cyan-400">
              {focusTimeMinutes}m
            </span>
          </div>
          <span className="text-[8px] font-mono text-white/30">Cumulative minutes</span>
        </div>
      </div>

      {/* Cyber Pomodoro Module */}
      <div className="bg-[#030305]/60 border border-white/5 rounded-xl p-4 flex flex-col items-center justify-between sm:flex-row gap-3">
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-cyan-400" />
          <div>
            <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">CYBERNETIC FOCUS BLOCKS</span>
            <div className="text-xl font-bold font-mono text-white tracking-wider">
              {formatTimer()}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {timerActive ? (
            <button
              onClick={onPauseTimer}
              className="p-2 px-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg text-[10px] font-mono font-bold flex items-center gap-1.5 transition-all"
            >
              <Pause className="w-3.5 h-3.5" />
              <span>PAUSE</span>
            </button>
          ) : (
            <button
              onClick={onStartTimer}
              className="p-2 px-3.5 bg-white hover:bg-cyan-400 text-black rounded-lg text-[10px] font-mono font-bold flex items-center gap-1.5 transition-all hover:shadow-[0_0_12px_#22d3ee]"
            >
              <Play className="w-3.5 h-3.5 fill-black" />
              <span>ENGAGE</span>
            </button>
          )}

          <button
            onClick={onResetTimer}
            className="p-2 px-3 bg-[#030305]/40 hover:bg-white/5 border border-white/5 text-white/40 hover:text-white rounded-lg text-[10px] font-mono transition-colors flex items-center gap-1"
          >
            <Square className="w-3.5 h-3.5" />
            <span>RESET</span>
          </button>
        </div>
      </div>

      {/* Focus Alignment Timeline chart (Real chart using recharts!) */}
      <div className="flex-1 min-h-[170px] flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
            <span>Real-time Neural Focus Velocity Index</span>
          </span>
          <span className="text-[8px] font-mono text-white/30">Live dynamic feed</span>
        </div>

        <div className="w-full flex-1 min-h-[135px] border border-white/5 rounded-xl p-2.5 bg-[#030305]/40">
          <ResponsiveContainer width="100%" height={135}>
            <AreaChart data={focusHistory} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="focusColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="eventNu" stroke="rgba(255,255,255,0.2)" fontSize={8} tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(255,255,255,0.2)" fontSize={8} domain={[0, 100]} tickLine={false} axisLine={false} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-[#030305] border border-white/10 p-2 rounded-lg text-[10px] font-mono shadow-xl text-white">
                        <p className="text-white/40">Audit {data.eventNu}</p>
                        <p className="font-bold text-cyan-400">Score: {data.score}%</p>
                        <p className="text-[#e0e0e0]/70 italic max-w-[150px] truncate">App: {data.app}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="score"
                stroke="#22d3ee"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#focusColor)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

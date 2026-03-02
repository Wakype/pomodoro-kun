import type { Mode } from "../hooks/usePomodoro";

interface TimerProps {
  mode: Mode;
  timeLeft: number;
  isActive: boolean;
  onModeChange: (mode: Mode) => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
}

const MODES: Mode[] = ["Work", "Short Break", "Long Break"];

export function Timer({
  mode,
  timeLeft,
  isActive,
  onModeChange,
  onToggleTimer,
  onResetTimer,
}: Readonly<TimerProps>) {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full h-full bg-(--bg-card) rounded-4xl border border-(--border-color) shadow-xl shadow-(color:--shadow-color) p-6 sm:p-10 flex flex-col items-center justify-between transition-colors relative overflow-hidden">
      {/* Soft gradient background for the card */}
      <div className="absolute inset-0 bg-linear-to-b from-white/60 to-transparent dark:from-white/5 pointer-events-none" />

      {/* Mode Selector */}
      <div className="flex justify-between w-full max-w-sm rounded-4xl bg-black/5 dark:bg-white/5 p-1.5 backdrop-blur-sm z-10 transition-colors">
        {MODES.map((m) => (
          <button
            key={m}
            onClick={() => onModeChange(m)}
            className={`flex-1 py-2.5 px-3 text-xs sm:text-sm font-bold rounded-full transition-all duration-300 relative ${
              mode === m
                ? "text-white shadow-md transform scale-100"
                : "text-(--text-muted) hover:text-(--text-base)"
            }`}
          >
            {mode === m && (
              <div className="absolute inset-0 bg-primary-500 rounded-full -z-10 animate-fade-in shadow-[0_4px_14px_0_var(--color-primary-500)] opacity-90" />
            )}
            <span className="relative z-10">{m}</span>
          </button>
        ))}
      </div>

      {/* Timer Display */}
      <div className="flex items-center justify-center flex-1 w-full relative z-10 group py-4">
        <div className="text-[4rem] sm:text-7xl md:text-8xl lg:text-[100px] xl:text-[120px] leading-normal font-black tracking-normal tabular-nums drop-shadow-sm transition-all duration-300 text-(--text-base)">
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Controls */}
      <div className="flex w-full max-w-md items-center justify-center gap-4 z-10">
        <button
          onClick={onToggleTimer}
          className={`flex-1 max-w-[240px] py-4 rounded-3xl font-black uppercase tracking-widest text-lg transition-all duration-300 shadow-xl ${
            isActive
              ? "bg-black/5 dark:bg-white/10 text-(--text-base) shadow-none border border-(--border-color) hover:bg-black/10 dark:hover:bg-white/15"
              : "bg-primary-500 text-white shadow-(color:--shadow-color) hover:shadow-2xl hover:-translate-y-1 hover:bg-primary-600"
          } active:translate-y-0 active:scale-[0.98]`}
        >
          {isActive ? "Pause" : "Start Focus"}
        </button>

        <button
          onClick={onResetTimer}
          className="p-4 rounded-3xl bg-(--bg-base) border border-(--border-color) text-(--text-muted) hover:text-(--text-base) hover:bg-black/5 dark:hover:bg-white/5 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-md active:translate-y-0 active:scale-[0.98]"
          aria-label="Reset Timer"
          title="Reset Timer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
        </button>
      </div>
    </div>
  );
}

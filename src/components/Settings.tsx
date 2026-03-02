interface SettingsProps {
  workTime: number;
  shortBreakTime: number;
  longBreakTime: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  setWorkTime: (time: number) => void;
  setShortBreakTime: (time: number) => void;
  setLongBreakTime: (time: number) => void;
  setAutoStartBreaks: (auto: boolean) => void;
  setAutoStartPomodoros: (auto: boolean) => void;
}

export function Settings({
  workTime,
  shortBreakTime,
  longBreakTime,
  autoStartBreaks,
  autoStartPomodoros,
  setWorkTime,
  setShortBreakTime,
  setLongBreakTime,
  setAutoStartBreaks,
  setAutoStartPomodoros,
}: Readonly<SettingsProps>) {
  return (
    <div className="w-full h-full bg-(--bg-card) p-5 sm:p-6 rounded-4xl border border-(--border-color) shadow-xl shadow-(color:--shadow-color) flex flex-col justify-between relative overflow-hidden transition-colors">
      <div className="absolute inset-0 bg-linear-to-br from-white/40 to-transparent dark:from-white/5 pointer-events-none" />

      {/* Header */}
      <h2 className="text-lg font-bold tracking-tight text-(--text-base) flex items-center gap-2 z-10">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-(--text-muted)"
        >
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        Settings
      </h2>

      {/* Timers */}
      <div className="z-10 mt-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-(--text-muted) mb-2 opacity-80">
          Focus & Breaks (min)
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-wider text-(--text-muted) font-semibold">
              Work
            </span>
            <input
              type="number"
              min="1"
              value={workTime === 0 ? "" : Math.floor(workTime / 60)}
              onChange={(e) => {
                const val = e.target.value;
                setWorkTime(val === "" ? 0 : Number(val) * 60);
              }}
              onBlur={() => {
                if (workTime < 60) setWorkTime(60); // min 1 minute
              }}
              className="w-full py-2 bg-black/5 dark:bg-white/5 border border-transparent rounded-xl font-black text-center outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-(--text-base) transition-all hover:bg-black/10 dark:hover:bg-white/10"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-wider text-(--text-muted) font-semibold">
              Short
            </span>
            <input
              type="number"
              min="1"
              value={
                shortBreakTime === 0 ? "" : Math.floor(shortBreakTime / 60)
              }
              onChange={(e) => {
                const val = e.target.value;
                setShortBreakTime(val === "" ? 0 : Number(val) * 60);
              }}
              onBlur={() => {
                if (shortBreakTime < 60) setShortBreakTime(60);
              }}
              className="w-full py-2 bg-black/5 dark:bg-white/5 border border-transparent rounded-xl font-black text-center outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-(--text-base) transition-all hover:bg-black/10 dark:hover:bg-white/10"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-wider text-(--text-muted) font-semibold">
              Long
            </span>
            <input
              type="number"
              min="1"
              value={longBreakTime === 0 ? "" : Math.floor(longBreakTime / 60)}
              onChange={(e) => {
                const val = e.target.value;
                setLongBreakTime(val === "" ? 0 : Number(val) * 60);
              }}
              onBlur={() => {
                if (longBreakTime < 60) setLongBreakTime(60);
              }}
              className="w-full py-2 bg-black/5 dark:bg-white/5 border border-transparent rounded-xl font-black text-center outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-(--text-base) transition-all hover:bg-black/10 dark:hover:bg-white/10"
            />
          </div>
        </div>
      </div>

      {/* Automations */}
      <div className="z-10 mt-6 pt-4 border-t border-(--border-color)/50 space-y-3">
        <div className="relative group">
          <button
            type="button"
            role="switch"
            aria-checked={autoStartBreaks}
            className="flex items-center justify-between cursor-pointer w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg p-1 -m-1"
            onClick={() => setAutoStartBreaks(!autoStartBreaks)}
          >
            <span className="text-sm font-semibold text-(--text-base) group-hover:text-primary-500 transition-colors">
              Auto-start Breaks
            </span>
            <div
              className={`w-10 h-5 rounded-full p-1 transition-colors duration-300 ease-in-out ${
                autoStartBreaks
                  ? "bg-primary-500"
                  : "bg-black/20 dark:bg-white/20"
              }`}
            >
              <div
                className={`bg-white w-3 h-3 rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${
                  autoStartBreaks ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </div>
          </button>
          {/* Tooltip */}
          <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-48 bg-(--text-base) text-(--bg-base) text-xs rounded-lg p-2 shadow-lg z-50">
            Automatically starts the timer when a Pomodoro ends.
            <div className="absolute left-4 top-full -mt-1 border-4 border-transparent border-t-(--text-base)"></div>
          </div>
        </div>
        <div className="relative group">
          <button
            type="button"
            role="switch"
            aria-checked={autoStartPomodoros}
            className="flex items-center justify-between cursor-pointer w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg p-1 -m-1"
            onClick={() => setAutoStartPomodoros(!autoStartPomodoros)}
          >
            <span className="text-sm font-semibold text-(--text-base) group-hover:text-primary-500 transition-colors">
              Auto-start Pomodoros
            </span>
            <div
              className={`w-10 h-5 rounded-full p-1 transition-colors duration-300 ease-in-out ${
                autoStartPomodoros
                  ? "bg-primary-500"
                  : "bg-black/20 dark:bg-white/20"
              }`}
            >
              <div
                className={`bg-white w-3 h-3 rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${
                  autoStartPomodoros ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </div>
          </button>
          {/* Tooltip */}
          <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-48 bg-(--text-base) text-(--bg-base) text-xs rounded-lg p-2 shadow-lg z-50">
            Automatically starts the next Pomodoro when a break ends.
            <div className="absolute left-4 top-full -mt-1 border-4 border-transparent border-t-(--text-base)"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
